"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowUpRight,
  AudioWaveform,
  BookOpen,
  Check,
  Gamepad2,
  Lock,
  Radio,
  Video,
} from "lucide-react";

const projects = [
  {
    id: "truvideo",
    name: "TruVideo – Android SDK Demo Application",
    role: "Android / Kotlin Developer",
    period: "Oct 2025 – Present",
    badge: "Professional Work",
    icon: Video,
    detailUrl: "/products/truvideo-demo",
    previewText:
      "Core · Camera · Image · Video · Media Modules\nAuth: Classic & OTP\nPresentation & Developer Modes",
    summary:
      "Native demo app integrating Core, Camera, Image, Video, and Media SDK modules for authentication (Classic & OTP), configurable capture, and cloud media management.",
    highlights: [
      "Image/video editing (merging, encoding, thumbnails) and document/media uploads.",
      "Recent Activity tracking, localization, and Presentation/Developer modes for client demos and QA builds.",
      "REST API integrations via Retrofit and Coroutines with MVVM architecture.",
    ],
    tech: ["Kotlin", "Android SDK", "Jetpack Compose", "MVVM", "Retrofit", "REST APIs", "Coroutines", "Gradle"],
  },
  {
    id: "nckit-demo",
    name: "NCKit – Noise Cancellation Android SDK",
    role: "Kotlin / Android SDK Developer",
    period: "Reusable Audio SDK",
    badge: "SDK Architecture",
    icon: AudioWaveform,
    detailUrl: "/products/nckit-demo",
    previewText:
      "DeepFilterNet3 + AudioRecord\nMulti-ABI Buffer Optimization\nAAR Packaging & Sample App Validation",
    summary:
      "Reusable real-time noise cancellation and voice enhancement SDK integrating DeepFilterNet3 with AudioRecord, clean Kotlin APIs, and multi-ABI buffer optimization.",
    highlights: [
      "Handled AAR packaging, dependency management, and multi-ABI native buffer optimization.",
      "Cross-device audio quality validation via a dedicated sample demonstration application.",
      "Clean Kotlin/Java developer APIs built for drop-in Android integration.",
    ],
    tech: ["Kotlin", "Java", "Android SDK", "DeepFilterNet3", "AudioRecord", "AAR", "Gradle", "C++"],
  },
  {
    id: "greatgoga",
    name: "GreatGoga – Game Studio Platform",
    role: "www.greatgoga.com",
    period: "Production Android App",
    badge: "Game Studio",
    icon: Gamepad2,
    detailUrl: "/products/greatgoga",
    previewText:
      "Mini-Games · User Accounts · Google Sign-In\nTwo-Level Referral System (10% / 5%)\nRewarded / MRAID Ads",
    summary:
      "Built a game studio app using Java and MVVM with mini-games, user accounts, Google Sign-In, Firebase, rewarded/MRAID ads, social sharing, and a two-level referral system (10% / 5%).",
    highlights: [
      "Two-level referral reward distribution (10% / 5%) with social sharing.",
      "Room Database local persistence synced with gRPC backend services.",
      "Rewarded and MRAID ad SDK integrations inside Material Design views.",
    ],
    tech: ["Android", "Java", "XML", "Room Database", "Firebase", "Google Sign-In", "Material Design", "Data Binding", "JSON", "gRPC"],
  },
  {
    id: "publishersdk",
    name: "PublisherSDK – Ad-Tech Engagement Tracking SDK",
    role: "Ad-Tech Android SDK",
    period: "Attribution & Offerwall",
    badge: "Reusable SDK",
    icon: Radio,
    detailUrl: "/sdks",
    previewText:
      "Impressions · Clicks · Installs · Openings · Retention\nOfferwall Native Rewarded Ads\nBroadcastReceiver Package Listener",
    summary:
      "Created an Ad-Tech Android SDK tracking impressions, clicks, installs, openings, and retention with Offerwall native rewarded ad support and a BroadcastReceiver for newly added packages.",
    highlights: [
      "Tracks impressions, clicks, installs, app openings, and retention signals.",
      "Offerwall native rewarded ad components styled with Material Design.",
      "BroadcastReceiver capturing newly installed Android packages accurately.",
    ],
    tech: ["Android", "Kotlin", "Java", "XML", "SharedPreferences", "Material Design", "JSON", "gRPC"],
  },
  {
    id: "bhagavad-gita",
    name: "Bhagavad Gita – Offline Bilingual App",
    role: "Android Application",
    period: "18 Chapters · 700 Verses",
    badge: "Personal Project",
    icon: BookOpen,
    detailUrl: "/products/bhagavad-gita",
    previewText:
      "700 Verses · 18 Chapters (Sanskrit & English)\nDay / Night / Sepia Reading Modes\nFull-Text Word Search & Verse Sharing",
    summary:
      "Built an offline Sanskrit & English app (700 verses, 18 chapters) with Day/Night/Sepia reading modes, full-text word search, and multi-platform verse sharing.",
    highlights: [
      "Complete 700 verses across 18 chapters available 100% offline via SQLite.",
      "Day, Night, and Sepia reading themes tailored for long reading sessions.",
      "Full-text word search and multi-platform verse sharing.",
    ],
    tech: ["Android", "Java", "XML", "SQLite", "Retrofit"],
  },
];

