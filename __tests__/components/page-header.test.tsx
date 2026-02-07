import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { PageHeader } from "@/components/layout/page-header";

describe("PageHeader", () => {
  it("renders title", () => {
    render(<PageHeader title="Dashboard" />);
    expect(screen.getByRole("heading", { level: 1, name: /dashboard/i })).toBeInTheDocument();
  });

  it("renders description when provided", () => {
    render(
      <PageHeader title="Settings" description="Manage your account" />
    );
    expect(screen.getByText(/manage your account/i)).toBeInTheDocument();
  });

  it("renders actions when provided", () => {
    render(
      <PageHeader
        title="Test"
        actions={<button type="button">Save</button>}
      />
    );
    expect(screen.getByRole("button", { name: /save/i })).toBeInTheDocument();
  });
});
