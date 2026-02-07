"use client";

import { useState, useEffect } from "react";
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
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  ArrowLeft,
  Loader2,
  Video,
  Users,
  Mic,
  Calendar,
  Clock,
} from "lucide-react";
import { sessionService, buddyService } from "@/services";
import { StudyBuddy } from "@/types";
import { useToast } from "@/hooks/use-toast";
import { getInitials } from "@/lib/utils";
import { cn } from "@/lib/utils";

const sessionSchema = z.object({
  name: z.string().min(1, "Session name is required").max(100),
  scheduledAt: z.string().min(1, "Date and time is required"),
  duration: z.coerce.number().min(15, "Minimum 15 minutes").max(240, "Maximum 4 hours"),
  topics: z.string().optional(),
  transcriptEnabled: z.boolean(),
});

type SessionFormValues = z.infer<typeof sessionSchema>;

const DURATION_OPTIONS = [15, 30, 45, 60, 90, 120, 180, 240];

export default function NewSessionPage() {
  const router = useRouter();
  const { success, error } = useToast();
  const [isLoading, setIsLoading] = useState(false);
  const [buddies, setBuddies] = useState<StudyBuddy[]>([]);
  const [loadingBuddies, setLoadingBuddies] = useState(true);
  const [selectedParticipantIds, setSelectedParticipantIds] = useState<number[]>([]);

  useEffect(() => {
    async function loadBuddies() {
      try {
        const data = await buddyService.getMyBuddies();
        setBuddies(data);
      } catch {
        // Non-blocking; user can still create session without buddies
      } finally {
        setLoadingBuddies(false);
      }
    }
    loadBuddies();
  }, []);

  const form = useForm<SessionFormValues>({
    resolver: zodResolver(sessionSchema),
    defaultValues: {
      name: "",
      scheduledAt: "",
      duration: 60,
      topics: "",
      transcriptEnabled: true,
    },
  });

  const toggleParticipant = (userId: number) => {
    setSelectedParticipantIds((prev) =>
      prev.includes(userId) ? prev.filter((id) => id !== userId) : [...prev, userId]
    );
  };

  const onSubmit = async (values: SessionFormValues) => {
    setIsLoading(true);
    try {
      const topics = values.topics
        ? values.topics.split(",").map((t) => t.trim()).filter(Boolean)
        : [];
      const session = await sessionService.create({
        name: values.name,
        scheduledAt: new Date(values.scheduledAt).toISOString(),
        duration: values.duration,
        topics,
        participantIds: selectedParticipantIds,
        transcriptEnabled: values.transcriptEnabled,
      });
      success("Session created!", "Invites will be sent to selected buddies.");
      router.push("/sessions");
    } catch (err: unknown) {
      const msg =
        err && typeof err === "object" && "response" in err
          ? (err as { response?: { data?: { error?: string } } }).response?.data?.error
          : null;
      error("Failed to create session", msg || "Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const minDateTime = new Date();
  minDateTime.setMinutes(minDateTime.getMinutes() - minDateTime.getTimezoneOffset());
  const defaultScheduled = minDateTime.toISOString().slice(0, 16);

  return (
    <ProtectedRoute>
      <DashboardLayout>
        <PageHeader
          title="Create Session"
          description="Schedule a video study session with your buddies"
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
                <Video className="h-6 w-6 text-primary" />
                New Study Session
              </CardTitle>
              <CardDescription>
                Set a time, invite buddies, and enable AI transcript if you want
                live notes.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Form {...form}>
                <form
                  onSubmit={form.handleSubmit(onSubmit)}
                  className="space-y-6"
                >
                  <FormField
                    control={form.control}
                    name="name"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Session name</FormLabel>
                        <FormControl>
                          <Input
                            placeholder="e.g. Calculus review with Alex"
                            {...field}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <div className="grid gap-4 sm:grid-cols-2">
                    <FormField
                      control={form.control}
                      name="scheduledAt"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="flex items-center gap-2">
                            <Calendar className="h-4 w-4" />
                            Date & time
                          </FormLabel>
                          <FormControl>
                            <Input
                              type="datetime-local"
                              min={defaultScheduled}
                              {...field}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="duration"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="flex items-center gap-2">
                            <Clock className="h-4 w-4" />
                            Duration (minutes)
                          </FormLabel>
                          <FormControl>
                            <select
                              className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                              value={field.value}
                              onChange={(e) =>
                                field.onChange(Number(e.target.value))
                              }
                            >
                              {DURATION_OPTIONS.map((m) => (
                                <option key={m} value={m}>
                                  {m === 60 ? "1 hour" : m < 60 ? `${m} min` : `${m / 60} hours`}
                                </option>
                              ))}
                            </select>
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>

                  <FormField
                    control={form.control}
                    name="topics"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Topics (optional)</FormLabel>
                        <FormControl>
                          <Input
                            placeholder="e.g. Limits, Derivatives (comma-separated)"
                            {...field}
                          />
                        </FormControl>
                        <FormDescription>
                          What you plan to study in this session
                        </FormDescription>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <div className="space-y-3">
                    <FormLabel className="flex items-center gap-2">
                      <Users className="h-4 w-4" />
                      Invite buddies
                    </FormLabel>
                    {loadingBuddies ? (
                      <p className="text-sm text-muted-foreground">
                        Loading buddies...
                      </p>
                    ) : buddies.length === 0 ? (
                      <p className="text-sm text-muted-foreground">
                        No buddies yet. Add study buddies from the Buddies page
                        first.
                      </p>
                    ) : (
                      <div className="flex flex-wrap gap-2">
                        {buddies.map((buddy) => {
                          const selected = selectedParticipantIds.includes(
                            buddy.userId
                          );
                          return (
                            <button
                              key={buddy.userId}
                              type="button"
                              onClick={() => toggleParticipant(buddy.userId)}
                              className={cn(
                                "flex items-center gap-2 rounded-full border px-3 py-1.5 text-sm transition-colors",
                                selected
                                  ? "border-primary bg-primary/10 text-primary"
                                  : "border-border hover:border-primary/50"
                              )}
                            >
                              <Avatar className="h-6 w-6">
                                <AvatarImage src={buddy.avatarUrl} />
                                <AvatarFallback className="text-xs">
                                  {getInitials(
                                    `${buddy.firstName} ${buddy.lastName}`.trim() ||
                                      buddy.username
                                  )}
                                </AvatarFallback>
                              </Avatar>
                              {buddy.firstName || buddy.username}
                              {selected && (
                                <Badge variant="secondary" className="text-xs">
                                  Invited
                                </Badge>
                              )}
                            </button>
                          );
                        })}
                      </div>
                    )}
                  </div>

                  <FormField
                    control={form.control}
                    name="transcriptEnabled"
                    render={({ field }) => (
                      <FormItem className="flex flex-row items-start gap-3 space-y-0 rounded-lg border p-4">
                        <FormControl>
                          <input
                            type="checkbox"
                            className="h-4 w-4 rounded border-input"
                            checked={field.value}
                            onChange={(e) => field.onChange(e.target.checked)}
                          />
                        </FormControl>
                        <div className="space-y-1 leading-none">
                          <FormLabel className="flex items-center gap-2">
                            <Mic className="h-4 w-4" />
                            AI transcript
                          </FormLabel>
                          <FormDescription>
                            Enable live transcription and AI notes during the
                            session
                          </FormDescription>
                        </div>
                      </FormItem>
                    )}
                  />

                  <div className="flex gap-3">
                    <Button type="submit" disabled={isLoading}>
                      {isLoading ? (
                        <>
                          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                          Creating...
                        </>
                      ) : (
                        "Create Session"
                      )}
                    </Button>
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() => router.push("/sessions")}
                    >
                      Cancel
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
