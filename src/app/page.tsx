"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Briefcase,
  CheckCircle2,
  Code2,
  Cpu,
  Database,
  GraduationCap,
  Layers,
  Mail,
  MapPin,
  Phone,
  Smartphone,
  Terminal,
  Wrench,
  AudioWaveform,
  Video,
  Gamepad2,
  BookOpen,
  Radio,
} from "lucide-react";
import Hero from "@/components/Hero";
import ResumeSnapshot from "@/components/ResumeSnapshot";

const revealVariants = {
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] as const },
  },
};

const experiences = [
  {
    company: "Five Exceptions Software Solutions",
    location: "Indore",
    role: "Software Engineer",
    period: "Oct 2025 – Present",
    current: true,
    stack: [
      "Kotlin",
      "Jetpack Compose",
      "MVVM",
      "Android SDK",
      "REST APIs",
      "Retrofit",
      "Coroutines",
      "Gradle",
      "Git",
    ],
    highlights: [
      "Develop native Android apps and SDK components for authentication, camera, image, video, and cloud-based media workflows using Jetpack Compose and MVVM architecture.",
      "Integrate REST APIs via Retrofit and Coroutines with JSON request/response validation and exception handling, while supporting backend/cloud integrations.",
      "Build SDK demo apps for client demonstrations; investigate crashes, SDK bugs, and API failures, and ship stable releases with QA and engineering teams via Gradle, Git, and CI/CD.",
    ],
  },
  {
    company: "Apogaeis - Your Trusted Technology Partner",
    location: "Bengaluru",
    role: "Application Developer",
    period: "Mar 2022 – Sep 2025",
    current: false,
    stack: [
      "Java",
      "Kotlin",
      "Android SDK",
      "MVVM",
      "Room",
      "SQLite",
      "Retrofit",
      "gRPC",
      "Firebase",
      "Material Design",
    ],
    highlights: [
      "Developed Android application components and UI screens using Java, Kotlin, XML, Material Design, Data Binding, and MVVM architecture with UI/UX and QA teams.",
      "Implemented client-server networking via RESTful APIs, Retrofit, and gRPC with local storage in Room and SQLite, plus native rewarded and MRAID ad SDK integrations.",
      "Resolved complex software defects, improved app performance, and tested across physical devices and emulators to ensure reliable production releases.",
    ],
  },
];

const resumeProjects = [
  {
    id: "truvideo",
    title: "TruVideo – Android SDK Demo Application",
    role: "Android / Kotlin Developer",
    period: "Oct 2025 – Present",
    href: "/products/truvideo-demo",
    badge: "Active · Client & QA",
    icon: Video,
    summary:
      "Native demo application integrating Core, Camera, Image, Video, and Media SDK modules for authentication (Classic & OTP), configurable capture, and cloud media management.",
    highlights: [
      "Image/video editing (merging, encoding, thumbnails) and document/media uploads.",
      "Recent Activity, localization, and Presentation/Developer modes for client demos & QA builds.",
    ],
    tech: ["Kotlin", "Android SDK", "Jetpack Compose", "MVVM", "Retrofit", "Coroutines", "Gradle"],
  },
  {
    id: "nckit",
    title: "NCKit – Noise Cancellation Android SDK",
    role: "Kotlin / Android SDK Developer",
    period: "Reusable Audio SDK",
    href: "/products/nckit-demo",
    badge: "SDK + Sample App",
    icon: AudioWaveform,
    summary:
      "Reusable real-time noise cancellation and voice enhancement SDK integrating DeepFilterNet3 with AudioRecord, clean Kotlin APIs, and multi-ABI buffer optimization.",
    highlights: [
      "AAR packaging, dependency management, and multi-ABI native optimization.",
      "Cross-device audio quality validation via a dedicated sample demonstration app.",
    ],
    tech: ["Kotlin", "Java", "DeepFilterNet3", "AudioRecord", "AAR", "Gradle", "C++"],
  },
  {
    id: "greatgoga",
    title: "GreatGoga – Game Studio Platform",
    role: "www.greatgoga.com",
    period: "Production Platform",
    href: "/products/greatgoga",
    badge: "Game Studio",
    icon: Gamepad2,
    summary:
      "Game studio Android app built using Java and MVVM featuring mini-games, user accounts, Google Sign-In, Firebase, rewarded/MRAID ads, and social sharing.",
    highlights: [
      "Two-level referral reward architecture (10% / 5%) backed by Room Database.",
      "Client-server synchronization via gRPC and Material Design UI.",
    ],
    tech: ["Android", "Java", "XML", "Room Database", "Firebase", "Google Sign-In", "gRPC"],
  },
  {
    id: "publishersdk",
    title: "PublisherSDK – Ad-Tech Engagement Tracking SDK",
    role: "Ad-Tech Android SDK",
    period: "Attribution Engine",
    href: "/sdks",
    badge: "Ad-Tech SDK",
    icon: Radio,
    summary:
      "Ad-Tech Android SDK tracking impressions, clicks, installs, openings, and retention with Offerwall native rewarded ad support.",
    highlights: [
      "BroadcastReceiver monitoring newly installed packages for attribution.",
      "Material Design Offerwall components with JSON & gRPC telemetry pipelines.",
    ],
    tech: ["Android", "Kotlin", "Java", "SharedPreferences", "Material Design", "JSON", "gRPC"],
  },
  {
    id: "bhagavad-gita",
    title: "Bhagavad Gita – Offline Bilingual App",
    role: "Offline Scripture Reader",
    period: "18 Chapters · 700 Verses",
    href: "/products/bhagavad-gita",
    badge: "100% Offline",
    icon: BookOpen,
    summary:
      "Offline Sanskrit & English reader covering all 700 verses and 18 chapters with Day/Night/Sepia reading modes and full-text word search.",
    highlights: [
      "Indexed SQLite storage for fast full-text keyword search across verses.",
      "Multi-platform verse sharing with clean XML Material reading layouts.",
    ],
    tech: ["Android", "Java", "XML", "SQLite", "Retrofit"],
  },
];

