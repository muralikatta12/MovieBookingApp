import { Component, OnInit, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { MovieService } from '../../services/movie.service';

@Component({
  selector: 'app-admin-dashboard',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './admin-dashboard.html',
  styleUrls: ['./admin-dashboard.css'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class AdminDashboard implements OnInit {
  movies: any[] = [];
  showAddMovie = false;
  newMovie = { movieName: '', theatreName: '', totalTickets: 0, availableTickets: 0 };
  selectedMovie: any = null;
  manualStatus = '';
  error = '';
  success = '';
  loading = false;
  initialLoad = true;
  refreshing = false;

  constructor(private movieService: MovieService) {}

  ngOnInit(): void {
    // Initial load without spinner
    this.movieService.getAll().subscribe({
      next: (m) => {
        this.movies = m;
        this.initialLoad = false;
      },
      error: () => {
        this.initialLoad = false;
      }
    });
  }

  load(): void {
    this.loading = true;
    this.movieService.getAll().subscribe({
      next: (m) => {
        this.movies = m;
        this.loading = false;
      },
      error: () => {
        this.loading = false;
      }
    });
  }

  addMovie(): void {
    this.error = '';
    this.success = '';

    if (!this.newMovie.movieName || !this.newMovie.theatreName || this.newMovie.totalTickets <= 0) {
      this.error = 'All fields required';
      return;
    }

    this.loading = true;
    this.movieService.add({
      movieName: this.newMovie.movieName,
      theatreName: this.newMovie.theatreName,
      totalTickets: this.newMovie.totalTickets,
      availableTickets: this.newMovie.totalTickets,
      status: 'AVAILABLE'
    }).subscribe({
      next: () => {
        this.loading = false;
        this.success = 'Movie added!';
        this.showAddMovie = false;
        this.newMovie = { movieName: '', theatreName: '', totalTickets: 0, availableTickets: 0 };
        setTimeout(() => this.load(), 300);
      },
      error: (err) => {
        this.loading = false;
        this.error = err.error?.message || 'Failed to add movie';
      }
    });
  }

  deleteMovie(movieName: string, theatreName: string): void {
    if (!confirm('Delete movie?')) return;
    this.loading = true;
    this.movieService.delete(movieName, theatreName).subscribe({
      next: () => {
        this.success = 'Movie deleted!';
        setTimeout(() => this.load(), 300);
      },
      error: (err) => {
        this.loading = false;
        this.error = err.error?.message || 'Delete failed';
      }
    });
  }

  selectMovie(m: any): void {
    this.selectedMovie = m;
    this.manualStatus = m.status;
  }

  updateStatus(): void {
    if (!this.selectedMovie || !this.manualStatus) return;
    this.loading = true;
    this.movieService
      .manualStatus(this.selectedMovie.movieName, this.selectedMovie.theatreName, this.manualStatus)
      .subscribe({
        next: () => {
          this.success = 'Status updated!';
          this.selectedMovie = null;
          setTimeout(() => this.load(), 300);
        },
        error: (err) => {
          this.loading = false;
          this.error = err.error?.message || 'Update failed';
        }
      });
  }

  refreshAvailability(): void {
    this.refreshing = true;
    const promises = this.movies.map(m =>
      this.movieService.updateStatus(m.movieName, m.theatreName).toPromise()
    );
    Promise.all(promises).then(() => {
      this.refreshing = false;
      setTimeout(() => this.load(), 300);
    });
  }
}
