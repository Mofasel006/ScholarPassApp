import { Skeleton } from "@/components/ui/skeleton";
import { Card, CardContent, CardHeader } from "@/components/ui/card";

interface PageSkeletonProps {
  /** Number of stat/card placeholders in the top row (default 4) */
  cardCount?: number;
  /** Show a full-width content skeleton below the cards (default true) */
  showContent?: boolean;
  /** Show page title skeleton (default true) */
  showTitle?: boolean;
}

/**
 * Reusable page loading skeleton for consistent loading states across routes.
 * Use inside route loading.tsx or Suspense fallback.
 */
export function PageSkeleton({
  cardCount = 4,
  showContent = true,
  showTitle = true,
}: PageSkeletonProps) {
  return (
    <div className="space-y-6">
      {showTitle && (
        <div className="space-y-2">
          <Skeleton className="h-8 w-64" />
          <Skeleton className="h-4 w-96 max-w-full" />
        </div>
      )}
      {cardCount > 0 && (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {Array.from({ length: cardCount }).map((_, i) => (
            <Card key={i}>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <Skeleton className="h-4 w-24" />
                <Skeleton className="h-4 w-4" />
              </CardHeader>
              <CardContent>
                <Skeleton className="h-8 w-16" />
              </CardContent>
            </Card>
          ))}
        </div>
      )}
      {showContent && (
        <Card>
          <CardHeader>
            <Skeleton className="h-6 w-48" />
            <Skeleton className="h-4 w-64 mt-2" />
          </CardHeader>
          <CardContent className="space-y-3">
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-3/4" />
          </CardContent>
        </Card>
      )}
    </div>
  );
}
