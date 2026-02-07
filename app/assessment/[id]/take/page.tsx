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
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { Loader2, CheckCircle2, XCircle } from "lucide-react";
import { assessmentService } from "@/services";
import { AssessmentQuestion } from "@/types";
import { useToast } from "@/hooks/use-toast";

export default function TakeAssessmentPage({
  params,
}: {
  params: { id: string };
}) {
  const router = useRouter();
  const { success, error } = useToast();
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [currentQuestion, setCurrentQuestion] = useState<AssessmentQuestion | null>(
    null
  );
  const [selectedAnswer, setSelectedAnswer] = useState<string>("");
  const [questionNumber, setQuestionNumber] = useState(1);
  const [totalQuestions, setTotalQuestions] = useState(10);
  const [showFeedback, setShowFeedback] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);

  useEffect(() => {
    async function loadQuestion() {
      try {
        // In a real app, this would fetch the current question
        // For now, we'll create a mock question
        setCurrentQuestion({
          id: questionNumber,
          questionText: `Sample Question ${questionNumber}: What is the correct answer?`,
          options: ["Option A", "Option B", "Option C", "Option D"],
          difficulty: "medium",
        });
        setLoading(false);
      } catch (err: any) {
        error("Failed to load question", err.message);
        router.push(`/assessment/${params.id}`);
      }
    }

    loadQuestion();
  }, [questionNumber, params.id, error, router]);

  const handleSubmitAnswer = async () => {
    if (!selectedAnswer) {
      error("Please select an answer", "Choose one option before continuing");
      return;
    }

    setSubmitting(true);
    try {
      // Submit answer to API
      const result = await assessmentService.submitAnswer(
        Number(params.id),
        {
          questionId: currentQuestion!.id,
          answer: selectedAnswer,
        }
      );

      setIsCorrect(result.correct);
      setShowFeedback(true);

      // Wait a moment to show feedback
      setTimeout(() => {
        if (result.completed) {
          // Assessment complete
          success(
            "Assessment completed!",
            "View your results and recommendations"
          );
          router.push(`/assessment/${params.id}`);
        } else if (result.nextQuestion) {
          // Move to next question
          setCurrentQuestion(result.nextQuestion);
          setQuestionNumber((prev) => prev + 1);
          setSelectedAnswer("");
          setShowFeedback(false);
        }
      }, 1500);
    } catch (err: any) {
      error(
        "Failed to submit answer",
        err.response?.data?.error || "Please try again"
      );
    } finally {
      setSubmitting(false);
    }
  };

  const handleCompleteAssessment = async () => {
    try {
      await assessmentService.complete(Number(params.id));
      success("Assessment completed!", "View your results");
      router.push(`/assessment/${params.id}`);
    } catch (err: any) {
      error("Failed to complete assessment", err.message);
    }
  };

  const progressPercentage = (questionNumber / totalQuestions) * 100;

  if (loading) {
    return (
      <ProtectedRoute>
        <DashboardLayout>
          <PageHeader title="Loading Question..." />
          <Card>
            <CardHeader>
              <Skeleton className="h-6 w-full" />
              <Skeleton className="h-6 w-3/4 mt-2" />
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {[1, 2, 3, 4].map((i) => (
                  <Skeleton key={i} className="h-12 w-full" />
                ))}
              </div>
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
          title="Assessment"
          description={`Question ${questionNumber} of ${totalQuestions}`}
        />

        {/* Progress Bar */}
        <Card className="mb-6">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium">Progress</span>
              <span className="text-sm text-muted-foreground">
                {Math.round(progressPercentage)}%
              </span>
            </div>
            <Progress value={progressPercentage} className="h-2" />
          </CardContent>
        </Card>

        {/* Question Card */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <Badge variant="outline">
                {currentQuestion?.difficulty || "Medium"}
              </Badge>
              <span className="text-sm text-muted-foreground">
                Question {questionNumber} of {totalQuestions}
              </span>
            </div>
            <CardTitle className="text-xl mt-4">
              {currentQuestion?.questionText}
            </CardTitle>
          </CardHeader>
          <CardContent>
            {showFeedback ? (
              // Show Feedback
              <div className="space-y-4">
                <div
                  className={`flex items-center gap-3 p-4 rounded-lg ${
                    isCorrect
                      ? "bg-success/10 border border-success/20"
                      : "bg-destructive/10 border border-destructive/20"
                  }`}
                >
                  {isCorrect ? (
                    <CheckCircle2 className="h-6 w-6 text-success" />
                  ) : (
                    <XCircle className="h-6 w-6 text-destructive" />
                  )}
                  <div>
                    <p
                      className={`font-semibold ${
                        isCorrect ? "text-success" : "text-destructive"
                      }`}
                    >
                      {isCorrect ? "Correct!" : "Incorrect"}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      {isCorrect
                        ? "Great job! Moving to the next question..."
                        : "Don't worry, this helps identify areas to improve"}
                    </p>
                  </div>
                </div>
              </div>
            ) : (
              // Show Answer Options
              <RadioGroup
                value={selectedAnswer}
                onValueChange={setSelectedAnswer}
                className="space-y-3"
              >
                {currentQuestion?.options.map((option, index) => (
                  <div
                    key={index}
                    className="flex items-center space-x-3 p-4 rounded-lg border border-border hover:border-primary/50 transition-colors cursor-pointer"
                    onClick={() => setSelectedAnswer(option)}
                  >
                    <RadioGroupItem value={option} id={`option-${index}`} />
                    <Label
                      htmlFor={`option-${index}`}
                      className="flex-1 cursor-pointer"
                    >
                      {option}
                    </Label>
                  </div>
                ))}
              </RadioGroup>
            )}

            {/* Action Buttons */}
            <div className="flex justify-between mt-6">
              <Button
                variant="outline"
                onClick={handleCompleteAssessment}
                disabled={submitting || showFeedback}
              >
                End Assessment
              </Button>
              <Button
                onClick={handleSubmitAnswer}
                disabled={!selectedAnswer || submitting || showFeedback}
              >
                {submitting ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Submitting...
                  </>
                ) : (
                  "Submit Answer"
                )}
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Tips Card */}
        <Card className="mt-6 bg-muted/50">
          <CardHeader>
            <CardTitle className="text-base">Tips</CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="text-sm text-muted-foreground space-y-1">
              <li>• Take your time to read each question carefully</li>
              <li>• Choose the best answer from the options provided</li>
              <li>• You can end the assessment at any time</li>
              <li>• Results will show your strengths and areas to improve</li>
            </ul>
          </CardContent>
        </Card>
      </DashboardLayout>
    </ProtectedRoute>
  );
}
