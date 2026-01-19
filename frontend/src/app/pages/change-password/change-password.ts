import { Component, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { HttpClient, HttpHeaders, HttpErrorResponse } from '@angular/common/http';

@Component({
  selector: 'app-change-password',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './change-password.html',
  styleUrls: ['./change-password.css'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ChangePassword {
  form = { oldPassword: '', newPassword: '', confirmPassword: '' };
  error = '';
  success = '';
  loading = false;

  constructor(private http: HttpClient) {}

  change(): void {
    this.error = '';
    this.success = '';

    // Validate input
    if (!this.form.oldPassword.trim() || !this.form.newPassword.trim()) {
      this.error = 'All password fields are required';
      return;
    }

    if (this.form.newPassword !== this.form.confirmPassword) {
      this.error = 'New passwords do not match';
      return;
    }

    if (this.form.newPassword.length < 6) {
      this.error = 'Password must be at least 6 characters';
      return;
    }

    if (this.form.oldPassword === this.form.newPassword) {
      this.error = 'New password must be different from old password';
      return;
    }

    this.loading = true;
    const headers = new HttpHeaders({
      Authorization: `Bearer ${localStorage.getItem('token') || ''}`
    });

    // Call backend endpoint for change password
    this.http.post(
      'http://localhost:5255/api/v1.0/moviebooking/change-password',
      { oldPassword: this.form.oldPassword, newPassword: this.form.newPassword },
      { headers }
    ).subscribe({
      next: () => {
        this.loading = false;
        this.success = 'Password changed successfully!';
        this.form = { oldPassword: '', newPassword: '', confirmPassword: '' };
        setTimeout(() => this.success = '', 5000);
      },
      error: (err: HttpErrorResponse) => {
        this.loading = false;
        this.error = err.error?.message || 'Failed to change password. Please try again.';
      }
    });
  }
}
