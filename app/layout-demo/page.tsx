"use client";

import { DashboardLayout } from "@/components/layout/dashboard-layout";
import { PageHeader } from "@/components/layout/page-header";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Plus } from "lucide-react";

export default function LayoutDemo() {
  return (
    <DashboardLayout>
      <PageHeader
        title="Layout Demo"
        description="Showcase of the dashboard layout components"
        actions={
          <>
            <Button variant="outline">Secondary Action</Button>
            <Button>
              <Plus className="mr-2 h-4 w-4" />
              Primary Action
            </Button>
          </>
        }
      />

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <Card>
          <CardHeader>
            <CardTitle>Dashboard Layout</CardTitle>
            <CardDescription>Main authenticated layout wrapper</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">
              The DashboardLayout component wraps all authenticated pages with
              sidebar and header navigation.
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Sidebar Navigation</CardTitle>
            <CardDescription>Collapsible sidebar menu</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">
              The sidebar includes navigation links to all major sections with
              active state highlighting.
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Header Bar</CardTitle>
            <CardDescription>Top navigation with search and user menu</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">
              The header includes global search, notifications, and user profile
              menu with dropdown actions.
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Page Header</CardTitle>
            <CardDescription>Consistent page title component</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">
              The PageHeader component provides a consistent title, description,
              and action buttons for each page.
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Responsive Design</CardTitle>
            <CardDescription>Mobile-first layout</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">
              The layout automatically adapts to different screen sizes with a
              collapsible sidebar on mobile devices.
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>User Menu</CardTitle>
            <CardDescription>Profile and account actions</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">
              The user menu dropdown provides quick access to profile, analytics,
              settings, and logout functionality.
            </p>
          </CardContent>
        </Card>
      </div>

      <div className="mt-8">
        <h2 className="text-2xl font-bold mb-4">Layout Features</h2>
        <div className="grid gap-4 md:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle>Navigation Items</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2 text-sm">
                <li>✅ Dashboard</li>
                <li>✅ Assessments</li>
                <li>✅ Roadmaps</li>
                <li>✅ Content Library</li>
                <li>✅ Study Buddies</li>
                <li>✅ Sessions</li>
                <li>✅ Analytics</li>
                <li>✅ Settings</li>
              </ul>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Header Features</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2 text-sm">
                <li>✅ Mobile menu toggle</li>
                <li>✅ Global search bar</li>
                <li>✅ Notification bell with badge</li>
                <li>✅ User avatar with dropdown</li>
                <li>✅ Quick profile access</li>
                <li>✅ Logout functionality</li>
              </ul>
            </CardContent>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  );
}
