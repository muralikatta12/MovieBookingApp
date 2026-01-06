import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Movie as MovieModel } from '../models/movie';

@Injectable({ providedIn: 'root' })
export class MovieService {
  private baseUrl = 'http://localhost:5255/api/v1.0/moviebooking';

  constructor(private http: HttpClient) {}

  getAll(): Observable<MovieModel[]> {
    return this.http.get<MovieModel[]>(`${this.baseUrl}/all`);
  }

  search(name: string): Observable<MovieModel[]> {
    return this.http.get<MovieModel[]>(`${this.baseUrl}/movies/search/${encodeURIComponent(name)}`);
  }

  add(movie: MovieModel): Observable<any> {
    const headers = this.authHeader();
    return this.http.post(`${this.baseUrl}/movies/add`, movie, { headers });
  }

  delete(movieName: string, theatreName: string): Observable<any> {
    const headers = this.authHeader();
    return this.http.delete(`${this.baseUrl}/movies/delete/${encodeURIComponent(movieName)}/${encodeURIComponent(theatreName)}`, { headers });
  }

  updateStatus(movieName: string, theatreName: string): Observable<any> {
    const headers = this.authHeader();
    return this.http.put(`${this.baseUrl}/movies/update/${encodeURIComponent(movieName)}/${encodeURIComponent(theatreName)}`, null, { headers });
  }

  manualStatus(movieName: string, theatreName: string, newStatus: string): Observable<any> {
    const headers = this.authHeader();
    return this.http.put(`${this.baseUrl}/movies/manualstatus`, { movieName, theatreName, newStatus }, { headers });
  }

  private authHeader(): HttpHeaders {
    const token = localStorage.getItem('token');
    if (token) {
      return new HttpHeaders({ Authorization: `Bearer ${token}` });
    }
    return new HttpHeaders();
  }
}
