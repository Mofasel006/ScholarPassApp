"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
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
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { ArrowLeft, Loader2 } from "lucide-react";
import { assessmentService } from "@/services";
import { useToast } from "@/hooks/use-toast";

const assessmentSchema = z.object({
  subject: z.string().min(1, "Subject is required"),
  topic: z.string().min(10, "Topic must be at least 10 characters"),
  learningGoal: z.string().optional(),
});

type AssessmentFormValues = z.infer<typeof assessmentSchema>;

const SUBJECTS = [
  "Mathematics",
  "Physics",
  "Chemistry",
  "Biology",
  "Computer Science",
  "Programming",
  "Web Development",
  "Data Science",
  "Machine Learning",
  "Business",
  "Marketing",
  "Design",
  "Languages",
  "Other",
];

export default function NewAssessmentPage() {
  const router = useRouter();
  const { success, error } = useToast();
  const [isLoading, setIsLoading] = useState(false);

  const form = useForm<AssessmentFormValues>({
    resolver: zodResolver(assessmentSchema),
    defaultValues: {
      subject: "",
      topic: "",
      learningGoal: "",
    },
  });

  const onSubmit = async (values: AssessmentFormValues) => {
    setIsLoading(true);
    try {
      const { assessment } = await assessmentService.start(values);
      success(
        "Assessment started!",
        "Let's evaluate your knowledge and skills"
      );
      router.push(`/assessment/${assessment.id}/take`);
    } catch (err: any) {
      error(
        "Failed to start assessment",
        err.response?.data?.error || "Please try again"
      );
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <ProtectedRoute>
      <DashboardLayout>
        <PageHeader
          title="New Assessment"
          description="Start a new skill assessment to identify your knowledge gaps"
          actions={
            <Button
              variant="outline"
              onClick={() => router.back()}
            >
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back
            </Button>
          }
        />

        <div className="max-w-2xl mx-auto">
          <Card>
            <CardHeader>
              <CardTitle>Assessment Details</CardTitle>
              <CardDescription>
                Tell us what you want to be assessed on. Be specific about the
                topic and context for better questions.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Form {...form}>
                <form
                  onSubmit={form.handleSubmit(onSubmit)}
                  className="space-y-6"
                >
                  {/* Subject Selection */}
                  <FormField
                    control={form.control}
                    name="subject"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Subject</FormLabel>
                        <Select
                          onValueChange={field.onChange}
                          defaultValue={field.value}
                        >
                          <FormControl>
                            <SelectTrigger>
                              <SelectValue placeholder="Select a subject" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            {SUBJECTS.map((subject) => (
                              <SelectItem key={subject} value={subject}>
                                {subject}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                        <FormDescription>
                          Choose the general subject area for this assessment
                        </FormDescription>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  {/* Topic Description */}
                  <FormField
                    control={form.control}
                    name="topic"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>
                          Topic Context <span className="text-destructive">*</span>
                        </FormLabel>
                        <FormControl>
                          <Textarea
                            placeholder="Describe the specific topic you want to be assessed on. For example: 'React Hooks including useState, useEffect, and custom hooks' or 'Linear Algebra focusing on matrix operations and eigenvalues'"
                            className="min-h-[100px]"
                            {...field}
                          />
                        </FormControl>
                        <FormDescription>
                          Be specific! This helps generate relevant questions
                          tailored to your needs (minimum 10 characters)
                        </FormDescription>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  {/* Learning Goal */}
                  <FormField
                    control={form.control}
                    name="learningGoal"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Learning Goal (Optional)</FormLabel>
                        <FormControl>
                          <Input
                            placeholder="e.g., Prepare for a job interview, Pass certification exam"
                            {...field}
                          />
                        </FormControl>
                        <FormDescription>
                          What do you want to achieve with this knowledge?
                        </FormDescription>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  {/* Info Card */}
                  <Card className="bg-muted/50">
                    <CardContent className="pt-6">
                      <h4 className="font-semibold mb-2">What to expect:</h4>
                      <ul className="text-sm text-muted-foreground space-y-1">
                        <li>• AI-generated questions based on your topic</li>
                        <li>• Multiple choice format</li>
                        <li>• Approximately 10-15 questions</li>
                        <li>• Instant results with skill gap analysis</li>
                        <li>• Personalized learning recommendations</li>
                      </ul>
                    </CardContent>
                  </Card>

                  {/* Submit Button */}
                  <div className="flex justify-end gap-4">
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() => router.back()}
                      disabled={isLoading}
                    >
                      Cancel
                    </Button>
                    <Button type="submit" disabled={isLoading}>
                      {isLoading ? (
                        <>
                          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                          Generating Assessment...
                        </>
                      ) : (
                        "Start Assessment"
                      )}
                    </Button>
                  </div>
                </form>
              </Form>
            </CardContent>
          </Card>
        </div>
      </DashboardLayout>
    </ProtectedRoute>
  );
}
