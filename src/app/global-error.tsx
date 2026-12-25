"use client";

import { useEffect } from "react";
import { RefreshCw } from "lucide-react";

import "./globals.css";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("Unhandled global error:", error);
  }, [error]);

  return (
    <html lang="en">
      <body className="min-h-screen bg-[#fdf8f0] text-[#1f2a22] antialiased">
        <main className="mx-auto flex min-h-screen w-full max-w-[90rem] flex-col items-center justify-center px-5 py-12 text-center sm:px-8 sm:py-16">
          <h1 className="text-3xl font-extrabold tracking-tight text-[#17361f] sm:text-4xl md:text-5xl">
            Something <span className="text-[#fc4d02]">Went Wrong</span>
          </h1>

          <div className="mt-8 w-full max-w-2xl">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/error-state.svg"
              alt="Wooden blocks tumbled illustration"
              className="mx-auto h-auto w-full"
            />
          </div>

          <button
            type="button"
            onClick={() => reset()}
            className="mt-6 inline-flex cursor-pointer items-center justify-center gap-2 rounded-full bg-[#fc4d02] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#d94200]"
          >
            <RefreshCw className="size-4" aria-hidden="true" />
            <span>Try Again</span>
          </button>
        </main>
      </body>
    </html>
  );
}
