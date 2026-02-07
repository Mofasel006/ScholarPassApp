import { PageSkeleton } from "@/components/loading";

export default function RoadmapLoading() {
  return (
    <div className="container mx-auto p-4 sm:p-6">
      <PageSkeleton cardCount={2} showContent />
    </div>
  );
}
