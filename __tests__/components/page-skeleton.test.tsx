import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { PageSkeleton } from "@/components/loading/page-skeleton";

describe("PageSkeleton", () => {
  it("renders without throwing when cardCount > 0", () => {
    const { container } = render(<PageSkeleton cardCount={4} />);
    expect(container.firstChild).toBeTruthy();
  });

  it("renders when cardCount is 0", () => {
    const { container } = render(<PageSkeleton cardCount={0} showContent />);
    expect(container.firstChild).toBeTruthy();
  });

  it("renders with showTitle and no cards", () => {
    const { container } = render(
      <PageSkeleton showTitle cardCount={0} showContent={false} />
    );
    expect(container.firstChild).toBeTruthy();
  });
});
