"use client";

import React from "react";
import Link from "next/link";
import { ArrowLeft, Compass, FolderGit2, Mail, Terminal } from "lucide-react";
import { motion } from "framer-motion";

export default function NotFound() {
  return (
    <div className="max-w-3xl mx-auto px-6 pt-36 pb-24 min-h-[80vh] flex flex-col justify-center">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className="p-8 sm:p-10 rounded-3xl glass-panel space-y-6 relative overflow-hidden"
      >
        <div className="absolute -top-16 -right-16 w-48 h-48 rounded-full glow-spot-1 pointer-events-none" />

        <div className="flex items-center justify-between flex-wrap gap-3">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-500/10 border border-rose-500/20 text-rose-600 dark:text-rose-400 text-[11px] font-mono font-bold">
            <Terminal className="w-3.5 h-3.5" />
            <span>HTTP 404 // ROUTE_NOT_FOUND</span>
          </span>
          <span className="text-[11px] font-mono text-muted-foreground">
            Press <kbd className="px-1.5 py-0.5 rounded bg-muted border border-border">⌘K</kbd> to search
          </span>
        </div>

        <div className="space-y-3">
          <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-foreground">
            This route isn&apos;t in the build.
          </h1>
          <p className="text-sm text-muted-foreground font-light leading-relaxed max-w-xl">
            The portfolio page you requested could not be found. Jump back to my overview, explore Android apps &amp; SDKs, or reach out directly.
          </p>
        </div>

        <div className="p-4 rounded-2xl bg-zinc-950/90 border border-border font-mono text-[11px] text-zinc-400 space-y-1">
          <div className="text-zinc-500">$ portfolio inspect --route</div>
          <div className="text-rose-400">Error: Target view is missing from navigation graph.</div>
          <div className="text-emerald-400">Available destinations: / · /products · /sdks · /about · /contact</div>
        </div>

        <div className="flex flex-wrap gap-3 pt-2">
          <Link
            href="/"
            className="px-5 py-3 rounded-xl bg-primary text-primary-foreground text-xs font-semibold flex items-center gap-2 hover:opacity-90 transition-all"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Home</span>
          </Link>
          <Link
            href="/products"
            className="px-5 py-3 rounded-xl border border-border bg-card hover:bg-muted text-foreground text-xs font-semibold flex items-center gap-2 transition-all"
          >
            <FolderGit2 className="w-4 h-4 text-primary" />
            <span>View Projects</span>
          </Link>
          <Link
            href="/contact"
            className="px-5 py-3 rounded-xl border border-border bg-card hover:bg-muted text-foreground text-xs font-semibold flex items-center gap-2 transition-all"
          >
            <Mail className="w-4 h-4 text-cyan-600 dark:text-cyan-400" />
            <span>Contact Badri</span>
          </Link>
          <Link
            href="/about"
            className="px-5 py-3 rounded-xl border border-border bg-card hover:bg-muted text-foreground text-xs font-semibold flex items-center gap-2 transition-all"
          >
            <Compass className="w-4 h-4 text-violet-600 dark:text-violet-400" />
            <span>About &amp; Resume</span>
          </Link>
        </div>
      </motion.div>
    </div>
  );
}
