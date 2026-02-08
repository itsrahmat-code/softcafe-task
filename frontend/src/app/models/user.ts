
export interface User {
  id?: number;
  username: string;
  email: string;
  password?: string;
  status: 'ACTIVE' | 'INACTIVE';
}

export interface LoginResponse {
  token: string;
}