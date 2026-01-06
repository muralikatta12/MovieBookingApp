import { Component, OnInit, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { MovieService } from '../../services/movie.service';
import { Observable, of } from 'rxjs';
import { catchError, finalize } from 'rxjs/operators';

@Component({
  selector: 'app-movies-list',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './movies-list.html',
  styleUrls: ['./movies-list.css'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class MoviesList implements OnInit {
  movies$!: Observable<any[]>;
  searchText = '';
  loading = false;
  initialLoad = true;

  constructor(private movieService: MovieService) {}

  ngOnInit(): void {
    // Load initial data without showing spinner
    this.movies$ = this.movieService.getAll().pipe(
      catchError(() => of([])),
      finalize(() => this.initialLoad = false)
    );
  }

  search(): void {
    if (!this.searchText) {
      this.initialLoad = true;
      this.movies$ = this.movieService.getAll().pipe(
        catchError(() => of([])),
        finalize(() => this.initialLoad = false)
      );
      return;
    }
    this.loading = true;
    this.movies$ = this.movieService.search(this.searchText).pipe(
      catchError(() => of([])),
      finalize(() => this.loading = false)
    );
  }
}
