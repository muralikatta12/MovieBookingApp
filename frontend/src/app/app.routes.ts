import { Routes } from '@angular/router';
import { authGuard } from './guards/auth-guard';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./pages/home/home').then(m => m.Home)
  },
  {
    path: 'register',
    loadComponent: () => import('./pages/register/register').then(m => m.Register)
  },
  {
    path: 'login',
    loadComponent: () => import('./pages/login/login').then(m => m.Login)
  },
  {
    path: 'movies',
    loadComponent: () => import('./pages/movies-list/movies-list').then(m => m.MoviesList),
    canActivate: [authGuard]
  },
  {
    path: 'book/:movieName/:theatreName',
    loadComponent: () => import('./pages/book-ticket/book-ticket').then(m => m.BookTicket),
    canActivate: [authGuard]
  },
  {
    path: 'my-tickets',
    loadComponent: () => import('./pages/my-tickets/my-tickets').then(m => m.MyTickets),
    canActivate: [authGuard]
  },
  {
    path: 'admin',
    loadComponent: () => import('./pages/admin-dashboard/admin-dashboard').then(m => m.AdminDashboard),
    canActivate: [authGuard]
  },
  {
    path: 'change-password',
    loadComponent: () => import('./pages/change-password/change-password').then(m => m.ChangePassword),
    canActivate: [authGuard]
  },
  {
    path: '**',
    redirectTo: ''
  }
];
