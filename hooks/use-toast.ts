import { useUIStore } from "@/store/ui-store";

export function useToast() {
  const { addToast } = useUIStore();

  return {
    toast: ({
      title,
      description,
      variant = "default",
    }: {
      title?: string;
      description?: string;
      variant?: "default" | "success" | "error" | "warning";
    }) => {
      addToast({ title, description, variant });
    },
    success: (title: string, description?: string) => {
      addToast({ title, description, variant: "success" });
    },
    error: (title: string, description?: string) => {
      addToast({ title, description, variant: "error" });
    },
    warning: (title: string, description?: string) => {
      addToast({ title, description, variant: "warning" });
    },
  };
}
