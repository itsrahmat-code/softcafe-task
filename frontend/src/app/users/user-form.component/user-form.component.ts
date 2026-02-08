import { ChangeDetectorRef, Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { UserService } from '../../services/user.service';
import { User } from '../../models/user';

@Component({
  selector: 'app-user-form',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="form-wrapper">
      <div class="form-card">
        <h2 class="form-title">{{ isEdit ? 'Edit User' : 'Create User' }}</h2>

        <form (ngSubmit)="save()" class="user-form">
          <div class="form-group">
            <label>Username</label>
            <input
              type="text"
              placeholder="Enter username"
              [(ngModel)]="user.username"
              name="username"
              required
            />
          </div>

          <div class="form-group">
            <label>Email</label>
            <input
              type="email"
              placeholder="Enter email"
              [(ngModel)]="user.email"
              name="email"
              required
            />
          </div>

          <div class="form-group" *ngIf="!isEdit">
            <label>Password</label>
            <input
              type="password"
              placeholder="Enter password"
              [(ngModel)]="user.password"
              name="password"
              required
            />
          </div>

          <div class="form-group">
            <label>Status</label>
            <select [(ngModel)]="user.status" name="status">
              <option value="ACTIVE">ACTIVE</option>
              <option value="INACTIVE">INACTIVE</option>
            </select>
          </div>

          <div class="form-actions">
            <button type="submit" class="btn btn-primary">
              {{ isEdit ? 'Update' : 'Create' }}
            </button>
            <button type="button" class="btn btn-secondary" (click)="cancel()">
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  `,
  styles: [`
    .form-wrapper {
      display: flex;
      justify-content: center;
      align-items: center;
      min-height: 80vh;
      background-color: #f5f7fa;
      padding: 20px;
    }

    .form-card {
      background: #ffffff;
      padding: 30px;
      border-radius: 10px;
      box-shadow: 0 8px 20px rgba(0,0,0,0.1);
      width: 100%;
      max-width: 400px;
    }

    .form-title {
      text-align: center;
      margin-bottom: 25px;
      color: #333;
      font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
    }

    .user-form .form-group {
      margin-bottom: 20px;
      display: flex;
      flex-direction: column;
    }

    .user-form label {
      margin-bottom: 5px;
      font-weight: 500;
      color: #555;
    }

    .user-form input,
    .user-form select {
      padding: 10px 12px;
      font-size: 14px;
      border: 1px solid #ccc;
      border-radius: 6px;
      outline: none;
      transition: border-color 0.2s;
    }

    .user-form input:focus,
    .user-form select:focus {
      border-color: #4f46e5;
    }

    .form-actions {
      display: flex;
      justify-content: space-between;
      margin-top: 10px;
    }

    .btn {
      padding: 10px 20px;
      font-size: 14px;
      border: none;
      border-radius: 6px;
      cursor: pointer;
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

    .btn-secondary {
      background-color: #e5e7eb;
      color: #333;
    }

    .btn-secondary:hover {
      background-color: #d1d5db;
      transform: translateY(-1px);
    }

    @media (max-width: 480px) {
      .form-card {
        padding: 20px;
      }

      .form-actions {
        flex-direction: column;
      }

      .form-actions button {
        width: 100%;
        margin-bottom: 10px;
      }
    }
  `]
})
export class UserFormComponent implements OnInit {
  private userService = inject(UserService);
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private cdr = inject(ChangeDetectorRef);

  isEdit = false;

  user: User = {
    username: '',
    email: '',
    status: 'ACTIVE'
  };

  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.isEdit = true;
      this.userService.getById(+id).subscribe(user => {
        this.user = user;
        this.cdr.markForCheck();
      });
    }
  }

  save() {
    if (this.isEdit && this.user.id) {
      this.userService.update(this.user.id, this.user).subscribe(() => {
        this.router.navigate(['/users']);
      });
    } else {
      this.userService.create(this.user).subscribe(() => {
        this.router.navigate(['/users']);
      });
    }
  }

  cancel() {
    this.router.navigate(['/users']);
  }
}
