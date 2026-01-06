import { Component, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { HttpClient, HttpHeaders } from '@angular/common/http';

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

    if (this.form.newPassword !== this.form.confirmPassword) {
      this.error = 'Passwords do not match';
      return;
    }

    if (this.form.newPassword.length < 6) {
      this.error = 'Password must be at least 6 characters';
      return;
    }

    this.loading = true;
    const headers = new HttpHeaders({
      Authorization: `Bearer ${localStorage.getItem('token') || ''}`
    });

    // Placeholder endpoint for change password - adjust as needed
    this.http.post(
      'http://localhost:5255/api/v1.0/moviebooking/change-password',
      { oldPassword: this.form.oldPassword, newPassword: this.form.newPassword },
      { headers }
    ).subscribe({
      next: () => {
        this.loading = false;
        this.success = 'Password changed successfully!';
        this.form = { oldPassword: '', newPassword: '', confirmPassword: '' };
      },
      error: (err) => {
        this.loading = false;
        this.error = err.error?.message || 'Failed to change password';
      }
    });
  }
}
