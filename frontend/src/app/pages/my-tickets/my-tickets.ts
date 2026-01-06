import { Component, OnInit, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { TicketService } from '../../services/ticket.service';

@Component({
  selector: 'app-my-tickets',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './my-tickets.html',
  styleUrls: ['./my-tickets.css'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class MyTickets implements OnInit {
  tickets: any[] = [];
  loading = true;
  error = '';

  constructor(private ticketService: TicketService) {}

  ngOnInit(): void {
    this.ticketService.myTickets().subscribe({
      next: (t) => {
        this.tickets = t;
        this.loading = false;
      },
      error: (err) => {
        this.error = err.error?.message || 'Failed to load tickets';
        this.loading = false;
      }
    });
  }
}
