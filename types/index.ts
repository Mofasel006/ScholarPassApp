/**
 * User related types
 */
export interface User {
  id: number;
  username: string;
  email: string;
  firstName: string;
  lastName: string;
  avatarUrl?: string;
  createdAt: string;
  role?: string;
}

export interface AuthTokens {
  accessToken: string;
  refreshToken: string;
  expiresIn: number;
}

export interface LoginResponse {
  user: User;
  tokens: AuthTokens;
}

/**
 * Assessment related types
 */
export interface Assessment {
  id: number;
  userId: number;
  subject: string;
  topic: string;
  learningGoal?: string;
  status: "in_progress" | "completed";
  score?: number;
  totalQuestions?: number;
  createdAt: string;
  completedAt?: string;
}

export interface AssessmentQuestion {
  id: number;
  questionText: string;
  options: string[];
  difficulty: "easy" | "medium" | "hard";
}

/**
 * Roadmap related types
 */
export interface Roadmap {
  id: number;
  userId: number;
  title: string;
  subject: string;
  learningGoal: string;
  hoursPerWeek: number;
  status: "active" | "paused" | "completed" | "archived";
  progress: number;
  estimatedWeeks?: number;
  modules: RoadmapModule[];
  createdAt: string;
  updatedAt: string;
}

export interface RoadmapModule {
  id: number;
  roadmapId: number;
  title: string;
  description: string;
  topics: string[];
  estimatedHours: number;
  order: number;
  status: "not_started" | "in_progress" | "completed";
}

/**
 * Content related types
 */
export interface Content {
  id: number;
  title: string;
  description: string;
  url: string;
  source: "youtube" | "mit_ocw" | "other";
  videoId?: string;
  duration?: number;
  thumbnailUrl?: string;
  channelName?: string;
  topics: string[];
  createdAt: string;
}

export interface ContentProgress {
  contentId: number;
  userId: number;
  watchedSeconds: number;
  totalSeconds: number;
  completed: boolean;
  lastWatchedAt: string;
}

/**
 * Study Buddy related types
 */
export interface StudyBuddy {
  id: number;
  userId: number;
  username: string;
  firstName: string;
  lastName: string;
  avatarUrl?: string;
  matchScore?: number;
  commonGoals?: string[];
  connectedAt: string;
}

export interface BuddyRequest {
  id: number;
  senderId: number;
  receiverId: number;
  status: "pending" | "accepted" | "rejected";
  sender: Partial<User>;
  receiver: Partial<User>;
  createdAt: string;
}

/**
 * Session related types
 */
export interface StudySession {
  id: number;
  name: string;
  hostId: number;
  scheduledAt: string;
  duration: number;
  status: "scheduled" | "active" | "completed" | "cancelled";
  topics: string[];
  participants: SessionParticipant[];
  liveKitRoomName?: string;
  transcriptEnabled: boolean;
  createdAt: string;
}

export interface SessionParticipant {
  userId: number;
  username: string;
  firstName: string;
  lastName: string;
  avatarUrl?: string;
  joinedAt?: string;
}

/**
 * Analytics related types
 */
export interface ProgressAnalytics {
  totalStudyHours: number;
  completedRoadmaps: number;
  activeRoadmaps: number;
  completedSessions: number;
  contentWatched: number;
  skillsImproved: number;
}

export interface StudyTimeStats {
  date: string;
  hours: number;
}

/**
 * API Response types
 */
export interface APIResponse<T> {
  success: boolean;
  data: T;
  message?: string;
}

export interface APIError {
  success: false;
  error: string;
  errors?: Array<{
    field: string;
    message: string;
  }>;
}

export interface PaginatedResponse<T> {
  data: T[];
  pagination: {
    page: number;
    limit: number;
    totalResults: number;
    totalPages: number;
  };
}
