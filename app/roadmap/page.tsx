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
  Modal,
  ModalContent,
  ModalDescription,
  ModalHeader,
  ModalTitle,
  ModalTrigger,
} from "@/components/ui/modal";
import { Plus, Map, MoreVertical, Pause, Archive, Trash2 } from "lucide-react";
import { roadmapService } from "@/services";
import { Roadmap } from "@/types";
import { useToast } from "@/hooks/use-toast";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

export default function RoadmapListPage() {
  const router = useRouter();
  const { success, error } = useToast();
  const [roadmaps, setRoadmaps] = useState<Roadmap[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadRoadmaps() {
      try {
        const data = await roadmapService.list();
        setRoadmaps(data);
      } catch (err: any) {
        error("Failed to load roadmaps", err.message);
      } finally {
        setLoading(false);
      }
    }

    loadRoadmaps();
  }, [error]);

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "active":
        return <Badge variant="success">Active</Badge>;
      case "paused":
        return <Badge variant="warning">Paused</Badge>;
      case "completed":
        return <Badge>Completed</Badge>;
      case "archived":
        return <Badge variant="outline">Archived</Badge>;
      default:
        return <Badge variant="outline">{status}</Badge>;
    }
  };

  const handleUpdateStatus = async (
    roadmapId: number,
    status: "active" | "paused" | "completed" | "archived"
  ) => {
    try {
      await roadmapService.updateStatus(roadmapId, { status });
      setRoadmaps((prev) =>
        prev.map((r) => (r.id === roadmapId ? { ...r, status } : r))
      );
      success("Roadmap updated", `Status changed to ${status}`);
    } catch (err: any) {
      error("Failed to update roadmap", err.message);
    }
  };

  const handleDelete = async (roadmapId: number) => {
    try {
      await roadmapService.delete(roadmapId);
      setRoadmaps((prev) => prev.filter((r) => r.id !== roadmapId));
      success("Roadmap deleted", "The roadmap has been removed");
    } catch (err: any) {
      error("Failed to delete roadmap", err.message);
    }
  };

  const activeRoadmaps = roadmaps.filter((r) => r.status === "active");
  const otherRoadmaps = roadmaps.filter((r) => r.status !== "active");

  return (
    <ProtectedRoute>
      <DashboardLayout>
        <PageHeader
          title="Learning Roadmaps"
          description="Your personalized AI-generated learning paths"
          actions={
            <Button onClick={() => router.push("/roadmap/new")}>
              <Plus className="mr-2 h-4 w-4" />
              Create Roadmap
            </Button>
          }
        />

        {/* Stats */}
        <div className="grid gap-4 md:grid-cols-3 mb-6">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                Active Roadmaps
              </CardTitle>
              <Map className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{activeRoadmaps.length}</div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                Completed
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {roadmaps.filter((r) => r.status === "completed").length}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                Total Modules
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {roadmaps.reduce(
                  (sum, r) => sum + (r.modules?.length || 0),
                  0
                )}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Roadmap List */}
        {loading ? (
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <Card key={i}>
                <CardHeader>
                  <Skeleton className="h-6 w-3/4" />
                  <Skeleton className="h-4 w-1/2 mt-2" />
                </CardHeader>
                <CardContent>
                  <Skeleton className="h-4 w-full mb-4" />
                </CardContent>
              </Card>
            ))}
          </div>
        ) : roadmaps.length === 0 ? (
          <Card>
            <CardContent className="flex flex-col items-center justify-center py-16">
              <Map className="h-20 w-20 text-muted-foreground mb-6" />
              <h3 className="text-xl font-semibold mb-2">
                No roadmaps yet
              </h3>
              <p className="text-muted-foreground text-center max-w-md mb-8">
                Create your first AI-powered learning roadmap. Tell us your goal
                and we'll generate a personalized path with modules and content.
              </p>
              <Button onClick={() => router.push("/roadmap/new")}>
                <Plus className="mr-2 h-4 w-4" />
                Create Your First Roadmap
              </Button>
            </CardContent>
          </Card>
        ) : (
          <div className="space-y-8">
            {activeRoadmaps.length > 0 && (
              <div>
                <h2 className="text-lg font-semibold mb-4">Active</h2>
                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                  {activeRoadmaps.map((roadmap) => (
                    <RoadmapCard
                      key={roadmap.id}
                      roadmap={roadmap}
                      getStatusBadge={getStatusBadge}
                      onUpdateStatus={handleUpdateStatus}
                      onDelete={handleDelete}
                      onView={() => router.push(`/roadmap/${roadmap.id}`)}
                    />
                  ))}
                </div>
              </div>
            )}

            {otherRoadmaps.length > 0 && (
              <div>
                <h2 className="text-lg font-semibold mb-4">
                  {activeRoadmaps.length > 0 ? "Other" : "All Roadmaps"}
                </h2>
                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                  {otherRoadmaps.map((roadmap) => (
                    <RoadmapCard
                      key={roadmap.id}
                      roadmap={roadmap}
                      getStatusBadge={getStatusBadge}
                      onUpdateStatus={handleUpdateStatus}
                      onDelete={handleDelete}
                      onView={() => router.push(`/roadmap/${roadmap.id}`)}
                    />
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </DashboardLayout>
    </ProtectedRoute>
  );
}

function RoadmapCard({
  roadmap,
  getStatusBadge,
  onUpdateStatus,
  onDelete,
  onView,
}: {
  roadmap: Roadmap;
  getStatusBadge: (status: string) => React.ReactNode;
  onUpdateStatus: (id: number, status: "active" | "paused" | "completed" | "archived") => void;
  onDelete: (id: number) => void;
  onView: () => void;
}) {
  return (
    <Card
      className="hover:border-primary/50 transition-colors cursor-pointer group"
      onClick={onView}
    >
      <CardHeader>
        <div className="flex items-start justify-between">
          <div className="flex-1 min-w-0">
            <CardTitle className="text-lg truncate">{roadmap.title}</CardTitle>
            <CardDescription className="truncate">
              {roadmap.subject}
            </CardDescription>
          </div>
          <DropdownMenu>
            <DropdownMenuTrigger asChild onClick={(e) => e.stopPropagation()}>
              <Button variant="ghost" size="icon" className="h-8 w-8">
                <MoreVertical className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" onClick={(e) => e.stopPropagation()}>
              {roadmap.status === "active" && (
                <DropdownMenuItem
                  onClick={() => onUpdateStatus(roadmap.id, "paused")}
                >
                  <Pause className="mr-2 h-4 w-4" />
                  Pause
                </DropdownMenuItem>
              )}
              {roadmap.status === "paused" && (
                <DropdownMenuItem
                  onClick={() => onUpdateStatus(roadmap.id, "active")}
                >
                  Resume
                </DropdownMenuItem>
              )}
              <DropdownMenuItem
                onClick={() => onUpdateStatus(roadmap.id, "archived")}
              >
                <Archive className="mr-2 h-4 w-4" />
                Archive
              </DropdownMenuItem>
              <DropdownMenuItem
                className="text-destructive"
                onClick={() => onDelete(roadmap.id)}
              >
                <Trash2 className="mr-2 h-4 w-4" />
                Delete
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
        <div className="flex items-center gap-2 mt-2">
          {getStatusBadge(roadmap.status)}
          {roadmap.estimatedWeeks && (
            <span className="text-xs text-muted-foreground">
              ~{roadmap.estimatedWeeks} weeks
            </span>
          )}
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-2">
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">Progress</span>
            <span className="font-medium">{roadmap.progress}%</span>
          </div>
          <Progress value={roadmap.progress} className="h-2" />
        </div>
        <p className="text-sm text-muted-foreground mt-3 line-clamp-2">
          {roadmap.learningGoal}
        </p>
        <div className="mt-4 flex items-center gap-2 text-xs text-muted-foreground">
          <span>{roadmap.hoursPerWeek} hrs/week</span>
          <span>•</span>
          <span>{roadmap.modules?.length || 0} modules</span>
        </div>
      </CardContent>
    </Card>
  );
}
