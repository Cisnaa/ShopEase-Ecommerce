import apiClient from "./apiClient";
import type { ApiResponse, AuthUser } from "../types/auth";

export async function login(email: string, password: string) {
  const response = await apiClient.post<ApiResponse<AuthUser>>("/Auth/login", {
    email,
    password,
  });

  return response.data;
}

export async function register(name: string, email: string, password: string) {
  const response = await apiClient.post<ApiResponse<AuthUser>>("/Auth/register", {
    name,
    email,
    password,
  });

  return response.data;
}

export async function forgotPassword(email: string) {
  const response = await apiClient.post("/Auth/forgot-password", {
    email,
  });

  return response.data;
}

export async function resetPassword(
  email: string,
  token: string,
  newPassword: string
) {
  const response = await apiClient.post("/Auth/reset-password", {
    email,
    token,
    newPassword,
  });

  return response.data;
}