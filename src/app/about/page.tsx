"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowUpRight,
  Award,
  Briefcase,
  CheckCircle2,
  Compass,
  Cpu,
  GraduationCap,
  Layers,
  Mail,
  MapPin,
} from "lucide-react";
import ResumeSnapshot from "@/components/ResumeSnapshot";

const fadeUp = {
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] as const },
  },
};

export default function AboutPage() {
  return (
    <div className="max-w-6xl mx-auto px-6 pt-32 pb-24 relative space-y-14">
      {/* Header */}
      <motion.div
        variants={fadeUp}
        initial="hidden"
        animate="visible"
        className="space-y-6"
      >
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground hover:text-foreground transition-colors group"
        >
          <ArrowLeft className="w-3.5 h-3.5 transition-transform group-hover:-translate-x-0.5" />
          <span>Back to Portfolio</span>
        </Link>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
          <div className="md:col-span-8 space-y-4">
            <div className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
              <span className="px-3 py-1 rounded-full bg-muted border border-border text-foreground font-medium">
                Android Developer | Software Engineer
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-border bg-card font-mono text-[11px]">
                <MapPin className="w-3 h-3" />
                <span>Indore, India</span>
              </span>
            </div>

            <h1
              className="font-display font-semibold tracking-[-0.03em] text-foreground"
              style={{ fontSize: "clamp(2rem, 4.2vw, 3.25rem)" }}
            >
              About Badri Prasad Gautam
            </h1>

            <p className="text-sm sm:text-base text-muted-foreground leading-relaxed max-w-3xl">
              Android Developer and Software Engineer with{" "}
              <strong className="text-foreground font-medium">4+ years of experience</strong>{" "}
              building native Android applications and reusable Android SDKs using{" "}
              <strong className="text-foreground font-medium">
                Kotlin, Java, Jetpack Compose, and MVVM architecture
              </strong>
              . Strong background in media capture, image/video processing, real-time audio noise cancellation, REST APIs, Retrofit, Coroutines, and gRPC.
            </p>
          </div>

          <div className="md:col-span-4 flex justify-center md:justify-end">
            <div className="relative w-52 sm:w-60 aspect-[3/4] rounded-2xl p-1.5 glass-panel">
              <div className="relative w-full h-full rounded-xl overflow-hidden bg-zinc-900">
                <Image
                  src="/images/badri-profile.jpg"
                  alt="Badri Prasad Gautam — Android Developer"
                  fill
                  unoptimized
                  priority
                  className="object-cover object-top"
                />
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Engineering Philosophy Cards */}
      <motion.div
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="grid grid-cols-1 md:grid-cols-2 gap-6"
      >
        <div className="p-7 rounded-2xl glass-panel space-y-3">
          <div className="p-2.5 w-10 h-10 rounded-xl bg-muted border border-border text-foreground flex items-center justify-center">
            <Compass className="w-5 h-5" />
          </div>
          <h2 className="font-display text-lg font-semibold text-foreground">
            Engineering Approach
          </h2>
          <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
            I prioritize clean MVVM &amp; Clean Architecture separation, predictable state flows with Kotlin Coroutines, strict JSON request/response validation, and thorough multi-device verification alongside QA and backend teams.
          </p>
        </div>

        <div className="p-7 rounded-2xl glass-panel space-y-3">
          <div className="p-2.5 w-10 h-10 rounded-xl bg-muted border border-border text-foreground flex items-center justify-center">
            <Cpu className="w-5 h-5" />
          </div>
          <h2 className="font-display text-lg font-semibold text-foreground">
            SDK &amp; Media Focus
          </h2>
          <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
            Experienced in packaging reusable AAR libraries, multi-ABI native C++/DeepFilterNet3 audio buffer optimization, Camera/Image/Video capture workflows, and building client-facing SDK demo applications for live demonstrations.
          </p>
        </div>
      </motion.div>

      {/* Full Experience Timeline */}
      <motion.section
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="space-y-6"
      >
        <h2 className="font-display text-2xl font-semibold text-foreground flex items-center gap-2.5">
          <Briefcase className="w-5 h-5 text-muted-foreground" />
          <span>Work Experience</span>
        </h2>

        <div className="space-y-5">
          <div className="p-7 rounded-2xl glass-panel space-y-4">
            <div className="flex flex-wrap justify-between items-start gap-3">
              <div>
                <h3 className="text-lg font-semibold text-foreground">
                  Software Engineer — Five Exceptions Software Solutions
                </h3>
                <p className="text-xs font-mono text-muted-foreground mt-0.5">
                  Indore · Kotlin, Jetpack Compose, MVVM, Android SDK, REST APIs, Retrofit, Coroutines, Gradle, Git
                </p>
              </div>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-mono bg-muted border border-border text-foreground">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                Oct 2025 – Present
              </span>
            </div>
            <ul className="space-y-2 text-xs sm:text-sm text-muted-foreground leading-relaxed">
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-muted-foreground shrink-0 mt-0.5" />
                <span>
                  Develop native Android apps and SDK components for authentication, camera, image, video, and cloud-based media workflows using Jetpack Compose and MVVM architecture.
                </span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-muted-foreground shrink-0 mt-0.5" />
                <span>
                  Integrate REST APIs via Retrofit and Coroutines with JSON request/response validation and exception handling, while supporting backend/cloud integrations.
                </span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-muted-foreground shrink-0 mt-0.5" />
                <span>
                  Build SDK demo apps for client demonstrations; investigate crashes, SDK bugs, and API failures, and ship stable releases with QA and engineering teams via Gradle, Git, and CI/CD.
                </span>
              </li>
            </ul>
          </div>

          <div className="p-7 rounded-2xl glass-panel space-y-4">
            <div className="flex flex-wrap justify-between items-start gap-3">
              <div>
                <h3 className="text-lg font-semibold text-foreground">
                  Application Developer — Apogaeis - Your Trusted Technology Partner
                </h3>
                <p className="text-xs font-mono text-muted-foreground mt-0.5">
                  Bengaluru · Java, Kotlin, Android SDK, MVVM, Room, SQLite, Retrofit, gRPC, Firebase, Material Design
                </p>
              </div>
              <span className="px-3 py-1 rounded-full text-[11px] font-mono bg-muted border border-border text-muted-foreground">
                Mar 2022 – Sep 2025
              </span>
            </div>
            <ul className="space-y-2 text-xs sm:text-sm text-muted-foreground leading-relaxed">
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-muted-foreground shrink-0 mt-0.5" />
                <span>
                  Developed Android application components and UI screens using Java, Kotlin, XML, Material Design, Data Binding, and MVVM architecture with UI/UX and QA teams.
                </span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-muted-foreground shrink-0 mt-0.5" />
                <span>
                  Implemented client-server networking via RESTful APIs, Retrofit, and gRPC with local storage in Room and SQLite, plus native rewarded and MRAID ad SDK integrations.
                </span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-muted-foreground shrink-0 mt-0.5" />
                <span>
                  Resolved complex software defects, improved app performance, and tested across physical devices and emulators to ensure reliable production releases.
                </span>
              </li>
            </ul>
          </div>
        </div>
      </motion.section>

      {/* Education & Certification */}
      <motion.section
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="grid grid-cols-1 md:grid-cols-2 gap-6"
      >
        <div className="p-7 rounded-2xl glass-panel space-y-2.5">
          <div className="flex items-center gap-2 text-muted-foreground text-xs font-mono uppercase tracking-wider">
            <GraduationCap className="w-4 h-4" />
            <span>Education</span>
          </div>
          <h3 className="font-display text-lg font-semibold text-foreground">
            Vindhya Institute of Technology and Science, Satna
          </h3>
          <p className="text-xs sm:text-sm font-medium text-foreground/90">
            B.E. (Bachelor of Engineering) — Computer Science &amp; Engineering
          </p>
          <p className="text-xs font-mono text-muted-foreground">Jul 2015 – Jun 2019</p>
        </div>

        <div className="p-7 rounded-2xl glass-panel space-y-3 flex flex-col justify-between">
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-muted-foreground text-xs font-mono uppercase tracking-wider">
              <Award className="w-4 h-4" />
              <span>Certification &amp; Focus</span>
            </div>
            <h3 className="font-display text-lg font-semibold text-foreground">
              Core Java Certification
            </h3>
            <p className="text-xs sm:text-sm text-muted-foreground">
              Strong foundation in OOP, multithreading, clean architecture, and native Android/NDK engineering.
            </p>
          </div>
          <div className="flex flex-wrap gap-1.5 pt-2">
            {["Android SDKs", "Jetpack Compose", "DeepFilterNet3", "Camera & Media"].map((tag) => (
              <span
                key={tag}
                className="px-2.5 py-1 rounded-full bg-muted border border-border text-[10px] font-mono text-muted-foreground"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </motion.section>

      <ResumeSnapshot />

      <div className="p-7 rounded-2xl glass-panel flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5">
        <div className="space-y-1">
          <h3 className="font-display text-lg font-semibold text-foreground">
            Connect Directly
          </h3>
          <p className="text-xs text-muted-foreground font-mono">
            badrigautam333@gmail.com · +91 6260966455
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Link
            href="/products"
            className="px-4 py-2.5 rounded-full border border-border bg-card hover:bg-muted text-xs font-medium text-foreground flex items-center gap-1.5"
          >
            <Layers className="w-3.5 h-3.5 text-muted-foreground" />
            <span>View Projects</span>
          </Link>
          <Link
            href="/contact"
            className="px-5 py-2.5 rounded-full bg-primary text-primary-foreground text-xs font-medium flex items-center gap-1.5 hover:opacity-90"
          >
            <Mail className="w-3.5 h-3.5" />
            <span>Contact Me</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </div>
  );
}