const skillCategories = [
  {
    title: "Languages & Architecture",
    icon: Code2,
    items: ["Kotlin", "Java", "C++ (NDK/Audio)", "XML", "JSON", "OOP", "MVVM", "Clean Architecture"],
  },
  {
    title: "Android & UI",
    icon: Smartphone,
    items: [
      "Android SDK",
      "Jetpack Compose",
      "Architecture Components",
      "Material Design",
      "Data Binding",
      "BroadcastReceiver",
    ],
  },
  {
    title: "Networking & Services",
    icon: Database,
    items: ["RESTful APIs", "Retrofit", "Coroutines", "gRPC", "Firebase", "Google Play Services"],
  },
  {
    title: "Media, SDKs & Data",
    icon: Cpu,
    items: [
      "Camera/Image/Video SDKs",
      "AudioRecord",
      "DeepFilterNet3",
      "AAR",
      "Room",
      "SQLite",
      "SharedPreferences",
      "MRAID/Offerwall",
    ],
  },
  {
    title: "Build, Testing & Tools",
    icon: Wrench,
    items: [
      "Android Studio",
      "Gradle",
      "Git",
      "GitHub",
      "CI/CD",
      "Multi-ABI Support",
      "JUnit",
      "Agile",
      "Performance Optimization",
    ],
  },
];

