import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders, HttpErrorResponse } from '@angular/common/http';
import { Observable, throwError, of } from 'rxjs';
import { catchError, timeout, shareReplay, tap } from 'rxjs/operators';
import { Movie as MovieModel } from '../models/movie';

@Injectable({ providedIn: 'root' })
export class MovieService {
  private baseUrl = 'http://localhost:5255/api/v1.0/moviebooking';
  private allMoviesCache: Observable<MovieModel[]> | null = null;
  private cacheTime = 0;
  private CACHE_DURATION = 30000; // 30 seconds cache

  constructor(private http: HttpClient) {}

  getAll(): Observable<MovieModel[]> {
    const now = Date.now();
    // Return cached data if still fresh
    if (this.allMoviesCache && (now - this.cacheTime) < this.CACHE_DURATION) {
      return this.allMoviesCache;
    }

    // Fetch new data with timeout and caching
    this.allMoviesCache = this.http.get<MovieModel[]>(`${this.baseUrl}/all`).pipe(
      timeout(10000), // 10 second timeout
      tap(() => this.cacheTime = Date.now()),
      catchError(this.handleError),
      shareReplay(1) // Share single request among multiple subscribers
    );

    return this.allMoviesCache;
  }

  search(name: string): Observable<MovieModel[]> {
    return this.http.get<MovieModel[]>(`${this.baseUrl}/movies/search/${encodeURIComponent(name)}`).pipe(
      timeout(10000),
      catchError(this.handleError),
      shareReplay(1)
    );
  }

  searchAdvanced(movieName?: string, theatreName?: string, status?: string): Observable<MovieModel[]> {
    const params: any = {};
    if (movieName) params.movieName = movieName;
    if (theatreName) params.theatreName = theatreName;
    if (status) params.status = status;

    return this.http.get<MovieModel[]>(`${this.baseUrl}/movies/search-advanced`, { params }).pipe(
      timeout(10000),
      catchError(this.handleError),
      shareReplay(1)
    );
  }

  add(movie: MovieModel): Observable<any> {
    const headers = this.authHeader();
    return this.http.post(`${this.baseUrl}/movies/add`, movie, { headers }).pipe(
      timeout(10000),
      tap(() => this.allMoviesCache = null), // Clear cache on add
      catchError(this.handleError)
    );
  }

  delete(movieName: string, theatreName: string): Observable<any> {
    const headers = this.authHeader();
    return this.http.delete(`${this.baseUrl}/movies/delete/${encodeURIComponent(movieName)}/${encodeURIComponent(theatreName)}`, { headers }).pipe(
      timeout(10000),
      tap(() => this.allMoviesCache = null), // Clear cache on delete
      catchError(this.handleError)
    );
  }

  updateStatus(movieName: string, theatreName: string): Observable<any> {
    const headers = this.authHeader();
    return this.http.put(`${this.baseUrl}/movies/update/${encodeURIComponent(movieName)}/${encodeURIComponent(theatreName)}`, null, { headers }).pipe(
      timeout(10000),
      tap(() => this.allMoviesCache = null), // Clear cache on update
      catchError(this.handleError)
    );
  }

  manualStatus(movieName: string, theatreName: string, newStatus: string): Observable<any> {
    const headers = this.authHeader();
    return this.http.put(`${this.baseUrl}/movies/manualstatus`, { movieName, theatreName, newStatus }, { headers }).pipe(
      timeout(10000),
      tap(() => this.allMoviesCache = null), // Clear cache on status change
      catchError(this.handleError)
    );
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
