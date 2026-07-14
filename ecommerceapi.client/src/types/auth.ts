export interface AuthUser {
  id: number;
  name: string;
  email: string;
  role: string;
  token: string;
}

export interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
}