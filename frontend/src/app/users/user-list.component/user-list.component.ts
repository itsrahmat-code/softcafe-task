import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { UserService } from '../../services/user.service';
import { User } from '../../models/user';

@Component({
  selector: 'app-user-list',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <div class="list-wrapper">
      <div class="list-header">
        <h2>User Management</h2>
        <button class="btn btn-primary" [routerLink]="['/users/new']">
          Add New User
        </button>
      </div>

      <table class="user-table">
        <thead>
          <tr>
            <th>Username</th>
            <th>Email</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          <tr *ngFor="let user of users()">
            <td>{{ user.username }}</td>
            <td>{{ user.email }}</td>
            <td>
              <span 
                class="status-badge" 
                [class.active]="user.status === 'ACTIVE'" 
                [class.inactive]="user.status === 'INACTIVE'">
                {{ user.status }}
              </span>
            </td>
            <td>
              <button class="btn btn-edit" (click)="editUser(user.id!)">Edit</button>
              <button class="btn btn-danger" (click)="deleteUser(user.id!)">Delete</button>
            </td>
          </tr>
        </tbody>
      </table>

      <p *ngIf="users().length === 0" class="no-data">No users found.</p>
    </div>
  `,
  styles: [`
    .list-wrapper {
      max-width: 900px;
      margin: 40px auto;
      padding: 20px;
      background: #fff;
      border-radius: 12px;
      box-shadow: 0 8px 20px rgba(0,0,0,0.08);
    }

    .list-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 20px;
    }

    .list-header h2 {
      margin: 0;
      color: #333;
      font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
    }

    .btn {
      padding: 8px 16px;
      font-size: 14px;
      border-radius: 6px;
      cursor: pointer;
      border: none;
      transition: 0.2s;
    }

    .btn-primary {
      background-color: #4f46e5;
      color: #fff;
    }
    .btn-primary:hover { background-color: #3730a3; }

    .btn-edit {
      background-color: #3b82f6;
      color: white;
      margin-right: 8px;
    }
    .btn-edit:hover { background-color: #2563eb; }

    .btn-danger {
      background-color: #ef4444;
      color: white;
    }
    .btn-danger:hover { background-color: #b91c1c; }

    .user-table {
      width: 100%;
      border-collapse: collapse;
    }

    .user-table th,
    .user-table td {
      text-align: left;
      padding: 12px 15px;
      border-bottom: 1px solid #e5e7eb;
    }

    .user-table th {
      background-color: #f3f4f6;
      color: #111827;
      font-weight: 600;
    }

    .status-badge {
      padding: 4px 10px;
      border-radius: 12px;
      font-size: 12px;
      font-weight: 500;
      color: white;
      text-align: center;
      display: inline-block;
    }

    .status-badge.active { background-color: #10b981; }
    .status-badge.inactive { background-color: #f59e0b; }

    .no-data {
      text-align: center;
      margin-top: 20px;
      color: #6b7280;
    }

    @media (max-width: 600px) {
      .list-header {
        flex-direction: column;
        gap: 10px;
        text-align: center;
      }

      .user-table th, .user-table td {
        padding: 10px 8px;
      }

      .btn-edit, .btn-danger {
        margin: 4px 2px;
      }
    }
  `]
})
export class UserListComponent implements OnInit {
  private userService = inject(UserService);
  private router = inject(Router);

  users = signal<User[]>([]);

  ngOnInit() {
    this.loadUsers();
  }

  loadUsers() {
    this.userService.getAll().subscribe(users => {
      this.users.set(users);
    });
  }

  deleteUser(id: number) {
    if (confirm('Are you sure you want to delete this user?')) {
      this.userService.delete(id).subscribe(() => {
        this.loadUsers();
      });
    }
  }

  editUser(id: number) {
    this.router.navigate(['/users/edit', id]);
  }
}
