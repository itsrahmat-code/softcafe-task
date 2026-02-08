import { Routes } from '@angular/router';
import { LoginComponent } from './auth/login.component/login.component';
import { UserListComponent } from './users/user-list.component/user-list.component';
import { UserFormComponent } from './users/user-form.component/user-form.component';
import { authGuard } from './auth/auth.guard-guard';

export const routes: Routes = [
  { path: 'login', component: LoginComponent },

  {
    path: 'users',
    component: UserListComponent,
    canActivate: [authGuard]
  },
  {
    path: 'users/new',
    component: UserFormComponent,
    canActivate: [authGuard]
  },
  {
    path: 'users/edit/:id',
    component: UserFormComponent,
    canActivate: [authGuard]
  },

  { path: '', redirectTo: '/login', pathMatch: 'full' },
  { path: '**', redirectTo: '/login' }
];
