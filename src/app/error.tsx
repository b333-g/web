"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import { AlertTriangle, ArrowLeft, RefreshCw } from "lucide-react";

export default function Error({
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
    <div className="max-w-2xl mx-auto px-6 pt-36 pb-24 min-h-[75vh] flex flex-col justify-center">
      <div className="p-8 rounded-3xl glass-panel space-y-6">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-600 dark:text-amber-400 text-[11px] font-mono font-bold">
          <AlertTriangle className="w-3.5 h-3.5" />
          <span>RUNTIME RECOVERY</span>
        </div>

        <div className="space-y-2">
          <h1 className="font-display text-3xl font-bold tracking-tight text-foreground">
            Something went wrong while rendering.
          </h1>
          <p className="text-sm text-muted-foreground font-light leading-relaxed">
            An unexpected UI error occurred. You can retry loading this view or return to the portfolio home page.
          </p>
        </div>

        <div className="flex flex-wrap gap-3">
          <button
            onClick={() => reset()}
            className="px-5 py-3 rounded-xl bg-primary text-primary-foreground text-xs font-semibold flex items-center gap-2 hover:opacity-90 transition-all cursor-pointer"
          >
            <RefreshCw className="w-4 h-4" />
            <span>Try Again</span>
          </button>
          <Link
            href="/"
            className="px-5 py-3 rounded-xl border border-border bg-card hover:bg-muted text-foreground text-xs font-semibold flex items-center gap-2 transition-all"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Home</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
