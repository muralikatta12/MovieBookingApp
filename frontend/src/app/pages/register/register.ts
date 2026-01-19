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
    // Check required fields
    if (!this.form.firstName.trim() || !this.form.lastName.trim() || !this.form.email.trim() || 
        !this.form.loginId.trim() || !this.form.password.trim() || !this.form.contactNumber.trim()) {
      this.error = 'All fields are required';
      return false;
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(this.form.email)) {
      this.error = 'Please enter a valid email address';
      return false;
    }

    // Validate login ID length
    if (this.form.loginId.length < 3) {
      this.error = 'Login ID must be at least 3 characters';
      return false;
    }

    // Validate password length
    if (this.form.password.length < 6) {
      this.error = 'Password must be at least 6 characters';
      return false;
    }

    // Check password match
    if (this.form.password !== this.form.confirmPassword) {
      this.error = 'Passwords do not match';
      return false;
    }

    // Validate contact number (basic check)
    if (this.form.contactNumber.length < 10) {
      this.error = 'Contact number must be at least 10 digits';
      return false;
    }

    return true;
  }
}
