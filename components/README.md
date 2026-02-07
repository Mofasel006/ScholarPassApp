# ScholarPass UI Components Library

A comprehensive set of reusable React components built with Radix UI primitives and styled with Tailwind CSS, following the shadcn/ui design system.

## 📦 Components Overview

### Base UI Components (`components/ui/`)

All components are fully typed with TypeScript and support both light and dark themes.

#### **Button** (`button.tsx`)
Versatile button component with multiple variants and sizes.

```tsx
import { Button } from "@/components/ui/button";

// Variants
<Button variant="default">Default</Button>
<Button variant="destructive">Destructive</Button>
<Button variant="outline">Outline</Button>
<Button variant="secondary">Secondary</Button>
<Button variant="ghost">Ghost</Button>
<Button variant="link">Link</Button>
<Button variant="success">Success</Button>
<Button variant="warning">Warning</Button>

// Sizes
<Button size="sm">Small</Button>
<Button size="default">Default</Button>
<Button size="lg">Large</Button>
<Button size="icon">🔥</Button>
```

#### **Card** (`card.tsx`)
Container component for grouping related content.

```tsx
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

<Card>
  <CardHeader>
    <CardTitle>Card Title</CardTitle>
    <CardDescription>Card description</CardDescription>
  </CardHeader>
  <CardContent>
    <p>Content goes here</p>
  </CardContent>
  <CardFooter>
    <Button>Action</Button>
  </CardFooter>
</Card>
```

#### **Input** (`input.tsx`)
Styled text input component.

```tsx
import { Input } from "@/components/ui/input";

<Input type="email" placeholder="Enter email" />
<Input type="password" placeholder="Enter password" />
<Input disabled placeholder="Disabled input" />
```

#### **Label** (`label.tsx`)
Accessible form label component.

```tsx
import { Label } from "@/components/ui/label";

<Label htmlFor="email">Email Address</Label>
<Input id="email" type="email" />
```

#### **Select** (`select.tsx`)
Dropdown select component with search and keyboard navigation.

```tsx
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

<Select>
  <SelectTrigger>
    <SelectValue placeholder="Select option" />
  </SelectTrigger>
  <SelectContent>
    <SelectItem value="option1">Option 1</SelectItem>
    <SelectItem value="option2">Option 2</SelectItem>
  </SelectContent>
</Select>
```

#### **Textarea** (`textarea.tsx`)
Multi-line text input component.

```tsx
import { Textarea } from "@/components/ui/textarea";

<Textarea placeholder="Enter description" rows={4} />
```

#### **Modal/Dialog** (`modal.tsx`)
Accessible modal dialog component.

```tsx
import {
  Modal,
  ModalContent,
  ModalDescription,
  ModalHeader,
  ModalTitle,
  ModalTrigger,
} from "@/components/ui/modal";

<Modal>
  <ModalTrigger asChild>
    <Button>Open Modal</Button>
  </ModalTrigger>
  <ModalContent>
    <ModalHeader>
      <ModalTitle>Modal Title</ModalTitle>
      <ModalDescription>Modal description</ModalDescription>
    </ModalHeader>
    {/* Modal content */}
  </ModalContent>
</Modal>
```

#### **Avatar** (`avatar.tsx`)
User avatar component with fallback support.

```tsx
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

<Avatar>
  <AvatarImage src="/avatars/user.jpg" alt="User" />
  <AvatarFallback>JD</AvatarFallback>
</Avatar>
```

#### **Badge** (`badge.tsx`)
Status indicator badge component.

```tsx
import { Badge } from "@/components/ui/badge";

<Badge>Default</Badge>
<Badge variant="secondary">Secondary</Badge>
<Badge variant="success">Success</Badge>
<Badge variant="warning">Warning</Badge>
<Badge variant="destructive">Destructive</Badge>
<Badge variant="outline">Outline</Badge>
```

#### **Progress** (`progress.tsx`)
Progress bar component.

```tsx
import { Progress } from "@/components/ui/progress";

<Progress value={75} /> // 75% progress
```

#### **Tabs** (`tabs.tsx`)
Tabbed interface component.

```tsx
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

<Tabs defaultValue="tab1">
  <TabsList>
    <TabsTrigger value="tab1">Tab 1</TabsTrigger>
    <TabsTrigger value="tab2">Tab 2</TabsTrigger>
  </TabsList>
  <TabsContent value="tab1">Content 1</TabsContent>
  <TabsContent value="tab2">Content 2</TabsContent>
</Tabs>
```

#### **Toast** (`toast.tsx`, `toaster.tsx`)
Toast notification system.

