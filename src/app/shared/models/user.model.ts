
export interface RegisterRequest  {
  email: string;
  password: string;
  name: string;
  avatar?: string;
}
export interface User {
  id: number;
  email: string;
  password: string;
  name: string;
  role: 'customer' | 'admin';
  avatar: string;
}
