import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Ticket } from '../models/ticket';

@Injectable({ providedIn: 'root' })
export class TicketService {
  private baseUrl = 'http://localhost:5255/api/v1.0/moviebooking';

  constructor(private http: HttpClient) {}

  book(movieName: string, payload: any): Observable<any> {
    const headers = this.authHeader();
    return this.http.post(`${this.baseUrl}/${encodeURIComponent(movieName)}/add`, payload, { headers });
  }

  myTickets(): Observable<Ticket[]> {
    const headers = this.authHeader();
    return this.http.get<Ticket[]>(`${this.baseUrl}/mytickets`, { headers });
  }

  private authHeader(): HttpHeaders {
    const token = localStorage.getItem('token');
    if (token) {
      return new HttpHeaders({ Authorization: `Bearer ${token}` });
    }
    return new HttpHeaders();
  }
}
