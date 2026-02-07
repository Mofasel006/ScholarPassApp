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
import { ArrowLeft, Loader2, Sparkles } from "lucide-react";
import { roadmapService } from "@/services";
import { useToast } from "@/hooks/use-toast";

const roadmapSchema = z.object({
  learningGoal: z
    .string()
    .min(10, "Learning goal must be at least 10 characters"),
  subject: z.string().min(1, "Subject is required"),
  hoursPerWeek: z.coerce
    .number()
    .min(1, "Minimum 1 hour per week")
    .max(40, "Maximum 40 hours per week"),
});

type RoadmapFormValues = z.infer<typeof roadmapSchema>;

const HOURS_OPTIONS = [
  1, 2, 3, 5, 7, 10, 15, 20, 25, 30, 35, 40,
];

export default function NewRoadmapPage() {
  const router = useRouter();
  const { success, error } = useToast();
  const [isLoading, setIsLoading] = useState(false);

  const form = useForm<RoadmapFormValues>({
    resolver: zodResolver(roadmapSchema),
    defaultValues: {
      learningGoal: "",
      subject: "",
      hoursPerWeek: 10,
    },
  });

  const onSubmit = async (values: RoadmapFormValues) => {
    setIsLoading(true);
    try {
      const roadmap = await roadmapService.generate(values);
      success(
        "Roadmap created!",
        `Your ${roadmap.subject} learning path is ready`
      );
      router.push(`/roadmap/${roadmap.id}`);
    } catch (err: any) {
      error(
        "Failed to create roadmap",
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
          title="Create Roadmap"
          description="Generate an AI-powered learning path tailored to your goals"
          actions={
            <Button variant="outline" onClick={() => router.back()}>
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back
            </Button>
          }
        />

        <div className="max-w-2xl mx-auto">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Sparkles className="h-6 w-6 text-primary" />
                New Learning Roadmap
              </CardTitle>
              <CardDescription>
                Describe your learning goal and we'll create a personalized
                roadmap with modules, topics, and estimated timelines.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Form {...form}>
                <form
                  onSubmit={form.handleSubmit(onSubmit)}
                  className="space-y-6"
                >
                  {/* Learning Goal */}
                  <FormField
                    control={form.control}
                    name="learningGoal"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Learning Goal</FormLabel>
                        <FormControl>
                          <Input
                            placeholder="e.g., Become a full-stack developer, Master machine learning fundamentals"
                            className="text-base"
                            {...field}
                          />
                        </FormControl>
                        <FormDescription>
                          Be specific about what you want to achieve (min 10
                          characters)
                        </FormDescription>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  {/* Subject */}
                  <FormField
                    control={form.control}
                    name="subject"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Subject Area</FormLabel>
                        <FormControl>
                          <Input
                            placeholder="e.g., Web Development, Data Science, React"
                            {...field}
                          />
                        </FormControl>
                        <FormDescription>
                          The main subject or domain for this roadmap
                        </FormDescription>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  {/* Hours Per Week */}
                  <FormField
                    control={form.control}
                    name="hoursPerWeek"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Hours Per Week</FormLabel>
                        <FormControl>
                          <div className="flex flex-wrap gap-2">
                            {HOURS_OPTIONS.map((hours) => (
                              <Button
                                key={hours}
                                type="button"
                                variant={
                                  field.value === hours ? "default" : "outline"
                                }
                                size="sm"
                                onClick={() => field.onChange(hours)}
                              >
                                {hours}h
                              </Button>
                            ))}
                          </div>
                        </FormControl>
                        <FormDescription>
                          How much time can you dedicate each week? (1-40 hours)
                        </FormDescription>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  {/* Info Card */}
                  <Card className="bg-muted/50">
                    <CardContent className="pt-6">
                      <h4 className="font-semibold mb-2">
                        What you'll get:
                      </h4>
                      <ul className="text-sm text-muted-foreground space-y-1">
                        <li>• AI-generated learning modules in logical order</li>
                        <li>• Topics and subtopics for each module</li>
                        <li>• Estimated hours per module</li>
                        <li>• Estimated completion timeline</li>
                        <li>• Ability to add curated content later</li>
                      </ul>
                    </CardContent>
                  </Card>

                  {/* Submit */}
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
                          Generating Roadmap...
                        </>
                      ) : (
                        <>
                          <Sparkles className="mr-2 h-4 w-4" />
                          Generate Roadmap
                        </>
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
