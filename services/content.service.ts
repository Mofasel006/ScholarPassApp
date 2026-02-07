import apiClient from "@/lib/api-client";
import { Content, ContentProgress, PaginatedResponse } from "@/types";

export interface SearchContentParams {
  q?: string;
  page?: number;
  limit?: number;
  topic?: string;
}

export interface UpdateProgressRequest {
  watchedSeconds: number;
  totalSeconds: number;
  completed: boolean;
}

export interface VideoMetadata {
  videoId: string;
  title: string;
  description: string;
  thumbnailUrl: string;
  duration: number;
  channelName: string;
}

export interface PlaylistVideo {
  id: number;
  title: string;
  videoId: string;
  duration: number;
  thumbnailUrl: string;
  order: number;
}

/**
 * Content Service
 * Handles educational content operations
 */
class ContentService {
  /**
   * Search educational content
   * GET /api/content/search
   */
  async search(params: SearchContentParams): Promise<PaginatedResponse<Content>> {
    const queryParams = new URLSearchParams();
    if (params.q) queryParams.append("q", params.q);
    if (params.page) queryParams.append("page", params.page.toString());
    if (params.limit) queryParams.append("limit", params.limit.toString());
    if (params.topic) queryParams.append("topic", params.topic);

    return await apiClient.get<PaginatedResponse<Content>>(
      `/api/content/search?${queryParams.toString()}`
    );
  }

  /**
   * Get content recommendations
   * GET /api/content/recommendations
   */
  async getRecommendations(): Promise<Content[]> {
    return await apiClient.get<Content[]>("/api/content/recommendations");
  }

  /**
   * Get user content progress
   * GET /api/content/progress
   */
  async getProgress(): Promise<ContentProgress[]> {
    return await apiClient.get<ContentProgress[]>("/api/content/progress");
  }

  /**
   * Get topic suggestions
   * GET /api/content/topics
   */
  async getTopics(): Promise<string[]> {
    return await apiClient.get<string[]>("/api/content/topics");
  }

  /**
   * Discover videos by topic
   * GET /api/content/discover-by-topic
   */
  async discoverByTopic(topic: string): Promise<Content[]> {
    return await apiClient.get<Content[]>(
      `/api/content/discover-by-topic?topic=${encodeURIComponent(topic)}`
    );
  }

  /**
   * Get course topics for user
   * GET /api/content/course-topics
   */
  async getCourseTopics(): Promise<string[]> {
    return await apiClient.get<string[]>("/api/content/course-topics");
  }

  /**
   * Get video metadata
   * GET /api/content/video-metadata
   */
  async getVideoMetadata(videoId: string): Promise<VideoMetadata> {
    return await apiClient.get<VideoMetadata>(
      `/api/content/video-metadata?videoId=${videoId}`
    );
  }

  /**
   * Get playlist videos
   * GET /api/content/playlist-videos
   */
  async getPlaylistVideos(playlistId: string): Promise<PlaylistVideo[]> {
    return await apiClient.get<PlaylistVideo[]>(
      `/api/content/playlist-videos?playlistId=${playlistId}`
    );
  }

  /**
   * Generate content for roadmap
   * POST /api/content/generate-for-roadmap/:roadmapId
   */
  async generateForRoadmap(roadmapId: number): Promise<Content[]> {
    return await apiClient.post<Content[]>(
      `/api/content/generate-for-roadmap/${roadmapId}`
    );
  }

  /**
   * Get content details
   * GET /api/content/:id
   */
  async getById(contentId: number): Promise<Content> {
    return await apiClient.get<Content>(`/api/content/${contentId}`);
  }

  /**
   * Update watch progress
   * POST /api/content/:id/progress
   */
  async updateProgress(
    contentId: number,
    data: UpdateProgressRequest
  ): Promise<ContentProgress> {
    return await apiClient.post<ContentProgress>(
      `/api/content/${contentId}/progress`,
      data
    );
  }
}

export const contentService = new ContentService();
export default contentService;
