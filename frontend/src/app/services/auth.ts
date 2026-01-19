import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { BehaviorSubject, Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { User } from '../models/user';
import { LoginResponse } from '../models/login-response';
import { RegisterDto } from '../models/register-dto';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private baseUrl = 'http://localhost:5255/api/v1.0/moviebooking'; // Backend running on http://localhost:5255
  private currentUserSubject: BehaviorSubject<User | null>;
  public currentUser: Observable<User | null>;

  constructor(private http: HttpClient, private router: Router) {
    const token = localStorage.getItem('token');
    const user = token ? this.decodeToken(token) : null;
    this.currentUserSubject = new BehaviorSubject<User | null>(user);
    this.currentUser = this.currentUserSubject.asObservable();
  }

  public get currentUserValue(): User | null {
    return this.currentUserSubject.value;
  }

  public get isLoggedIn(): boolean {
    return this.currentUserValue !== null;
  }

  public get isAdmin(): boolean {
    return this.currentUserValue?.role === 'Admin';
  }

  private decodeToken(token: string): User | null {
    try {
      // Simple JWT payload decoder (avoids jwt-decode import issues)
      const base64Url = token.split('.')[1];
      if (!base64Url) return null;
      const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
      const jsonPayload = decodeURIComponent(
        atob(base64)
          .split('')
          .map(c => '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2))
          .join('')
      );
      const decoded: any = JSON.parse(jsonPayload);
      return {
        loginId: decoded['http://schemas.xmlsoap.org/ws/2005/05/identity/claims/name'],
        role: decoded['http://schemas.microsoft.com/ws/2008/06/identity/claims/role'],
        firstName: decoded['firstName'] || undefined
      } as User;
    } catch (Error) {
      return null;
    }
  }

  login(loginId: string, password: string): Observable<LoginResponse> {
    return this.http.post<LoginResponse>(`${this.baseUrl}/login`, { loginId, password })
      .pipe(map(response => {
        if (response.token) {
          localStorage.setItem('token', response.token);
          const user = this.decodeToken(response.token);
          if (user) {
            // Add firstName if backend returns it (optional)
            this.currentUserSubject.next(user);
          }
        }
        return response;
      }));
  }

  register(userData: RegisterDto): Observable<any> {
    return this.http.post(`${this.baseUrl}/register`, userData);
  }

  logout(): void {
    localStorage.removeItem('token');
    this.currentUserSubject.next(null);
    this.router.navigate(['/']);
  }
}