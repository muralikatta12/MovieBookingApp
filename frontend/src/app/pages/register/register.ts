import { Component, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule, Router } from '@angular/router';
import { AuthService } from '../../services/auth';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './register.html',
  styleUrls: ['./register.css'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class Register {
  form = {
    firstName: '',
    lastName: '',
    email: '',
    loginId: '',
    password: '',
    confirmPassword: '',
    contactNumber: '',
  };
  error = '';
  success = '';
  loading = false;

  constructor(private authService: AuthService, private router: Router) {}

  register(): void {
    this.error = '';
    this.success = '';

    if (!this.validate()) return;

    this.loading = true;
    this.authService.register(this.form).subscribe({
      next: () => {
        this.loading = false;
        this.success = 'Registration successful! Redirecting to login...';
        setTimeout(() => this.router.navigate(['/login']), 2000);
      },
      error: (err) => {
        this.loading = false;
        this.error = err.error?.message || 'Registration failed';
      }
    });
  }

  validate(): boolean {
    if (!this.form.firstName || !this.form.lastName || !this.form.email || !this.form.loginId || !this.form.password || !this.form.contactNumber) {
      this.error = 'All fields are required';
      return false;
    }
    if (this.form.password.length < 6) {
      this.error = 'Password must be at least 6 characters';
      return false;
    }
    if (this.form.password !== this.form.confirmPassword) {
      this.error = 'Passwords do not match';
      return false;
    }
    return true;
  }
}
