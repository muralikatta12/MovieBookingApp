import { Component, OnInit, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { MovieService } from '../../services/movie.service';
import { AuthService } from '../../services/auth';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './home.html',
  styleUrls: ['./home.css'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class Home implements OnInit {
  movies: any[] = [];
  isLoggedIn = false;
  loading = false;

  constructor(private movieService: MovieService, public authService: AuthService) {}

  ngOnInit(): void {
    this.isLoggedIn = this.authService.isLoggedIn;
    // Load without showing spinner
    this.movieService.getAll().subscribe({
      next: (m) => {
        this.movies = m.slice(0, 6);
      },
      error: () => {
        // Silent fail
      }
    });
  }
}
