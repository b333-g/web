"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowUpRight,
  AudioWaveform,
  Check,
  Cpu,
  Lock,
  Radio,
  ShieldCheck,
} from "lucide-react";

interface SDKArchitectureEntry {
  id: string;
  name: string;
  subtitle: string;
  scopeBadge: string;
  summary: string;
  responsibilities: string[];
  architectureFocus: { title: string; detail: string }[];
  tech: string[];
  icon: React.ComponentType<{ className?: string }>;
}

const sdkEntries: SDKArchitectureEntry[] = [
  {
    id: "nckit-sdk",
    name: "NCKit – Noise Cancellation Android SDK",
    subtitle: "Kotlin / Android SDK Developer",
    scopeBadge: "Real-Time Audio Processing",
    icon: AudioWaveform,
    summary:
      "Developed a reusable real-time noise cancellation and voice enhancement SDK integrating DeepFilterNet3 with AudioRecord, clean Kotlin APIs, and multi-ABI buffer optimization. Handled AAR packaging, dependency management, and cross-device audio quality validation via a dedicated sample demonstration application.",
    responsibilities: [
      "Real-time noise cancellation & voice enhancement integrating DeepFilterNet3 with AudioRecord",
      "Clean, idiomatic Kotlin API design wrapping native audio buffers",
      "Multi-ABI buffer optimization across supported Android CPU architectures",
      "AAR packaging, Gradle dependency management & cross-device validation via sample app",
    ],
    architectureFocus: [
      {
        title: "Audio Buffer Pipeline",
        detail: "Bridges Android AudioRecord PCM capture into DeepFilterNet3 processing with low-overhead multi-ABI buffer tuning.",
      },
      {
        title: "Developer Ergonomics",
        detail: "Exposes clean Kotlin & Java APIs packaged as a self-contained AAR artifact with verified sample app flows.",
      },
    ],
    tech: ["Kotlin", "Java", "Android SDK", "DeepFilterNet3", "AudioRecord", "AAR", "Gradle", "C++"],
  },
  {
    id: "publishersdk",
    name: "PublisherSDK – Ad-Tech Engagement Tracking SDK",
    subtitle: "Android / SDK Developer",
    scopeBadge: "Ad-Tech & Attribution",
    icon: Radio,
    summary:
      "Created an Ad-Tech Android SDK tracking impressions, clicks, installs, openings, and retention with Offerwall native rewarded ad support and a BroadcastReceiver for newly added packages.",
    responsibilities: [
      "Engagement lifecycle tracking for impressions, clicks, installs, openings, and retention",
      "Offerwall native rewarded ad support using Material Design & XML components",
      "BroadcastReceiver integration detecting newly installed/added Android packages",
      "Lightweight local persistence with SharedPreferences and JSON/gRPC networking",
    ],
    architectureFocus: [
      {
        title: "Lifecycle & Package Events",
        detail: "Combines structured client event hooks with BroadcastReceiver signals for accurate install and retention attribution.",
      },
      {
        title: "Native Rewarded UI",
        detail: "Embeds responsive Offerwall native rewarded views using Material Design and lightweight SharedPreferences caching.",
      },
    ],
    tech: ["Android", "Kotlin", "Java", "XML", "SharedPreferences", "Material Design", "JSON", "gRPC"],
  },
];

