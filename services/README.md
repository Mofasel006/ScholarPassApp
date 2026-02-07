# API Services

Comprehensive API service layer for the ScholarPass application. All services use the centralized `apiClient` with automatic token management and error handling.

## 📦 Services Overview

### **authService** (`auth.service.ts`)

Authentication and user management.

```tsx
import { authService } from "@/services";

// Login
const { user, tokens } = await authService.login({
  email: "user@example.com",
  password: "password123"
});

// Register
const response = await authService.register({
  username: "johndoe",
  email: "john@example.com",
  firstName: "John",
  lastName: "Doe",
  password: "SecurePass123!"
});

// Refresh token
await authService.refresh();

// Logout
await authService.logout();

// Get current user
const user = await authService.getCurrentUser();
```

**Endpoints:**
- `POST /api/auth/login` - Login with credentials
- `POST /api/auth/register` - Register new user
- `POST /api/auth/refresh` - Refresh access token
- `POST /api/auth/logout` - Logout user
- `GET /api/users/me` - Get current user

---

### **userService** (`user.service.ts`)

User profile management.

```tsx
import { userService } from "@/services";

// Get profile
const user = await userService.getProfile();

// Update profile
const updated = await userService.updateProfile({
  firstName: "Jane",
  lastName: "Smith"
});

// Upload avatar
const file = new File([...], "avatar.jpg");
const { avatarUrl } = await userService.uploadAvatar(file);

// Add skill tag
await userService.addTag({ tag: "React" });
```

**Endpoints:**
- `GET /api/users/me` - Get profile
- `PATCH /api/users/me` - Update profile
- `POST /api/users/me/avatar` - Upload avatar
- `POST /api/users/me/tags` - Add tag

---

### **assessmentService** (`assessment.service.ts`)

Skill assessment operations.

```tsx
import { assessmentService } from "@/services";

// List assessments
const assessments = await assessmentService.list();

// Get assessment by ID
const assessment = await assessmentService.getById(123);

// Start new assessment
const { assessment, firstQuestion } = await assessmentService.start({
  subject: "React",
  topic: "Hooks and State Management",
  learningGoal: "Master React fundamentals"
});

// Submit answer
const { correct, nextQuestion, completed } = await assessmentService.submitAnswer(
  assessmentId,
  { questionId: 1, answer: "option_a" }
);

// Complete assessment
const result = await assessmentService.complete(assessmentId);
```

**Endpoints:**
- `GET /api/assessments` - List assessments
- `GET /api/assessments/:id` - Get details
- `POST /api/assessments/start` - Start assessment
- `POST /api/assessments/:id/answer` - Submit answer
- `POST /api/assessments/:id/complete` - Complete

---

### **roadmapService** (`roadmap.service.ts`)

Learning roadmap management.

```tsx
import { roadmapService } from "@/services";

// List roadmaps
const roadmaps = await roadmapService.list();

// Get roadmap
const roadmap = await roadmapService.getById(123);

// Generate AI roadmap
const newRoadmap = await roadmapService.generate({
  learningGoal: "Become a full-stack developer",
  subject: "Web Development",
  hoursPerWeek: 10
});

// Update module progress
await roadmapService.updateModuleProgress(roadmapId, moduleId, {
  status: "completed"
});

// Update roadmap status
await roadmapService.updateStatus(roadmapId, {
  status: "completed"
});

// Delete roadmap
await roadmapService.delete(roadmapId);
```

**Endpoints:**
- `GET /api/roadmaps` - List roadmaps
- `GET /api/roadmaps/:id` - Get details
- `POST /api/roadmaps/generate` - Generate AI roadmap
- `PATCH /api/roadmaps/:id/modules/:moduleId` - Update module
- `PATCH /api/roadmaps/:id/status` - Update status
- `DELETE /api/roadmaps/:id` - Delete roadmap

---

### **contentService** (`content.service.ts`)

Educational content operations.

```tsx
import { contentService } from "@/services";

// Search content
const { data, pagination } = await contentService.search({
  q: "React hooks",
  page: 1,
  limit: 20,
  topic: "programming"
});

// Get recommendations
const recommended = await contentService.getRecommendations();

// Get progress
const progress = await contentService.getProgress();

// Get topics
const topics = await contentService.getTopics();

// Discover by topic
const videos = await contentService.discoverByTopic("JavaScript");

// Get video metadata
const metadata = await contentService.getVideoMetadata("video_id");

// Get playlist videos
const playlist = await contentService.getPlaylistVideos("playlist_id");

// Generate content for roadmap
const generated = await contentService.generateForRoadmap(roadmapId);

// Get content by ID
const content = await contentService.getById(contentId);

// Update watch progress
await contentService.updateProgress(contentId, {
  watchedSeconds: 120,
  totalSeconds: 300,
  completed: false
});
```

