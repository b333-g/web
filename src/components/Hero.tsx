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
  Cpu,
  Video,
  Gamepad2,
  BookOpen,
  Sparkles,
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

const showcaseTabs: { id: ShowcaseTab; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { id: "nckit", label: "NCKit", icon: AudioWaveform },
  { id: "truvideo", label: "TruVideo", icon: Video },
  { id: "greatgoga", label: "GreatGoga", icon: Gamepad2 },
  { id: "gita", label: "Gita", icon: BookOpen },
];

export default function Hero() {
  const cardRef = useRef<HTMLDivElement>(null);
  const heroRef = useRef<HTMLElement>(null);
  const [activeTab, setActiveTab] = useState<ShowcaseTab>("nckit");

  // Interactive 3D tilt for Android device mockup
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springConfig = { damping: 24, stiffness: 200, mass: 0.5 };
  const rotateX = useSpring(y, springConfig);
  const rotateY = useSpring(x, springConfig);

  // Interactive spotlight across hero backdrop
  const spotX = useMotionValue(400);
  const spotY = useMotionValue(250);
  const spotlight = useMotionTemplate`radial-gradient(600px circle at ${spotX}px ${spotY}px, hsla(254, 84%, 64%, 0.11), transparent 70%)`;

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
    x.set(mouseX * 14);
    y.set(mouseY * -14);
  };

  const handleCardMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <section
      ref={heroRef}
      onMouseMove={handleHeroMouseMove}
      className="relative min-h-[92vh] flex items-center justify-center pt-28 pb-16 overflow-hidden bg-background"
    >
      {/* Interactive Mouse Spotlight */}
      <motion.div
        className="pointer-events-none absolute inset-0 z-0"
        style={{ background: spotlight }}
      />

      {/* Ambient Aurora Mesh */}
      <div className="absolute -top-24 -left-24 w-[520px] h-[520px] rounded-full glow-spot-1 pointer-events-none" />
      <div className="absolute bottom-0 -right-24 w-[520px] h-[520px] rounded-full glow-spot-2 pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[680px] h-[680px] rounded-full glow-spot-3 pointer-events-none" />

      {/* Subtle architectural grid */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(128,128,128,0.035)_1px,transparent_1px),linear-gradient(to_bottom,rgba(128,128,128,0.035)_1px,transparent_1px)] bg-[size:24px_24px] [mask-image:radial-gradient(ellipse_65%_55%_at_50%_45%,#000_65%,transparent_100%)] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Column: Personal Introduction */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="col-span-1 lg:col-span-7 flex flex-col space-y-6 text-left"
          >
            {/* Status & Location Badges */}
            <div className="flex flex-wrap items-center gap-2.5">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-primary/25 bg-primary/10 text-primary text-[11px] font-semibold tracking-wide">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Android Developer | Software Engineer</span>
              </div>

              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-border bg-card/60 backdrop-blur-md text-muted-foreground text-[11px] font-medium">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
                </span>
                <MapPin className="w-3.5 h-3.5 text-primary" />
                <span>Indore, India</span>
              </div>

              <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-border bg-card/50 text-foreground/85 text-[11px] font-mono font-semibold">
                <Briefcase className="w-3 h-3 text-cyan-600 dark:text-cyan-400" />
                <span>4+ Years Exp</span>
              </div>
            </div>

            {/* Tight-cropped Crisp Portrait + Display Name & Animated Specialty */}
            <div className="space-y-4">
              <div className="flex items-center gap-4 sm:gap-5">
                <div className="relative w-24 h-24 sm:w-28 sm:h-28 rounded-3xl p-[2px] bg-gradient-to-br from-primary via-violet-500 to-cyan-400 shadow-xl shadow-primary/20 shrink-0">
                  <div className="relative w-full h-full rounded-[22px] overflow-hidden bg-zinc-900">
                    <Image
                      src="/images/badri-avatar.jpg"
                      alt="Badri Prasad Gautam"
                      fill
                      unoptimized
                      priority
                      className="object-cover object-center"
                    />
                  </div>
                </div>
                <h1
                  className="font-display font-bold tracking-[-0.03em] text-foreground leading-[1.06]"
                  style={{ fontSize: "clamp(2.2rem, 4.6vw, 4.15rem)" }}
                >
                  <span className="gradient-text-metallic block">
                    Badri Prasad Gautam
                  </span>
                </h1>
              </div>

              <div
                className="font-display font-semibold tracking-[-0.025em] leading-[1.25] min-h-[1.3em]"
                style={{ fontSize: "clamp(1.25rem, 2.5vw, 2.05rem)" }}
              >
                <span className="text-muted-foreground font-medium mr-2">
                  Engineering
                </span>
                <TypingEffect
                  words={[
                    "Native Android Apps",
                    "Reusable Android SDKs",
                    "DeepFilterNet3 Audio Filters",
                    "Jetpack Compose & MVVM",
                    "Media & Video Pipelines",
                  ]}
                />
              </div>
            </div>

            {/* Resume Summary */}
            <p className="text-sm sm:text-base text-muted-foreground max-w-xl font-normal leading-relaxed">
              Software Engineer at <strong className="text-foreground font-semibold">Five Exceptions Software Solutions</strong> with 4+ years of experience building native Android applications and reusable SDKs in{" "}
              <span className="text-foreground font-medium">Kotlin, Java, Jetpack Compose, and MVVM</span>. Specialized in media capture, image/video processing, real-time audio noise cancellation, Retrofit/Coroutines, and gRPC.
            </p>

            {/* Primary Portfolio CTAs */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href="#projects"
                className="px-6 py-3 rounded-xl bg-primary text-primary-foreground font-semibold flex items-center justify-center gap-2 transition-all hover:scale-[1.02] hover:shadow-lg hover:shadow-primary/25 group text-xs sm:text-sm"
              >
                <span>Explore Projects</span>
                <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
              <a
                href="#experience"
                className="px-6 py-3 rounded-xl border border-border bg-card/80 hover:bg-muted text-foreground font-semibold flex items-center justify-center gap-2 transition-all hover:scale-[1.02] text-xs sm:text-sm"
              >
                <Briefcase className="w-4 h-4 text-primary" />
                <span>Experience</span>
              </a>
              <Link
                href="/contact"
                className="px-6 py-3 rounded-xl border border-primary/25 bg-primary/8 hover:bg-primary/15 text-primary font-semibold flex items-center justify-center gap-2 transition-all hover:scale-[1.02] text-xs sm:text-sm"
              >
                <Mail className="w-4 h-4" />
                <span>Contact Me</span>
              </Link>
            </div>

            {/* Quick Direct Contact & Links */}
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-1 text-xs text-muted-foreground">
              <a
                href="mailto:badrigautam333@gmail.com"
                className="inline-flex items-center gap-1.5 hover:text-foreground transition-colors font-mono"
              >
                <Mail className="w-3.5 h-3.5 text-primary" />
                <span>badrigautam333@gmail.com</span>
              </a>
              <a
                href="tel:+916260966455"
                className="inline-flex items-center gap-1.5 hover:text-foreground transition-colors font-mono"
              >
                <Phone className="w-3.5 h-3.5 text-cyan-600 dark:text-cyan-400" />
                <span>+91 6260966455</span>
              </a>
              <a
                href="https://www.linkedin.com/in/badri-gautam"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-foreground transition-colors font-medium"
              >
                <LinkedinIcon className="w-3.5 h-3.5 text-violet-600 dark:text-violet-400" />
                <span>linkedin.com/in/badri-gautam</span>
              </a>
            </div>

            {/* Core Stack Strip */}
            <div className="pt-2 flex flex-col space-y-2.5">
              <span className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">
                Core Engineering Stack
              </span>
              <div className="flex flex-wrap items-center gap-2">
                {[
                  "Kotlin",
                  "Java",
                  "Jetpack Compose",
                  "MVVM",
                  "DeepFilterNet3",
                  "Retrofit & Coroutines",
                  "gRPC",
                  "Room / SQLite",
                  "C++ NDK",
                ].map((tech) => (
                  <span
                    key={tech}
                    className="px-2.5 py-1 text-[10px] font-mono font-medium rounded-lg border border-border/80 bg-card/60 text-foreground/85"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right Column: Interactive 3D Android Device Showcase */}
          <motion.div
            initial={{ opacity: 0, x: 32 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="col-span-1 lg:col-span-5 flex flex-col items-center justify-center"
          >
            {/* Interactive Project Switcher Pills */}
            <div className="flex items-center gap-1 p-1.5 rounded-2xl border border-border/80 bg-card/60 backdrop-blur-md mb-5 z-20 shadow-sm">
              {showcaseTabs.map((tab) => {
                const Icon = tab.icon;
                const isSelected = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`px-3 py-1.5 rounded-xl text-[11px] font-semibold flex items-center gap-1.5 transition-all cursor-pointer ${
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
              className="relative w-full max-w-[300px] h-[500px] cursor-grab active:cursor-grabbing group select-none"
              style={{ perspective: 1200 }}
            >
              {/* Ambient device glow */}
              <div className="absolute inset-4 rounded-[44px] bg-gradient-to-tr from-primary/25 via-fuchsia-500/12 to-cyan-500/20 blur-2xl group-hover:scale-105 opacity-75 group-hover:opacity-100 transition-all duration-500 pointer-events-none" />

              {/* Tilted Smartphone Bezel */}
              <motion.div
                style={{ rotateX, rotateY }}
                className="relative w-full h-full rounded-[44px] border-[5px] border-zinc-800/90 bg-zinc-950 p-3 shadow-2xl flex flex-col overflow-hidden glow-border-card"
              >
                {/* Specular glass reflection */}
                <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/[0.03] to-white/[0.07] pointer-events-none z-40 rounded-[38px]" />

                {/* Android Punch-hole Camera + Status Bar */}
                <div className="flex items-center justify-between px-4 pt-1 pb-2.5 text-[9px] font-mono text-zinc-400 z-30">
                  <span>Android</span>
                  <div className="w-3 h-3 rounded-full bg-zinc-900 border border-zinc-800 flex items-center justify-center">
                    <div className="w-1.5 h-1.5 rounded-full bg-indigo-950" />
                  </div>
                  <span className="text-emerald-400">SDK Ready</span>
                </div>

                {/* Live Interactive Simulated Android Screen */}
                <div className="relative flex-grow rounded-[30px] overflow-hidden bg-zinc-950 border border-zinc-800/80 p-4 flex flex-col justify-between z-20">
                  {activeTab === "nckit" && (
                    <div className="flex flex-col justify-between h-full space-y-3">
                      <div className="flex items-center justify-between border-b border-zinc-800 pb-2.5">
                        <div>
                          <div className="text-[10px] font-bold text-cyan-400 uppercase tracking-wider">
                            NCKit Audio SDK
                          </div>
                          <div className="text-[9px] text-zinc-500 font-mono">
                            DeepFilterNet3 + AudioRecord
                          </div>
                        </div>
                        <span className="px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-400 text-[8px] font-mono font-bold">
                          AUDIO
                        </span>
                      </div>

                      {/* Real-time waveform visualization */}
                      <div className="p-3.5 rounded-2xl bg-zinc-900/90 border border-cyan-500/20 space-y-2.5">
                        <div className="flex justify-between text-[9px] font-mono text-zinc-400">
                          <span>Noise Suppression</span>
                          <span className="text-cyan-400 font-bold">ACTIVE</span>
                        </div>
                        <div className="h-16 flex items-end justify-center gap-1.5 px-1">
                          {[30, 65, 45, 85, 55, 95, 40, 75, 60, 90, 50, 70].map((h, i) => (
                            <motion.div
                              key={i}
                              animate={{ height: [`${Math.max(20, h - 25)}%`, `${h}%`, `${Math.max(25, h - 20)}%`] }}
                              transition={{
                                duration: 1.4 + (i % 4) * 0.25,
                                repeat: Infinity,
                                ease: "easeInOut",
                              }}
                              className="w-1.5 rounded-full bg-gradient-to-t from-cyan-500 to-violet-400"
                            />
                          ))}
                        </div>
                        <div className="flex justify-between text-[8px] font-mono text-zinc-500">
                          <span>Multi-ABI Buffer</span>
                          <span>AudioRecord Stream</span>
                        </div>
                      </div>

                      <div className="space-y-2 text-[10px]">
                        <div className="p-2.5 rounded-xl bg-zinc-900/70 border border-zinc-800 flex items-center justify-between">
                          <span className="text-zinc-300">Clean Kotlin APIs</span>
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                        </div>
                        <div className="p-2.5 rounded-xl bg-zinc-900/70 border border-zinc-800 flex items-center justify-between">
                          <span className="text-zinc-300">AAR Packaging &amp; QA</span>
                          <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400" />
                        </div>
                      </div>
                    </div>
                  )}

                  {activeTab === "truvideo" && (
                    <div className="flex flex-col justify-between h-full space-y-3">
                      <div className="flex items-center justify-between border-b border-zinc-800 pb-2.5">
                        <div>
                          <div className="text-[10px] font-bold text-rose-400 uppercase tracking-wider">
                            TruVideo SDK Demo
                          </div>
                          <div className="text-[9px] text-zinc-500 font-mono">
                            Jetpack Compose · MVVM
                          </div>
                        </div>
                        <span className="px-2 py-0.5 rounded-full bg-rose-500/15 text-rose-400 text-[8px] font-mono font-bold">
                          MEDIA
                        </span>
                      </div>

                      <div className="flex-grow rounded-2xl bg-gradient-to-br from-zinc-900 via-zinc-900 to-rose-950/30 border border-rose-500/20 p-3.5 flex flex-col justify-between">
                        <div className="flex justify-between text-[8px] font-mono text-zinc-400">
                          <span>Core + Camera + Media</span>
                          <span>Dev Mode</span>
                        </div>
                        <div className="text-center space-y-1 my-auto">
                          <Video className="w-7 h-7 text-rose-400 mx-auto" />
                          <div className="text-xs font-bold text-white">
                            Configurable Capture
                          </div>
                          <div className="text-[9px] text-zinc-400">
                            Merging · Encoding · Thumbnails
                          </div>
                        </div>
                        <div className="grid grid-cols-2 gap-1.5 text-[8px] font-mono">
                          <div className="p-1.5 rounded bg-black/50 text-zinc-300 text-center border border-zinc-800">
                            Classic &amp; OTP
                          </div>
                          <div className="p-1.5 rounded bg-black/50 text-zinc-300 text-center border border-zinc-800">
                            Cloud Uploads
                          </div>
                        </div>
                      </div>

                      <div className="p-2.5 rounded-xl bg-zinc-900/70 border border-zinc-800 flex items-center justify-between text-[9px] text-zinc-300">
                        <span>Presentation &amp; QA Modes</span>
                        <span className="text-emerald-400 font-mono">Active</span>
                      </div>
                    </div>
                  )}

                  {activeTab === "greatgoga" && (
                    <div className="flex flex-col justify-between h-full space-y-3">
                      <div className="flex items-center justify-between border-b border-zinc-800 pb-2.5">
                        <div>
                          <div className="text-[10px] font-bold text-indigo-400 uppercase tracking-wider">
                            GreatGoga Platform
                          </div>
                          <div className="text-[9px] text-zinc-500 font-mono">
                            Java · MVVM · Room · gRPC
                          </div>
                        </div>
                        <span className="px-2 py-0.5 rounded-full bg-indigo-500/15 text-indigo-300 text-[8px] font-mono font-bold">
                          APP
                        </span>
                      </div>

                      <div className="p-4 rounded-2xl bg-gradient-to-br from-indigo-950/60 to-violet-950/40 border border-indigo-500/25 text-center space-y-1">
                        <div className="text-[9px] font-mono text-indigo-300 uppercase">
                          2-Level Referral Engine
                        </div>
                        <div className="text-2xl font-bold text-white tracking-tight">
                          10% / 5%
                        </div>
                        <div className="text-[9px] text-zinc-400">
                          Google Sign-In · Firebase · Social Share
                        </div>
                      </div>

                      <div className="space-y-2 text-[10px]">
                        <div className="p-2.5 rounded-xl bg-zinc-900/70 border border-zinc-800 flex justify-between">
                          <span className="text-zinc-300">Mini-Games Hub</span>
                          <span className="text-emerald-400 font-mono">Room DB</span>
                        </div>
                        <div className="p-2.5 rounded-xl bg-zinc-900/70 border border-zinc-800 flex justify-between">
                          <span className="text-zinc-300">Rewarded / MRAID Ads</span>
                          <span className="text-cyan-400 font-mono">gRPC Sync</span>
                        </div>
                      </div>
                    </div>
                  )}

                  {activeTab === "gita" && (
                    <div className="flex flex-col justify-between h-full space-y-3">
                      <div className="flex items-center justify-between border-b border-zinc-800 pb-2.5">
                        <div>
                          <div className="text-[10px] font-bold text-amber-400 uppercase tracking-wider">
                            Bhagavad Gita
                          </div>
                          <div className="text-[9px] text-zinc-500 font-mono">
                            18 Chapters · 700 Verses
                          </div>
                        </div>
                        <span className="px-2 py-0.5 rounded-full bg-amber-500/15 text-amber-400 text-[8px] font-mono font-bold">
                          OFFLINE
                        </span>
                      </div>

                      <div className="p-3.5 rounded-2xl bg-amber-950/20 border border-amber-500/20 space-y-2 my-auto">
                        <div className="text-[9px] font-mono text-amber-400">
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
                        <div className="p-1.5 rounded bg-zinc-100 text-zinc-900 font-bold">
                          Day
                        </div>
                        <div className="p-1.5 rounded bg-zinc-900 text-zinc-200 border border-zinc-700 font-bold">
                          Night
                        </div>
                        <div className="p-1.5 rounded bg-amber-100 text-amber-950 font-bold">
                          Sepia
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Bottom gesture pill */}
                  <div className="pt-2 flex justify-center">
                    <div className="w-20 h-1 rounded-full bg-zinc-700" />
                  </div>
                </div>
              </motion.div>

              {/* Floating Top-Left Badge (clear of top tabs & status bar) */}
              <motion.div
                animate={{ y: [0, -6, 0] }}
                transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
                className="hidden xl:flex absolute top-16 -left-10 glass-panel py-2.5 px-3.5 rounded-2xl shadow-xl z-30 items-center gap-2.5"
              >
                <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                <div>
                  <div className="text-[10px] text-foreground font-bold">
                    Kotlin &amp; Compose
                  </div>
                  <div className="text-[9px] text-emerald-600 dark:text-emerald-400 font-mono font-semibold">
                    MVVM · Clean Arch
                  </div>
                </div>
              </motion.div>

              {/* Floating Bottom-Right Badge (clear of device screen) */}
              <motion.div
                animate={{ y: [0, 6, 0] }}
                transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
                className="hidden xl:flex absolute bottom-8 -right-8 glass-panel py-2.5 px-3.5 rounded-2xl shadow-xl z-30 items-center gap-2.5"
              >
                <Cpu className="w-4 h-4 text-cyan-600 dark:text-cyan-400" />
                <div>
                  <div className="text-[10px] text-foreground font-bold">
                    SDK Architecture
                  </div>
                  <div className="text-[9px] text-cyan-600 dark:text-cyan-400 font-mono font-semibold">
                    Multi-ABI AARs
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
