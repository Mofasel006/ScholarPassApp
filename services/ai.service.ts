import apiClient from "@/lib/api-client";

export interface AskQuestionRequest {
  question: string;
  context?: string;
  sessionId?: number;
}

export interface AskQuestionResponse {
  answer: string;
  sources?: string[];
  confidence: number;
}

export interface TranscribeRequest {
  audioUrl: string;
  language?: string;
}

export interface TranscribeResponse {
  text: string;
  language: string;
  duration: number;
}

/**
 * AI Assistant Service
 * Handles AI-powered features and interactions
 */
class AIService {
  /**
   * Ask AI assistant a question
   * POST /api/ai-assistant/ask
   */
  async ask(data: AskQuestionRequest): Promise<AskQuestionResponse> {
    return await apiClient.post<AskQuestionResponse>(
      "/api/ai-assistant/ask",
      data
    );
  }

  /**
   * Transcribe audio to text
   * POST /api/ai-assistant/transcribe
   */
  async transcribe(data: TranscribeRequest): Promise<TranscribeResponse> {
    return await apiClient.post<TranscribeResponse>(
      "/api/ai-assistant/transcribe",
      data
    );
  }
}

export const aiService = new AIService();
export default aiService;