export default function SDKEngineeringPage() {
  const [selectedSdk, setSelectedSdk] = useState<SDKArchitectureEntry>(sdkEntries[0]);
  const SelectedIcon = selectedSdk.icon;

  return (
    <div className="max-w-6xl mx-auto px-6 pt-32 pb-24 relative min-h-screen">
      {/* Header */}
      <div className="space-y-3 mb-10">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground hover:text-foreground transition-colors group"
        >
          <ArrowLeft className="w-3.5 h-3.5 transition-transform group-hover:-translate-x-0.5" />
          <span>Back to Portfolio</span>
        </Link>
        <h1
          className="font-display font-semibold text-foreground tracking-[-0.03em]"
          style={{ fontSize: "clamp(2rem, 4vw, 3rem)" }}
        >
          Android SDK Engineering
        </h1>
        <p className="text-sm sm:text-base text-muted-foreground max-w-2xl leading-relaxed">
          Architectural overview of the reusable Android SDKs I have developed — focusing on clean Kotlin/Java APIs, AAR packaging, real-time audio processing, and Ad-Tech attribution.
        </p>
      </div>

      {/* NDA & Security Notice */}
      <div className="mb-10 p-4 rounded-xl border border-border bg-card/60 flex items-start sm:items-center gap-3 text-xs text-muted-foreground">
        <Lock className="w-4 h-4 text-foreground shrink-0 mt-0.5 sm:mt-0" />
        <span>
          <strong className="text-foreground font-medium">NDA &amp; IP Compliance:</strong> Internal integration guides, proprietary method signatures, Maven endpoints, and AAR binaries are intentionally excluded. This page summarizes my public resume scope only.
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-4 space-y-4">
          <h2 className="text-xs font-mono uppercase tracking-wider text-muted-foreground pl-1">
            SDK Case Studies
          </h2>
          {sdkEntries.map((sdk) => {
            const active = selectedSdk.id === sdk.id;
            const Icon = sdk.icon;
            return (
              <button
                key={sdk.id}
                onClick={() => setSelectedSdk(sdk)}
                className={`w-full text-left p-5 rounded-2xl border transition-all cursor-pointer space-y-2 ${
                  active
                    ? "glass-panel border-foreground/25"
                    : "border-border bg-card/30 hover:bg-card/60"
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-display text-sm font-semibold text-foreground flex items-center gap-2">
                    <Icon className="w-4 h-4 text-muted-foreground" />
                    <span>{sdk.name.split(" – ")[0]}</span>
                  </span>
                  <span className="text-[9px] px-2 py-0.5 rounded-full font-mono bg-muted border border-border text-muted-foreground">
                    {sdk.scopeBadge}
                  </span>
                </div>
                <p className="text-xs text-muted-foreground line-clamp-2 leading-relaxed">
                  {sdk.summary}
                </p>
              </button>
            );
          })}

          <div className="p-5 rounded-2xl border border-dashed border-border space-y-2">
            <div className="flex items-center gap-2 text-xs font-semibold text-foreground">
              <Cpu className="w-4 h-4 text-muted-foreground" />
              <span>SDK Integration Experience</span>
            </div>
            <p className="text-xs text-muted-foreground leading-relaxed">
              Experienced integrating Core, Camera, Image, Video, and Media SDK modules for client demo apps (TruVideo) as well as native rewarded and MRAID ad SDKs (Apogaeis / GreatGoga).
            </p>
          </div>
        </div>

        <div className="lg:col-span-8 p-7 sm:p-8 rounded-2xl glass-panel space-y-6">
          <div className="flex flex-wrap items-start justify-between gap-4 pb-5 border-b border-border">
            <div className="space-y-1.5">
              <span className="text-[10px] px-2.5 py-0.5 rounded-full font-mono bg-muted border border-border text-muted-foreground">
                {selectedSdk.subtitle}
              </span>
              <h2 className="font-display text-xl sm:text-2xl font-semibold text-foreground flex items-center gap-2.5 pt-1">
                <SelectedIcon className="w-5 h-5 text-muted-foreground" />
                <span>{selectedSdk.name}</span>
              </h2>
            </div>

            <Link
              href="/contact"
              className="px-4 py-2 rounded-full bg-primary text-primary-foreground text-xs font-medium hover:opacity-90 transition-opacity flex items-center gap-1.5"
            >
              <span>Discuss Architecture</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
            {selectedSdk.summary}
          </p>

          <div className="space-y-3">
            <h3 className="text-xs font-mono uppercase tracking-wider text-muted-foreground">
              Key Engineering Scope
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {selectedSdk.responsibilities.map((item) => (
                <div
                  key={item}
                  className="flex items-start gap-2 text-xs text-muted-foreground leading-relaxed"
                >
                  <Check className="w-3.5 h-3.5 text-muted-foreground shrink-0 mt-0.5" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {selectedSdk.architectureFocus.map((arch) => (
              <div
                key={arch.title}
                className="p-4 rounded-xl bg-muted/40 border border-border space-y-1.5"
              >
                <div className="text-xs font-semibold text-foreground flex items-center gap-1.5">
                  <ShieldCheck className="w-3.5 h-3.5 text-muted-foreground" />
                  <span>{arch.title}</span>
                </div>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  {arch.detail}
                </p>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap gap-1.5 pt-2 border-t border-border">
            {selectedSdk.tech.map((t) => (
              <span
                key={t}
                className="px-2.5 py-1 rounded-full bg-muted/60 border border-border text-[10px] font-mono text-muted-foreground"
              >
                {t}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
