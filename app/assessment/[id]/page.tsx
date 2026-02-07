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
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import {
  ArrowLeft,
  CheckCircle2,
  XCircle,
  TrendingUp,
  BookOpen,
} from "lucide-react";
import { assessmentService } from "@/services";
import { Assessment } from "@/types";
import { useToast } from "@/hooks/use-toast";
import { formatDate } from "@/lib/utils";

export default function AssessmentDetailPage({
  params,
}: {
  params: { id: string };
}) {
  const router = useRouter();
  const { error } = useToast();
  const [assessment, setAssessment] = useState<Assessment | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadAssessment() {
      try {
        const data = await assessmentService.getById(Number(params.id));
        setAssessment(data);
      } catch (err: any) {
        error("Failed to load assessment", err.message);
        router.push("/assessment");
      } finally {
        setLoading(false);
      }
    }

    loadAssessment();
  }, [params.id, error, router]);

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
              <Skeleton className="h-32 w-full" />
            </CardContent>
          </Card>
        </DashboardLayout>
      </ProtectedRoute>
    );
  }

  if (!assessment) {
    return null;
  }

  const getScoreColor = (score?: number) => {
    if (!score) return "text-muted-foreground";
    if (score >= 80) return "text-success";
    if (score >= 60) return "text-warning";
    return "text-destructive";
  };

  const getScoreBadge = (score?: number) => {
    if (!score) return null;
    if (score >= 80) return <Badge variant="success">Excellent</Badge>;
    if (score >= 60) return <Badge variant="warning">Good</Badge>;
    return <Badge variant="destructive">Needs Improvement</Badge>;
  };

  return (
    <ProtectedRoute>
      <DashboardLayout>
        <PageHeader
          title="Assessment Results"
          description={assessment.subject}
          actions={
            <Button variant="outline" onClick={() => router.push("/assessment")}>
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Assessments
            </Button>
          }
        />

        {/* Score Overview */}
        {assessment.status === "completed" && assessment.score !== undefined ? (
          <>
            <Card className="mb-6">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="text-3xl">
                      Your Score: {assessment.score}%
                    </CardTitle>
                    <CardDescription className="mt-2">
                      {assessment.totalQuestions} questions completed
                    </CardDescription>
                  </div>
                  {getScoreBadge(assessment.score)}
                </div>
              </CardHeader>
              <CardContent>
                <Progress value={assessment.score} className="h-3" />
              </CardContent>
            </Card>

            {/* Performance Breakdown */}
            <div className="grid gap-4 md:grid-cols-3 mb-6">
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">
                    Total Questions
                  </CardTitle>
                  <BookOpen className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">
                    {assessment.totalQuestions}
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">
                    Correct Answers
                  </CardTitle>
                  <CheckCircle2 className="h-4 w-4 text-success" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-success">
                    {Math.round(
                      ((assessment.score || 0) * (assessment.totalQuestions || 1)) / 100
                    )}
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">
                    Incorrect Answers
                  </CardTitle>
                  <XCircle className="h-4 w-4 text-destructive" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-destructive">
                    {(assessment.totalQuestions || 0) -
                      Math.round(
                        ((assessment.score || 0) * (assessment.totalQuestions || 1)) / 100
                      )}
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Skill Gaps & Recommendations */}
            <div className="grid gap-6 md:grid-cols-2">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <TrendingUp className="h-5 w-5" />
                    Skill Gaps Identified
                  </CardTitle>
                  <CardDescription>
                    Areas where you need more practice
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    {/* Placeholder data - would come from API */}
                    <li className="flex items-start gap-2">
                      <XCircle className="h-5 w-5 text-destructive mt-0.5" />
                      <div>
                        <p className="font-medium">Advanced Concepts</p>
                        <p className="text-sm text-muted-foreground">
                          Review complex topics in {assessment.topic}
                        </p>
                      </div>
                    </li>
                    <li className="flex items-start gap-2">
                      <XCircle className="h-5 w-5 text-destructive mt-0.5" />
                      <div>
                        <p className="font-medium">Practical Application</p>
                        <p className="text-sm text-muted-foreground">
                          More hands-on practice needed
                        </p>
                      </div>
                    </li>
                  </ul>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <BookOpen className="h-5 w-5" />
                    Recommendations
                  </CardTitle>
                  <CardDescription>
                    Next steps to improve your knowledge
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="h-5 w-5 text-success mt-0.5" />
                      <div>
                        <p className="font-medium">Generate Learning Roadmap</p>
                        <p className="text-sm text-muted-foreground">
                          Create a personalized study plan
                        </p>
                      </div>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="h-5 w-5 text-success mt-0.5" />
                      <div>
                        <p className="font-medium">Find Study Resources</p>
                        <p className="text-sm text-muted-foreground">
                          Browse curated content for {assessment.subject}
                        </p>
                      </div>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="h-5 w-5 text-success mt-0.5" />
                      <div>
                        <p className="font-medium">Connect with Study Buddies</p>
                        <p className="text-sm text-muted-foreground">
                          Learn together with peers
                        </p>
                      </div>
                    </li>
                  </ul>
                </CardContent>
              </Card>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-4 mt-6">
              <Button onClick={() => router.push("/roadmap/new")}>
                Generate Learning Roadmap
              </Button>
              <Button
                variant="outline"
                onClick={() => router.push("/content")}
              >
                Browse Content
              </Button>
              <Button
                variant="outline"
                onClick={() => router.push("/assessment/new")}
              >
                Take Another Assessment
              </Button>
            </div>
          </>
        ) : (
          // In Progress State
          <Card>
            <CardHeader>
              <CardTitle>{assessment.topic}</CardTitle>
              <CardDescription>
                Assessment in progress
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center gap-4 text-sm text-muted-foreground">
                  <span>Started: {formatDate(assessment.createdAt)}</span>
                  <Badge variant="warning">In Progress</Badge>
                </div>
                {assessment.learningGoal && (
                  <div>
                    <p className="text-sm font-medium mb-1">Learning Goal:</p>
                    <p className="text-sm text-muted-foreground">
                      {assessment.learningGoal}
                    </p>
                  </div>
                )}
                <Button onClick={() => router.push(`/assessment/${assessment.id}/take`)}>
                  Continue Assessment
                </Button>
              </div>
            </CardContent>
          </Card>
        )}
      </DashboardLayout>
    </ProtectedRoute>
  );
}