```tsx
// In your component
import { useToast } from "@/hooks/use-toast";

const { toast, success, error, warning } = useToast();

// Usage
toast({ title: "Title", description: "Description" });
success("Success!", "Action completed");
error("Error!", "Something went wrong");
warning("Warning!", "Please review");
```

#### **Skeleton** (`skeleton.tsx`)
Loading placeholder component.

```tsx
import { Skeleton } from "@/components/ui/skeleton";

<Skeleton className="h-12 w-12 rounded-full" />
<Skeleton className="h-4 w-[250px]" />
```

### Form Components (`components/ui/form.tsx`)

React Hook Form integration with validation support.

#### **Form with Validation**

```tsx
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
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
import { Button } from "@/components/ui/button";

const formSchema = z.object({
  email: z.string().email("Invalid email"),
  password: z.string().min(8, "Password must be at least 8 characters"),
});

function MyForm() {
  const form = useForm({
    resolver: zodResolver(formSchema),
    defaultValues: { email: "", password: "" },
  });

  const onSubmit = (values) => {
    console.log(values);
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)}>
        <FormField
          control={form.control}
          name="email"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Email</FormLabel>
              <FormControl>
                <Input {...field} />
              </FormControl>
              <FormDescription>Your email address</FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />
        <Button type="submit">Submit</Button>
      </form>
    </Form>
  );
}
```

### Pre-built Form Components (`components/forms/`)

#### **LoginForm** (`login-form.tsx`)
Ready-to-use login form with validation.

```tsx
import { LoginForm } from "@/components/forms/login-form";

<LoginForm
  onSubmit={async (values) => {
    // Handle login
    console.log(values); // { email, password }
  }}
/>
```

#### **RegisterForm** (`register-form.tsx`)
Complete registration form with validation.

```tsx
import { RegisterForm } from "@/components/forms/register-form";

<RegisterForm
  onSubmit={async (values) => {
    // Handle registration
    console.log(values); // { username, email, firstName, lastName, password }
  }}
/>
```

## 🎨 Styling

All components use Tailwind CSS and support the following CSS custom properties:

```css
--background: 222.2 84% 4.9%;
--foreground: 210 40% 98%;
--card: 217.2 32.6% 17.5%;
--primary: 245 58% 65%;
--success: 142 76% 36%;
--warning: 38 92% 50%;
--destructive: 0 84.2% 60.2%;
--muted: 215 25% 27%;
--border: 217.2 32.6% 17.5%;
```

## 🔧 Utilities

### `cn()` - Class Name Utility

Merge Tailwind CSS classes with proper precedence.

```tsx
import { cn } from "@/lib/utils";

<div className={cn("base-class", condition && "conditional-class")} />
```

### `useToast()` - Toast Hook

Programmatically trigger toast notifications.

```tsx
import { useToast } from "@/hooks/use-toast";

const { toast, success, error, warning } = useToast();

// Show notifications
toast({ title: "Title", description: "Description" });
success("Success message");
error("Error message");
warning("Warning message");
```

## 📚 Component Demo

View all components in action at `/components-demo` route.

## 🎯 Usage Guidelines

1. **Always use the `cn()` utility** when combining classes for proper Tailwind CSS merging
2. **Wrap forms with `Form` provider** from react-hook-form for validation
3. **Use `FormField` component** for each form input to get automatic error handling
4. **Include `Toaster` in root layout** to enable toast notifications
5. **Prefer composition** - build complex UIs by combining simple components

## 🧩 Component Architecture

All components follow these principles:

- **Accessible**: Built on Radix UI primitives with ARIA support
- **Composable**: Small, focused components that work together
- **Customizable**: Accept className and support all native HTML props
- **Type-safe**: Full TypeScript support with proper type inference
- **Responsive**: Mobile-first design with responsive variants

## 📖 Best Practices

### Form Validation
Always use Zod schemas for validation:

```tsx
const schema = z.object({
  email: z.string().email(),
  age: z.number().min(18),
});
```

### Error Handling
Use toast notifications for user feedback:

```tsx
try {
  await submitForm(data);
  success("Form submitted!");
} catch (err) {
  error("Failed to submit", err.message);
}
```

### Loading States
Use Skeleton components for loading:

```tsx
{isLoading ? (
  <Skeleton className="h-20 w-full" />
) : (
  <Card>...</Card>
)}
```

## 🚀 Next Steps

1. Create layout components (Sidebar, Header, etc.)
2. Build page-specific components
3. Implement authentication flow
4. Add API service integrations

---

**Component Library Status**: ✅ Complete

All base UI components are implemented and ready to use!
