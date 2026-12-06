"use client";

import React from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowUpRight,
  CheckCircle2,
  Database,
  Gamepad2,
  GitBranch,
  Lock,
  ShieldCheck,
} from "lucide-react";
import { motion } from "framer-motion";
import { portfolioProjects } from "@/data/versions";

const project = portfolioProjects.find((p) => p.id === "greatgoga")!;

export default function GreatGogaDetail() {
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

      <div className="p-4 rounded-xl border border-border bg-card/60 flex items-start sm:items-center gap-3 text-xs text-muted-foreground">
        <Lock className="w-4 h-4 text-foreground shrink-0 mt-0.5 sm:mt-0" />
        <span>{project.confidentialityNote}</span>
      </div>

      <section className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-7 space-y-5">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-[10px] px-2.5 py-0.5 rounded-full font-medium bg-muted border border-border text-foreground">
              Game Studio Platform
            </span>
            <span className="text-[10px] px-2.5 py-0.5 rounded-full font-mono bg-card border border-border text-muted-foreground">
              {project.role}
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
              href="/sdks"
              className="px-5 py-2.5 rounded-full bg-primary text-primary-foreground text-xs font-medium flex items-center gap-1.5 hover:opacity-90 transition-opacity"
            >
              <span>Related Ad-Tech SDK</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
            <Link
              href="/contact"
              className="px-5 py-2.5 rounded-full border border-border bg-card hover:bg-muted text-foreground text-xs font-medium transition-colors"
            >
              Contact Badri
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
                <span className="text-[10px] text-zinc-100 font-semibold">GreatGoga App</span>
                <span className="text-zinc-400 font-mono">gRPC</span>
              </div>

              <div className="space-y-3 py-4 my-auto">
                <div className="p-4 rounded-xl bg-zinc-900/70 border border-zinc-800 text-center space-y-1">
                  <Gamepad2 className="w-5 h-5 text-zinc-200 mx-auto" />
                  <div className="text-[8px] text-zinc-400 uppercase">
                    2-Level Referral System
                  </div>
                  <div className="text-lg font-semibold text-zinc-100 tracking-tight">
                    10% / 5%
                  </div>
                </div>

                <div className="p-3 rounded-xl border border-zinc-800 bg-zinc-900/60 space-y-1.5 font-sans">
                  <div className="font-semibold text-zinc-100 text-[10px]">Implemented Modules</div>
                  <div className="text-[9px] text-zinc-400">✓ Mini-Games &amp; User Accounts</div>
                  <div className="text-[9px] text-zinc-400">✓ Google Sign-In &amp; Firebase</div>
                  <div className="text-[9px] text-zinc-400">✓ Rewarded / MRAID Ads</div>
                </div>
              </div>

              <div className="border-t border-zinc-800 pt-2 flex items-center justify-between text-[8px] text-zinc-400 font-sans">
                <span>Room Database</span>
                <span>Social Sharing</span>
              </div>
            </div>

            <div className="mx-auto w-20 h-1 bg-zinc-800 rounded-full" />
          </motion.div>
        </div>
      </section>

      <section className="space-y-6">
        <h2 className="font-display text-xl font-semibold text-foreground flex items-center gap-2">
          <ShieldCheck className="w-5 h-5 text-muted-foreground" />
          <span>Core Modules Built</span>
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
          {[
            {
              title: "Mini-Games & Accounts",
              desc: "Built interactive mini-games and user account workflows with Google Sign-In and Firebase integration.",
              icon: Gamepad2,
            },
            {
              title: "Two-Level Referral (10% / 5%)",
              desc: "Implemented tiered referral logic and social sharing features backed by Room Database and gRPC.",
              icon: GitBranch,
            },
            {
              title: "Rewarded & MRAID Ads",
              desc: "Integrated native rewarded and MRAID ad SDKs inside Material Design & Data Binding screens.",
              icon: Database,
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
          Architecture Summary
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs text-muted-foreground">
          {[
            "Java & MVVM Architecture",
            "XML Layouts & Data Binding",
            "Room Database Local Persistence",
            "Firebase & Google Sign-In",
            "gRPC & JSON Client-Server Networking",
            "Rewarded / MRAID Ads & Social Sharing",
          ].map((item) => (
            <div key={item} className="flex items-center gap-2">
              <CheckCircle2 className="w-3.5 h-3.5 text-muted-foreground shrink-0" />
              <span>{item}</span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
