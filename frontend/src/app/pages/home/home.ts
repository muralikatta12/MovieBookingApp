import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { MovieService } from '../../services/movie.service';
import { AuthService } from '../../services/auth';
import { BehaviorSubject, Subject } from 'rxjs';
import { takeUntil, finalize } from 'rxjs/operators';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './home.html',
  styleUrls: ['./home.css']
})
export class Home implements OnInit, OnDestroy {
  // Expose behavior subjects for immediate updates
  movies$ = new BehaviorSubject<any[]>([]);
  loading$ = new BehaviorSubject<boolean>(true);
  errorMessage$ = new BehaviorSubject<string>('');
  isLoggedIn = false;
  private destroy$ = new Subject<void>();

  constructor(
    private movieService: MovieService,
    public authService: AuthService
  ) {
    this.isLoggedIn = this.authService.isLoggedIn;
  }

  ngOnInit(): void {
    // Load featured movies immediately
    this.loadFeaturedMovies();
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  loadFeaturedMovies(): void {
    this.loading$.next(true);
    this.errorMessage$.next('');

    this.movieService.getAll()
      .pipe(
        takeUntil(this.destroy$),
        finalize(() => this.loading$.next(false))
      )
      .subscribe({
        next: (movies) => {
          // Show first 6 movies
          this.movies$.next(movies.slice(0, 6));
        },
        error: (err) => {
          console.error('Error loading featured movies:', err);
          this.errorMessage$.next('Error loading movies. Please refresh the page.');
          this.movies$.next([]);
        }
      });
  }
}
