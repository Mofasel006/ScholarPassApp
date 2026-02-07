"use client";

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
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  Plus,
  BookOpen,
  Users,
  Video,
  TrendingUp,
  Clock,
} from "lucide-react";
import { useAuthStore } from "@/store/auth-store";
import { getInitials } from "@/lib/utils";

export default function DashboardPage() {
  const { user } = useAuthStore();

  return (
    <ProtectedRoute>
      <DashboardLayout>
        <PageHeader
          title={`Welcome back, ${user?.firstName}!`}
          description="Here's what's happening with your learning journey"
          actions={
            <Button>
              <Plus className="mr-2 h-4 w-4" />
              Start Learning
            </Button>
          }
        />

        {/* Stats Grid */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4 mb-6">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                Study Hours
              </CardTitle>
              <Clock className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">24.5</div>
              <p className="text-xs text-muted-foreground">
                +12% from last week
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                Active Roadmaps
              </CardTitle>
              <BookOpen className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">3</div>
              <p className="text-xs text-muted-foreground">
                2 in progress
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                Study Buddies
              </CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">8</div>
              <p className="text-xs text-muted-foreground">
                +2 new connections
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                Sessions Completed
              </CardTitle>
              <Video className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">12</div>
              <p className="text-xs text-muted-foreground">
                +4 this week
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Main Content Grid */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-7">
          {/* Active Roadmap */}
          <Card className="lg:col-span-4">
            <CardHeader>
              <CardTitle>Active Roadmaps</CardTitle>
              <CardDescription>
                Continue your learning journey
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium">Full-Stack Web Development</p>
                    <p className="text-sm text-muted-foreground">
                      Module 4 of 12 • 8 hours/week
                    </p>
                  </div>
                  <Badge>33% Complete</Badge>
                </div>
                <Progress value={33} />
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium">React Advanced Patterns</p>
                    <p className="text-sm text-muted-foreground">
                      Module 6 of 8 • 5 hours/week
                    </p>
                  </div>
                  <Badge variant="success">75% Complete</Badge>
                </div>
                <Progress value={75} />
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium">Data Structures & Algorithms</p>
                    <p className="text-sm text-muted-foreground">
                      Module 2 of 10 • 10 hours/week
                    </p>
                  </div>
                  <Badge variant="outline">20% Complete</Badge>
                </div>
                <Progress value={20} />
              </div>

              <Button variant="outline" className="w-full">
                View All Roadmaps
              </Button>
            </CardContent>
          </Card>

          {/* Sidebar Cards */}
          <div className="lg:col-span-3 space-y-6">
            {/* Upcoming Sessions */}
            <Card>
              <CardHeader>
                <CardTitle>Upcoming Sessions</CardTitle>
                <CardDescription>Your scheduled study sessions</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-start gap-3">
                  <Video className="h-5 w-5 text-primary mt-0.5" />
                  <div className="flex-1">
                    <p className="font-medium text-sm">React Hooks Deep Dive</p>
                    <p className="text-xs text-muted-foreground">
                      Today at 2:00 PM • 60 min
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Video className="h-5 w-5 text-muted-foreground mt-0.5" />
                  <div className="flex-1">
                    <p className="font-medium text-sm">Algorithm Practice</p>
                    <p className="text-xs text-muted-foreground">
                      Tomorrow at 10:00 AM • 90 min
                    </p>
                  </div>
                </div>
                <Button variant="outline" className="w-full" size="sm">
                  View All Sessions
                </Button>
              </CardContent>
            </Card>

            {/* Study Buddies */}
            <Card>
              <CardHeader>
                <CardTitle>Study Buddies</CardTitle>
                <CardDescription>Your learning partners</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex -space-x-2 mb-4">
                  <Avatar className="border-2 border-background">
                    <AvatarImage src="https://github.com/shadcn.png" />
                    <AvatarFallback>JD</AvatarFallback>
                  </Avatar>
                  <Avatar className="border-2 border-background">
                    <AvatarFallback>SK</AvatarFallback>
                  </Avatar>
                  <Avatar className="border-2 border-background">
                    <AvatarFallback>MJ</AvatarFallback>
                  </Avatar>
                  <Avatar className="border-2 border-background">
                    <AvatarFallback>AL</AvatarFallback>
                  </Avatar>
                  <Avatar className="border-2 border-background bg-muted">
                    <AvatarFallback>+4</AvatarFallback>
                  </Avatar>
                </div>
                <Button variant="outline" className="w-full" size="sm">
                  Find More Buddies
                </Button>
              </CardContent>
            </Card>

            {/* Recent Activity */}
            <Card>
              <CardHeader>
                <CardTitle>Recent Activity</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center gap-3 text-sm">
                  <TrendingUp className="h-4 w-4 text-success" />
                  <span className="text-muted-foreground">
                    Completed Module 4 in React
                  </span>
                </div>
                <div className="flex items-center gap-3 text-sm">
                  <Users className="h-4 w-4 text-primary" />
                  <span className="text-muted-foreground">
                    Connected with 2 new buddies
                  </span>
                </div>
                <div className="flex items-center gap-3 text-sm">
                  <Video className="h-4 w-4 text-warning" />
                  <span className="text-muted-foreground">
                    Attended study session
                  </span>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="mt-6">
          <h2 className="text-lg font-semibold mb-4">Quick Actions</h2>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            <Button variant="outline" className="h-24 flex-col">
              <BookOpen className="h-6 w-6 mb-2" />
              <span>Take Assessment</span>
            </Button>
            <Button variant="outline" className="h-24 flex-col">
              <TrendingUp className="h-6 w-6 mb-2" />
              <span>Generate Roadmap</span>
            </Button>
            <Button variant="outline" className="h-24 flex-col">
              <Users className="h-6 w-6 mb-2" />
              <span>Find Study Buddy</span>
            </Button>
            <Button variant="outline" className="h-24 flex-col">
              <Video className="h-6 w-6 mb-2" />
              <span>Schedule Session</span>
            </Button>
          </div>
        </div>
      </DashboardLayout>
    </ProtectedRoute>
  );
}
