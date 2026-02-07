"use client";

import { useState, useEffect, useRef } from "react";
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
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Label } from "@/components/ui/label";
import { Skeleton } from "@/components/ui/skeleton";
import {
  User,
  Camera,
  Bell,
  Shield,
  Lock,
  Loader2,
  Save,
} from "lucide-react";
import { userService, authService } from "@/services";
import { useAuthStore } from "@/store/auth-store";
import { useToast } from "@/hooks/use-toast";
import { getInitials } from "@/lib/utils";

const profileSchema = z.object({
  firstName: z.string().min(1, "First name is required"),
  lastName: z.string().min(1, "Last name is required"),
  username: z.string().min(1, "Username is required"),
  email: z.string().email("Valid email is required"),
});

type ProfileFormValues = z.infer<typeof profileSchema>;

export default function SettingsPage() {
  const { user, setUser, logout } = useAuthStore();
  const { success, error } = useToast();
  const [loadingProfile, setLoadingProfile] = useState(true);
  const [savingProfile, setSavingProfile] = useState(false);
  const [uploadingAvatar, setUploadingAvatar] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [emailNotifications, setEmailNotifications] = useState(true);
  const [sessionReminders, setSessionReminders] = useState(true);
  const [weeklyDigest, setWeeklyDigest] = useState(false);

  const [profileVisible, setProfileVisible] = useState(true);
  const [showActivity, setShowActivity] = useState(true);

  const form = useForm<ProfileFormValues>({
    resolver: zodResolver(profileSchema),
    defaultValues: {
      firstName: "",
      lastName: "",
      username: "",
      email: "",
    },
  });

  useEffect(() => {
    async function loadProfile() {
      try {
        const data = await userService.getProfile();
        setUser(data);
        form.reset({
          firstName: data.firstName ?? "",
          lastName: data.lastName ?? "",
          username: data.username ?? "",
          email: data.email ?? "",
        });
      } catch (err: unknown) {
        const message = err instanceof Error ? err.message : "Failed to load profile";
        error("Failed to load profile", message);
      } finally {
        setLoadingProfile(false);
      }
    }
    loadProfile();
  }, [error, setUser, form]);

  const onProfileSubmit = async (values: ProfileFormValues) => {
    setSavingProfile(true);
    try {
      const updated = await userService.updateProfile(values);
      setUser(updated);
      success("Profile updated", "Your changes have been saved.");
    } catch (err: unknown) {
      const msg =
        err && typeof err === "object" && "response" in err
          ? (err as { response?: { data?: { error?: string } } }).response?.data?.error
          : null;
      error("Failed to update profile", msg || "Please try again.");
    } finally {
      setSavingProfile(false);
    }
  };

  const handleAvatarChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !file.type.startsWith("image/")) {
      error("Invalid file", "Please choose an image file (JPEG, PNG, etc.).");
      return;
    }
    setUploadingAvatar(true);
    try {
      const { avatarUrl } = await userService.uploadAvatar(file);
      if (user) setUser({ ...user, avatarUrl });
      success("Avatar updated", "Your profile picture has been updated.");
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : "Failed to upload avatar";
      error("Upload failed", message);
    } finally {
      setUploadingAvatar(false);
      e.target.value = "";
    }
  };

  if (loadingProfile) {
    return (
      <ProtectedRoute>
        <DashboardLayout>
          <PageHeader title="Settings" description="Manage your account" />
          <div className="space-y-6">
            <Skeleton className="h-48 w-full" />
            <Skeleton className="h-32 w-full" />
          </div>
        </DashboardLayout>
      </ProtectedRoute>
    );
  }

  return (
    <ProtectedRoute>
      <DashboardLayout>
        <PageHeader
          title="Settings"
          description="Manage your profile, notifications, and privacy"
        />

        <div className="max-w-2xl space-y-6">
          {/* Profile */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <User className="h-5 w-5" />
                Profile
              </CardTitle>
              <CardDescription>
                Update your name and email. Changes are visible across the app.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex items-center gap-6">
                <div className="relative">
                  <Avatar className="h-24 w-24">
                    <AvatarImage src={user?.avatarUrl} />
                    <AvatarFallback className="text-2xl">
                      {getInitials(
                        `${user?.firstName ?? ""} ${user?.lastName ?? ""}`.trim() ||
                          user?.username ??
                          ""
                      )}
                    </AvatarFallback>
                  </Avatar>
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={handleAvatarChange}
                    disabled={uploadingAvatar}
                  />
                  <Button
                    type="button"
                    size="icon"
                    variant="secondary"
                    className="absolute bottom-0 right-0 h-8 w-8 rounded-full"
                    onClick={() => fileInputRef.current?.click()}
                    disabled={uploadingAvatar}
                  >
                    {uploadingAvatar ? (
                      <Loader2 className="h-4 w-4 animate-spin" />
                    ) : (
                      <Camera className="h-4 w-4" />
                    )}
                  </Button>
                </div>
                <div>
                  <p className="font-medium">Profile photo</p>
                  <p className="text-sm text-muted-foreground">
                    Click the camera icon to upload a new avatar (JPG, PNG).
                  </p>
                </div>
              </div>

              <Form {...form}>
                <form
                  onSubmit={form.handleSubmit(onProfileSubmit)}
                  className="space-y-4"
                >
                  <div className="grid gap-4 sm:grid-cols-2">
                    <FormField
                      control={form.control}
                      name="firstName"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>First name</FormLabel>
                          <FormControl>
                            <Input {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="lastName"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Last name</FormLabel>
                          <FormControl>
                            <Input {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                  <FormField
                    control={form.control}
                    name="username"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Username</FormLabel>
                        <FormControl>
                          <Input {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="email"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Email</FormLabel>
                        <FormControl>
                          <Input type="email" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <Button type="submit" disabled={savingProfile}>
                    {savingProfile ? (
                      <>
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        Saving...
                      </>
                    ) : (
                      <>
                        <Save className="mr-2 h-4 w-4" />
                        Save changes
                      </>
                    )}
                  </Button>
                </form>
              </Form>
            </CardContent>
          </Card>

          {/* Notifications */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Bell className="h-5 w-5" />
                Notifications
              </CardTitle>
              <CardDescription>
                Choose how you want to be notified. (Preferences are saved locally for now.)
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between rounded-lg border p-4">
                <div>
                  <Label className="font-medium">Email notifications</Label>
                  <p className="text-sm text-muted-foreground">
                    Receive updates and important account emails
                  </p>
                </div>
                <input
                  type="checkbox"
                  className="h-4 w-4 rounded border-input"
                  checked={emailNotifications}
                  onChange={(e) => setEmailNotifications(e.target.checked)}
                />
              </div>
              <div className="flex items-center justify-between rounded-lg border p-4">
                <div>
                  <Label className="font-medium">Session reminders</Label>
                  <p className="text-sm text-muted-foreground">
                    Get reminded before scheduled study sessions
                  </p>
                </div>
                <input
                  type="checkbox"
                  className="h-4 w-4 rounded border-input"
                  checked={sessionReminders}
                  onChange={(e) => setSessionReminders(e.target.checked)}
                />
              </div>
              <div className="flex items-center justify-between rounded-lg border p-4">
                <div>
                  <Label className="font-medium">Weekly digest</Label>
                  <p className="text-sm text-muted-foreground">
                    Summary of your progress and activity
                  </p>
                </div>
                <input
                  type="checkbox"
                  className="h-4 w-4 rounded border-input"
                  checked={weeklyDigest}
                  onChange={(e) => setWeeklyDigest(e.target.checked)}
                />
              </div>
            </CardContent>
          </Card>

          {/* Privacy */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Shield className="h-5 w-5" />
                Privacy
              </CardTitle>
              <CardDescription>
                Control what others can see. (Preferences are saved locally for now.)
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between rounded-lg border p-4">
                <div>
                  <Label className="font-medium">Profile visible to buddies</Label>
                  <p className="text-sm text-muted-foreground">
                    Allow study buddies to see your profile and activity
                  </p>
                </div>
                <input
                  type="checkbox"
                  className="h-4 w-4 rounded border-input"
                  checked={profileVisible}
                  onChange={(e) => setProfileVisible(e.target.checked)}
                />
              </div>
              <div className="flex items-center justify-between rounded-lg border p-4">
                <div>
                  <Label className="font-medium">Show activity</Label>
                  <p className="text-sm text-muted-foreground">
                    Display your recent progress on your profile
                  </p>
                </div>
                <input
                  type="checkbox"
                  className="h-4 w-4 rounded border-input"
                  checked={showActivity}
                  onChange={(e) => setShowActivity(e.target.checked)}
                />
              </div>
            </CardContent>
          </Card>

          {/* Account security */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Lock className="h-5 w-5" />
                Account security
              </CardTitle>
              <CardDescription>
                Manage your account and sign-in options.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="rounded-lg border p-4">
                <p className="text-sm font-medium">Password</p>
                <p className="text-sm text-muted-foreground mb-3">
                  Change your password from a secure device. If your API supports it, use the change-password endpoint.
                </p>
                <Button variant="outline" size="sm" disabled>
                  Change password (API required)
                </Button>
              </div>
              <div className="rounded-lg border border-destructive/50 p-4">
                <p className="text-sm font-medium text-destructive">Sign out everywhere</p>
                <p className="text-sm text-muted-foreground mb-3">
                  Log out of this device. You will need to sign in again.
                </p>
                <Button
                  variant="outline"
                  size="sm"
                  className="text-destructive border-destructive/50 hover:bg-destructive/10"
                  onClick={async () => {
                    try {
                      await authService.logout();
                    } catch {
                      // Proceed with local logout even if API fails
                    }
                    logout();
                    success("Logged out", "See you next time!");
                    window.location.href = "/login";
                  }}
                >
                  Log out
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </DashboardLayout>
    </ProtectedRoute>
  );
}
