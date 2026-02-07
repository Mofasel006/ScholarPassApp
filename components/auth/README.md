# Authentication Components

Complete authentication system for ScholarPass with protected routes, auth state management, and automatic token handling.

## 📦 Components

### **ProtectedRoute** (`protected-route.tsx`)

Wrapper component for pages that require authentication.

```tsx
import { ProtectedRoute } from "@/components/auth";
import { DashboardLayout } from "@/components/layout";

export default function ProtectedPage() {
  return (
    <ProtectedRoute>
      <DashboardLayout>
        {/* Protected content */}
      </DashboardLayout>
    </ProtectedRoute>
  );
}
```

**Features:**
- ✅ Automatic authentication check
- ✅ Redirects to `/login` if not authenticated
- ✅ Fetches current user from API
- ✅ Updates auth store with user data
- ✅ Shows loading spinner during check
- ✅ Only renders children when authenticated

**Flow:**
1. Component mounts
2. Checks if user exists in store
3. If no user, fetches from API (`/api/users/me`)
4. If fetch succeeds → user is authenticated
5. If fetch fails → redirects to `/login`
6. Shows loading state during check
7. Renders children when authenticated

---

### **AuthCookieSync** (`auth-cookie-sync.tsx`)

Background component that syncs auth state from cookies on app load.

```tsx
// Already included in root layout
import { AuthCookieSync } from "@/components/auth";

export default function RootLayout({ children }) {
  return (
    <html>
      <body>
        <AuthCookieSync />
        {children}
      </body>
    </html>
  );
}
```

**Features:**
- ✅ Runs once on app mount
- ✅ Checks for valid session
- ✅ Syncs user to auth store
- ✅ Doesn't render anything (invisible)
- ✅ Handles missing/invalid sessions gracefully

**Purpose:**
- Maintains authentication across page refreshes
- Restores user session from HTTP-only cookies
- Prevents flash of unauthenticated content

---

## 🔐 Authentication Pages

### **Login Page** (`app/(auth)/login/page.tsx`)

User login page with form validation.

**Route:** `/login`

**Features:**
- ✅ Email + password form
- ✅ Form validation (Zod)
- ✅ Loading states
- ✅ Error handling with toast
- ✅ Success redirect to dashboard
- ✅ "Forgot password" link
- ✅ "Create account" link
- ✅ Terms and privacy links
- ✅ Gradient background
- ✅ ScholarPass branding

**Flow:**
1. User enters credentials
2. Form validates inputs
3. Calls `authService.login()`
4. On success:
   - Stores user in auth store
   - Shows success toast
   - Redirects to `/dashboard`
5. On error:
   - Shows error toast with message
   - Form remains for retry

---

### **Register Page** (`app/(auth)/register/page.tsx`)

User registration page with full form validation.

**Route:** `/register`

**Features:**
- ✅ Username, email, name, password fields
- ✅ Password confirmation matching
- ✅ Password strength validation
- ✅ Form validation (Zod)
- ✅ Loading states
- ✅ Error handling with toast
- ✅ Success redirect to dashboard
- ✅ "Sign in" link for existing users
- ✅ Terms and privacy links
- ✅ ScholarPass branding

**Validation Rules:**
- Username: 3-20 chars, alphanumeric + underscore
- Email: Valid email format
- Password: 8+ chars, uppercase, lowercase, number
- Confirm Password: Must match password

---

## 🎯 Authentication Flow

### Registration Flow

```
User → Register Page
  ↓
Fill Form & Submit
  ↓
Validation (Zod Schema)
  ↓
authService.register()
  ↓
POST /api/auth/register
  ↓
Backend validates & creates user
  ↓
Returns user + tokens (HTTP-only cookies)
  ↓
Frontend stores user in auth store
  ↓
Success toast shown
  ↓
Redirect to /dashboard
```

### Login Flow

```
User → Login Page
  ↓
Enter Credentials & Submit
  ↓
Validation (Zod Schema)
  ↓
authService.login()
  ↓
POST /api/auth/login
  ↓
Backend validates credentials
  ↓
Returns user + tokens (HTTP-only cookies)
  ↓
Frontend stores user in auth store
  ↓
Success toast shown
  ↓
Redirect to /dashboard
```

### Protected Route Flow

```
User visits /dashboard
  ↓
ProtectedRoute mounts
  ↓
Check: user in store?
  ↓
No → authService.getCurrentUser()
  ↓
GET /api/users/me (with cookies)
  ↓
Valid session?
  ↓
Yes → Store user, show page
No → Redirect to /login
```

### Logout Flow

```
User clicks "Logout" in menu
  ↓
authService.logout()
  ↓
POST /api/auth/logout
  ↓
Clear cookies (backend)
  ↓
Clear user from store (frontend)
  ↓
Show success toast
  ↓
Redirect to /login
```

---

## 🔧 State Management

### Auth Store (Zustand)

```tsx
interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  setUser: (user: User | null) => void;
  setAuthenticated: (isAuthenticated: boolean) => void;
  setLoading: (isLoading: boolean) => void;
  logout: () => void;
}
```

**Usage:**

