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
    gradient: "from-rose-500 to-pink-600",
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
    gradient: "from-cyan-500 to-blue-600",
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
    gradient: "from-indigo-600 to-violet-600",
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
    gradient: "from-emerald-500 to-teal-600",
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
    gradient: "from-amber-500 to-orange-600",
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
    <div className="max-w-7xl mx-auto px-6 pt-32 pb-24 relative min-h-screen">
      <div className="absolute top-12 left-12 w-[500px] h-[500px] rounded-full glow-spot-1 pointer-events-none" />
      <div className="absolute bottom-12 right-12 w-[420px] h-[420px] rounded-full glow-spot-2 pointer-events-none" />

      {/* Header */}
      <div className="space-y-4 mb-10 text-center md:text-left">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-xs font-bold text-primary hover:underline group"
        >
          <ArrowLeft className="w-3.5 h-3.5 transition-transform group-hover:-translate-x-0.5" />
          <span>Back to Portfolio</span>
        </Link>
        <h1
          className="font-display font-bold text-foreground tracking-[-0.03em]"
          style={{ fontSize: "clamp(2.1rem, 4.4vw, 3.4rem)" }}
        >
          Projects &amp; Case Studies
        </h1>
        <p className="text-sm sm:text-base text-muted-foreground max-w-2xl font-light leading-relaxed">
          High-level summaries of the native Android applications and reusable SDKs I have engineered across my career.
        </p>
      </div>

      {/* Confidentiality & NDA Banner */}
      <div className="mb-12 p-4 rounded-2xl border border-border/80 bg-card/40 backdrop-blur-md flex items-start sm:items-center gap-3 text-xs text-muted-foreground">
        <Lock className="w-4 h-4 text-primary shrink-0 mt-0.5 sm:mt-0" />
        <span>
          <strong className="text-foreground font-semibold">Confidentiality Note:</strong> To respect employer and client NDAs, these case studies present resume-level summaries and public tech stacks only. Proprietary source code, internal integration guides, and binaries are excluded.
        </span>
      </div>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {projects.map((proj, idx) => {
          const Icon = proj.icon;
          return (
            <motion.article
              key={proj.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
              className={`group flex flex-col justify-between rounded-3xl glass-panel p-8 relative overflow-hidden hover:border-primary/35 transition-all ${
                idx === 0 ? "lg:col-span-2" : ""
              }`}
            >
              <div className="space-y-6">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-3.5">
                    <div
                      className={`w-13 h-13 rounded-2xl bg-gradient-to-br ${proj.gradient} text-white flex items-center justify-center shadow-lg`}
                    >
                      <Icon className="w-6 h-6" />
                    </div>
                    <div>
                      <div className="text-[11px] font-mono text-muted-foreground">
                        {proj.role}
                      </div>
                      <h2 className="font-display text-xl sm:text-2xl font-bold text-foreground group-hover:text-primary transition-colors">
                        {proj.name}
                      </h2>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] px-2.5 py-1 rounded-full font-bold uppercase tracking-wider bg-primary/10 border border-primary/20 text-primary">
                      {proj.badge}
                    </span>
                    <span className="text-[10px] px-2.5 py-1 rounded-full font-mono bg-muted border border-border text-muted-foreground">
                      {proj.period}
                    </span>
                  </div>
                </div>

                <p className="text-xs sm:text-sm text-muted-foreground font-light leading-relaxed">
                  {proj.summary}
                </p>

                <div className="rounded-2xl bg-zinc-950 border border-border/80 p-4 font-mono text-[10px] text-zinc-300 space-y-2">
                  <div className="flex items-center justify-between border-b border-zinc-800 pb-2 text-[9px] text-zinc-500">
                    <span>SCOPE SUMMARY</span>
                    <span className="text-cyan-400">ANDROID</span>
                  </div>
                  <div className="whitespace-pre-line leading-relaxed text-zinc-300 py-1">
                    {proj.previewText}
                  </div>
                </div>

                <div className="space-y-2">
                  {proj.highlights.map((feat, fIdx) => (
                    <div
                      key={fIdx}
                      className="flex items-start gap-2 text-xs text-foreground/85 leading-relaxed font-light"
                    >
                      <div className="p-0.5 mt-0.5 rounded-full bg-primary/15 text-primary shrink-0">
                        <Check className="w-3 h-3" />
                      </div>
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {proj.tech.map((t) => (
                    <span
                      key={t}
                      className="px-2.5 py-1 rounded-lg bg-muted/50 border border-border text-[10px] font-mono text-muted-foreground"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-6 border-t border-border/50 mt-6">
                <Link
                  href={proj.detailUrl}
                  className="px-5 py-2.5 rounded-xl bg-primary text-primary-foreground text-xs font-bold transition-all flex items-center gap-1.5 hover:opacity-90 shadow-md shadow-primary/20"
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
