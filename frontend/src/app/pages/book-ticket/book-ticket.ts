import { Component, OnInit, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule, ActivatedRoute, Router } from '@angular/router';
import { TicketService } from '../../services/ticket.service';

interface Seat {
  id: string;
  row: string;
  number: number;
  selected: boolean;
  booked: boolean;
}

@Component({
  selector: 'app-book-ticket',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './book-ticket.html',
  styleUrls: ['./book-ticket.css'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class BookTicket implements OnInit {
  movieName = '';
  theatreName = '';
  numberOfTickets = 1;
  seats: Seat[] = [];
  selectedSeats: string[] = [];
  error = '';
  success = '';
  loading = false;

  rows = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'];
  seatsPerRow = 12;

  constructor(
    private ticketService: TicketService,
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.movieName = this.route.snapshot.params['movieName'];
    this.theatreName = this.route.snapshot.params['theatreName'];
    this.generateSeats();
  }

  generateSeats(): void {
    this.seats = [];
    for (const row of this.rows) {
      for (let i = 1; i <= this.seatsPerRow; i++) {
        this.seats.push({
          id: `${row}${i}`,
          row: row,
          number: i,
          selected: false,
          booked: Math.random() < 0.1, // 10% of seats are booked (for demo)
        });
      }
    }
  }

  toggleSeat(seat: Seat): void {
    if (seat.booked) return;

    if (seat.selected) {
      seat.selected = false;
      this.selectedSeats = this.selectedSeats.filter(s => s !== seat.id);
    } else {
      if (this.selectedSeats.length >= this.numberOfTickets) {
        this.error = `You can only select ${this.numberOfTickets} seat(s)`;
        setTimeout(() => (this.error = ''), 3000);
        return;
      }
      seat.selected = true;
      this.selectedSeats.push(seat.id);
    }
    this.error = '';
  }

  book(): void {
    this.error = '';
    this.success = '';

    if (this.selectedSeats.length !== this.numberOfTickets) {
      this.error = `Please select exactly ${this.numberOfTickets} seat(s)`;
      return;
    }

    this.loading = true;
    this.ticketService
      .book(this.movieName, {
        theatreName: this.theatreName,
        numberOfTickets: this.numberOfTickets,
        seatNumbers: this.selectedSeats.join(','),
      })
      .subscribe(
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

  getSeatsByRow(row: string): Seat[] {
    return this.seats.filter(s => s.row === row);
  }
}
