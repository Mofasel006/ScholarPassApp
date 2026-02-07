import { PageSkeleton } from "@/components/loading";

export default function DashboardLoading() {
  return (
    <div className="container mx-auto p-4 sm:p-6">
      <PageSkeleton cardCount={4} showContent />
    </div>
  );
}
