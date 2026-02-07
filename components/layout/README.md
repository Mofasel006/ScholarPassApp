# Layout Components

Complete dashboard layout system for the ScholarPass application with sidebar navigation, header bar, and page components.

## 📦 Components

### **DashboardLayout** (`dashboard-layout.tsx`)

Main layout wrapper for all authenticated pages.

```tsx
import { DashboardLayout } from "@/components/layout";

export default function MyPage() {
  return (
    <DashboardLayout>
      <h1>Page Content</h1>
    </DashboardLayout>
  );
}
```

**Features:**
- Automatic sidebar integration
- Header with search and user menu
- Responsive mobile layout
- Content area with proper spacing

---

### **Sidebar** (`sidebar.tsx`)

Collapsible navigation sidebar with menu items.

**Navigation Items:**
- 🏠 Dashboard
- ✅ Assessments
- 🗺️ Roadmaps
- 📚 Content Library
- 👥 Study Buddies
- 🎥 Sessions
- 📊 Analytics
- ⚙️ Settings

**Features:**
- Active route highlighting
- Responsive collapse on mobile
- Lucide React icons
- ScholarPass logo/branding
- Fixed positioning
- Smooth transitions

**State Management:**
Uses Zustand `useUIStore` for sidebar open/close state.

```tsx
// Controlled via UIStore
const { sidebarOpen, toggleSidebar } = useUIStore();
```

---

### **Header** (`header.tsx`)

Top navigation bar with search, notifications, and user menu.

**Features:**
- Mobile menu toggle button
- Global search input
- Notification bell with badge count
- User avatar dropdown menu
- Sticky positioning
- Backdrop blur effect

**Components Used:**
- Search input with icon
- Modal for notifications
- Avatar with fallback
- Badge for notification count
- UserMenu dropdown

**Notifications Example:**
```tsx
<Modal>
  <ModalTrigger asChild>
    <Button variant="ghost" size="icon">
      <Bell className="h-5 w-5" />
      <Badge>3</Badge>
    </Button>
  </ModalTrigger>
  <ModalContent>
    {/* Notification list */}
  </ModalContent>
</Modal>
```

---

### **UserMenu** (`user-menu.tsx`)

Dropdown menu for user profile and account actions.

```tsx
import { UserMenu } from "@/components/layout";
import { Button } from "@/components/ui/button";
import { Avatar } from "@/components/ui/avatar";

<UserMenu>
  <Button variant="ghost">
    <Avatar>...</Avatar>
  </Button>
</UserMenu>
```

**Menu Items:**
- 👤 Profile → `/settings`
- 📊 Analytics → `/analytics`
- ⚙️ Settings → `/settings`
- 🚪 Log out (with confirmation)

**Features:**
- User name and email display
- Navigation to profile pages
- Logout with toast notification
- Destructive styling for logout
- Integrated with auth store

**State Management:**
```tsx
const { user, logout } = useAuthStore();
```

---

### **PageHeader** (`page-header.tsx`)

Reusable page header component for consistent page titles.

```tsx
import { PageHeader } from "@/components/layout";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";

<PageHeader
  title="Dashboard"
  description="Welcome back to your learning hub"
  actions={
    <>
      <Button variant="outline">Secondary</Button>
      <Button>
        <Plus className="mr-2 h-4 w-4" />
        Primary Action
      </Button>
    </>
  }
/>
```

**Props:**
- `title` (required) - Page title
- `description` (optional) - Page description
- `actions` (optional) - Action buttons
- `className` (optional) - Additional classes

**Layout:**
- Title on the left
- Actions on the right
- Description below title
- Responsive flex layout

---

## 🎨 Styling & Theme

All layout components follow the ScholarPass design system:

**Colors:**
- Primary: Indigo (`#6366f1`)
- Background: Dark slate (`#0f172a`)
- Card: Elevated surfaces (`#1e293b`)
- Muted: Subtle text (`#94a3b8`)

**Spacing:**
- Header height: `4rem` (64px)
- Sidebar width: `16rem` (256px)
- Content padding: `1.5rem` (24px)

---

## 📱 Responsive Behavior

### Mobile (< 1024px)
- Sidebar hidden by default
- Menu toggle button in header
- Overlay when sidebar is open
- Full-width content area

### Desktop (≥ 1024px)
- Sidebar always visible
- Content area with left padding
- No menu toggle needed
- Fixed sidebar positioning

