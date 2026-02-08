import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="login-wrapper">
      <div class="login-card">
        <h2 class="login-title">Login</h2>

        <form (ngSubmit)="login()" class="login-form">
          <div class="form-group">
            <label>Username</label>
            <input
              type="text"
              placeholder="Enter your username"
              [(ngModel)]="username"
              name="username"
              required
            />
          </div>

          <div class="form-group">
            <label>Password</label>
            <input
              type="password"
              placeholder="Enter your password"
              [(ngModel)]="password"
              name="password"
              required
            />
          </div>

          <button type="submit" class="btn btn-primary">Login</button>

          <p class="error" *ngIf="error">{{ error }}</p>
        </form>
      </div>
    </div>
  `,
  styles: [`
    .login-wrapper {
      display: flex;
      justify-content: center;
      align-items: center;
      min-height: 100vh;
      background-color: #f5f7fa;
      padding: 20px;
    }

    .login-card {
      background-color: #ffffff;
      padding: 35px 30px;
      border-radius: 12px;
      box-shadow: 0 10px 25px rgba(0,0,0,0.1);
      width: 100%;
      max-width: 400px;
      text-align: center;
    }

    .login-title {
      margin-bottom: 25px;
      color: #333;
      font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
    }

    .login-form .form-group {
      margin-bottom: 20px;
      text-align: left;
    }

    .login-form label {
      display: block;
      margin-bottom: 6px;
      font-weight: 500;
      color: #555;
    }

    .login-form input {
      width: 100%;
      padding: 10px 12px;
      font-size: 14px;
      border: 1px solid #ccc;
      border-radius: 6px;
      outline: none;
      transition: border-color 0.2s;
    }

    .login-form input:focus {
      border-color: #4f46e5;
    }

    .btn {
      width: 100%;
      padding: 12px;
      border: none;
      border-radius: 6px;
      cursor: pointer;
      font-size: 16px;
      font-weight: 500;
      transition: background 0.2s, transform 0.1s;
    }

    .btn-primary {
      background-color: #4f46e5;
      color: white;
    }
    .btn-primary:hover {
      background-color: #3730a3;
      transform: translateY(-1px);
    }

    .error {
      color: #ef4444;
      margin-top: 12px;
      font-size: 14px;
    }

    @media (max-width: 480px) {
      .login-card {
        padding: 25px 20px;
      }

      .btn {
        font-size: 14px;
        padding: 10px;
      }
    }
  `]
})
export class LoginComponent {
  private authService = inject(AuthService);
  private router = inject(Router);

  username = '';
  password = '';
  error = '';

  login() {
    this.error = ''; // reset previous error
    this.authService.login(this.username, this.password).subscribe({
      next: res => {
        this.authService.saveToken(res.token);
        this.router.navigate(['/users']);
      },
      error: () => {
        this.error = 'Invalid username or password';
      }
    });
  }
}
