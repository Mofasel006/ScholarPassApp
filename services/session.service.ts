import apiClient from "@/lib/api-client";
import { StudySession } from "@/types";

export interface CreateSessionRequest {
  name: string;
  scheduledAt: string;
  duration: number; // minutes
  topics: string[];
  participantIds: number[];
  transcriptEnabled?: boolean;
}

export interface SessionListParams {
  status?: "scheduled" | "active" | "completed" | "cancelled";
  page?: number;
  limit?: number;
}

export interface LiveKitToken {
  token: string;
  roomName: string;
}

export interface SessionTranscript {
  id: number;
  sessionId: number;
  content: string;
  timestamp: string;
  speakerId?: number;
}

/**
 * Session Service
 * Handles study session operations
 */
class SessionService {
  /**
   * Create study session
   * POST /api/sessions/create
   */
  async create(data: CreateSessionRequest): Promise<StudySession> {
    return await apiClient.post<StudySession>("/api/sessions/create", data);
  }

  /**
   * List user sessions
   * GET /api/sessions
   */
  async list(params?: SessionListParams): Promise<StudySession[]> {
    const queryParams = new URLSearchParams();
    if (params?.status) queryParams.append("status", params.status);
    if (params?.page) queryParams.append("page", params.page.toString());
    if (params?.limit) queryParams.append("limit", params.limit.toString());

    const query = queryParams.toString();
    return await apiClient.get<StudySession[]>(
      `/api/sessions${query ? `?${query}` : ""}`
    );
  }

  /**
   * Get session details
   * GET /api/sessions/:id
   */
  async getById(sessionId: number): Promise<StudySession> {
    return await apiClient.get<StudySession>(`/api/sessions/${sessionId}`);
  }

  /**
   * Join session
   * POST /api/sessions/:id/join
   */
  async join(sessionId: number): Promise<{ session: StudySession }> {
    return await apiClient.post<{ session: StudySession }>(
      `/api/sessions/${sessionId}/join`
    );
  }

  /**
   * End session
   * POST /api/sessions/:id/end
   */
  async end(sessionId: number): Promise<{
    session: StudySession;
    summary: string;
  }> {
    return await apiClient.post(`/api/sessions/${sessionId}/end`);
  }

  /**
   * Get session transcript
   * GET /api/sessions/:id/transcript
   */
  async getTranscript(sessionId: number): Promise<SessionTranscript[]> {
    return await apiClient.get<SessionTranscript[]>(
      `/api/sessions/${sessionId}/transcript`
    );
  }

  /**
   * Get LiveKit access token
   * GET /api/sessions/:id/livekit-token
   */
  async getLiveKitToken(sessionId: number): Promise<LiveKitToken> {
    return await apiClient.get<LiveKitToken>(
      `/api/sessions/${sessionId}/livekit-token`
    );
  }
}

export const sessionService = new SessionService();
export default sessionService;
