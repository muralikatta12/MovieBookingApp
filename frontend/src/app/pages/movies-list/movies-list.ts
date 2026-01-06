import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { MovieService } from '../../services/movie.service';

@Component({
  selector: 'app-movies-list',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './movies-list.html',
  styleUrls: ['./movies-list.css'],
})
export class MoviesList implements OnInit {
  movies: any[] = [];
  searchText = '';

  constructor(private movieService: MovieService) {}

  ngOnInit(): void {
    this.load();
  }

  load(): void {
    this.movieService.getAll().subscribe(m => (this.movies = m));
  }

  search(): void {
    if (!this.searchText) {
      this.load();
      return;
    }
    this.movieService.search(this.searchText).subscribe(m => (this.movies = m));
  }
}
