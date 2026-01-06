import { Component, OnInit } from '@angular/core';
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

  constructor(private movieService: MovieService) {}

  ngOnInit(): void {
    this.load();
  }

  load(): void {
    this.movieService.getAll().subscribe(m => (this.movies = m));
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
    }).subscribe(
      () => {
        this.loading = false;
        this.success = 'Movie added!';
        this.showAddMovie = false;
        this.newMovie = { movieName: '', theatreName: '', totalTickets: 0, availableTickets: 0 };
        this.load();
      },
      err => {
        this.loading = false;
        this.error = err.error?.message || 'Failed to add movie';
      }
    );
  }

  deleteMovie(movieName: string, theatreName: string): void {
    if (!confirm('Delete movie?')) return;
    this.movieService.delete(movieName, theatreName).subscribe(
      () => {
        this.success = 'Movie deleted!';
        this.load();
      },
      err => (this.error = err.error?.message || 'Delete failed')
    );
  }

  selectMovie(m: any): void {
    this.selectedMovie = m;
    this.manualStatus = m.status;
  }

  updateStatus(): void {
    if (!this.selectedMovie || !this.manualStatus) return;
    this.movieService
      .manualStatus(this.selectedMovie.movieName, this.selectedMovie.theatreName, this.manualStatus)
      .subscribe(
        () => {
          this.success = 'Status updated!';
          this.selectedMovie = null;
          this.load();
        },
        err => (this.error = err.error?.message || 'Update failed')
      );
  }

  refreshAvailability(): void {
    this.movies.forEach(m => {
      this.movieService.updateStatus(m.movieName, m.theatreName).subscribe();
    });
    setTimeout(() => this.load(), 500);
  }
}
