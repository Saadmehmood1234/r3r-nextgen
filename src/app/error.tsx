"use client";

import { useEffect } from "react";
import Image from "next/image";
import { RefreshCw } from "lucide-react";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("Unhandled route error:", error);
  }, [error]);

  return (
    <section className="overflow-hidden bg-cream">
      <div className="container-page flex min-h-[70vh] flex-col items-center justify-center py-12 text-center sm:py-16 lg:py-20">
        <h1 className="text-3xl font-extrabold tracking-tight text-leaf-dark sm:text-4xl md:text-5xl">
          Something <span className="text-ember">Went Wrong</span>
        </h1>

        <div className="mt-8 w-full max-w-2xl">
          <div className="relative mx-auto aspect-[800/420] w-full">
            <Image
              src="/images/error-state.svg"
              alt="Wooden blocks tumbled illustration"
              fill
              priority
              sizes="(max-width: 768px) 100vw, 672px"
              className="object-contain"
            />
          </div>
        </div>

        <button
          type="button"
          onClick={() => reset()}
          className="btn-primary mt-6 cursor-pointer"
        >
          <RefreshCw className="size-4" aria-hidden="true" />
          <span>Try Again</span>
        </button>
      </div>
    </section>
  );
}
