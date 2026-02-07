"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { LiveKitRoom, VideoConference } from "@livekit/components-react";
import "@livekit/components-styles";
import { ProtectedRoute } from "@/components/auth";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { ArrowLeft, Loader2, Video, AlertCircle } from "lucide-react";
import { sessionService } from "@/services";
import { StudySession } from "@/types";
import { useToast } from "@/hooks/use-toast";

const LIVEKIT_URL = process.env.NEXT_PUBLIC_LIVEKIT_URL;

export default function SessionRoomPage({
  params,
}: {
  params: { id: string };
}) {
  const router = useRouter();
  const { error } = useToast();
  const [session, setSession] = useState<StudySession | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [roomError, setRoomError] = useState<string | null>(null);

  useEffect(() => {
    async function loadSessionAndToken() {
      try {
        const [sessionData, tokenData] = await Promise.all([
          sessionService.getById(Number(params.id)),
          sessionService.getLiveKitToken(Number(params.id)),
        ]);
        setSession(sessionData);
        setToken(tokenData.token);
      } catch (err: unknown) {
        const message =
          err instanceof Error ? err.message : "Failed to join session";
        error("Cannot join room", message);
        setRoomError(message);
      } finally {
        setLoading(false);
      }
    }

    loadSessionAndToken();
  }, [params.id, error]);

  const handleDisconnected = () => {
    router.push("/sessions");
  };

  const handleError = (err: Error) => {
    error("Room error", err.message);
  };

  if (loading) {
    return (
      <ProtectedRoute>
        <div className="min-h-screen flex flex-col items-center justify-center p-4 bg-background">
          <Card className="w-full max-w-md">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Loader2 className="h-5 w-5 animate-spin" />
                Joining session...
              </CardTitle>
              <CardDescription>
                Connecting to the video room
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Skeleton className="h-48 w-full rounded-lg" />
            </CardContent>
          </Card>
        </div>
      </ProtectedRoute>
    );
  }

  if (roomError || !token) {
    return (
      <ProtectedRoute>
        <div className="min-h-screen flex flex-col items-center justify-center p-4 bg-background">
          <Card className="w-full max-w-md">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-destructive">
                <AlertCircle className="h-5 w-5" />
                Unable to join
              </CardTitle>
              <CardDescription>
                {roomError || "Missing room token. The session may have ended."}
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Button onClick={() => router.push("/sessions")}>
                <ArrowLeft className="mr-2 h-4 w-4" />
                Back to Sessions
              </Button>
            </CardContent>
          </Card>
        </div>
      </ProtectedRoute>
    );
  }

  if (!LIVEKIT_URL) {
    return (
      <ProtectedRoute>
        <div className="min-h-screen flex flex-col items-center justify-center p-4 bg-background">
          <Card className="w-full max-w-md">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Video className="h-5 w-5" />
                LiveKit not configured
              </CardTitle>
              <CardDescription>
                Set NEXT_PUBLIC_LIVEKIT_URL in your environment to use the
                video room. Session &quot;{session?.name}&quot; is ready;
                connect your LiveKit server to enable video.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Button onClick={() => router.push("/sessions")}>
                <ArrowLeft className="mr-2 h-4 w-4" />
                Back to Sessions
              </Button>
            </CardContent>
          </Card>
        </div>
      </ProtectedRoute>
    );
  }

  return (
    <ProtectedRoute>
      <div className="h-screen w-full flex flex-col bg-background">
        <header className="flex items-center justify-between p-3 border-b border-border bg-card shrink-0">
          <div className="flex items-center gap-2">
            <Video className="h-5 w-5 text-primary" />
            <span className="font-semibold">{session?.name || "Study Session"}</span>
          </div>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => router.push("/sessions")}
          >
            <ArrowLeft className="mr-2 h-4 w-4" />
            Leave
          </Button>
        </header>
        <main className="flex-1 min-h-0">
          <LiveKitRoom
            token={token}
            serverUrl={LIVEKIT_URL}
            connect={true}
            audio={true}
            video={true}
            onDisconnected={handleDisconnected}
            onError={handleError}
            className="h-full"
          >
            <VideoConference />
          </LiveKitRoom>
        </main>
      </div>
    </ProtectedRoute>
  );
}
