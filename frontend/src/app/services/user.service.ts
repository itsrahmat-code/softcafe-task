import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { User } from '../models/user';


@Injectable({ providedIn: 'root' })
export class UserService {
  private http = inject(HttpClient);
  private apiUrl = 'http://localhost:8085/api/users';

  getAll() {
    return this.http.get<User[]>(this.apiUrl);
  }

  getById(id: number) {
    return this.http.get<User>(`${this.apiUrl}/${id}`);
  }

  create(user: User) {
    return this.http.post<User>(this.apiUrl, user);
  }

  update(id: number, user: User) {
    console.log(user);
    return this.http.put<User>(`${this.apiUrl}/${id}`, user);
  }

  delete(id: number) {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}
