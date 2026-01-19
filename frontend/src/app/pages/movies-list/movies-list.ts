import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { MovieService } from '../../services/movie.service';
import { AuthService } from '../../services/auth';
import { Observable, BehaviorSubject, Subject } from 'rxjs';
import { takeUntil, finalize } from 'rxjs/operators';

@Component({
  selector: 'app-movies-list',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './movies-list.html',
  styleUrls: ['./movies-list.css']
})
export class MoviesList implements OnInit, OnDestroy {
  movies$!: Observable<any[]>;
  searchText = '';
  loading$ = new BehaviorSubject<boolean>(false);
  initialLoad$ = new BehaviorSubject<boolean>(true);
  errorMessage$ = new BehaviorSubject<string>('');
  private destroy$ = new Subject<void>();

  constructor(
    private movieService: MovieService,
    private authService: AuthService
  ) {}

  ngOnInit(): void {
    // Verify user is logged in
    if (!this.authService.isLoggedIn) {
      return;
    }

    // Load initial data
    this.loadMovies();
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  search(): void {
    if (!this.searchText.trim()) {
      this.loadMovies();
      return;
    }
    
    this.loading$.next(true);
    this.errorMessage$.next('');
    
    this.movieService.search(this.searchText)
      .pipe(
        takeUntil(this.destroy$),
        finalize(() => this.loading$.next(false))
      )
      .subscribe({
        next: (results) => {
          this.movies$ = new Observable(observer => {
            observer.next(results);
            observer.complete();
          });
        },
        error: (err) => {
          console.error('Search error:', err);
          this.errorMessage$.next('Error searching movies. Please try again.');
          this.movies$ = new Observable(observer => {
            observer.next([]);
            observer.complete();
          });
        }
      });
  }

  loadMovies(): void {
    this.searchText = '';
    this.loading$.next(true);
    this.initialLoad$.next(true);
    this.errorMessage$.next('');

    this.movieService.getAll()
      .pipe(
        takeUntil(this.destroy$),
        finalize(() => {
          this.loading$.next(false);
          this.initialLoad$.next(false);
        })
      )
      .subscribe({
        next: (results) => {
          this.movies$ = new Observable(observer => {
            observer.next(results);
            observer.complete();
          });
        },
        error: (err) => {
          console.error('Load movies error:', err);
          this.errorMessage$.next('Error loading movies. Please refresh the page.');
          this.movies$ = new Observable(observer => {
            observer.next([]);
            observer.complete();
          });
        }
      });
  }

  load(): void {
    this.loadMovies();
  }
}
