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
import { Skeleton } from "@/components/ui/skeleton";
import { Plus, ClipboardCheck, Clock, TrendingUp } from "lucide-react";
import { assessmentService } from "@/services";
import { Assessment } from "@/types";
import { useToast } from "@/hooks/use-toast";
import { formatDate } from "@/lib/utils";

export default function AssessmentListPage() {
  const router = useRouter();
  const { error } = useToast();
  const [assessments, setAssessments] = useState<Assessment[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadAssessments() {
      try {
        const data = await assessmentService.list();
        setAssessments(data);
      } catch (err: any) {
        error("Failed to load assessments", err.message);
      } finally {
        setLoading(false);
      }
    }

    loadAssessments();
  }, [error]);

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "completed":
        return <Badge variant="success">Completed</Badge>;
      case "in_progress":
        return <Badge variant="warning">In Progress</Badge>;
      default:
        return <Badge variant="outline">{status}</Badge>;
    }
  };

  const getScoreColor = (score?: number) => {
    if (!score) return "text-muted-foreground";
    if (score >= 80) return "text-success";
    if (score >= 60) return "text-warning";
    return "text-destructive";
  };

  return (
    <ProtectedRoute>
      <DashboardLayout>
        <PageHeader
          title="Skill Assessments"
          description="Test your knowledge and identify areas for improvement"
          actions={
            <Button onClick={() => router.push("/assessment/new")}>
              <Plus className="mr-2 h-4 w-4" />
              New Assessment
            </Button>
          }
        />

        {/* Stats */}
        <div className="grid gap-4 md:grid-cols-3 mb-6">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                Total Assessments
              </CardTitle>
              <ClipboardCheck className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{assessments.length}</div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                Average Score
              </CardTitle>
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {assessments.length > 0
                  ? Math.round(
                      assessments
                        .filter((a) => a.score)
                        .reduce((sum, a) => sum + (a.score || 0), 0) /
                        assessments.filter((a) => a.score).length
                    )
                  : 0}
                %
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                Completed
              </CardTitle>
              <Clock className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {assessments.filter((a) => a.status === "completed").length}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Assessment List */}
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
        ) : assessments.length === 0 ? (
          <Card>
            <CardContent className="flex flex-col items-center justify-center py-12">
              <ClipboardCheck className="h-16 w-16 text-muted-foreground mb-4" />
              <h3 className="text-lg font-semibold mb-2">
                No assessments yet
              </h3>
              <p className="text-sm text-muted-foreground mb-6 text-center max-w-sm">
                Take your first skill assessment to identify your strengths and
                areas for improvement
              </p>
              <Button onClick={() => router.push("/assessment/new")}>
                <Plus className="mr-2 h-4 w-4" />
                Take Your First Assessment
              </Button>
            </CardContent>
          </Card>
        ) : (
          <div className="space-y-4">
            {assessments.map((assessment) => (
              <Card
                key={assessment.id}
                className="hover:border-primary/50 transition-colors cursor-pointer"
                onClick={() => router.push(`/assessment/${assessment.id}`)}
              >
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <CardTitle className="flex items-center gap-2">
                        {assessment.subject}
                        {getStatusBadge(assessment.status)}
                      </CardTitle>
                      <CardDescription>{assessment.topic}</CardDescription>
                    </div>
                    {assessment.score !== undefined && (
                      <div className="text-right">
                        <div
                          className={`text-3xl font-bold ${getScoreColor(
                            assessment.score
                          )}`}
                        >
                          {assessment.score}%
                        </div>
                        <div className="text-xs text-muted-foreground">
                          {assessment.totalQuestions} questions
                        </div>
                      </div>
                    )}
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center justify-between text-sm">
                    <div className="flex items-center gap-4 text-muted-foreground">
                      <span>
                        Started: {formatDate(assessment.createdAt)}
                      </span>
                      {assessment.completedAt && (
                        <span>
                          Completed: {formatDate(assessment.completedAt)}
                        </span>
                      )}
                    </div>
                    {assessment.status === "in_progress" && (
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={(e) => {
                          e.stopPropagation();
                          router.push(`/assessment/${assessment.id}/take`);
                        }}
                      >
                        Continue Assessment
                      </Button>
                    )}
                  </div>
                  {assessment.learningGoal && (
                    <div className="mt-2 text-sm text-muted-foreground">
                      Goal: {assessment.learningGoal}
                    </div>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </DashboardLayout>
    </ProtectedRoute>
  );
}
