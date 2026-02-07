import apiClient from "@/lib/api-client";
import { StudyBuddy, BuddyRequest } from "@/types";

export interface FindMatchParams {
  roadmapId?: number;
  limit?: number;
}

export interface SendRequestData {
  receiverId: number;
  message?: string;
}

export interface BuddyAssignment {
  id: number;
  buddyId: number;
  status: "active" | "paused" | "ended";
  createdAt: string;
  buddy: StudyBuddy;
}

export interface UpdateAssignmentRequest {
  status: "active" | "paused" | "ended";
}

/**
 * Study Buddy Service
 * Handles study buddy matching and management
 */
class BuddyService {
  /**
   * Find compatible study buddies
   * GET /api/study-buddies/find-match
   */
  async findMatches(params?: FindMatchParams): Promise<StudyBuddy[]> {
    const queryParams = new URLSearchParams();
    if (params?.roadmapId)
      queryParams.append("roadmapId", params.roadmapId.toString());
    if (params?.limit) queryParams.append("limit", params.limit.toString());

    const query = queryParams.toString();
    return await apiClient.get<StudyBuddy[]>(
      `/api/study-buddies/find-match${query ? `?${query}` : ""}`
    );
  }

  /**
   * Send buddy request
   * POST /api/study-buddies/request
   */
  async sendRequest(data: SendRequestData): Promise<BuddyRequest> {
    return await apiClient.post<BuddyRequest>(
      "/api/study-buddies/request",
      data
    );
  }

  /**
   * Get connected study buddies
   * GET /api/study-buddies/my-buddies
   */
  async getMyBuddies(): Promise<StudyBuddy[]> {
    return await apiClient.get<StudyBuddy[]>("/api/study-buddies/my-buddies");
  }

  /**
   * Get pending requests
   * GET /api/study-buddies/pending
   */
  async getPendingRequests(): Promise<BuddyRequest[]> {
    return await apiClient.get<BuddyRequest[]>(
      "/api/study-buddies/pending"
    );
  }

  /**
   * Accept buddy request
   * POST /api/study-buddies/:matchId/accept
   */
  async acceptRequest(matchId: number): Promise<{ buddy: StudyBuddy }> {
    return await apiClient.post<{ buddy: StudyBuddy }>(
      `/api/study-buddies/${matchId}/accept`
    );
  }

  /**
   * Reject buddy request
   * POST /api/study-buddies/:matchId/reject
   */
  async rejectRequest(matchId: number): Promise<void> {
    return await apiClient.post(`/api/study-buddies/${matchId}/reject`);
  }

  /**
   * List buddy assignments
   * GET /api/study-buddies/assignments
   */
  async getAssignments(): Promise<BuddyAssignment[]> {
    return await apiClient.get<BuddyAssignment[]>(
      "/api/study-buddies/assignments"
    );
  }

  /**
   * Update buddy assignment
   * PATCH /api/study-buddies/assignments/:assignmentId
   */
  async updateAssignment(
    assignmentId: number,
    data: UpdateAssignmentRequest
  ): Promise<BuddyAssignment> {
    return await apiClient.patch<BuddyAssignment>(
      `/api/study-buddies/assignments/${assignmentId}`,
      data
    );
  }

  /**
   * End buddy assignment
   * DELETE /api/study-buddies/assignments/:assignmentId
   */
  async endAssignment(assignmentId: number): Promise<void> {
    return await apiClient.delete(
      `/api/study-buddies/assignments/${assignmentId}`
    );
  }
}

export const buddyService = new BuddyService();
export default buddyService;
