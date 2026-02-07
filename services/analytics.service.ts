import apiClient from "@/lib/api-client";
import { ProgressAnalytics, StudyTimeStats } from "@/types";

export interface AttentionData {
  timestamp: string;
  focusScore: number;
  lookingAway: boolean;
}

export interface StudyTimeParams {
  startDate?: string;
  endDate?: string;
  granularity?: "day" | "week" | "month";
}

/**
 * Analytics Service
 * Handles learning progress and analytics operations
 */
class AnalyticsService {
  /**
   * Get learning progress overview
   * GET /api/analytics/progress
   */
  async getProgress(): Promise<ProgressAnalytics> {
    return await apiClient.get<ProgressAnalytics>("/api/analytics/progress");
  }

  /**
   * Get study time statistics
   * GET /api/analytics/study-time
   */
  async getStudyTime(params?: StudyTimeParams): Promise<StudyTimeStats[]> {
    const queryParams = new URLSearchParams();
    if (params?.startDate) queryParams.append("startDate", params.startDate);
    if (params?.endDate) queryParams.append("endDate", params.endDate);
    if (params?.granularity)
      queryParams.append("granularity", params.granularity);

    const query = queryParams.toString();
    return await apiClient.get<StudyTimeStats[]>(
      `/api/analytics/study-time${query ? `?${query}` : ""}`
    );
  }

  /**
   * Get attention tracking data for session
   * GET /api/analytics/attention-tracking/:sessionId
   */
  async getAttentionTracking(sessionId: number): Promise<AttentionData[]> {
    return await apiClient.get<AttentionData[]>(
      `/api/analytics/attention-tracking/${sessionId}`
    );
  }
}

export const analyticsService = new AnalyticsService();
export default analyticsService;
