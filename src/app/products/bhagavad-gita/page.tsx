"use client";

import React from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowUpRight,
  BookOpen,
  CheckCircle2,
  Search,
  Share2,
  ShieldCheck,
} from "lucide-react";
import { motion } from "framer-motion";
import { portfolioProjects } from "@/data/versions";

const project = portfolioProjects.find((p) => p.id === "bhagavad-gita")!;

export default function BhagavadGitaDetail() {
  return (
    <div className="max-w-5xl mx-auto px-6 pt-32 pb-24 relative min-h-screen space-y-14">
      <div className="absolute top-10 left-10 w-96 h-96 bg-amber-500/5 blur-3xl pointer-events-none" />

      <div>
        <Link
          href="/products"
          className="inline-flex items-center gap-2 text-xs font-bold text-primary hover:underline group"
        >
          <ArrowLeft className="w-3.5 h-3.5 transition-transform group-hover:-translate-x-0.5" />
          <span>Back to Projects</span>
        </Link>
      </div>

      {/* 1. Hero Section */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-7 space-y-5">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-[10px] px-2.5 py-1 rounded-full font-bold uppercase tracking-wider bg-amber-500/10 border border-amber-500/20 text-amber-600 dark:text-amber-400">
              Personal Project · 100% Offline
            </span>
            <span className="text-[10px] px-2.5 py-1 rounded-full font-mono bg-muted border border-border text-muted-foreground">
              700 Verses · 18 Chapters
            </span>
          </div>

          <h1 className="font-display text-3xl sm:text-5xl font-bold text-foreground tracking-tight">
            {project.name}
          </h1>

          <p className="text-sm sm:text-base text-muted-foreground font-light leading-relaxed">
            {project.summary}
          </p>

          <div className="flex flex-wrap gap-2 pt-1">
            {project.tech.map((tag) => (
              <span
                key={tag}
                className="text-[10px] px-2.5 py-1 rounded-lg bg-muted/60 border border-border text-foreground/85 font-mono"
              >
                {tag}
              </span>
            ))}
          </div>

          <div className="flex flex-wrap gap-3 pt-3">
            <Link
              href="/contact"
              className="px-5 py-3 rounded-xl bg-primary text-primary-foreground text-xs font-bold flex items-center gap-2 hover:opacity-90 transition-all shadow-lg shadow-primary/20"
            >
              <span>Get in Touch</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
            <Link
              href="/products"
              className="px-5 py-3 rounded-xl border border-border bg-card hover:bg-muted text-foreground text-xs font-bold transition-all"
            >
              All Projects
            </Link>
          </div>
        </div>

        {/* Device Preview */}
        <div className="lg:col-span-5 flex justify-center">
          <motion.div
            whileHover={{ rotateY: -6, rotateX: 4 }}
            transition={{ duration: 0.25 }}
            className="relative w-64 h-[440px] rounded-[38px] border-[6px] border-zinc-800 bg-zinc-950 p-3 shadow-2xl shadow-amber-500/10 flex flex-col justify-between overflow-hidden"
          >
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-28 h-5 bg-zinc-800 rounded-b-2xl z-20 flex items-center justify-center">
              <div className="w-10 h-1 bg-zinc-900 rounded-full" />
            </div>

            <div className="flex-grow flex flex-col justify-between pt-8 pb-4 font-mono text-[9px] text-zinc-400">
              <div className="flex items-center justify-between border-b border-zinc-800 pb-2 font-sans">
                <span className="text-[9px] text-amber-400 font-bold">Bhagavad Gita</span>
                <span className="text-zinc-500 font-mono">18 Chapters</span>
              </div>

              <div className="space-y-3 py-4 my-auto font-sans">
                <div className="text-center text-white text-xs leading-relaxed px-1">
                  &ldquo;कर्मण्येवाधिकारस्ते मा फलेषु कदाचन...&rdquo;
                </div>

                <div className="p-3 rounded-2xl border border-amber-500/20 bg-amber-950/20 space-y-1 text-[9px]">
                  <div className="font-bold text-amber-400 font-mono">
                    Chapter 2 · Verse 47
                  </div>
                  <div className="text-zinc-300 leading-relaxed">
                    Sanskrit &amp; English translation with full-text word search.
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-1.5 text-[8px] font-mono text-center">
                  <div className="p-1.5 rounded bg-zinc-100 text-zinc-900 font-bold">Day</div>
                  <div className="p-1.5 rounded bg-zinc-900 text-zinc-200 border border-zinc-700 font-bold">
                    Night
                  </div>
                  <div className="p-1.5 rounded bg-amber-100 text-amber-950 font-bold">Sepia</div>
                </div>
              </div>

              <div className="border-t border-zinc-800 pt-2 flex items-center justify-between text-[8px] text-zinc-400 font-sans">
                <span>700 Verses Indexed</span>
                <span className="text-amber-400">SQLite Offline</span>
              </div>
            </div>

            <div className="absolute bottom-1.5 left-1/2 -translate-x-1/2 w-24 h-1 bg-zinc-700 rounded-full" />
          </motion.div>
        </div>
      </section>

      {/* 2. Key Features */}
      <section className="space-y-6">
        <h2 className="font-display text-xl font-bold text-foreground flex items-center gap-2">
          <ShieldCheck className="w-5 h-5 text-primary" />
          <span>Core Application Features</span>
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          {[
            {
              title: "Day / Night / Sepia Modes",
              desc: "Three custom reading themes tuned for comfortable bilingual Sanskrit & English reading in any lighting.",
              icon: BookOpen,
            },
            {
              title: "Full-Text Word Search",
              desc: "SQLite-backed offline search indexing all 700 verses across 18 chapters without requiring network access.",
              icon: Search,
            },
            {
              title: "Multi-Platform Sharing",
              desc: "Share Sanskrit shlokas and English translations seamlessly across messaging and social apps.",
              icon: Share2,
            },
          ].map((feat) => {
            const Icon = feat.icon;
            return (
              <div key={feat.title} className="p-6 rounded-3xl glass-panel space-y-3">
                <div className="p-2.5 w-10 h-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center">
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="text-sm font-bold text-foreground">{feat.title}</h3>
                <p className="text-xs text-muted-foreground font-light leading-relaxed">
                  {feat.desc}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* 3. Technical Summary */}
      <section className="p-8 rounded-3xl glass-panel space-y-4">
        <h2 className="font-display text-xl font-bold text-foreground">
          Technical Summary
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-muted-foreground">
          {[
            "700 Sanskrit & English Verses",
            "18 Organized Chapters",
            "Day / Night / Sepia Reading Modes",
            "SQLite Full-Text Word Search",
            "Multi-Platform Verse Sharing",
            "Android, Java, XML & Retrofit",
          ].map((h) => (
            <div key={h} className="flex items-center gap-2">
              <CheckCircle2 className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400 shrink-0" />
              <span>{h}</span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
