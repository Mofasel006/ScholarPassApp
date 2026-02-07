import apiClient from "@/lib/api-client";
import { LoginResponse, User } from "@/types";

export interface LoginRequest {
  email: string;
  password: string;
}

export interface RegisterRequest {
  username: string;
  email: string;
  firstName: string;
  lastName: string;
  password: string;
}

/**
 * Authentication Service
 * Handles user authentication operations
 */
class AuthService {
  /**
   * Login user with credentials
   * POST /api/auth/login
   */
  async login(credentials: LoginRequest): Promise<LoginResponse> {
    return await apiClient.post<LoginResponse>("/api/auth/login", credentials);
  }

  /**
   * Register new user
   * POST /api/auth/register
   */
  async register(data: RegisterRequest): Promise<LoginResponse> {
    return await apiClient.post<LoginResponse>("/api/auth/register", data);
  }

  /**
   * Refresh access token
   * POST /api/auth/refresh
   */
  async refresh(): Promise<{ accessToken: string; expiresIn: number }> {
    return await apiClient.post("/api/auth/refresh");
  }

  /**
   * Logout user
   * POST /api/auth/logout
   */
  async logout(): Promise<void> {
    return await apiClient.post("/api/auth/logout");
  }

  /**
   * Get current authenticated user
   * GET /api/users/me
   */
  async getCurrentUser(): Promise<User> {
    return await apiClient.get<User>("/api/users/me");
  }
}

export const authService = new AuthService();
export default authService;
