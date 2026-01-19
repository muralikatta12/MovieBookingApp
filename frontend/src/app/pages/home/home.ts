import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { MovieService } from '../../services/movie.service';
import { AuthService } from '../../services/auth';
import { Subject } from 'rxjs';
import { takeUntil } from 'rxjs/operators';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './home.html',
  styleUrls: ['./home.css']
})
export class Home implements OnInit, OnDestroy {
  movies: any[] = [];
  isLoggedIn = false;
  loading = true;
  private destroy$ = new Subject<void>();

  constructor(
    private movieService: MovieService,
    public authService: AuthService
  ) {}

  ngOnInit(): void {
    this.isLoggedIn = this.authService.isLoggedIn;
    
    // Load movies without showing spinner
    this.movieService.getAll()
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (m) => {
          this.movies = m.slice(0, 6);
          this.loading = false;
        },
        error: () => {
          // Silent fail - show empty state gracefully
          this.loading = false;
        }
      });
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }
}
