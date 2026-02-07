import apiClient from "@/lib/api-client";
import { Assessment, AssessmentQuestion } from "@/types";

export interface StartAssessmentRequest {
  subject: string;
  topic: string;
  learningGoal?: string;
}

export interface AnswerRequest {
  questionId: number;
  answer: string;
}

export interface AssessmentResult {
  assessment: Assessment;
  score: number;
  totalQuestions: number;
  correctAnswers: number;
  skillGaps: string[];
  recommendations: string[];
}

/**
 * Assessment Service
 * Handles skill assessment operations
 */
class AssessmentService {
  /**
   * List user assessments
   * GET /api/assessments
   */
  async list(): Promise<Assessment[]> {
    return await apiClient.get<Assessment[]>("/api/assessments");
  }

  /**
   * Get assessment details
   * GET /api/assessments/:id
   */
  async getById(id: number): Promise<Assessment> {
    return await apiClient.get<Assessment>(`/api/assessments/${id}`);
  }

  /**
   * Start new assessment
   * POST /api/assessments/start
   */
  async start(data: StartAssessmentRequest): Promise<{
    assessment: Assessment;
    firstQuestion: AssessmentQuestion;
  }> {
    return await apiClient.post("/api/assessments/start", data);
  }

  /**
   * Submit answer to assessment question
   * POST /api/assessments/:id/answer
   */
  async submitAnswer(
    assessmentId: number,
    data: AnswerRequest
  ): Promise<{
    correct: boolean;
    nextQuestion?: AssessmentQuestion;
    completed: boolean;
  }> {
    return await apiClient.post(
      `/api/assessments/${assessmentId}/answer`,
      data
    );
  }

  /**
   * Complete assessment
   * POST /api/assessments/:id/complete
   */
  async complete(assessmentId: number): Promise<AssessmentResult> {
    return await apiClient.post(`/api/assessments/${assessmentId}/complete`);
  }
}

export const assessmentService = new AssessmentService();
export default assessmentService;
