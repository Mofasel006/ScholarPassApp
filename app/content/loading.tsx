import { PageSkeleton } from "@/components/loading";

export default function ContentLoading() {
  return (
    <div className="container mx-auto p-4 sm:p-6">
      <PageSkeleton cardCount={0} showTitle showContent />
    </div>
  );
}
