"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowUp, Mail, Phone, MapPin, Copy, CheckCircle2, ArrowUpRight } from "lucide-react";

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

export default function Footer() {
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleScrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  const handleCopyEmail = () => {
    navigator.clipboard.writeText("badrigautam333@gmail.com");
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  return (
    <footer className="relative mt-auto border-t border-border/70 bg-card/20 backdrop-blur-xl">
      {/* Animated gradient top accent line */}
      <div className="h-[1.5px] w-full bg-gradient-to-r from-transparent via-primary/50 to-cyan-400/50" />

      <div className="max-w-7xl mx-auto px-6 py-16 space-y-14">
        {/* Top Portfolio CTA Strip */}
        <div className="p-8 md:p-10 rounded-3xl glass-panel relative overflow-hidden flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
          <div className="absolute -right-16 -top-16 w-64 h-64 rounded-full glow-spot-1 pointer-events-none" />
          <div className="space-y-2 max-w-xl relative z-10">
            <span className="inline-flex items-center gap-2 text-[10px] font-mono font-bold uppercase tracking-widest text-primary">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              Available for Android &amp; SDK Engineering Collaborations
            </span>
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
              Let&apos;s build fast, reliable Android experiences together.
            </h2>
            <p className="text-xs sm:text-sm text-muted-foreground font-light leading-relaxed">
              4+ years shipping native Kotlin/Java apps, Jetpack Compose UI, DeepFilterNet3 audio engines, Camera/Video SDK demos, and gRPC backends.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 relative z-10 shrink-0">
            <Link
              href="/contact"
              className="px-6 py-3 rounded-xl bg-primary text-primary-foreground text-xs font-bold flex items-center gap-2 hover:opacity-90 transition-all shadow-lg shadow-primary/20"
            >
              <span>Contact Me</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
            <button
              onClick={handleCopyEmail}
              className="px-5 py-3 rounded-xl border border-border bg-card/70 hover:bg-muted text-foreground text-xs font-semibold flex items-center gap-2 transition-all cursor-pointer"
            >
              {copiedEmail ? (
                <>
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                  <span>Copied Email</span>
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4 text-primary" />
                  <span>badrigautam333@gmail.com</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Main Footer Directory */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 items-start">
          {/* Identity & Direct Info */}
          <div className="md:col-span-5 space-y-4">
            <Link
              href="/"
              className="font-display text-lg font-bold tracking-tight text-foreground flex items-center gap-2.5"
            >
              <span className="relative w-8 h-8 rounded-xl overflow-hidden border border-primary/40 shrink-0">
                <Image
                  src="/images/badri-avatar.jpg"
                  alt="Badri Prasad Gautam"
                  fill
                  unoptimized
                  className="object-cover object-center"
                />
              </span>
              <span>Badri Prasad Gautam</span>
            </Link>
            <p className="text-xs text-muted-foreground max-w-sm font-light leading-relaxed">
              Android Developer &amp; Software Engineer specializing in Kotlin, Java, Jetpack Compose, MVVM, real-time audio noise cancellation, and reusable Android SDK architecture.
            </p>
            <div className="space-y-1.5 text-xs text-muted-foreground font-mono pt-1">
              <div className="flex items-center gap-2">
                <MapPin className="w-3.5 h-3.5 text-primary" />
                <span>Indore, India</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-cyan-600 dark:text-cyan-400" />
                <a href="tel:+916260966455" className="hover:text-foreground transition-colors">
                  +91 6260966455
                </a>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-violet-600 dark:text-violet-400" />
                <a href="mailto:badrigautam333@gmail.com" className="hover:text-foreground transition-colors">
                  badrigautam333@gmail.com
                </a>
              </div>
            </div>
          </div>

          {/* Navigation Columns */}
          <div className="md:col-span-5 grid grid-cols-2 gap-8 w-full">
            <div>
              <h4 className="text-xs font-bold text-foreground uppercase tracking-wider mb-4">
                Portfolio
              </h4>
              <nav className="flex flex-col gap-2.5" aria-label="Footer Portfolio Links">
                {[
                  { path: "/", label: "Overview" },
                  { path: "/about", label: "About & Experience" },
                  { path: "/products", label: "Projects Showcase" },
                  { path: "/sdks", label: "SDK Engineering" },
                  { path: "/contact", label: "Contact" },
                ].map((item) => (
                  <Link
                    key={item.path}
                    href={item.path}
                    className="text-xs font-medium text-muted-foreground hover:text-primary transition-colors"
                  >
                    {item.label}
                  </Link>
                ))}
              </nav>
            </div>
            <div>
              <h4 className="text-xs font-bold text-foreground uppercase tracking-wider mb-4">
                Featured Work
              </h4>
              <nav className="flex flex-col gap-2.5" aria-label="Footer Project Links">
                {[
                  { path: "/products/truvideo-demo", label: "TruVideo SDK Demo" },
                  { path: "/products/nckit-demo", label: "NCKit Audio SDK" },
                  { path: "/products/greatgoga", label: "GreatGoga Platform" },
                  { path: "/products/bhagavad-gita", label: "Bhagavad Gita App" },
                  { path: "/sdks", label: "SDK Architecture" },
                ].map((item) => (
                  <Link
                    key={item.path}
                    href={item.path}
                    className="text-xs font-medium text-muted-foreground hover:text-primary transition-colors"
                  >
                    {item.label}
                  </Link>
                ))}
              </nav>
            </div>
          </div>

          {/* Social & Scroll Top */}
          <div className="md:col-span-2 flex flex-row md:flex-col items-center md:items-end justify-between gap-4">
            <div className="flex items-center gap-2.5">
              <a
                href="https://www.linkedin.com/in/badri-gautam"
                target="_blank"
                rel="noreferrer"
                className="p-2.5 rounded-xl border border-border bg-card/50 hover:bg-muted text-muted-foreground hover:text-foreground transition-all"
                aria-label="LinkedIn Profile"
              >
                <LinkedinIcon className="w-4 h-4" />
              </a>
              <a
                href="mailto:badrigautam333@gmail.com"
                className="p-2.5 rounded-xl border border-border bg-card/50 hover:bg-muted text-muted-foreground hover:text-foreground transition-all"
                aria-label="Send Email"
              >
                <Mail className="w-4 h-4" />
              </a>
            </div>

            <button
              onClick={handleScrollToTop}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-primary/10 hover:bg-primary/20 border border-primary/20 text-primary text-xs font-semibold transition-all cursor-pointer"
              aria-label="Scroll to top"
            >
              <ArrowUp className="w-3.5 h-3.5" />
              <span>Top</span>
            </button>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="pt-6 border-t border-border/50 flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] text-muted-foreground font-light">
          <p>
            &copy; {new Date().getFullYear()} Badri Prasad Gautam. Personal Engineering Portfolio.
          </p>
          <p className="font-mono text-[10px]">
            Kotlin · Jetpack Compose · MVVM · Android SDKs
          </p>
        </div>
      </div>
    </footer>
  );
}
