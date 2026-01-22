import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { MovieService } from '../../services/movie.service';
import { BehaviorSubject, Subject } from 'rxjs';
import { takeUntil } from 'rxjs/operators';

@Component({
  selector: 'app-admin-dashboard',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './admin-dashboard.html',
  styleUrls: ['./admin-dashboard.css']
})
export class AdminDashboard implements OnInit, OnDestroy {
  movies$ = new BehaviorSubject<any[]>([]);
  loading$ = new BehaviorSubject<boolean>(false);
  initialLoad$ = new BehaviorSubject<boolean>(true);
  private destroy$ = new Subject<void>();
  
  showAddMovie = false;
  newMovie = { movieName: '', theatreName: '', totalTickets: 0, imageUrl: '' };
  selectedImageFile: File | null = null;
  imagePreview: string | null = null;
  error = '';
  success = '';

  constructor(private movieService: MovieService) {}

  ngOnInit(): void {
    this.loadMovies();
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  loadMovies(): void {
    this.initialLoad$.next(true);
    this.movieService.getAll()
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (movies) => {
          this.movies$.next(movies);
          this.initialLoad$.next(false);
        },
        error: () => {
          this.error = 'Failed to load movies';
          this.initialLoad$.next(false);
        }
      });
  }

  addMovie(): void {
    this.error = '';
    this.success = '';

    if (!this.newMovie.movieName?.trim() || !this.newMovie.theatreName?.trim() || this.newMovie.totalTickets <= 0) {
      this.error = 'Please fill all fields correctly';
      return;
    }

    this.loading$.next(true);
    this.movieService.add({
      movieName: this.newMovie.movieName,
      theatreName: this.newMovie.theatreName,
      totalTickets: this.newMovie.totalTickets,
      availableTickets: this.newMovie.totalTickets,
      status: 'AVAILABLE',
      imageUrl: this.newMovie.imageUrl || null
    })
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: () => {
          this.success = '✓ Movie added successfully!';
          this.newMovie = { movieName: '', theatreName: '', totalTickets: 0, imageUrl: '' };
          this.selectedImageFile = null;
          this.imagePreview = null;
          this.showAddMovie = false;
          this.loading$.next(false);
          setTimeout(() => this.loadMovies(), 500);
        },
        error: (err) => {
          this.error = err.error?.message || 'Failed to add movie';
          this.loading$.next(false);
        }
      });
  }

  deleteMovie(movieName: string, theatreName: string): void {
    if (!confirm(`Delete "${movieName}" @ "${theatreName}"?`)) return;
    
    this.loading$.next(true);
    this.movieService.delete(movieName, theatreName)
      .pipe(takeUntil(this.destroy$))
      .subscribe({
      next: () => {
        this.success = '✓ Movie deleted successfully!';
        this.loading$.next(false);
        setTimeout(() => this.loadMovies(), 500);
      },
      error: (err) => {
        this.error = err.error?.message || 'Failed to delete movie';
        this.loading$.next(false);
      }
    });
  }

  cancelAddMovie(): void {
    this.showAddMovie = false;
    this.newMovie = { movieName: '', theatreName: '', totalTickets: 0, imageUrl: '' };
    this.selectedImageFile = null;
    this.imagePreview = null;
    this.error = '';
  }

  onImageSelected(event: any): void {
    const file = event.target.files?.[0];
    if (file) {
      this.selectedImageFile = file;
      const reader = new FileReader();
      reader.onload = (e: any) => {
        this.imagePreview = e.target.result;
      };
      reader.readAsDataURL(file);
    }
  }

  removeImage(): void {
    this.selectedImageFile = null;
    this.imagePreview = null;
    this.newMovie.imageUrl = '';
  }

  updateMovieStatus(movieName: string, theatreName: string, newStatus: string): void {
    this.loading$.next(true);
    this.movieService.manualStatus(movieName, theatreName, newStatus).subscribe({
      next: () => {
        this.success = '✓ Status updated successfully!';
        this.loading$.next(false);
        setTimeout(() => this.loadMovies(), 500);
      },
      error: (err) => {
        this.error = err.error?.message || 'Failed to update status';
        this.loading$.next(false);
      }
    });
  }
}
