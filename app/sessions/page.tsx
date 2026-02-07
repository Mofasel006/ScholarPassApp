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
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Skeleton } from "@/components/ui/skeleton";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Video,
  Plus,
  Calendar,
  Clock,
  Users,
  FileText,
  Loader2,
} from "lucide-react";
import { sessionService } from "@/services";
import { StudySession } from "@/types";
import { useToast } from "@/hooks/use-toast";
import { formatDateTime, getInitials } from "@/lib/utils";

export default function SessionsListPage() {
  const router = useRouter();
  const { error } = useToast();
  const [sessions, setSessions] = useState<StudySession[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState("upcoming");

  useEffect(() => {
    async function loadSessions() {
      try {
        const data = await sessionService.list();
        setSessions(data);
      } catch (err: unknown) {
        const message = err instanceof Error ? err.message : "Failed to load sessions";
        error("Failed to load sessions", message);
      } finally {
        setLoading(false);
      }
    }

    loadSessions();
  }, [error]);

  const upcoming = sessions.filter(
    (s) => s.status === "scheduled" && new Date(s.scheduledAt) > new Date()
  );
  const active = sessions.filter((s) => s.status === "active");
  const past = sessions.filter(
    (s) => s.status === "completed" || (s.status === "scheduled" && new Date(s.scheduledAt) <= new Date())
  );

  const getStatusBadge = (status: StudySession["status"]) => {
    switch (status) {
      case "scheduled":
        return <Badge variant="outline">Scheduled</Badge>;
      case "active":
        return <Badge variant="default">Live</Badge>;
      case "completed":
        return <Badge variant="success">Completed</Badge>;
      case "cancelled":
        return <Badge variant="destructive">Cancelled</Badge>;
      default:
        return <Badge variant="outline">{status}</Badge>;
    }
  };

  const renderSessionCard = (session: StudySession, showSummary = false) => (
    <Card
      key={session.id}
      className="hover:border-primary/50 transition-colors cursor-pointer"
      onClick={() => {
        if (session.status === "active") {
          router.push(`/sessions/${session.id}/room`);
        } else if (session.status === "scheduled") {
          router.push(`/sessions/${session.id}/room`);
        } else {
          // completed - could go to a detail/summary view
          router.push(`/sessions/${session.id}/room`);
        }
      }}
    >
      <CardHeader>
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <CardTitle className="flex items-center gap-2">
              {session.name}
              {getStatusBadge(session.status)}
            </CardTitle>
            <CardDescription className="mt-1 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm">
              <span className="flex items-center gap-1">
                <Calendar className="h-4 w-4" />
                {formatDateTime(session.scheduledAt)}
              </span>
              <span className="flex items-center gap-1">
                <Clock className="h-4 w-4" />
                {session.duration} min
              </span>
            </CardDescription>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        {session.topics?.length > 0 && (
          <div className="flex flex-wrap gap-1 mb-3">
            {session.topics.slice(0, 4).map((t) => (
              <Badge key={t} variant="secondary" className="text-xs">
                {t}
              </Badge>
            ))}
          </div>
        )}
        <div className="flex items-center gap-2">
          <Users className="h-4 w-4 text-muted-foreground" />
          <div className="flex -space-x-2">
            {session.participants?.slice(0, 4).map((p) => (
              <Avatar key={p.userId} className="h-8 w-8 border-2 border-background">
                <AvatarImage src={p.avatarUrl} />
                <AvatarFallback className="text-xs">
                  {getInitials(`${p.firstName} ${p.lastName}`.trim() || p.username)}
                </AvatarFallback>
              </Avatar>
            ))}
          </div>
          <span className="text-sm text-muted-foreground">
            {session.participants?.length || 0} participant(s)
          </span>
        </div>
        {showSummary && session.status === "completed" && (
          <div className="mt-3 flex items-start gap-2 rounded-lg bg-muted/50 p-3 text-sm">
            <FileText className="h-4 w-4 mt-0.5 text-muted-foreground shrink-0" />
            <span className="text-muted-foreground">
              Session completed. Summary available in room.
            </span>
          </div>
        )}
        {session.status === "active" && (
          <Button
            className="mt-3"
            size="sm"
            onClick={(e) => {
              e.stopPropagation();
              router.push(`/sessions/${session.id}/room`);
            }}
          >
            <Video className="mr-2 h-4 w-4" />
            Join Room
          </Button>
        )}
        {session.status === "scheduled" && new Date(session.scheduledAt) > new Date() && (
          <Button
            className="mt-3"
            variant="outline"
            size="sm"
            onClick={(e) => {
              e.stopPropagation();
              router.push(`/sessions/${session.id}/room`);
            }}
          >
            Join When Ready
          </Button>
        )}
      </CardContent>
    </Card>
  );

  const emptyState = (message: string, submessage: string) => (
    <Card>
      <CardContent className="flex flex-col items-center justify-center py-12">
        <Video className="h-16 w-16 text-muted-foreground mb-4" />
        <h3 className="text-lg font-semibold mb-2">{message}</h3>
        <p className="text-sm text-muted-foreground mb-6 text-center max-w-sm">
          {submessage}
        </p>
        <Button onClick={() => router.push("/sessions/new")}>
          <Plus className="mr-2 h-4 w-4" />
          Create Session
        </Button>
      </CardContent>
    </Card>
  );

  return (
    <ProtectedRoute>
      <DashboardLayout>
        <PageHeader
          title="Study Sessions"
          description="Schedule and join video study sessions with your buddies"
          actions={
            <Button onClick={() => router.push("/sessions/new")}>
              <Plus className="mr-2 h-4 w-4" />
              Create Session
            </Button>
          }
        />

        {loading ? (
          <div className="space-y-4">
            {[1, 2, 3].map((i) => (
              <Card key={i}>
                <CardHeader>
                  <Skeleton className="h-6 w-64" />
                  <Skeleton className="h-4 w-48 mt-2" />
                </CardHeader>
                <CardContent>
                  <Skeleton className="h-4 w-full" />
                </CardContent>
              </Card>
            ))}
          </div>
        ) : (
          <Tabs value={activeTab} onValueChange={setActiveTab}>
            <TabsList className="grid w-full max-w-md grid-cols-3">
              <TabsTrigger value="upcoming">
                Upcoming ({upcoming.length})
              </TabsTrigger>
              <TabsTrigger value="active">Active ({active.length})</TabsTrigger>
              <TabsTrigger value="past">Past ({past.length})</TabsTrigger>
            </TabsList>
            <TabsContent value="upcoming" className="mt-6 space-y-4">
              {upcoming.length === 0
                ? emptyState(
                    "No upcoming sessions",
                    "Create a session and invite study buddies to get started."
                  )
                : upcoming.map((s) => renderSessionCard(s))}
            </TabsContent>
            <TabsContent value="active" className="mt-6 space-y-4">
              {active.length === 0 ? (
                <Card>
                  <CardContent className="flex flex-col items-center justify-center py-12">
                    <Video className="h-16 w-16 text-muted-foreground mb-4" />
                    <h3 className="text-lg font-semibold mb-2">No active sessions</h3>
                    <p className="text-sm text-muted-foreground text-center max-w-sm">
                      When you or a buddy start a session, it will appear here.
                    </p>
                  </CardContent>
                </Card>
              ) : (
                active.map((s) => renderSessionCard(s))
              )}
            </TabsContent>
            <TabsContent value="past" className="mt-6 space-y-4">
              {past.length === 0
                ? emptyState(
                    "No past sessions",
                    "Completed sessions and summaries will show here."
                  )
                : past.map((s) => renderSessionCard(s, true))}
            </TabsContent>
          </Tabs>
        )}
      </DashboardLayout>
    </ProtectedRoute>
  );
}
