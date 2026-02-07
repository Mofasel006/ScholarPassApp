import { PageSkeleton } from "@/components/loading";

export default function SessionsLoading() {
  return (
    <div className="container mx-auto p-4 sm:p-6">
      <PageSkeleton cardCount={0} showContent />
    </div>
  );
}
