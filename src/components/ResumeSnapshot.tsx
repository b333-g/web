"use client";

import React from "react";
import { Briefcase, CheckCircle2, Code2, Cpu, ShieldCheck } from "lucide-react";

const LinkedinIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    viewBox="0 0 24 24"
    stroke="currentColor"
    strokeWidth="2"
    fill="none"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect x="2" y="9" width="4" height="12" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

export default function ResumeSnapshot() {
  return (
    <div className="w-full glass-panel p-7 rounded-2xl space-y-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-1.5 text-[11px] font-mono text-muted-foreground">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>Verified Career Summary</span>
          </div>
          <h3 className="font-display text-xl font-semibold text-foreground">
            Engineering Track Record
          </h3>
          <p className="text-xs text-muted-foreground leading-relaxed">
            Factual overview from my production experience — zero synthetic commit graphs or inflated metrics.
          </p>
        </div>

        <a
          href="https://www.linkedin.com/in/badri-gautam"
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full border border-border bg-card hover:bg-muted text-xs font-medium text-foreground transition-colors"
        >
          <LinkedinIcon className="w-3.5 h-3.5" />
          <span>LinkedIn</span>
        </a>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="p-4 rounded-xl bg-muted/40 border border-border space-y-2">
          <div className="flex items-center gap-2 text-xs font-semibold text-foreground">
            <Briefcase className="w-4 h-4 text-muted-foreground" />
            <span>4+ Years Industry Tenure</span>
          </div>
          <p className="text-xs text-muted-foreground leading-relaxed">
            Mar 2022 – Sep 2025 at{" "}
            <strong className="text-foreground font-medium">Apogaeis</strong> (Bengaluru) and Oct 2025 – Present at{" "}
            <strong className="text-foreground font-medium">
              Five Exceptions Software Solutions
            </strong>{" "}
            (Indore).
          </p>
        </div>

        <div className="p-4 rounded-xl bg-muted/40 border border-border space-y-2">
          <div className="flex items-center gap-2 text-xs font-semibold text-foreground">
            <Cpu className="w-4 h-4 text-muted-foreground" />
            <span>Apps &amp; Reusable SDKs</span>
          </div>
          <p className="text-xs text-muted-foreground leading-relaxed">
            Built native Android applications, client-facing SDK demo suites, real-time audio noise cancellation SDKs, and Ad-Tech tracking modules.
          </p>
        </div>
      </div>

      <div className="pt-3 border-t border-border space-y-2.5">
        <div className="flex items-center gap-2 text-[11px] font-medium uppercase tracking-wider text-muted-foreground">
          <Code2 className="w-3.5 h-3.5" />
          <span>Core Delivery &amp; Quality Standards</span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-muted-foreground">
          {[
            "Kotlin, Java, Jetpack Compose & MVVM",
            "Retrofit, Coroutines & gRPC networking",
            "Room & SQLite offline data persistence",
            "Cross-device & emulator QA + CI/CD releases",
          ].map((item) => (
            <div key={item} className="flex items-center gap-2">
              <CheckCircle2 className="w-3.5 h-3.5 text-muted-foreground shrink-0" />
              <span>{item}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
