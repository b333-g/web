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
    <footer className="relative mt-auto border-t border-border bg-background">
      <div className="max-w-6xl mx-auto px-6 py-16 space-y-14">
        {/* Clean Minimal CTA Strip */}
        <div className="p-8 md:p-10 rounded-2xl glass-panel flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
          <div className="space-y-2 max-w-xl">
            <span className="inline-flex items-center gap-2 text-[11px] font-mono text-muted-foreground">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
              <span>Available for Android &amp; SDK Engineering Roles</span>
            </span>
            <h2 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-foreground">
              Let&apos;s build fast, reliable Android experiences.
            </h2>
            <p className="text-xs sm:text-sm text-muted-foreground font-normal leading-relaxed">
              4+ years shipping native Kotlin/Java applications, Jetpack Compose UI, DeepFilterNet3 audio engines, media workflows, and gRPC networking.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <Link
              href="/contact"
              className="px-5 py-2.5 rounded-full bg-primary text-primary-foreground text-xs font-medium flex items-center gap-1.5 hover:opacity-90 transition-opacity"
            >
              <span>Contact Me</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
            <button
              onClick={handleCopyEmail}
              className="px-4 py-2.5 rounded-full border border-border bg-card hover:bg-muted text-foreground text-xs font-medium flex items-center gap-2 transition-colors cursor-pointer"
            >
              {copiedEmail ? (
                <>
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
                  <span>Copied Email</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5 text-muted-foreground" />
                  <span>badrigautam333@gmail.com</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Directory */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 items-start">
          <div className="md:col-span-5 space-y-4">
            <Link
              href="/"
              className="font-display text-base font-semibold tracking-tight text-foreground flex items-center gap-2.5"
            >
              <span className="relative w-7 h-7 rounded-full overflow-hidden border border-border shrink-0">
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
            <p className="text-xs text-muted-foreground max-w-sm font-normal leading-relaxed">
              Android Developer &amp; Software Engineer specializing in Kotlin, Java, Jetpack Compose, MVVM, real-time audio noise cancellation, and reusable Android SDKs.
            </p>
            <div className="space-y-1.5 text-xs text-muted-foreground font-mono pt-1">
              <div className="flex items-center gap-2">
                <MapPin className="w-3.5 h-3.5" />
                <span>Indore, India</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5" />
                <a href="tel:+916260966455" className="hover:text-foreground transition-colors">
                  +91 6260966455
                </a>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5" />
                <a href="mailto:badrigautam333@gmail.com" className="hover:text-foreground transition-colors">
                  badrigautam333@gmail.com
                </a>
              </div>
            </div>
          </div>

          <div className="md:col-span-5 grid grid-cols-2 gap-8 w-full">
            <div>
              <h4 className="text-xs font-semibold text-foreground mb-4">
                Portfolio
              </h4>
              <nav className="flex flex-col gap-2.5" aria-label="Footer Portfolio Links">
                {[
                  { path: "/", label: "Overview" },
                  { path: "/about", label: "About & Experience" },
                  { path: "/products", label: "Projects" },
                  { path: "/sdks", label: "SDK Architecture" },
                  { path: "/contact", label: "Contact" },
                ].map((item) => (
                  <Link
                    key={item.path}
                    href={item.path}
                    className="text-xs text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {item.label}
                  </Link>
                ))}
              </nav>
            </div>
            <div>
              <h4 className="text-xs font-semibold text-foreground mb-4">
                Case Studies
              </h4>
              <nav className="flex flex-col gap-2.5" aria-label="Footer Project Links">
                {[
                  { path: "/products/truvideo-demo", label: "TruVideo SDK Demo" },
                  { path: "/products/nckit-demo", label: "NCKit Audio SDK" },
                  { path: "/products/greatgoga", label: "GreatGoga Platform" },
                  { path: "/products/bhagavad-gita", label: "Bhagavad Gita App" },
                  { path: "/sdks", label: "PublisherSDK" },
                ].map((item) => (
                  <Link
                    key={item.path + item.label}
                    href={item.path}
                    className="text-xs text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {item.label}
                  </Link>
                ))}
              </nav>
            </div>
          </div>

          <div className="md:col-span-2 flex flex-row md:flex-col items-center md:items-end justify-between gap-4">
            <div className="flex items-center gap-2">
              <a
                href="https://www.linkedin.com/in/badri-gautam"
                target="_blank"
                rel="noreferrer"
                className="p-2.5 rounded-full border border-border bg-card hover:bg-muted text-muted-foreground hover:text-foreground transition-colors"
                aria-label="LinkedIn Profile"
              >
                <LinkedinIcon className="w-4 h-4" />
              </a>
              <a
                href="mailto:badrigautam333@gmail.com"
                className="p-2.5 rounded-full border border-border bg-card hover:bg-muted text-muted-foreground hover:text-foreground transition-colors"
                aria-label="Send Email"
              >
                <Mail className="w-4 h-4" />
              </a>
            </div>

            <button
              onClick={handleScrollToTop}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full border border-border bg-card hover:bg-muted text-foreground text-xs font-medium transition-colors cursor-pointer"
              aria-label="Scroll to top"
            >
              <ArrowUp className="w-3.5 h-3.5" />
              <span>Top</span>
            </button>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="pt-6 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} Badri Prasad Gautam</p>
          <p className="font-mono text-[10px]">
            Kotlin · Jetpack Compose · MVVM · Android SDKs
          </p>
        </div>
      </div>
    </footer>
  );
}
