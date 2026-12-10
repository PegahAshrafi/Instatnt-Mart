export interface User {
  id: string;
  name: string;
  email: string;
  phone?: string;
  avatar?: string;
  createdAt: string;
  updatedAt: string;
  addresses: any[];
  isAdmin: boolean;
}
export interface SignInRequest {
  email: string;
  password: string;
}
export interface SignInResponse {
  user: User;
  token: string;
}