export default function ProjectsShowcasePage() {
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
          Projects &amp; Case Studies
        </h1>
        <p className="text-sm sm:text-base text-muted-foreground max-w-2xl leading-relaxed">
          High-level summaries of the native Android applications and reusable SDKs I have engineered across my career.
        </p>
      </div>

      {/* Confidentiality Banner */}
      <div className="mb-10 p-4 rounded-xl border border-border bg-card/60 flex items-start sm:items-center gap-3 text-xs text-muted-foreground">
        <Lock className="w-4 h-4 text-foreground shrink-0 mt-0.5 sm:mt-0" />
        <span>
          <strong className="text-foreground font-medium">Confidentiality Note:</strong> To respect employer and client NDAs, these case studies present resume-level summaries and public tech stacks only. Proprietary source code, internal integration guides, and binaries are excluded.
        </span>
      </div>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {projects.map((proj, idx) => {
          const Icon = proj.icon;
          return (
            <motion.article
              key={proj.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: idx * 0.06, ease: [0.16, 1, 0.3, 1] }}
              className={`group flex flex-col justify-between rounded-2xl glass-panel p-7 hover:border-foreground/20 transition-all ${
                idx === 0 ? "lg:col-span-2" : ""
              }`}
            >
              <div className="space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="w-11 h-11 rounded-xl bg-muted border border-border text-foreground flex items-center justify-center">
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="text-[11px] font-mono text-muted-foreground">
                        {proj.role}
                      </div>
                      <h2 className="font-display text-lg sm:text-xl font-semibold text-foreground">
                        {proj.name}
                      </h2>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] px-2.5 py-0.5 rounded-full font-medium border border-border bg-muted text-foreground">
                      {proj.badge}
                    </span>
                    <span className="text-[10px] px-2.5 py-0.5 rounded-full font-mono bg-card border border-border text-muted-foreground">
                      {proj.period}
                    </span>
                  </div>
                </div>

                <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                  {proj.summary}
                </p>

                <div className="rounded-xl bg-zinc-950 border border-border p-4 font-mono text-[10px] text-zinc-300 space-y-2">
                  <div className="flex items-center justify-between border-b border-zinc-800 pb-2 text-[9px] text-zinc-500">
                    <span>SCOPE SUMMARY</span>
                    <span className="text-zinc-400">ANDROID</span>
                  </div>
                  <div className="whitespace-pre-line leading-relaxed text-zinc-300 py-1">
                    {proj.previewText}
                  </div>
                </div>

                <div className="space-y-2">
                  {proj.highlights.map((feat, fIdx) => (
                    <div
                      key={fIdx}
                      className="flex items-start gap-2 text-xs text-muted-foreground leading-relaxed"
                    >
                      <Check className="w-3.5 h-3.5 text-muted-foreground shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {proj.tech.map((t) => (
                    <span
                      key={t}
                      className="px-2.5 py-0.5 rounded-full bg-muted/60 border border-border text-[10px] font-mono text-muted-foreground"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-5 border-t border-border mt-6">
                <Link
                  href={proj.detailUrl}
                  className="px-4 py-2 rounded-full bg-primary text-primary-foreground text-xs font-medium transition-opacity flex items-center gap-1.5 hover:opacity-90"
                >
                  <span>View Case Study</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
                <span className="text-[10px] font-mono text-muted-foreground">
                  Overview only · NDA compliant
                </span>
              </div>
            </motion.article>
          );
        })}
      </div>
    </div>
  );
}
