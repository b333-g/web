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
    <div className="max-w-6xl mx-auto px-6 pt-32 pb-24 relative min-h-screen space-y-12">
      <div>
        <Link
          href="/products"
          className="inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground hover:text-foreground transition-colors group"
        >
          <ArrowLeft className="w-3.5 h-3.5 transition-transform group-hover:-translate-x-0.5" />
          <span>Back to Projects</span>
        </Link>
      </div>

      <section className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-7 space-y-5">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-[10px] px-2.5 py-0.5 rounded-full font-medium bg-muted border border-border text-foreground">
              Personal Project · 100% Offline
            </span>
            <span className="text-[10px] px-2.5 py-0.5 rounded-full font-mono bg-card border border-border text-muted-foreground">
              700 Verses · 18 Chapters
            </span>
          </div>

          <h1 className="font-display text-3xl sm:text-4xl font-semibold text-foreground tracking-tight">
            {project.name}
          </h1>

          <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
            {project.summary}
          </p>

          <div className="flex flex-wrap gap-1.5 pt-1">
            {project.tech.map((tag) => (
              <span
                key={tag}
                className="text-[10px] px-2.5 py-1 rounded-full bg-muted/60 border border-border text-muted-foreground font-mono"
              >
                {tag}
              </span>
            ))}
          </div>

          <div className="flex flex-wrap gap-3 pt-2">
            <Link
              href="/contact"
              className="px-5 py-2.5 rounded-full bg-primary text-primary-foreground text-xs font-medium flex items-center gap-1.5 hover:opacity-90 transition-opacity"
            >
              <span>Get in Touch</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
            <Link
              href="/products"
              className="px-5 py-2.5 rounded-full border border-border bg-card hover:bg-muted text-foreground text-xs font-medium transition-colors"
            >
              All Projects
            </Link>
          </div>
        </div>

        <div className="lg:col-span-5 flex justify-center">
          <motion.div
            whileHover={{ rotateY: -5, rotateX: 3 }}
            transition={{ duration: 0.25 }}
            className="relative w-64 h-[440px] rounded-[38px] border-[4px] border-zinc-800 bg-zinc-950 p-3 shadow-2xl flex flex-col justify-between overflow-hidden"
          >
            <div className="flex-grow flex flex-col justify-between pt-6 pb-4 font-mono text-[9px] text-zinc-400">
              <div className="flex items-center justify-between border-b border-zinc-800 pb-2 font-sans">
                <span className="text-[10px] text-zinc-100 font-semibold">Bhagavad Gita</span>
                <span className="text-zinc-500 font-mono">18 Chapters</span>
              </div>

              <div className="space-y-3 py-4 my-auto font-sans">
                <div className="text-center text-zinc-100 text-xs leading-relaxed px-1">
                  &ldquo;कर्मण्येवाधिकारस्ते मा फलेषु कदाचन...&rdquo;
                </div>

                <div className="p-3 rounded-xl border border-zinc-800 bg-zinc-900/70 space-y-1 text-[9px]">
                  <div className="font-semibold text-zinc-200 font-mono">
                    Chapter 2 · Verse 47
                  </div>
                  <div className="text-zinc-400 leading-relaxed">
                    Sanskrit &amp; English translation with full-text word search.
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-1.5 text-[8px] font-mono text-center">
                  <div className="p-1.5 rounded bg-zinc-100 text-zinc-900 font-semibold">Day</div>
                  <div className="p-1.5 rounded bg-zinc-900 text-zinc-200 border border-zinc-700 font-semibold">
                    Night
                  </div>
                  <div className="p-1.5 rounded bg-amber-100 text-amber-950 font-semibold">Sepia</div>
                </div>
              </div>

              <div className="border-t border-zinc-800 pt-2 flex items-center justify-between text-[8px] text-zinc-400 font-sans">
                <span>700 Verses Indexed</span>
                <span className="text-zinc-300">SQLite Offline</span>
              </div>
            </div>

            <div className="mx-auto w-20 h-1 bg-zinc-800 rounded-full" />
          </motion.div>
        </div>
      </section>

      <section className="space-y-6">
        <h2 className="font-display text-xl font-semibold text-foreground flex items-center gap-2">
          <ShieldCheck className="w-5 h-5 text-muted-foreground" />
          <span>Core Application Features</span>
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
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
              <div key={feat.title} className="p-6 rounded-2xl glass-panel space-y-3">
                <div className="p-2.5 w-10 h-10 rounded-xl bg-muted border border-border text-foreground flex items-center justify-center">
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="text-sm font-semibold text-foreground">{feat.title}</h3>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  {feat.desc}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      <section className="p-7 rounded-2xl glass-panel space-y-4">
        <h2 className="font-display text-lg font-semibold text-foreground">
          Technical Summary
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs text-muted-foreground">
          {[
            "700 Sanskrit & English Verses",
            "18 Organized Chapters",
            "Day / Night / Sepia Reading Modes",
            "SQLite Full-Text Word Search",
            "Multi-Platform Verse Sharing",
            "Android, Java, XML & Retrofit",
          ].map((h) => (
            <div key={h} className="flex items-center gap-2">
              <CheckCircle2 className="w-3.5 h-3.5 text-muted-foreground shrink-0" />
              <span>{h}</span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
