"use client";

import React from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowUpRight,
  AudioWaveform,
  CheckCircle2,
  Cpu,
  Database,
  Lock,
  ShieldCheck,
} from "lucide-react";
import { motion } from "framer-motion";
import { portfolioProjects } from "@/data/versions";

const project = portfolioProjects.find((p) => p.id === "nckit-demo")!;

export default function NCKitDemoDetail() {
  return (
    <div className="max-w-5xl mx-auto px-6 pt-32 pb-24 relative min-h-screen space-y-14">
      <div className="absolute top-10 left-10 w-96 h-96 bg-cyan-500/5 blur-3xl pointer-events-none" />

      <div>
        <Link
          href="/products"
          className="inline-flex items-center gap-2 text-xs font-bold text-primary hover:underline group"
        >
          <ArrowLeft className="w-3.5 h-3.5 transition-transform group-hover:-translate-x-0.5" />
          <span>Back to Projects</span>
        </Link>
      </div>

      {/* Confidentiality Banner */}
      <div className="p-4 rounded-2xl border border-border/80 bg-card/40 backdrop-blur-md flex items-start sm:items-center gap-3 text-xs text-muted-foreground">
        <Lock className="w-4 h-4 text-primary shrink-0 mt-0.5 sm:mt-0" />
        <span>{project.confidentialityNote}</span>
      </div>

      {/* 1. Hero Section */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-7 space-y-5">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-[10px] px-2.5 py-1 rounded-full font-bold uppercase tracking-wider bg-cyan-500/10 border border-cyan-500/20 text-cyan-600 dark:text-cyan-400">
              {project.period}
            </span>
            <span className="text-[10px] px-2.5 py-1 rounded-full font-mono bg-muted border border-border text-muted-foreground">
              {project.role}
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
              href="/sdks"
              className="px-5 py-3 rounded-xl bg-primary text-primary-foreground text-xs font-bold flex items-center gap-2 hover:opacity-90 transition-all shadow-lg shadow-primary/20"
            >
              <Cpu className="w-4 h-4" />
              <span>SDK Engineering Overview</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
            <Link
              href="/contact"
              className="px-5 py-3 rounded-xl border border-border bg-card hover:bg-muted text-foreground text-xs font-bold transition-all"
            >
              Contact Badri
            </Link>
          </div>
        </div>

        {/* Conceptual Preview */}
        <div className="lg:col-span-5 flex justify-center">
          <motion.div
            whileHover={{ rotateY: -6, rotateX: 4 }}
            transition={{ duration: 0.25 }}
            className="relative w-64 h-[440px] rounded-[38px] border-[6px] border-zinc-800 bg-zinc-950 p-3 shadow-2xl shadow-cyan-500/10 flex flex-col justify-between overflow-hidden"
          >
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-28 h-5 bg-zinc-800 rounded-b-2xl z-20 flex items-center justify-center">
              <div className="w-10 h-1 bg-zinc-900 rounded-full" />
            </div>

            <div className="flex-grow flex flex-col justify-between pt-8 pb-4 font-mono text-[9px] text-zinc-400">
              <div className="flex items-center justify-between border-b border-zinc-800 pb-2 font-sans">
                <span className="text-[9px] text-cyan-400 font-bold">Sample Demo App</span>
                <span className="text-zinc-500 font-mono">DeepFilterNet3</span>
              </div>

              <div className="space-y-4 py-4 my-auto font-sans">
                <div className="p-3 rounded-2xl bg-zinc-900 border border-zinc-800 space-y-2">
                  <div className="text-[8px] text-zinc-400 flex justify-between font-mono">
                    <span>AudioRecord Input</span>
                    <span className="text-rose-400">Raw PCM</span>
                  </div>
                  <div className="h-6 flex items-center justify-center gap-1">
                    {[60, 35, 80, 25, 70, 90, 50, 40, 75, 30].map((h, idx) => (
                      <div
                        key={idx}
                        className="w-1.5 rounded bg-rose-400/75"
                        style={{ height: `${h}%` }}
                      />
                    ))}
                  </div>
                </div>

                <div className="p-3 rounded-2xl bg-zinc-900 border border-cyan-500/25 space-y-2">
                  <div className="text-[8px] text-cyan-400 flex justify-between font-mono">
                    <span>Voice Enhanced</span>
                    <span>Denoised</span>
                  </div>
                  <div className="h-6 flex items-center justify-center gap-1">
                    {[15, 18, 65, 35, 20, 75, 25, 15, 60, 15].map((h, idx) => (
                      <div
                        key={idx}
                        className="w-1.5 rounded bg-cyan-400"
                        style={{ height: `${h}%` }}
                      />
                    ))}
                  </div>
                </div>
              </div>

              <div className="border-t border-zinc-800 pt-2 flex items-center justify-between text-[8px] text-zinc-400 font-sans">
                <span>Multi-ABI C++</span>
                <span className="text-cyan-400 font-bold">AAR Validated</span>
              </div>
            </div>

            <div className="absolute bottom-1.5 left-1/2 -translate-x-1/2 w-24 h-1 bg-zinc-700 rounded-full" />
          </motion.div>
        </div>
      </section>

      {/* 2. Key Highlights */}
      <section className="space-y-6">
        <h2 className="font-display text-xl font-bold text-foreground flex items-center gap-2">
          <ShieldCheck className="w-5 h-5 text-primary" />
          <span>SDK Engineering Scope</span>
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          {[
            {
              title: "DeepFilterNet3 + AudioRecord",
              desc: "Integrated real-time noise cancellation and voice enhancement combining DeepFilterNet3 with Android AudioRecord.",
              icon: AudioWaveform,
            },
            {
              title: "Clean Kotlin APIs & Multi-ABI",
              desc: "Built ergonomic Kotlin APIs paired with multi-ABI C++ buffer optimization across Android device architectures.",
              icon: Cpu,
            },
            {
              title: "AAR Packaging & Validation",
              desc: "Managed AAR artifact packaging, Gradle dependencies, and cross-device audio quality validation via a sample app.",
              icon: Database,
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

      {/* 3. Summary */}
      <section className="p-8 rounded-3xl glass-panel space-y-4">
        <h2 className="font-display text-xl font-bold text-foreground">
          Deliverables Summary
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-muted-foreground">
          {[
            "Real-time Noise Cancellation",
            "Voice Enhancement Processing",
            "AudioRecord PCM Buffer Integration",
            "Multi-ABI Buffer Optimization (C++)",
            "AAR Packaging & Dependency Management",
            "Cross-Device Sample App Validation",
          ].map((d) => (
            <div key={d} className="flex items-center gap-2">
              <CheckCircle2 className="w-3.5 h-3.5 text-cyan-600 dark:text-cyan-400 shrink-0" />
              <span>{d}</span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