```tsx
import { useAuthStore } from "@/store/auth-store";

function MyComponent() {
  const { user, isAuthenticated, setUser, logout } = useAuthStore();

  if (!isAuthenticated) {
    return <div>Not logged in</div>;
  }

  return (
    <div>
      <p>Welcome, {user.firstName}!</p>
      <button onClick={logout}>Logout</button>
    </div>
  );
}
```

---

## 📖 Usage Examples

### Creating a Protected Page

```tsx
"use client";

import { ProtectedRoute } from "@/components/auth";
import { DashboardLayout, PageHeader } from "@/components/layout";

export default function MyProtectedPage() {
  return (
    <ProtectedRoute>
      <DashboardLayout>
        <PageHeader title="My Page" />
        {/* Your protected content */}
      </DashboardLayout>
    </ProtectedRoute>
  );
}
```

### Accessing User Data

```tsx
"use client";

import { useAuthStore } from "@/store/auth-store";

export function UserProfile() {
  const { user } = useAuthStore();

  return (
    <div>
      <h1>Welcome, {user?.firstName}!</h1>
      <p>Email: {user?.email}</p>
    </div>
  );
}
```

### Custom Login Handler

```tsx
import { authService } from "@/services";
import { useAuthStore } from "@/store/auth-store";
import { useRouter } from "next/navigation";

export function CustomLogin() {
  const router = useRouter();
  const { setUser } = useAuthStore();

  const handleLogin = async (email: string, password: string) => {
    try {
      const { user, tokens } = await authService.login({ email, password });
      setUser(user);
      router.push("/dashboard");
    } catch (error) {
      console.error("Login failed", error);
    }
  };

  return <form>{/* form fields */}</form>;
}
```

### Conditional Rendering Based on Auth

```tsx
import { useAuthStore } from "@/store/auth-store";
import Link from "next/link";

export function Navigation() {
  const { isAuthenticated, user } = useAuthStore();

  return (
    <nav>
      {isAuthenticated ? (
        <>
          <span>Welcome, {user?.firstName}</span>
          <Link href="/dashboard">Dashboard</Link>
        </>
      ) : (
        <>
          <Link href="/login">Login</Link>
          <Link href="/register">Register</Link>
        </>
      )}
    </nav>
  );
}
```

---

## 🎨 Styling

Both auth pages use a consistent design:

**Layout:**
- Centered card on gradient background
- ScholarPass logo at top
- Card with title, description, form
- Links at bottom

**Colors:**
- Background: Gradient from dark to primary/5
- Card: Dark theme card background
- Primary: Indigo accent
- Text: Muted foreground for descriptions

**Responsive:**
- Mobile: Full width with padding
- Desktop: Max width 28rem (448px)

---

## 🔒 Security Features

### 1. HTTP-Only Cookies
- Tokens stored in HTTP-only cookies (backend)
- Not accessible via JavaScript
- Prevents XSS attacks

### 2. Automatic Token Refresh
- Access token expires in 7 days
- Refresh token used to get new access token
- Handled automatically by `apiClient`

### 3. Protected Routes
- All dashboard pages wrapped with `ProtectedRoute`
- Automatic redirect if not authenticated
- Session validation on every page load

### 4. Form Validation
- Client-side validation with Zod
- Server-side validation (backend)
- Clear error messages

### 5. Password Requirements
- Minimum 8 characters
- At least one uppercase letter
- At least one lowercase letter
- At least one number

---

## 🧪 Testing

### Test Login

```tsx
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import LoginPage from "@/app/(auth)/login/page";

describe("LoginPage", () => {
  it("should login successfully", async () => {
    render(<LoginPage />);

    fireEvent.change(screen.getByLabelText(/email/i), {
      target: { value: "test@example.com" },
    });
    fireEvent.change(screen.getByLabelText(/password/i), {
      target: { value: "Password123!" },
    });

    fireEvent.click(screen.getByRole("button", { name: /sign in/i }));

    await waitFor(() => {
      expect(mockRouter.push).toHaveBeenCalledWith("/dashboard");
    });
  });
});
```

### Test Protected Route

```tsx
import { render, screen } from "@testing-library/react";
import { ProtectedRoute } from "@/components/auth";

describe("ProtectedRoute", () => {
  it("should redirect if not authenticated", () => {
    const mockPush = jest.fn();
    jest.mock("next/navigation", () => ({
      useRouter: () => ({ push: mockPush }),
    }));

    render(
      <ProtectedRoute>
        <div>Protected Content</div>
      </ProtectedRoute>
    );

    expect(mockPush).toHaveBeenCalledWith("/login");
  });
});
```

---

## ✅ Checklist

| Feature | Status |
|---------|--------|
| Login Page | ✅ Complete |
| Register Page | ✅ Complete |
| Protected Route Component | ✅ Complete |
| Auth Cookie Sync | ✅ Complete |
| Auth Store Integration | ✅ Complete |
| Token Management | ✅ Complete |
| Form Validation | ✅ Complete |
| Error Handling | ✅ Complete |
| Loading States | ✅ Complete |
| Redirect Logic | ✅ Complete |
| Toast Notifications | ✅ Complete |

**Authentication System Status**: ✅ Complete

All authentication components and pages are production-ready!
