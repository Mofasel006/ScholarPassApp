"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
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
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Skeleton } from "@/components/ui/skeleton";
import {
  ArrowLeft,
  BookOpen,
  Clock,
  CheckCircle2,
  Circle,
  PlayCircle,
  ChevronRight,
} from "lucide-react";
import { roadmapService } from "@/services";
import { Roadmap, RoadmapModule } from "@/types";
import { useToast } from "@/hooks/use-toast";

export default function RoadmapDetailPage({
  params,
}: {
  params: { id: string };
}) {
  const router = useRouter();
  const { success, error } = useToast();
  const [roadmap, setRoadmap] = useState<Roadmap | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadRoadmap() {
      try {
        const data = await roadmapService.getById(Number(params.id));
        setRoadmap(data);
      } catch (err: any) {
        error("Failed to load roadmap", err.message);
        router.push("/roadmap");
      } finally {
        setLoading(false);
      }
    }

    loadRoadmap();
  }, [params.id, error, router]);

  const handleModuleStatus = async (
    moduleId: number,
    status: "not_started" | "in_progress" | "completed"
  ) => {
    if (!roadmap) return;
    try {
      await roadmapService.updateModuleProgress(roadmap.id, moduleId, {
        status,
      });
      setRoadmap((prev) => {
        if (!prev) return prev;
        return {
          ...prev,
          modules: prev.modules.map((m) =>
            m.id === moduleId ? { ...m, status } : m
          ),
          progress:
            status === "completed"
              ? Math.min(
                  100,
                  ((prev.modules.filter((m) => m.status === "completed").length +
                    (prev.modules.find((m) => m.id === moduleId)?.status !==
                    "completed"
                      ? 1
                      : 0)) /
                    prev.modules.length) *
                    100
                )
              : prev.progress,
        };
      });
      success("Module updated", `Marked as ${status.replace("_", " ")}`);
    } catch (err: any) {
      error("Failed to update module", err.message);
    }
  };

  const getModuleIcon = (status: string) => {
    switch (status) {
      case "completed":
        return <CheckCircle2 className="h-5 w-5 text-success" />;
      case "in_progress":
        return <PlayCircle className="h-5 w-5 text-primary" />;
      default:
        return <Circle className="h-5 w-5 text-muted-foreground" />;
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "completed":
        return <Badge variant="success">Completed</Badge>;
      case "in_progress":
        return <Badge variant="warning">In Progress</Badge>;
      default:
        return <Badge variant="outline">Not Started</Badge>;
    }
  };

  if (loading) {
    return (
      <ProtectedRoute>
        <DashboardLayout>
          <PageHeader title="Loading..." />
          <Card>
            <CardHeader>
              <Skeleton className="h-8 w-64" />
              <Skeleton className="h-4 w-96 mt-2" />
            </CardHeader>
            <CardContent>
              <Skeleton className="h-64 w-full" />
            </CardContent>
          </Card>
        </DashboardLayout>
      </ProtectedRoute>
    );
  }

  if (!roadmap) {
    return null;
  }

  const completedModules = roadmap.modules?.filter(
    (m) => m.status === "completed"
  ).length;
  const totalModules = roadmap.modules?.length || 0;

  return (
    <ProtectedRoute>
      <DashboardLayout>
        <PageHeader
          title={roadmap.title}
          description={roadmap.subject}
          actions={
            <Button variant="outline" onClick={() => router.push("/roadmap")}>
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Roadmaps
            </Button>
          }
        />

        {/* Overview Card */}
        <Card className="mb-6">
          <CardHeader>
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <CardTitle className="text-2xl">{roadmap.learningGoal}</CardTitle>
                <CardDescription className="mt-2 flex flex-wrap items-center gap-4">
                  <span className="flex items-center gap-1">
                    <Clock className="h-4 w-4" />
                    {roadmap.hoursPerWeek} hrs/week
                  </span>
                  {roadmap.estimatedWeeks && (
                    <span>~{roadmap.estimatedWeeks} weeks to complete</span>
                  )}
                  <span>
                    {completedModules}/{totalModules} modules completed
                  </span>
                </CardDescription>
              </div>
              <div className="text-right">
                <div className="text-4xl font-bold text-primary">
                  {roadmap.progress}%
                </div>
                <p className="text-sm text-muted-foreground">Overall progress</p>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <Progress value={roadmap.progress} className="h-3" />
          </CardContent>
        </Card>

        {/* Modules List */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <BookOpen className="h-5 w-5" />
              Learning Modules
            </CardTitle>
            <CardDescription>
              Complete modules in order for the best learning experience
            </CardDescription>
          </CardHeader>
          <CardContent>
            {!roadmap.modules?.length ? (
              <div className="text-center py-12 text-muted-foreground">
                <BookOpen className="h-12 w-12 mx-auto mb-4 opacity-50" />
                <p>No modules in this roadmap yet.</p>
                <p className="text-sm mt-1">
                  Content can be generated or added to modules.
                </p>
              </div>
            ) : (
              <div className="space-y-4">
                {(roadmap.modules || []).map((module, index) => (
                  <ModuleCard
                    key={module.id}
                    module={module}
                    index={index + 1}
                    getModuleIcon={getModuleIcon}
                    getStatusBadge={getStatusBadge}
                    onUpdateStatus={handleModuleStatus}
                  />
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        {/* Content Section */}
        {roadmap.modules?.length ? (
          <Card className="mt-6">
            <CardHeader>
              <CardTitle>Content & Resources</CardTitle>
              <CardDescription>
                Videos and resources linked to each module
              </CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground mb-4">
                Content is loaded per module. Use the roadmap service to fetch
                playlist videos or generate content for this roadmap.
              </p>
              <Button
                variant="outline"
                onClick={() => router.push("/content")}
              >
                Browse Content Library
              </Button>
            </CardContent>
          </Card>
        ) : null}
      </DashboardLayout>
    </ProtectedRoute>
  );
}

function ModuleCard({
  module,
  index,
  getModuleIcon,
  getStatusBadge,
  onUpdateStatus,
}: {
  module: RoadmapModule;
  index: number;
  getModuleIcon: (status: string) => React.ReactNode;
  getStatusBadge: (status: string) => React.ReactNode;
  onUpdateStatus: (moduleId: number, status: "not_started" | "in_progress" | "completed") => void;
}) {
  return (
    <div className="flex items-start gap-4 p-4 rounded-lg border border-border hover:border-primary/30 transition-colors">
      <div className="flex-shrink-0 mt-1">
        {getModuleIcon(module.status)}
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h3 className="font-semibold">
              Module {index}: {module.title}
            </h3>
            {module.description && (
              <p className="text-sm text-muted-foreground mt-1">
                {module.description}
              </p>
            )}
          </div>
          {getStatusBadge(module.status)}
        </div>
        {module.topics?.length ? (
          <div className="flex flex-wrap gap-2 mt-2">
            {module.topics.map((topic) => (
              <Badge key={topic} variant="secondary" className="text-xs">
                {topic}
              </Badge>
            ))}
          </div>
        ) : null}
        <div className="flex items-center gap-4 mt-3 text-sm text-muted-foreground">
          <span className="flex items-center gap-1">
            <Clock className="h-4 w-4" />
            ~{module.estimatedHours} hours
          </span>
        </div>
        <div className="flex gap-2 mt-4">
          {module.status !== "in_progress" && module.status !== "completed" && (
            <Button
              size="sm"
              variant="outline"
              onClick={() => onUpdateStatus(module.id, "in_progress")}
            >
              Start
            </Button>
          )}
          {module.status === "in_progress" && (
            <Button
              size="sm"
              onClick={() => onUpdateStatus(module.id, "completed")}
            >
              Mark Complete
            </Button>
          )}
          {module.status === "completed" && (
            <Button
              size="sm"
              variant="ghost"
              onClick={() => onUpdateStatus(module.id, "in_progress")}
            >
              Reopen
            </Button>
          )}
        </div>
      </div>
      <ChevronRight className="h-5 w-5 text-muted-foreground flex-shrink-0" />
    </div>
  );
}
