/**
 * API Services
 * Centralized exports for all API service modules
 */

export { authService } from "./auth.service";
export { userService } from "./user.service";
export { assessmentService } from "./assessment.service";
export { roadmapService } from "./roadmap.service";
export { contentService } from "./content.service";
export { buddyService } from "./buddy.service";
export { sessionService } from "./session.service";
export { analyticsService } from "./analytics.service";
export { aiService } from "./ai.service";

// Export types
export type { LoginRequest, RegisterRequest } from "./auth.service";
export type { UpdateUserRequest, AddTagRequest } from "./user.service";
export type {
  StartAssessmentRequest,
  AnswerRequest,
  AssessmentResult,
} from "./assessment.service";
export type {
  GenerateRoadmapRequest,
  UpdateModuleProgressRequest,
  UpdateRoadmapStatusRequest,
} from "./roadmap.service";
export type {
  SearchContentParams,
  UpdateProgressRequest,
  VideoMetadata,
  PlaylistVideo,
} from "./content.service";
export type {
  FindMatchParams,
  SendRequestData,
  BuddyAssignment,
  UpdateAssignmentRequest,
} from "./buddy.service";
export type {
  CreateSessionRequest,
  SessionListParams,
  LiveKitToken,
  SessionTranscript,
} from "./session.service";
export type {
  AttentionData,
  StudyTimeParams,
} from "./analytics.service";
export type {
  AskQuestionRequest,
  AskQuestionResponse,
  TranscribeRequest,
  TranscribeResponse,
} from "./ai.service";
