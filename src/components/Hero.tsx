"use client";

import React, { useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, useMotionTemplate, useMotionValue, useSpring } from "framer-motion";
import {
  ArrowUpRight,
  MapPin,
  Mail,
  Briefcase,
  Video,
  Gamepad2,
  BookOpen,
  CheckCircle2,
  AudioWaveform,
  Phone,
} from "lucide-react";
import TypingEffect from "./TypingEffect";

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

type ShowcaseTab = "nckit" | "truvideo" | "greatgoga" | "gita";

const showcaseTabs: {
  id: ShowcaseTab;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
}[] = [
  { id: "nckit", label: "NCKit", icon: AudioWaveform },
  { id: "truvideo", label: "TruVideo", icon: Video },
  { id: "greatgoga", label: "GreatGoga", icon: Gamepad2 },
  { id: "gita", label: "Gita", icon: BookOpen },
];

export default function Hero() {
  const cardRef = useRef<HTMLDivElement>(null);
  const heroRef = useRef<HTMLElement>(null);
  const [activeTab, setActiveTab] = useState<ShowcaseTab>("nckit");

  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springConfig = { damping: 26, stiffness: 200, mass: 0.5 };
  const rotateX = useSpring(y, springConfig);
  const rotateY = useSpring(x, springConfig);

  const spotX = useMotionValue(400);
  const spotY = useMotionValue(250);
  const spotlight = useMotionTemplate`radial-gradient(650px circle at ${spotX}px ${spotY}px, rgba(140, 140, 160, 0.06), transparent 70%)`;

  const handleHeroMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (!heroRef.current) return;
    const rect = heroRef.current.getBoundingClientRect();
    spotX.set(e.clientX - rect.left);
    spotY.set(e.clientY - rect.top);
  };

  const handleCardMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const mouseX = (e.clientX - rect.left) / rect.width - 0.5;
    const mouseY = (e.clientY - rect.top) / rect.height - 0.5;
    x.set(mouseX * 12);
    y.set(mouseY * -12);
  };

  const handleCardMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <section
      ref={heroRef}
      onMouseMove={handleHeroMouseMove}
      className="relative min-h-[88vh] flex items-center justify-center pt-28 pb-16 overflow-hidden bg-background"
    >
      {/* Whisper-subtle Mouse Spotlight */}
      <motion.div
        className="pointer-events-none absolute inset-0 z-0"
        style={{ background: spotlight }}
      />

      {/* Minimal Top Ambient Light */}
      <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-[720px] h-[360px] rounded-full glow-spot-1 pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Column: Editorial Introduction */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="col-span-1 lg:col-span-7 flex flex-col space-y-6 text-left"
          >
            {/* Clean Metadata Row */}
            <div className="flex flex-wrap items-center gap-2.5 text-xs text-muted-foreground">
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-border bg-card/80 text-foreground font-medium">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                <span>Android Developer &amp; Software Engineer</span>
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-border bg-card/60 font-mono text-[11px]">
                <MapPin className="w-3 h-3" />
                <span>Indore, India</span>
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-border bg-card/60 font-mono text-[11px]">
                <Briefcase className="w-3 h-3" />
                <span>4+ Years</span>
              </span>
            </div>

            {/* Clean Architectural Portrait + Display Name */}
            <div className="space-y-3">
              <div className="flex items-center gap-4 sm:gap-5">
                <div className="relative w-20 h-20 sm:w-24 sm:h-24 rounded-2xl overflow-hidden border border-border bg-card shadow-sm shrink-0">
                  <Image
                    src="/images/badri-avatar.jpg"
                    alt="Badri Prasad Gautam"
                    fill
                    unoptimized
                    priority
                    className="object-cover object-center"
                  />
                </div>
                <h1
                  className="font-display font-semibold tracking-[-0.035em] text-foreground leading-[1.06]"
                  style={{ fontSize: "clamp(2.15rem, 4.4vw, 3.85rem)" }}
                >
                  <span className="gradient-text-metallic block">
                    Badri Prasad Gautam
                  </span>
                </h1>
              </div>

              <div
                className="font-display font-medium tracking-[-0.02em] leading-[1.3] min-h-[1.35em]"
                style={{ fontSize: "clamp(1.15rem, 2.2vw, 1.75rem)" }}
              >
                <span className="text-muted-foreground mr-2">Building</span>
                <TypingEffect
                  words={[
                    "Native Android Applications",
                    "Reusable Android SDKs",
                    "DeepFilterNet3 Audio Filters",
                    "Jetpack Compose & MVVM",
                    "Media & Video Workflows",
                  ]}
                />
              </div>
            </div>

            {/* Crisp Bio */}
            <p className="text-sm sm:text-[15px] text-muted-foreground max-w-xl font-normal leading-relaxed">
              Software Engineer at{" "}
              <strong className="text-foreground font-medium">
                Five Exceptions Software Solutions
              </strong>{" "}
              with 4+ years of experience crafting native Android apps and reusable SDKs in{" "}
              <span className="text-foreground">Kotlin, Java, Jetpack Compose, and MVVM</span>
              . Focused on media capture, image/video processing, real-time audio noise cancellation, Retrofit/Coroutines, and gRPC.
            </p>

            {/* Primary & Secondary Pill Actions */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href="#projects"
                className="px-5 py-2.5 rounded-full bg-primary text-primary-foreground font-medium flex items-center gap-1.5 transition-opacity hover:opacity-90 text-xs sm:text-sm"
              >
                <span>Explore Projects</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
              <a
                href="#experience"
                className="px-5 py-2.5 rounded-full border border-border bg-card hover:bg-muted text-foreground font-medium flex items-center gap-2 transition-colors text-xs sm:text-sm"
              >
                <span>Experience</span>
              </a>
              <Link
                href="/contact"
                className="px-5 py-2.5 rounded-full border border-border bg-transparent hover:bg-muted text-foreground font-medium flex items-center gap-2 transition-colors text-xs sm:text-sm"
              >
                <span>Contact</span>
              </Link>
            </div>

            {/* Direct Links */}
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-1 text-xs text-muted-foreground">
              <a
                href="mailto:badrigautam333@gmail.com"
                className="inline-flex items-center gap-1.5 hover:text-foreground transition-colors font-mono"
              >
                <Mail className="w-3.5 h-3.5" />
                <span>badrigautam333@gmail.com</span>
              </a>
              <a
                href="tel:+916260966455"
                className="inline-flex items-center gap-1.5 hover:text-foreground transition-colors font-mono"
              >
                <Phone className="w-3.5 h-3.5" />
                <span>+91 6260966455</span>
              </a>
              <a
                href="https://www.linkedin.com/in/badri-gautam"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-foreground transition-colors"
              >
                <LinkedinIcon className="w-3.5 h-3.5" />
                <span>linkedin.com/in/badri-gautam</span>
              </a>
            </div>

            {/* Minimal Core Stack */}
            <div className="pt-2 flex flex-wrap items-center gap-1.5">
              {[
                "Kotlin",
                "Java",
                "Jetpack Compose",
                "MVVM",
                "DeepFilterNet3",
                "Retrofit",
                "Coroutines",
                "gRPC",
                "Room",
              ].map((tech) => (
                <span
                  key={tech}
                  className="px-2.5 py-1 text-[10px] font-mono rounded-full border border-border bg-card/70 text-muted-foreground"
                >
                  {tech}
                </span>
              ))}
            </div>
          </motion.div>

          {/* Right Column: Clean Titanium-Style Interactive Showcase */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="col-span-1 lg:col-span-5 flex flex-col items-center justify-center"
          >
            {/* Segmented Control */}
            <div className="flex items-center gap-1 p-1 rounded-full border border-border bg-card/80 backdrop-blur-md mb-5">
              {showcaseTabs.map((tab) => {
                const Icon = tab.icon;
                const isSelected = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`px-3 py-1.5 rounded-full text-[11px] font-medium flex items-center gap-1.5 transition-all cursor-pointer ${
                      isSelected
                        ? "bg-primary text-primary-foreground shadow-sm"
                        : "text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5" />
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </div>

            <div
              ref={cardRef}
              onMouseMove={handleCardMouseMove}
              onMouseLeave={handleCardMouseLeave}
              className="relative w-full max-w-[290px] h-[480px] cursor-grab active:cursor-grabbing select-none"
              style={{ perspective: 1200 }}
            >
              {/* Sleek Matte Device Frame */}
              <motion.div
                style={{ rotateX, rotateY }}
                className="relative w-full h-full rounded-[42px] border-[4px] border-zinc-800 bg-zinc-950 p-3 shadow-2xl flex flex-col overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/[0.02] to-white/[0.05] pointer-events-none z-40 rounded-[36px]" />

                {/* Minimal Status Bar */}
                <div className="flex items-center justify-between px-4 pt-1 pb-2.5 text-[9px] font-mono text-zinc-500 z-30">
                  <span>Android</span>
                  <div className="w-2.5 h-2.5 rounded-full bg-zinc-900 border border-zinc-800" />
                  <span>Showcase</span>
                </div>

                {/* Screen Interior */}
                <div className="relative flex-grow rounded-[28px] overflow-hidden bg-zinc-950 border border-zinc-800/80 p-4 flex flex-col justify-between z-20">
                  {activeTab === "nckit" && (
                    <div className="flex flex-col justify-between h-full space-y-3">
                      <div className="flex items-center justify-between border-b border-zinc-800/80 pb-2.5">
                        <div>
                          <div className="text-[11px] font-semibold text-zinc-100">
                            NCKit Audio SDK
                          </div>
                          <div className="text-[9px] text-zinc-500 font-mono">
                            DeepFilterNet3 · AudioRecord
                          </div>
                        </div>
                        <span className="px-2 py-0.5 rounded-full bg-zinc-900 border border-zinc-800 text-zinc-300 text-[8px] font-mono">
                          SDK
                        </span>
                      </div>

                      <div className="p-3.5 rounded-2xl bg-zinc-900/70 border border-zinc-800 space-y-2.5">
                        <div className="flex justify-between text-[9px] font-mono text-zinc-400">
                          <span>Noise Cancellation</span>
                          <span className="text-emerald-400">Active</span>
                        </div>
                        <div className="h-16 flex items-end justify-center gap-1.5 px-1">
                          {[30, 65, 45, 85, 55, 95, 40, 75, 60, 90, 50, 70].map((h, i) => (
                            <motion.div
                              key={i}
                              animate={{
                                height: [
                                  `${Math.max(20, h - 25)}%`,
                                  `${h}%`,
                                  `${Math.max(25, h - 20)}%`,
                                ],
                              }}
                              transition={{
                                duration: 1.5 + (i % 4) * 0.25,
                                repeat: Infinity,
                                ease: "easeInOut",
                              }}
                              className="w-1.5 rounded-full bg-zinc-300/80"
                            />
                          ))}
                        </div>
                        <div className="flex justify-between text-[8px] font-mono text-zinc-500">
                          <span>Multi-ABI Buffer</span>
                          <span>AudioRecord</span>
                        </div>
                      </div>

                      <div className="space-y-2 text-[10px]">
                        <div className="p-2.5 rounded-xl bg-zinc-900/60 border border-zinc-800 flex items-center justify-between">
                          <span className="text-zinc-300">Clean Kotlin APIs</span>
                          <CheckCircle2 className="w-3.5 h-3.5 text-zinc-400" />
                        </div>
                        <div className="p-2.5 rounded-xl bg-zinc-900/60 border border-zinc-800 flex items-center justify-between">
                          <span className="text-zinc-300">AAR Packaging &amp; QA</span>
                          <CheckCircle2 className="w-3.5 h-3.5 text-zinc-400" />
                        </div>
                      </div>
                    </div>
                  )}

                  {activeTab === "truvideo" && (
                    <div className="flex flex-col justify-between h-full space-y-3">
                      <div className="flex items-center justify-between border-b border-zinc-800/80 pb-2.5">
                        <div>
                          <div className="text-[11px] font-semibold text-zinc-100">
                            TruVideo SDK Demo
                          </div>
                          <div className="text-[9px] text-zinc-500 font-mono">
                            Jetpack Compose · MVVM
                          </div>
                        </div>
                        <span className="px-2 py-0.5 rounded-full bg-zinc-900 border border-zinc-800 text-zinc-300 text-[8px] font-mono">
                          DEMO
                        </span>
                      </div>

                      <div className="flex-grow rounded-2xl bg-zinc-900/70 border border-zinc-800 p-3.5 flex flex-col justify-between">
                        <div className="flex justify-between text-[8px] font-mono text-zinc-500">
                          <span>Core · Camera · Media</span>
                          <span>Dev Mode</span>
                        </div>
                        <div className="text-center space-y-1.5 my-auto">
                          <Video className="w-7 h-7 text-zinc-200 mx-auto" />
                          <div className="text-xs font-semibold text-zinc-100">
                            Configurable Capture
                          </div>
                          <div className="text-[9px] text-zinc-400">
                            Merging · Encoding · Thumbnails
                          </div>
                        </div>
                        <div className="grid grid-cols-2 gap-1.5 text-[8px] font-mono">
                          <div className="p-1.5 rounded bg-zinc-950 text-zinc-300 text-center border border-zinc-800">
                            Classic &amp; OTP
                          </div>
                          <div className="p-1.5 rounded bg-zinc-950 text-zinc-300 text-center border border-zinc-800">
                            Cloud Uploads
                          </div>
                        </div>
                      </div>

                      <div className="p-2.5 rounded-xl bg-zinc-900/60 border border-zinc-800 flex items-center justify-between text-[9px] text-zinc-300">
                        <span>Presentation &amp; QA Modes</span>
                        <span className="text-emerald-400 font-mono">Active</span>
                      </div>
                    </div>
                  )}

                  {activeTab === "greatgoga" && (
                    <div className="flex flex-col justify-between h-full space-y-3">
                      <div className="flex items-center justify-between border-b border-zinc-800/80 pb-2.5">
                        <div>
                          <div className="text-[11px] font-semibold text-zinc-100">
                            GreatGoga Platform
                          </div>
                          <div className="text-[9px] text-zinc-500 font-mono">
                            Java · MVVM · Room · gRPC
                          </div>
                        </div>
                        <span className="px-2 py-0.5 rounded-full bg-zinc-900 border border-zinc-800 text-zinc-300 text-[8px] font-mono">
                          APP
                        </span>
                      </div>

                      <div className="p-4 rounded-2xl bg-zinc-900/70 border border-zinc-800 text-center space-y-1">
                        <div className="text-[9px] font-mono text-zinc-400 uppercase">
                          2-Level Referral Engine
                        </div>
                        <div className="text-2xl font-semibold text-zinc-100 tracking-tight">
                          10% / 5%
                        </div>
                        <div className="text-[9px] text-zinc-500">
                          Google Sign-In · Firebase · Social Share
                        </div>
                      </div>

                      <div className="space-y-2 text-[10px]">
                        <div className="p-2.5 rounded-xl bg-zinc-900/60 border border-zinc-800 flex justify-between">
                          <span className="text-zinc-300">Mini-Games Hub</span>
                          <span className="text-zinc-400 font-mono">Room DB</span>
                        </div>
                        <div className="p-2.5 rounded-xl bg-zinc-900/60 border border-zinc-800 flex justify-between">
                          <span className="text-zinc-300">Rewarded / MRAID Ads</span>
                          <span className="text-zinc-400 font-mono">gRPC</span>
                        </div>
                      </div>
                    </div>
                  )}

                  {activeTab === "gita" && (
                    <div className="flex flex-col justify-between h-full space-y-3">
                      <div className="flex items-center justify-between border-b border-zinc-800/80 pb-2.5">
                        <div>
                          <div className="text-[11px] font-semibold text-zinc-100">
                            Bhagavad Gita
                          </div>
                          <div className="text-[9px] text-zinc-500 font-mono">
                            18 Chapters · 700 Verses
                          </div>
                        </div>
                        <span className="px-2 py-0.5 rounded-full bg-zinc-900 border border-zinc-800 text-zinc-300 text-[8px] font-mono">
                          OFFLINE
                        </span>
                      </div>

                      <div className="p-3.5 rounded-2xl bg-zinc-900/70 border border-zinc-800 space-y-2 my-auto">
                        <div className="text-[9px] font-mono text-zinc-400">
                          Chapter 2 · Verse 47
                        </div>
                        <p className="text-xs text-zinc-100 leading-relaxed font-medium">
                          &ldquo;कर्मण्येवाधिकारस्ते मा फलेषु कदाचन&rdquo;
                        </p>
                        <p className="text-[10px] text-zinc-400 leading-relaxed">
                          Sanskrit &amp; English bilingual reader with full-text SQLite word search.
                        </p>
                      </div>

                      <div className="grid grid-cols-3 gap-1.5 text-[8px] font-mono text-center">
                        <div className="p-1.5 rounded bg-zinc-100 text-zinc-900 font-semibold">
                          Day
                        </div>
                        <div className="p-1.5 rounded bg-zinc-900 text-zinc-200 border border-zinc-700 font-semibold">
                          Night
                        </div>
                        <div className="p-1.5 rounded bg-amber-100 text-amber-950 font-semibold">
                          Sepia
                        </div>
                      </div>
                    </div>
                  )}

                  <div className="pt-2 flex justify-center">
                    <div className="w-20 h-1 rounded-full bg-zinc-800" />
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