export default function HomePage() {
  return (
    <div className="space-y-24 pb-24">
      {/* 1. Minimal Premier Hero */}
      <Hero />

      {/* 2. Snapshot Metrics */}
      <section className="max-w-6xl mx-auto px-6">
        <motion.div
          variants={revealVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          className="grid grid-cols-2 lg:grid-cols-4 gap-4 p-6 rounded-2xl glass-panel"
        >
          {[
            { value: "4+ Years", label: "Android Engineering", icon: Briefcase },
            { value: "5", label: "Major Apps & SDKs", icon: Layers },
            { value: "2", label: "Reusable Android SDKs", icon: Cpu },
            { value: "700 Verses", label: "Offline Indexed App", icon: BookOpen },
          ].map((stat) => {
            const Icon = stat.icon;
            return (
              <div
                key={stat.label}
                className="p-4 rounded-xl bg-muted/40 border border-border/60 flex flex-col items-center text-center space-y-1.5"
              >
                <Icon className="w-4 h-4 text-muted-foreground" />
                <div className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-foreground">
                  {stat.value}
                </div>
                <div className="text-[11px] font-medium text-muted-foreground">
                  {stat.label}
                </div>
              </div>
            );
          })}
        </motion.div>
      </section>

      {/* 3. Work Experience Timeline */}
      <section id="experience" className="max-w-6xl mx-auto px-6 scroll-mt-24">
        <motion.div
          variants={revealVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          className="space-y-2.5 mb-10"
        >
          <span className="text-xs font-mono text-muted-foreground uppercase tracking-widest">
            Career History
          </span>
          <h2
            className="font-display font-semibold tracking-[-0.03em] text-foreground"
            style={{ fontSize: "clamp(1.75rem, 3.2vw, 2.5rem)" }}
          >
            Professional Experience
          </h2>
          <p className="text-sm text-muted-foreground max-w-2xl leading-relaxed">
            4+ years delivering production Android applications, client-facing SDK demo apps, real-time audio/video modules, and reliable releases alongside QA and backend teams.
          </p>
        </motion.div>

        <div className="space-y-6">
          {experiences.map((exp, idx) => (
            <motion.article
              key={exp.company}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.45, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="p-6 sm:p-8 rounded-2xl glass-panel space-y-5 hover:border-foreground/20 transition-colors"
            >
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <h3 className="font-display text-lg sm:text-xl font-semibold text-foreground">
                      {exp.role}
                    </h3>
                    {exp.current && (
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-medium border border-border bg-muted text-foreground">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                        Current
                      </span>
                    )}
                  </div>
                  <div className="text-sm text-muted-foreground font-medium">
                    {exp.company}
                  </div>
                </div>

                <div className="text-left sm:text-right space-y-1 font-mono text-xs">
                  <div className="text-foreground font-medium">{exp.period}</div>
                  <div className="text-muted-foreground flex items-center sm:justify-end gap-1">
                    <MapPin className="w-3 h-3" />
                    <span>{exp.location}</span>
                  </div>
                </div>
              </div>

              <ul className="space-y-2">
                {exp.highlights.map((bullet, bIdx) => (
                  <li
                    key={bIdx}
                    className="flex items-start gap-2.5 text-xs sm:text-sm text-muted-foreground leading-relaxed"
                  >
                    <CheckCircle2 className="w-4 h-4 text-muted-foreground shrink-0 mt-0.5" />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap gap-1.5 pt-3 border-t border-border">
                {exp.stack.map((tech) => (
                  <span
                    key={tech}
                    className="px-2.5 py-1 rounded-full bg-muted/60 border border-border text-[10px] font-mono text-muted-foreground"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </motion.article>
          ))}
        </div>
      </section>

      {/* 4. Featured Projects */}
      <section id="projects" className="max-w-6xl mx-auto px-6 scroll-mt-24">
        <motion.div
          variants={revealVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10"
        >
          <div className="space-y-2.5">
            <span className="text-xs font-mono text-muted-foreground uppercase tracking-widest">
              Selected Work
            </span>
            <h2
              className="font-display font-semibold tracking-[-0.03em] text-foreground"
              style={{ fontSize: "clamp(1.75rem, 3.2vw, 2.5rem)" }}
            >
              Featured Android Apps &amp; SDKs
            </h2>
            <p className="text-sm text-muted-foreground max-w-2xl leading-relaxed">
              Production mobile applications, real-time audio processing SDKs, client-facing demo suites, and offline reading architectures.
            </p>
          </div>
          <Link
            href="/products"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-border bg-card hover:bg-muted text-xs font-medium text-foreground transition-colors shrink-0 self-start md:self-auto"
          >
            <span>All Case Studies</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {resumeProjects.map((project, idx) => {
            const Icon = project.icon;
            return (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.45, delay: idx * 0.05, ease: [0.16, 1, 0.3, 1] }}
                className={`p-6 sm:p-7 rounded-2xl glass-panel flex flex-col justify-between space-y-5 group hover:border-foreground/20 transition-all ${
                  idx === 0 ? "lg:col-span-2" : ""
                }`}
              >
                <div className="space-y-4">
                  <div className="flex items-start justify-between gap-4">
                    <div className="w-10 h-10 rounded-xl bg-muted border border-border text-foreground flex items-center justify-center">
                      <Icon className="w-5 h-5" />
                    </div>
                    <div className="flex flex-col items-end gap-1">
                      <span className="text-[10px] font-mono px-2.5 py-0.5 rounded-full bg-muted border border-border text-foreground">
                        {project.badge}
                      </span>
                      <span className="text-[10px] font-mono text-muted-foreground">
                        {project.period}
                      </span>
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <div className="text-[11px] font-mono text-muted-foreground">
                      {project.role}
                    </div>
                    <h3 className="font-display text-lg font-semibold text-foreground">
                      {project.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                      {project.summary}
                    </p>
                  </div>

                  <div className="space-y-1.5">
                    {project.highlights.map((item, hIdx) => (
                      <div
                        key={hIdx}
                        className="flex items-start gap-2 text-xs text-muted-foreground leading-relaxed"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5 text-muted-foreground shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="space-y-4 pt-4 border-t border-border">
                  <div className="flex flex-wrap gap-1.5">
                    {project.tech.map((t) => (
                      <span
                        key={t}
                        className="px-2 py-0.5 rounded-md bg-muted/60 border border-border text-[10px] font-mono text-muted-foreground"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                  <Link
                    href={project.href}
                    className="inline-flex items-center gap-1 text-xs font-medium text-foreground hover:underline group/link"
                  >
                    <span>View Case Study</span>
                    <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" />
                  </Link>
                </div>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* 5. SDK Architecture Spotlight (Minimal & NDA-Safe) */}
      <section className="max-w-6xl mx-auto px-6">
        <motion.div
          variants={revealVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          className="p-8 md:p-10 rounded-2xl glass-panel grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
        >
          <div className="lg:col-span-7 space-y-4">
            <span className="text-xs font-mono text-muted-foreground uppercase tracking-widest block">
              SDK Engineering
            </span>
            <h2 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-foreground">
              From Native Audio Buffers to Clean Kotlin APIs
            </h2>
            <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
              Alongside consumer Android applications, I architect reusable Android SDKs (
              <strong className="text-foreground font-medium">NCKit</strong> &amp;{" "}
              <strong className="text-foreground font-medium">PublisherSDK</strong>) covering AAR packaging, dependency management, multi-ABI buffer optimization, clean Kotlin/Java interfaces, and sample validation apps.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
              {[
                "DeepFilterNet3 + AudioRecord noise cancellation",
                "Multi-ABI buffer optimization & AAR packaging",
                "Ad-Tech impressions, clicks, installs & retention",
                "Offerwall native ads & BroadcastReceiver listeners",
              ].map((pt) => (
                <div key={pt} className="flex items-start gap-2 text-xs text-muted-foreground">
                  <CheckCircle2 className="w-3.5 h-3.5 text-muted-foreground shrink-0 mt-0.5" />
                  <span>{pt}</span>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap gap-3 pt-2">
              <Link
                href="/sdks"
                className="px-5 py-2.5 rounded-full bg-primary text-primary-foreground text-xs font-medium flex items-center gap-1.5 hover:opacity-90 transition-opacity"
              >
                <Cpu className="w-3.5 h-3.5" />
                <span>Explore SDK Overview</span>
              </Link>
              <Link
                href="/contact"
                className="px-5 py-2.5 rounded-full border border-border bg-card hover:bg-muted text-foreground text-xs font-medium flex items-center gap-1.5 transition-colors"
              >
                <Mail className="w-3.5 h-3.5" />
                <span>Discuss Architecture</span>
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5 p-5 rounded-xl border border-border bg-muted/40 space-y-3">
            <div className="flex items-center justify-between border-b border-border pb-2.5">
              <span className="text-xs font-semibold text-foreground flex items-center gap-2">
                <Terminal className="w-4 h-4 text-muted-foreground" />
                <span>SDK Design Principles</span>
              </span>
              <span className="text-[10px] font-mono text-muted-foreground">NDA-Safe</span>
            </div>
            <div className="space-y-2.5 text-xs text-muted-foreground leading-relaxed">
              <div className="p-3 rounded-lg bg-card border border-border">
                <div className="font-medium text-foreground mb-0.5">Clean Public API Surface</div>
                <div>Ergonomic Kotlin &amp; Java APIs designed for reliable client integration and QA testing.</div>
              </div>
              <div className="p-3 rounded-lg bg-card border border-border">
                <div className="font-medium text-foreground mb-0.5">Confidentiality &amp; Security</div>
                <div>Proprietary source code, internal endpoints, integration guides, and AAR binaries are intentionally excluded.</div>
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* 6. Technical Skills Matrix */}
      <section id="skills" className="max-w-6xl mx-auto px-6 scroll-mt-24">
        <motion.div
          variants={revealVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          className="space-y-2.5 mb-10"
        >
          <span className="text-xs font-mono text-muted-foreground uppercase tracking-widest">
            Technical Capabilities
          </span>
          <h2
            className="font-display font-semibold tracking-[-0.03em] text-foreground"
            style={{ fontSize: "clamp(1.75rem, 3.2vw, 2.5rem)" }}
          >
            Skills &amp; Engineering Stack
          </h2>
          <p className="text-sm text-muted-foreground max-w-xl">
            Technologies, frameworks, and tooling used across native Android applications and SDK development.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {skillCategories.map((cat, idx) => {
            const Icon = cat.icon;
            return (
              <motion.div
                key={cat.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.4, delay: idx * 0.04, ease: [0.16, 1, 0.3, 1] }}
                className={`p-6 rounded-2xl glass-panel space-y-4 ${
                  idx === 4 ? "md:col-span-2 lg:col-span-1" : ""
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <div className="p-2 rounded-lg bg-muted border border-border text-muted-foreground">
                    <Icon className="w-4 h-4" />
                  </div>
                  <h3 className="font-display text-sm font-semibold text-foreground">
                    {cat.title}
                  </h3>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {cat.items.map((skill) => (
                    <span
                      key={skill}
                      className="px-2.5 py-1 rounded-full border border-border bg-muted/50 text-[11px] font-medium text-foreground/90"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* 7. Education & Verified Career Summary */}
      <section id="education" className="max-w-6xl mx-auto px-6 scroll-mt-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <motion.div
            variants={revealVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="lg:col-span-5 p-7 rounded-2xl glass-panel flex flex-col justify-between space-y-6"
          >
            <div className="space-y-3">
              <div className="inline-flex items-center gap-1.5 text-[11px] font-mono text-muted-foreground uppercase tracking-wider">
                <GraduationCap className="w-3.5 h-3.5" />
                <span>Education &amp; Certification</span>
              </div>
              <h2 className="font-display text-xl font-semibold text-foreground leading-snug">
                Vindhya Institute of Technology and Science, Satna
              </h2>
              <p className="text-sm font-medium text-foreground/90">
                B.E. (Bachelor of Engineering) — Computer Science &amp; Engineering
              </p>
              <p className="text-xs font-mono text-muted-foreground">
                Jul 2015 – Jun 2019
              </p>
            </div>

            <div className="p-4 rounded-xl border border-border bg-muted/40 flex items-center justify-between">
              <div>
                <div className="text-[10px] uppercase tracking-wider text-muted-foreground font-mono">
                  Certification
                </div>
                <div className="text-sm font-semibold text-foreground">Core Java</div>
              </div>
              <CheckCircle2 className="w-4 h-4 text-muted-foreground" />
            </div>
          </motion.div>

          <div className="lg:col-span-7">
            <ResumeSnapshot />
          </div>
        </div>
      </section>

      {/* 8. Direct Contact Card */}
      <section className="max-w-5xl mx-auto px-6">
        <motion.div
          variants={revealVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="p-8 sm:p-10 rounded-2xl glass-panel text-center space-y-5"
        >
          <div className="space-y-2">
            <span className="text-[11px] font-mono uppercase tracking-widest text-muted-foreground">
              Get in Touch
            </span>
            <h2 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-foreground">
              Interested in working together?
            </h2>
            <p className="text-xs sm:text-sm text-muted-foreground max-w-lg mx-auto leading-relaxed">
              Reach out for Senior Android Developer roles, Kotlin/Compose architecture, or custom Android SDK collaborations.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
            <Link
              href="/contact"
              className="px-5 py-2.5 rounded-full bg-primary text-primary-foreground text-xs font-medium flex items-center gap-2 hover:opacity-90 transition-opacity"
            >
              <Mail className="w-3.5 h-3.5" />
              <span>Send a Message</span>
            </Link>
            <a
              href="tel:+916260966455"
              className="px-5 py-2.5 rounded-full border border-border bg-card hover:bg-muted text-foreground text-xs font-medium flex items-center gap-2 transition-colors font-mono"
            >
              <Phone className="w-3.5 h-3.5 text-muted-foreground" />
              <span>+91 6260966455</span>
            </a>
          </div>
        </motion.div>
      </section>
    </div>
  );
}