**Breakpoint:**
```tsx
className="lg:pl-64" // Content padding on large screens
className="lg:hidden" // Hide on desktop
className="lg:translate-x-0" // Always show on desktop
```

---

## 🔧 State Management

### UI Store (Zustand)
Controls sidebar visibility:

```tsx
// store/ui-store.ts
interface UIState {
  sidebarOpen: boolean;
  setSidebarOpen: (open: boolean) => void;
  toggleSidebar: () => void;
}
```

### Auth Store (Zustand)
Manages user authentication:

```tsx
// store/auth-store.ts
interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  logout: () => void;
}
```

---

## 📖 Usage Examples

### Basic Page with Layout

```tsx
"use client";

import { DashboardLayout, PageHeader } from "@/components/layout";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";

export default function MyPage() {
  return (
    <DashboardLayout>
      <PageHeader
        title="My Page"
        description="Page description"
        actions={
          <Button>
            <Plus className="mr-2 h-4 w-4" />
            New Item
          </Button>
        }
      />
      
      {/* Page content */}
      <div className="grid gap-6">
        {/* Your content here */}
      </div>
    </DashboardLayout>
  );
}
```

### Custom Header Actions

```tsx
<PageHeader
  title="Roadmaps"
  description="Manage your learning paths"
  actions={
    <>
      <Button variant="outline">Filter</Button>
      <Button variant="outline">Sort</Button>
      <Button>
        <Plus className="mr-2 h-4 w-4" />
        Create Roadmap
      </Button>
    </>
  }
/>
```

### Controlling Sidebar Programmatically

```tsx
"use client";

import { useUIStore } from "@/store/ui-store";
import { Button } from "@/components/ui/button";

export function MyComponent() {
  const { toggleSidebar, setSidebarOpen } = useUIStore();

  return (
    <>
      <Button onClick={toggleSidebar}>
        Toggle Sidebar
      </Button>
      <Button onClick={() => setSidebarOpen(false)}>
        Close Sidebar
      </Button>
    </>
  );
}
```

---

## 🚀 Integration Guide

### Step 1: Wrap Your Pages

For authenticated pages, wrap content with `DashboardLayout`:

```tsx
// app/dashboard/page.tsx
import { DashboardLayout } from "@/components/layout";

export default function Dashboard() {
  return (
    <DashboardLayout>
      {/* Your dashboard content */}
    </DashboardLayout>
  );
}
```

### Step 2: Add Page Headers

Use `PageHeader` for consistent page titles:

```tsx
<PageHeader
  title="Dashboard"
  description="Welcome back!"
  actions={<Button>Action</Button>}
/>
```

### Step 3: Handle Authentication

Ensure user is authenticated before showing layout:

```tsx
"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuthStore } from "@/store/auth-store";
import { DashboardLayout } from "@/components/layout";

export default function ProtectedPage() {
  const router = useRouter();
  const { isAuthenticated } = useAuthStore();

  useEffect(() => {
    if (!isAuthenticated) {
      router.push("/login");
    }
  }, [isAuthenticated, router]);

  if (!isAuthenticated) {
    return null; // or loading spinner
  }

  return (
    <DashboardLayout>
      {/* Protected content */}
    </DashboardLayout>
  );
}
```

---

## 🎯 Best Practices

1. **Always use DashboardLayout** for authenticated pages
2. **Include PageHeader** for consistent page titles
3. **Use appropriate action buttons** in PageHeader
4. **Handle mobile responsiveness** - layout auto-adjusts
5. **Manage sidebar state** via UIStore, not local state
6. **Check authentication** before rendering protected content

---

## 🔍 Demo

View the complete layout demo at:
```
/layout-demo
```

This showcases all layout components working together.

---

## ✅ Component Checklist

| Component | Status | Features |
|-----------|--------|----------|
| DashboardLayout | ✅ Complete | Sidebar + Header integration |
| Sidebar | ✅ Complete | 8 nav items, active states, responsive |
| Header | ✅ Complete | Search, notifications, user menu |
| UserMenu | ✅ Complete | Profile, analytics, settings, logout |
| PageHeader | ✅ Complete | Title, description, actions |

**All layout components are production-ready!** 🎉

---

## 📚 Related Documentation

- [UI Components](../ui/README.md) - Base components used in layouts
- [Form Components](../forms/) - Form components with validation
- [Zustand Stores](../../store/) - State management

---

**Layout System Status**: ✅ Complete

All layout components are implemented and ready to use across the application!
