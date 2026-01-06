import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders, HttpErrorResponse } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { timeout, catchError, shareReplay, tap } from 'rxjs/operators';
import { Ticket } from '../models/ticket';

@Injectable({ providedIn: 'root' })
export class TicketService {
  private baseUrl = 'http://localhost:5255/api/v1.0/moviebooking';
  private ticketsCache: Observable<Ticket[]> | null = null;

  constructor(private http: HttpClient) {}

  book(movieName: string, payload: any): Observable<any> {
    const headers = this.authHeader();
    return this.http.post(`${this.baseUrl}/${encodeURIComponent(movieName)}/add`, payload, { headers }).pipe(
      timeout(10000),
      tap(() => this.ticketsCache = null), // Clear cache after booking
      catchError(this.handleError),
      shareReplay(1)
    );
  }

  myTickets(): Observable<Ticket[]> {
    const headers = this.authHeader();
    
    // Return cached data if available
    if (this.ticketsCache) {
      return this.ticketsCache;
    }

    // Fetch fresh data
    this.ticketsCache = this.http.get<Ticket[]>(`${this.baseUrl}/mytickets`, { headers }).pipe(
      timeout(10000),
      catchError(this.handleError),
      shareReplay(1)
    );

    return this.ticketsCache;
  }

  private authHeader(): HttpHeaders {
    const token = localStorage.getItem('token');
    if (token) {
      return new HttpHeaders({ Authorization: `Bearer ${token}` });
    }
    return new HttpHeaders();
  }

  private handleError(error: HttpErrorResponse) {
    let errorMsg = 'An error occurred';
    if (error.error instanceof ErrorEvent) {
      errorMsg = `Error: ${error.error.message}`;
    } else {
      errorMsg = error.error?.message || `Server returned code ${error.status}`;
    }
    console.error(errorMsg);
    return throwError(() => ({ error: { message: errorMsg } }));
  }
}