**Endpoints:**
- `GET /api/content/search` - Search content
- `GET /api/content/recommendations` - Get recommendations
- `GET /api/content/progress` - Get progress
- `GET /api/content/topics` - Get topics
- `GET /api/content/discover-by-topic` - Discover by topic
- `GET /api/content/course-topics` - Get course topics
- `GET /api/content/video-metadata` - Get metadata
- `GET /api/content/playlist-videos` - Get playlist
- `POST /api/content/generate-for-roadmap/:id` - Generate
- `GET /api/content/:id` - Get details
- `POST /api/content/:id/progress` - Update progress

---

### **buddyService** (`buddy.service.ts`)

Study buddy matching and management.

```tsx
import { buddyService } from "@/services";

// Find matches
const matches = await buddyService.findMatches({
  roadmapId: 123,
  limit: 10
});

// Send request
await buddyService.sendRequest({
  receiverId: 456,
  message: "Let's study together!"
});

// Get my buddies
const buddies = await buddyService.getMyBuddies();

// Get pending requests
const pending = await buddyService.getPendingRequests();

// Accept request
const { buddy } = await buddyService.acceptRequest(matchId);

// Reject request
await buddyService.rejectRequest(matchId);

// Get assignments
const assignments = await buddyService.getAssignments();

// Update assignment
await buddyService.updateAssignment(assignmentId, {
  status: "paused"
});

// End assignment
await buddyService.endAssignment(assignmentId);
```

**Endpoints:**
- `GET /api/study-buddies/find-match` - Find matches
- `POST /api/study-buddies/request` - Send request
- `GET /api/study-buddies/my-buddies` - Get buddies
- `GET /api/study-buddies/pending` - Get pending
- `POST /api/study-buddies/:id/accept` - Accept
- `POST /api/study-buddies/:id/reject` - Reject
- `GET /api/study-buddies/assignments` - List assignments
- `PATCH /api/study-buddies/assignments/:id` - Update
- `DELETE /api/study-buddies/assignments/:id` - End

---

### **sessionService** (`session.service.ts`)

Study session management.

```tsx
import { sessionService } from "@/services";

// Create session
const session = await sessionService.create({
  name: "React Hooks Study Session",
  scheduledAt: "2026-02-08T14:00:00Z",
  duration: 60,
  topics: ["React", "Hooks"],
  participantIds: [123, 456],
  transcriptEnabled: true
});

// List sessions
const sessions = await sessionService.list({
  status: "scheduled",
  page: 1,
  limit: 20
});

// Get session
const session = await sessionService.getById(sessionId);

// Join session
await sessionService.join(sessionId);

// End session
const { session, summary } = await sessionService.end(sessionId);

// Get transcript
const transcript = await sessionService.getTranscript(sessionId);

// Get LiveKit token
const { token, roomName } = await sessionService.getLiveKitToken(sessionId);
```

**Endpoints:**
- `POST /api/sessions/create` - Create session
- `GET /api/sessions` - List sessions
- `GET /api/sessions/:id` - Get details
- `POST /api/sessions/:id/join` - Join session
- `POST /api/sessions/:id/end` - End session
- `GET /api/sessions/:id/transcript` - Get transcript
- `GET /api/sessions/:id/livekit-token` - Get token

---

### **analyticsService** (`analytics.service.ts`)

Learning analytics and progress tracking.

```tsx
import { analyticsService } from "@/services";

// Get progress overview
const progress = await analyticsService.getProgress();
// Returns: totalStudyHours, completedRoadmaps, activeRoadmaps, etc.

// Get study time stats
const stats = await analyticsService.getStudyTime({
  startDate: "2026-01-01",
  endDate: "2026-02-01",
  granularity: "day"
});

// Get attention tracking
const attention = await analyticsService.getAttentionTracking(sessionId);
```

**Endpoints:**
- `GET /api/analytics/progress` - Get progress
- `GET /api/analytics/study-time` - Get study time
- `GET /api/analytics/attention-tracking/:id` - Get attention

---

### **aiService** (`ai.service.ts`)

AI assistant features.

```tsx
import { aiService } from "@/services";

// Ask AI a question
const { answer, sources, confidence } = await aiService.ask({
  question: "What are React hooks?",
  context: "I'm learning React fundamentals",
  sessionId: 123
});

// Transcribe audio
const { text, language, duration } = await aiService.transcribe({
  audioUrl: "https://example.com/audio.mp3",
  language: "en"
});
```

**Endpoints:**
- `POST /api/ai-assistant/ask` - Ask question
- `POST /api/ai-assistant/transcribe` - Transcribe audio

---

## 🔧 API Client

All services use the centralized `apiClient` from `lib/api-client.ts`:

