import { PageSkeleton } from "@/components/loading";

export default function AssessmentLoading() {
  return (
    <div className="container mx-auto p-4 sm:p-6">
      <PageSkeleton cardCount={3} showContent />
    </div>
  );
}
