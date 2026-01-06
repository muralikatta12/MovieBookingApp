import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { Register } from './pages/register/register';
import { Login } from './pages/login/login';
import { MoviesList } from './pages/movies-list/movies-list';
import { BookTicket } from './pages/book-ticket/book-ticket';
import { MyTickets } from './pages/my-tickets/my-tickets';
import { AdminDashboard } from './pages/admin-dashboard/admin-dashboard';
import { ChangePassword } from './pages/change-password/change-password';
import { authGuard } from './guards/auth-guard';

export const routes: Routes = [
  { path: '', component: Home },
  { path: 'register', component: Register },
  { path: 'login', component: Login },
  { path: 'movies', component: MoviesList, canActivate: [authGuard] },
  { path: 'book/:movieName/:theatreName', component: BookTicket, canActivate: [authGuard] },
  { path: 'my-tickets', component: MyTickets, canActivate: [authGuard] },
  { path: 'admin', component: AdminDashboard, canActivate: [authGuard] },
  { path: 'change-password', component: ChangePassword, canActivate: [authGuard] },
  { path: '**', redirectTo: '' }
];
