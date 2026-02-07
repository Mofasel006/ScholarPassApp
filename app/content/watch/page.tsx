"use client";

import { useState, useEffect, useCallback } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { ProtectedRoute } from "@/components/auth";
import { DashboardLayout, PageHeader } from "@/components/layout";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Skeleton } from "@/components/ui/skeleton";
import { ArrowLeft } from "lucide-react";
import { contentService } from "@/services";
import { useToast } from "@/hooks/use-toast";
import { formatDuration } from "@/lib/utils";

export default function VideoWatchPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const videoId = searchParams.get("videoId");
  const contentId = searchParams.get("id");
  const { success, error } = useToast();

  const [metadata, setMetadata] = useState<{
    videoId: string;
    title: string;
    description: string;
    thumbnailUrl: string;
    duration: number;
    channelName: string;
  } | null>(null);
  const [watchedSeconds, setWatchedSeconds] = useState(0);
  const [loading, setLoading] = useState(true);
  const [savingProgress, setSavingProgress] = useState(false);

  useEffect(() => {
    const vid = videoId;
    if (!vid) {
      error("No video specified", "Select a video from the content library");
      router.push("/content");
      return;
    }

    async function loadMetadata(videoIdParam: string) {
      try {
        const data = await contentService.getVideoMetadata(videoIdParam);
        setMetadata(data);
      } catch (err: any) {
        error("Failed to load video", err.message);
        router.push("/content");
      } finally {
        setLoading(false);
      }
    }

    loadMetadata(vid);
  }, [videoId, error, router]);

  const saveProgress = useCallback(
    async (seconds: number, total: number, completed: boolean) => {
      if (!contentId) return;

      setSavingProgress(true);
      try {
        await contentService.updateProgress(Number(contentId), {
          watchedSeconds: seconds,
          totalSeconds: total,
          completed,
        });
      } catch (err: any) {
        console.warn("Failed to save progress", err);
      } finally {
        setSavingProgress(false);
      }
    },
    [contentId]
  );

  const progressPercent =
    metadata && metadata.duration > 0
      ? Math.min(100, (watchedSeconds / metadata.duration) * 100)
      : 0;

  if (!videoId) {
    return null;
  }

  return (
    <ProtectedRoute>
      <DashboardLayout>
        <PageHeader
          title="Watch"
          description={metadata?.title || "Loading..."}
          actions={
            <Button variant="outline" onClick={() => router.push("/content")}>
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Library
            </Button>
          }
        />

        <div className="grid gap-6 lg:grid-cols-3">
          {/* Video Player */}
          <div className="lg:col-span-2 space-y-4">
            <Card className="overflow-hidden">
              {loading ? (
                <Skeleton className="aspect-video w-full" />
              ) : (
                <div className="aspect-video bg-black">
                  <iframe
                    src={`https://www.youtube.com/embed/${videoId}?autoplay=0`}
                    title={metadata?.title || "Video"}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    className="w-full h-full"
                  />
                </div>
              )}
            </Card>

            {/* Progress Tracker */}
            {metadata && contentId && (
              <Card>
                <CardHeader>
                  <CardTitle className="text-base">
                    Your progress
                    {savingProgress && (
                      <span className="text-sm font-normal text-muted-foreground ml-2">
                        (saving...)
                      </span>
                    )}
                  </CardTitle>
                  <CardDescription>
                    Progress is saved automatically
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center gap-4 mb-2">
                    <span className="text-sm text-muted-foreground">
                      {formatDuration(watchedSeconds)} /{" "}
                      {formatDuration(metadata.duration)}
                    </span>
                    <span className="text-sm font-medium">
                      {Math.round(progressPercent)}%
                    </span>
                  </div>
                  <Progress value={progressPercent} className="h-2" />
                  <div className="flex gap-2 mt-4">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => {
                        const newSeconds = Math.max(
                          0,
                          watchedSeconds - 30
                        );
                        setWatchedSeconds(newSeconds);
                        saveProgress(
                          newSeconds,
                          metadata.duration,
                          false
                        );
                      }}
                    >
                      -30s
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => {
                        const newSeconds = Math.min(
                          metadata.duration,
                          watchedSeconds + 30
                        );
                        setWatchedSeconds(newSeconds);
                        saveProgress(
                          newSeconds,
                          metadata.duration,
                          newSeconds >= metadata.duration * 0.9
                        );
                      }}
                    >
                      +30s
                    </Button>
                    <Button
                      size="sm"
                      onClick={() => {
                        setWatchedSeconds(metadata.duration);
                        saveProgress(
                          metadata.duration,
                          metadata.duration,
                          true
                        );
                        success("Progress saved", "Marked as completed");
                      }}
                    >
                      Mark complete
                    </Button>
                  </div>
                </CardContent>
              </Card>
            )}
          </div>

          {/* Video Info Sidebar */}
          <div className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">
                  {loading ? (
                    <Skeleton className="h-6 w-full" />
                  ) : (
                    metadata?.title
                  )}
                </CardTitle>
                {metadata?.channelName && (
                  <CardDescription>
                    {metadata.channelName}
                  </CardDescription>
                )}
              </CardHeader>
              <CardContent>
                {loading ? (
                  <Skeleton className="h-24 w-full" />
                ) : metadata?.description ? (
                  <p className="text-sm text-muted-foreground line-clamp-6">
                    {metadata.description}
                  </p>
                ) : (
                  <p className="text-sm text-muted-foreground">
                    No description available.
                  </p>
                )}
                {metadata?.duration ? (
                  <p className="text-xs text-muted-foreground mt-2">
                    Duration: {formatDuration(metadata.duration)}
                  </p>
                ) : null}
              </CardContent>
            </Card>

            {/* Related / Back to library */}
            <Card>
              <CardHeader>
                <CardTitle className="text-base">
                  More to explore
                </CardTitle>
              </CardHeader>
              <CardContent>
                <Button
                  variant="outline"
                  className="w-full"
                  onClick={() => router.push("/content")}
                >
                  Browse content library
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </DashboardLayout>
    </ProtectedRoute>
  );
}
