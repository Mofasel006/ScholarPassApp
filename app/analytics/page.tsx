"use client";

import { useState, useEffect } from "react";
import { ProtectedRoute } from "@/components/auth";
import { DashboardLayout, PageHeader } from "@/components/layout";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  BarChart3,
  Clock,
  BookOpen,
  Map,
  Video,
  PlayCircle,
  TrendingUp,
  Award,
  Target,
  Zap,
} from "lucide-react";
import { analyticsService } from "@/services";
import { ProgressAnalytics, StudyTimeStats } from "@/types";
import { useToast } from "@/hooks/use-toast";
import { formatDate } from "@/lib/utils";

export default function AnalyticsPage() {
  const { error } = useToast();
  const [progress, setProgress] = useState<ProgressAnalytics | null>(null);
  const [studyTime, setStudyTime] = useState<StudyTimeStats[]>([]);
  const [loading, setLoading] = useState(true);
  const [timeRange, setTimeRange] = useState<"day" | "week" | "month">("week");

  useEffect(() => {
    async function loadAnalytics() {
      try {
        const end = new Date();
        const start = new Date();
        if (timeRange === "day") start.setDate(start.getDate() - 7);
        else if (timeRange === "week") start.setDate(start.getDate() - 30);
        else start.setMonth(start.getMonth() - 3);

        const [progressData, studyTimeData] = await Promise.all([
          analyticsService.getProgress(),
          analyticsService.getStudyTime({
            startDate: start.toISOString().split("T")[0],
            endDate: end.toISOString().split("T")[0],
            granularity: timeRange === "day" ? "day" : timeRange === "week" ? "day" : "week",
          }),
        ]);
        setProgress(progressData);
        setStudyTime(studyTimeData);
      } catch (err: unknown) {
        const message = err instanceof Error ? err.message : "Failed to load analytics";
        error("Failed to load analytics", message);
      } finally {
        setLoading(false);
      }
    }

    loadAnalytics();
  }, [error, timeRange]);

  const maxStudyHours = studyTime.length
    ? Math.max(...studyTime.map((s) => s.hours), 1)
    : 1;

  const achievementBadges = [
    {
      id: "first-roadmap",
      label: "First Steps",
      desc: "Complete your first roadmap",
      icon: Map,
      unlocked: (progress?.completedRoadmaps ?? 0) >= 1,
    },
    {
      id: "study-10h",
      label: "10 Hours",
      desc: "Log 10 hours of study",
      icon: Clock,
      unlocked: (progress?.totalStudyHours ?? 0) >= 10,
    },
    {
      id: "study-50h",
      label: "Dedicated",
      desc: "Log 50 hours of study",
      icon: Zap,
      unlocked: (progress?.totalStudyHours ?? 0) >= 50,
    },
    {
      id: "sessions-5",
      label: "Team Player",
      desc: "Complete 5 study sessions",
      icon: Video,
      unlocked: (progress?.completedSessions ?? 0) >= 5,
    },
    {
      id: "content-10",
      label: "Curious Mind",
      desc: "Watch 10 content items",
      icon: PlayCircle,
      unlocked: (progress?.contentWatched ?? 0) >= 10,
    },
    {
      id: "skills-5",
      label: "Skill Builder",
      desc: "Improve 5 skills",
      icon: TrendingUp,
      unlocked: (progress?.skillsImproved ?? 0) >= 5,
    },
  ];

  if (loading) {
    return (
      <ProtectedRoute>
        <DashboardLayout>
          <PageHeader title="Analytics" description="Your learning progress and stats" />
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {[1, 2, 3, 4].map((i) => (
              <Card key={i}>
                <CardHeader>
                  <Skeleton className="h-4 w-24" />
                </CardHeader>
                <CardContent>
                  <Skeleton className="h-8 w-16" />
                </CardContent>
              </Card>
            ))}
          </div>
          <Card className="mt-6">
            <CardHeader>
              <Skeleton className="h-6 w-48" />
            </CardHeader>
            <CardContent>
              <Skeleton className="h-48 w-full" />
            </CardContent>
          </Card>
        </DashboardLayout>
      </ProtectedRoute>
    );
  }

  return (
    <ProtectedRoute>
      <DashboardLayout>
        <PageHeader
          title="Analytics"
          description="Your learning progress, study time, and achievements"
        />

        {/* Progress overview cards */}
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4 mb-6">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Study Hours</CardTitle>
              <Clock className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{progress?.totalStudyHours ?? 0}</div>
              <p className="text-xs text-muted-foreground">All time</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Roadmaps</CardTitle>
              <Map className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {progress?.activeRoadmaps ?? 0} active
              </div>
              <p className="text-xs text-muted-foreground">
                {(progress?.completedRoadmaps ?? 0)} completed
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Sessions</CardTitle>
              <Video className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {progress?.completedSessions ?? 0}
              </div>
              <p className="text-xs text-muted-foreground">Study sessions completed</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Skills Improved</CardTitle>
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{progress?.skillsImproved ?? 0}</div>
              <p className="text-xs text-muted-foreground">From assessments</p>
            </CardContent>
          </Card>
        </div>

        {/* Study time chart */}
        <Card className="mb-6">
          <CardHeader>
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div>
                <CardTitle className="flex items-center gap-2">
                  <BarChart3 className="h-5 w-5" />
                  Study Time
                </CardTitle>
                <CardDescription>
                  Hours studied over time
                </CardDescription>
              </div>
              <Tabs
                value={timeRange}
                onValueChange={(v) => setTimeRange(v as "day" | "week" | "month")}
              >
                <TabsList className="flex flex-wrap w-full sm:w-auto">
                  <TabsTrigger value="day" className="flex-1 sm:flex-none">7 days</TabsTrigger>
                  <TabsTrigger value="week" className="flex-1 sm:flex-none">30 days</TabsTrigger>
                  <TabsTrigger value="month" className="flex-1 sm:flex-none">3 months</TabsTrigger>
                </TabsList>
              </Tabs>
            </div>
          </CardHeader>
          <CardContent>
            {studyTime.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-12 text-muted-foreground">
                <BarChart3 className="h-12 w-12 mb-2 opacity-50" />
                <p className="text-sm">No study time data yet</p>
                <p className="text-xs">Complete roadmaps and sessions to see your progress</p>
              </div>
            ) : (
              <div className="flex items-end gap-1 h-48">
                {studyTime.slice(-28).map((point, i) => (
                  <div
                    key={point.date}
                    className="flex-1 min-w-0 flex flex-col items-center gap-1"
                    title={`${point.date}: ${point.hours}h`}
                  >
                    <div
                      className="w-full bg-primary/80 rounded-t transition-all hover:bg-primary"
                      style={{
                        height: `${Math.max((point.hours / maxStudyHours) * 100, 4)}%`,
                      }}
                    />
                    <span className="text-[10px] text-muted-foreground truncate w-full text-center hidden sm:block">
                      {formatDate(point.date)}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        {/* Content watched + Skill progress */}
        <div className="grid gap-6 md:grid-cols-2 mb-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <PlayCircle className="h-5 w-5" />
                Content Watched
              </CardTitle>
              <CardDescription>Videos and resources completed</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex items-baseline gap-2">
                <span className="text-3xl font-bold">{progress?.contentWatched ?? 0}</span>
                <span className="text-muted-foreground">items</span>
              </div>
              <Progress
                value={Math.min(((progress?.contentWatched ?? 0) / 20) * 100, 100)}
                className="mt-3 h-2"
              />
              <p className="text-xs text-muted-foreground mt-1">
                Keep going — 20 items unlocks the Curious Mind badge
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Target className="h-5 w-5" />
                Skill Progress
              </CardTitle>
              <CardDescription>Skills improved via assessments</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex items-baseline gap-2">
                <span className="text-3xl font-bold">{progress?.skillsImproved ?? 0}</span>
                <span className="text-muted-foreground">skills</span>
              </div>
              <Progress
                value={Math.min(((progress?.skillsImproved ?? 0) / 5) * 100, 100)}
                className="mt-3 h-2"
              />
              <p className="text-xs text-muted-foreground mt-1">
                Improve 5 skills to earn the Skill Builder badge
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Achievements / Badges */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Award className="h-5 w-5" />
              Achievements
            </CardTitle>
            <CardDescription>
              Badges earned from your learning activity
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {achievementBadges.map((badge) => {
                const Icon = badge.icon;
                return (
                  <div
                    key={badge.id}
                    className={`flex items-center gap-4 rounded-lg border p-4 transition-colors ${
                      badge.unlocked
                        ? "border-primary/50 bg-primary/5"
                        : "border-border opacity-75"
                    }`}
                  >
                    <div
                      className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-full ${
                        badge.unlocked ? "bg-primary/20 text-primary" : "bg-muted text-muted-foreground"
                      }`}
                    >
                      <Icon className="h-6 w-6" />
                    </div>
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="font-medium">{badge.label}</span>
                        {badge.unlocked && (
                          <Badge variant="success" className="text-xs">Earned</Badge>
                        )}
                      </div>
                      <p className="text-sm text-muted-foreground">{badge.desc}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>
      </DashboardLayout>
    </ProtectedRoute>
  );
}
