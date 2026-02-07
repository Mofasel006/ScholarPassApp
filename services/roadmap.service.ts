import apiClient from "@/lib/api-client";
import { Roadmap, RoadmapModule } from "@/types";

export interface GenerateRoadmapRequest {
  learningGoal: string;
  subject: string;
  hoursPerWeek: number;
}

export interface UpdateModuleProgressRequest {
  status: "not_started" | "in_progress" | "completed";
}

export interface UpdateRoadmapStatusRequest {
  status: "active" | "paused" | "completed" | "archived";
}

/**
 * Roadmap Service
 * Handles learning roadmap operations
 */
class RoadmapService {
  /**
   * List user roadmaps
   * GET /api/roadmaps
   */
  async list(): Promise<Roadmap[]> {
    return await apiClient.get<Roadmap[]>("/api/roadmaps");
  }

  /**
   * Get roadmap details
   * GET /api/roadmaps/:id
   */
  async getById(id: number): Promise<Roadmap> {
    return await apiClient.get<Roadmap>(`/api/roadmaps/${id}`);
  }

  /**
   * Generate AI-powered roadmap
   * POST /api/roadmaps/generate
   */
  async generate(data: GenerateRoadmapRequest): Promise<Roadmap> {
    return await apiClient.post<Roadmap>("/api/roadmaps/generate", data);
  }

  /**
   * Update module progress
   * PATCH /api/roadmaps/:id/modules/:moduleId
   */
  async updateModuleProgress(
    roadmapId: number,
    moduleId: number,
    data: UpdateModuleProgressRequest
  ): Promise<RoadmapModule> {
    return await apiClient.patch<RoadmapModule>(
      `/api/roadmaps/${roadmapId}/modules/${moduleId}`,
      data
    );
  }

  /**
   * Update roadmap status
   * PATCH /api/roadmaps/:id/status
   */
  async updateStatus(
    roadmapId: number,
    data: UpdateRoadmapStatusRequest
  ): Promise<Roadmap> {
    return await apiClient.patch<Roadmap>(
      `/api/roadmaps/${roadmapId}/status`,
      data
    );
  }

  /**
   * Delete roadmap
   * DELETE /api/roadmaps/:id
   */
  async delete(roadmapId: number): Promise<void> {
    return await apiClient.delete(`/api/roadmaps/${roadmapId}`);
  }
}

export const roadmapService = new RoadmapService();
export default roadmapService;
