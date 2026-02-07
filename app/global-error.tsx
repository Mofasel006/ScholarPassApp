"use client";

import { useEffect } from "react";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <html lang="en" className="dark">
      <body className="min-h-screen flex flex-col items-center justify-center p-4 bg-[#0f172a] text-[#f8fafc] font-sans">
        <div className="text-center max-w-md">
          <h1 className="text-xl font-semibold mb-2">Something went wrong</h1>
          <p className="text-slate-400 mb-6">
            A critical error occurred. Please refresh the page or try again later.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <button
              onClick={() => reset()}
              className="inline-flex items-center justify-center rounded-md bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-500"
            >
              Try again
            </button>
            <a
              href="/"
              className="inline-flex items-center justify-center rounded-md border border-slate-600 px-4 py-2 text-sm font-medium text-slate-200 hover:bg-slate-800"
            >
              Go home
            </a>
          </div>
        </div>
      </body>
    </html>
  );
}
