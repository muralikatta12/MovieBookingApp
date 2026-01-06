import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule, ActivatedRoute, Router } from '@angular/router';
import { TicketService } from '../../services/ticket.service';

@Component({
  selector: 'app-book-ticket',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './book-ticket.html',
  styleUrls: ['./book-ticket.css'],
})
export class BookTicket implements OnInit {
  movieName = '';
  theatreName = '';
  form = { numberOfTickets: 1, seatNumbers: '' };
  error = '';
  success = '';
  loading = false;

  constructor(
    private ticketService: TicketService,
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.movieName = this.route.snapshot.params['movieName'];
    this.theatreName = this.route.snapshot.params['theatreName'];
  }

  book(): void {
    this.error = '';
    this.success = '';

    if (!this.form.numberOfTickets || !this.form.seatNumbers) {
      this.error = 'All fields required';
      return;
    }

    this.loading = true;
    this.ticketService.book(this.movieName, { theatreName: this.theatreName, ...this.form }).subscribe(
      response => {
        this.loading = false;
        this.success = 'Ticket booked successfully!';
        setTimeout(() => this.router.navigate(['/my-tickets']), 2000);
      },
      err => {
        this.loading = false;
        this.error = err.error?.message || 'Booking failed';
      }
    );
  }
}
