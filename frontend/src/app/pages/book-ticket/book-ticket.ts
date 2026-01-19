import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule, ActivatedRoute, Router } from '@angular/router';
import { Location } from '@angular/common';
import { TicketService } from '../../services/ticket.service';
import { BehaviorSubject, Subject } from 'rxjs';
import { takeUntil } from 'rxjs/operators';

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
  styleUrls: ['./book-ticket.css']
})
export class BookTicket implements OnInit, OnDestroy {
  movieName = '';
  theatreName = '';
  numberOfTickets = 1;
  seats: Seat[] = [];
  selectedSeats: string[] = [];
  error = '';
  success = '';
  loading$ = new BehaviorSubject<boolean>(false);
  private destroy$ = new Subject<void>();

  rows = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'];
  seatsPerRow = 12;

  constructor(
    private ticketService: TicketService,
    private route: ActivatedRoute,
    private router: Router,
    private location: Location
  ) {}

  ngOnInit(): void {
    this.movieName = this.route.snapshot.params['movieName'];
    this.theatreName = this.route.snapshot.params['theatreName'];
    
    // Validate parameters
    if (!this.movieName || !this.theatreName) {
      this.error = 'Invalid movie or theatre information';
      return;
    }

    this.generateSeats();
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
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

    this.loading$.next(true);
    this.ticketService
      .book(this.movieName, {
        theatreName: this.theatreName,
        numberOfTickets: this.numberOfTickets,
        seatNumbers: this.selectedSeats.join(','),
      })
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: () => {
          this.loading$.next(false);
          this.success = '✓ Ticket booked successfully!';
          setTimeout(() => this.router.navigate(['/my-tickets']), 2000);
        },
        error: (err) => {
          this.loading$.next(false);
          this.error = err.error?.message || 'Booking failed. Please try again.';
        }
      });
  }

  getSeatsByRow(row: string): Seat[] {
    return this.seats.filter(s => s.row === row);
  }

  goBack(): void {
    this.location.back();
  }
}

