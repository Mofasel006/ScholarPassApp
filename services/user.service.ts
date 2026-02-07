import apiClient from "@/lib/api-client";
import { User } from "@/types";

export interface UpdateUserRequest {
  username?: string;
  email?: string;
  firstName?: string;
  lastName?: string;
}

export interface AddTagRequest {
  tag: string;
}

/**
 * User Service
 * Handles user profile operations
 */
class UserService {
  /**
   * Get current user profile
   * GET /api/users/me
   */
  async getProfile(): Promise<User> {
    return await apiClient.get<User>("/api/users/me");
  }

  /**
   * Update user profile
   * PATCH /api/users/me
   */
  async updateProfile(data: UpdateUserRequest): Promise<User> {
    return await apiClient.patch<User>("/api/users/me", data);
  }

  /**
   * Upload user avatar
   * POST /api/users/me/avatar
   */
  async uploadAvatar(file: File): Promise<{ avatarUrl: string }> {
    return await apiClient.upload<{ avatarUrl: string }>(
      "/api/users/me/avatar",
      file,
      "avatar"
    );
  }

  /**
   * Add skill/interest tag
   * POST /api/users/me/tags
   */
  async addTag(data: AddTagRequest): Promise<{ tags: string[] }> {
    return await apiClient.post<{ tags: string[] }>(
      "/api/users/me/tags",
      data
    );
  }
}

export const userService = new UserService();
export default userService;