```tsx
import apiClient from "@/lib/api-client";

// GET request
const data = await apiClient.get<ResponseType>("/api/endpoint");

// POST request
const data = await apiClient.post<ResponseType>("/api/endpoint", body);

// PATCH request
const data = await apiClient.patch<ResponseType>("/api/endpoint", body);

// DELETE request
await apiClient.delete("/api/endpoint");

// Upload file
const data = await apiClient.upload<ResponseType>("/api/endpoint", file, "fieldName");
```

**Features:**
- ✅ Automatic token attachment (via cookies)
- ✅ Token refresh on 401
- ✅ Error handling
- ✅ TypeScript support
- ✅ Request/response interceptors

---

## 📖 Usage Patterns

### With React Components

```tsx
"use client";

import { useState, useEffect } from "react";
import { roadmapService } from "@/services";
import { Roadmap } from "@/types";

export function RoadmapList() {
  const [roadmaps, setRoadmaps] = useState<Roadmap[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      try {
        const data = await roadmapService.list();
        setRoadmaps(data);
      } catch (error) {
        console.error("Failed to load roadmaps", error);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, []);

  if (loading) return <div>Loading...</div>;

  return (
    <div>
      {roadmaps.map(roadmap => (
        <div key={roadmap.id}>{roadmap.title}</div>
      ))}
    </div>
  );
}
```

### With Toast Notifications

```tsx
import { useToast } from "@/hooks/use-toast";
import { roadmapService } from "@/services";

export function CreateRoadmap() {
  const { success, error } = useToast();

  const handleSubmit = async (values) => {
    try {
      const roadmap = await roadmapService.generate(values);
      success("Roadmap created!", `Your ${roadmap.subject} roadmap is ready`);
    } catch (err) {
      error("Failed to create roadmap", err.message);
    }
  };

  return <form onSubmit={handleSubmit}>...</form>;
}
```

### With Form Handlers

```tsx
import { useForm } from "react-hook-form";
import { authService } from "@/services";
import { useAuthStore } from "@/store/auth-store";

export function LoginForm() {
  const form = useForm();
  const { setUser } = useAuthStore();

  const onSubmit = async (values) => {
    const { user, tokens } = await authService.login(values);
    setUser(user);
    // Tokens are automatically stored in cookies
  };

  return <form onSubmit={form.handleSubmit(onSubmit)}>...</form>;
}
```

---

## 🎯 Best Practices

### 1. Error Handling

Always wrap service calls in try-catch:

```tsx
try {
  const data = await service.method();
  // Handle success
} catch (error) {
  // Handle error
  console.error(error);
}
```

### 2. Loading States

Show loading indicators during API calls:

```tsx
const [loading, setLoading] = useState(false);

const handleAction = async () => {
  setLoading(true);
  try {
    await service.method();
  } finally {
    setLoading(false);
  }
};
```

### 3. Type Safety

Always use TypeScript types:

```tsx
import { Roadmap } from "@/types";
import { roadmapService } from "@/services";

const roadmaps: Roadmap[] = await roadmapService.list();
```

### 4. Centralized Imports

Import from the barrel export:

```tsx
// ✅ Good
import { authService, userService } from "@/services";

// ❌ Avoid
import authService from "@/services/auth.service";
```

---

## 🚀 Testing Services

```tsx
// Mock the API client
jest.mock("@/lib/api-client");

describe("AuthService", () => {
  it("should login successfully", async () => {
    const mockResponse = { user: {...}, tokens: {...} };
    apiClient.post.mockResolvedValue(mockResponse);

    const result = await authService.login({
      email: "test@example.com",
      password: "password"
    });

    expect(result).toEqual(mockResponse);
    expect(apiClient.post).toHaveBeenCalledWith(
      "/api/auth/login",
      { email: "test@example.com", password: "password" }
    );
  });
});
```

---

## ✅ Service Checklist

| Service | Endpoints | Status |
|---------|-----------|--------|
| authService | 5 | ✅ Complete |
| userService | 4 | ✅ Complete |
| assessmentService | 5 | ✅ Complete |
| roadmapService | 6 | ✅ Complete |
| contentService | 11 | ✅ Complete |
| buddyService | 9 | ✅ Complete |
| sessionService | 7 | ✅ Complete |
| analyticsService | 3 | ✅ Complete |
| aiService | 2 | ✅ Complete |

**Total: 9 services, 52 endpoints** ✅

---

## 📚 Related Documentation

- [API Client](../lib/api-client.ts) - HTTP client configuration
- [Types](../types/index.ts) - TypeScript type definitions
- [PRD](../prd.pdf) - Complete API endpoint reference

---

**API Services Status**: ✅ Complete

All services are implemented and ready to integrate with the backend API!
