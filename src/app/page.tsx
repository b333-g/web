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
  Sparkles,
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
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] as const },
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
    gradient: "from-rose-500 to-pink-600",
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
    gradient: "from-cyan-500 to-blue-600",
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
    gradient: "from-indigo-600 to-violet-600",
    icon: Gamepad2,
    summary:
      "Game studio Android app built using Java and MVVM featuring mini-games, user accounts, Google Sign-In, Firebase, rewarded/MRAID ads, and social sharing.",
    highlights: [
      "Two-level referral reward architecture (10% / 5%) backed by Room Database.",
      "High-efficiency client-server synchronization via gRPC and Material Design UI.",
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
    gradient: "from-emerald-500 to-teal-600",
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
    gradient: "from-amber-500 to-orange-600",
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
    accent: "text-violet-600 dark:text-violet-400",
    items: ["Kotlin", "Java", "C++ (NDK/Audio)", "XML", "JSON", "OOP", "MVVM", "Clean Architecture"],
  },
  {
    title: "Android & UI",
    icon: Smartphone,
    accent: "text-cyan-600 dark:text-cyan-400",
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
    accent: "text-emerald-600 dark:text-emerald-400",
    items: ["RESTful APIs", "Retrofit", "Coroutines", "gRPC", "Firebase", "Google Play Services"],
  },
  {
    title: "Media, SDKs & Data",
    icon: Cpu,
    accent: "text-rose-600 dark:text-rose-400",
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
    accent: "text-amber-600 dark:text-amber-400",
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
    <div className="space-y-28 pb-28">
      {/* 1. Hero Section */}
      <Hero />

      {/* 2. Career Snapshot Metrics */}
      <section className="max-w-7xl mx-auto px-6">
        <motion.div
          variants={revealVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 p-6 sm:p-8 rounded-3xl glass-panel"
        >
          {[
            { value: "4+ Years", label: "Android Engineering", icon: Briefcase, color: "text-primary" },
            { value: "5", label: "Major Apps & SDKs", icon: Layers, color: "text-cyan-600 dark:text-cyan-400" },
            { value: "2", label: "Reusable Android SDKs", icon: Cpu, color: "text-emerald-600 dark:text-emerald-400" },
            { value: "700 Verses", label: "Offline Indexed App", icon: BookOpen, color: "text-amber-600 dark:text-amber-400" },
          ].map((stat) => {
            const Icon = stat.icon;
            return (
              <div
                key={stat.label}
                className="p-4 rounded-2xl bg-background/40 border border-border/60 flex flex-col items-center text-center space-y-2"
              >
                <div className={`p-2.5 rounded-xl bg-muted/60 ${stat.color}`}>
                  <Icon className="w-5 h-5" />
                </div>
                <div className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
                  {stat.value}
                </div>
                <div className="text-[11px] font-medium text-muted-foreground uppercase tracking-wider">
                  {stat.label}
                </div>
              </div>
            );
          })}
        </motion.div>
      </section>

      {/* 3. Work Experience Timeline */}
      <section id="experience" className="max-w-6xl mx-auto px-6 scroll-mt-28">
        <motion.div
          variants={revealVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          className="space-y-4 mb-14"
        >
          <span className="inline-flex items-center gap-1.5 text-[10px] font-bold tracking-widest text-primary uppercase bg-primary/10 px-3.5 py-1.5 rounded-full border border-primary/20">
            <Briefcase className="w-3.5 h-3.5" />
            <span>Career History</span>
          </span>
          <h2
            className="font-display font-bold tracking-[-0.03em] text-foreground"
            style={{ fontSize: "clamp(1.85rem, 3.6vw, 3rem)" }}
          >
            Professional Experience
          </h2>
          <p className="text-sm text-muted-foreground max-w-2xl font-light leading-relaxed">
            4+ years delivering production Android applications, client-facing SDK demo apps, real-time audio/video modules, and reliable releases alongside QA and backend teams.
          </p>
        </motion.div>

        <div className="relative border-l-2 border-border pl-6 sm:pl-9 space-y-10 ml-2">
          {experiences.map((exp, idx) => (
            <motion.article
              key={exp.company}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.55, delay: idx * 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="relative p-7 sm:p-8 rounded-3xl glass-panel space-y-5 group hover:border-primary/30 transition-colors"
            >
              {/* Timeline marker */}
              <span
                className={`absolute -left-[35px] sm:-left-[47px] top-8 w-4 h-4 rounded-full border-4 border-background ${
                  exp.current ? "bg-emerald-500 shadow-[0_0_12px_rgba(16,185,129,0.7)]" : "bg-primary"
                }`}
              />

              <div className="flex flex-wrap items-start justify-between gap-4">
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <h3 className="font-display text-xl sm:text-2xl font-bold text-foreground">
                      {exp.role}
                    </h3>
                    {exp.current && (
                      <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-emerald-500/10 border border-emerald-500/25 text-emerald-600 dark:text-emerald-400">
                        Current
                      </span>
                    )}
                  </div>
                  <div className="text-sm font-semibold text-primary">
                    {exp.company}
                  </div>
                </div>

                <div className="text-left sm:text-right space-y-1 font-mono text-xs">
                  <div className="text-foreground font-semibold">{exp.period}</div>
                  <div className="text-muted-foreground flex items-center sm:justify-end gap-1">
                    <MapPin className="w-3 h-3 text-primary" />
                    <span>{exp.location}</span>
                  </div>
                </div>
              </div>

              <ul className="space-y-2.5">
                {exp.highlights.map((bullet, bIdx) => (
                  <li
                    key={bIdx}
                    className="flex items-start gap-2.5 text-xs sm:text-sm text-muted-foreground font-light leading-relaxed"
                  >
                    <CheckCircle2 className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap gap-2 pt-2 border-t border-border/50">
                {exp.stack.map((tech) => (
                  <span
                    key={tech}
                    className="px-2.5 py-1 rounded-lg bg-muted/50 border border-border text-[10px] font-mono text-foreground/85"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </motion.article>
          ))}
        </div>
      </section>

      {/* 4. Featured Projects Showcase */}
      <section id="projects" className="max-w-7xl mx-auto px-6 scroll-mt-28">
        <motion.div
          variants={revealVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14"
        >
          <div className="space-y-3">
            <span className="inline-flex items-center gap-1.5 text-[10px] font-bold tracking-widest text-cyan-600 dark:text-cyan-400 uppercase bg-cyan-500/10 px-3.5 py-1.5 rounded-full border border-cyan-500/20">
              <Layers className="w-3.5 h-3.5" />
              <span>Selected Work</span>
            </span>
            <h2
              className="font-display font-bold tracking-[-0.03em] text-foreground"
              style={{ fontSize: "clamp(1.85rem, 3.6vw, 3rem)" }}
            >
              Featured Android Apps &amp; SDKs
            </h2>
            <p className="text-sm text-muted-foreground max-w-2xl font-light leading-relaxed">
              Production mobile applications, real-time audio processing SDKs, client-facing demo suites, and offline reading architectures built across my career.
            </p>
          </div>
          <Link
            href="/products"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-border bg-card/60 hover:bg-muted text-xs font-bold text-foreground transition-all shrink-0 self-start md:self-auto"
          >
            <span>All Project Case Studies</span>
            <ArrowRight className="w-4 h-4 text-primary" />
          </Link>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {resumeProjects.map((project, idx) => {
            const Icon = project.icon;
            return (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.5, delay: idx * 0.06, ease: [0.16, 1, 0.3, 1] }}
                className={`p-7 rounded-3xl glass-panel flex flex-col justify-between space-y-6 group hover:-translate-y-1 hover:border-primary/35 transition-all duration-250 relative overflow-hidden ${
                  idx === 0 ? "lg:col-span-2" : ""
                }`}
              >
                <div className="space-y-5">
                  <div className="flex items-start justify-between gap-4">
                    <div
                      className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${project.gradient} text-white flex items-center justify-center shadow-lg`}
                    >
                      <Icon className="w-5 h-5" />
                    </div>
                    <div className="flex flex-col items-end gap-1">
                      <span className="text-[10px] font-mono font-bold px-2.5 py-0.5 rounded-full bg-primary/10 border border-primary/20 text-primary">
                        {project.badge}
                      </span>
                      <span className="text-[10px] font-mono text-muted-foreground">
                        {project.period}
                      </span>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <div className="text-[11px] font-mono text-muted-foreground">
                      {project.role}
                    </div>
                    <h3 className="font-display text-xl font-bold text-foreground group-hover:text-primary transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-muted-foreground font-light leading-relaxed">
                      {project.summary}
                    </p>
                  </div>

                  <div className="space-y-2">
                    {project.highlights.map((item, hIdx) => (
                      <div
                        key={hIdx}
                        className="flex items-start gap-2 text-xs text-foreground/85 font-light leading-relaxed"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5 text-primary shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="space-y-4 pt-4 border-t border-border/50">
                  <div className="flex flex-wrap gap-1.5">
                    {project.tech.map((t) => (
                      <span
                        key={t}
                        className="px-2 py-0.5 rounded-md bg-muted/50 border border-border text-[10px] font-mono text-muted-foreground"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                  <Link
                    href={project.href}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-primary hover:underline group/link"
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

      {/* 5. SDK Engineering Spotlight (NDA-Safe High-Level Overview) */}
      <section className="max-w-7xl mx-auto px-6">
        <motion.div
          variants={revealVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          className="p-8 md:p-12 rounded-3xl glass-panel relative overflow-hidden"
        >
          <div className="absolute -top-24 -right-24 w-96 h-96 rounded-full glow-spot-2 pointer-events-none" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center relative z-10">
            <div className="lg:col-span-7 space-y-5">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-600 dark:text-cyan-400 text-[10px] font-bold uppercase tracking-widest">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Reusable Android SDK Architecture</span>
              </div>
              <h2 className="font-display text-2xl sm:text-4xl font-bold tracking-tight text-foreground">
                From Native Audio Buffers to Clean Kotlin APIs
              </h2>
              <p className="text-xs sm:text-sm text-muted-foreground font-light leading-relaxed">
                Alongside consumer Android applications, I build reusable Android SDKs (<strong className="text-foreground font-semibold">NCKit</strong> &amp; <strong className="text-foreground font-semibold">PublisherSDK</strong>) covering AAR packaging, dependency management, multi-ABI buffer optimization, clean Kotlin/Java interfaces, and sample validation apps.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                {[
                  "DeepFilterNet3 + AudioRecord noise cancellation",
                  "Multi-ABI buffer optimization & AAR packaging",
                  "Ad-Tech impressions, clicks, installs & retention",
                  "Offerwall native ads & BroadcastReceiver listeners",
                ].map((pt) => (
                  <div key={pt} className="flex items-start gap-2 text-xs text-foreground/85 font-light">
                    <CheckCircle2 className="w-4 h-4 text-cyan-600 dark:text-cyan-400 shrink-0 mt-0.5" />
                    <span>{pt}</span>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap gap-3 pt-2">
                <Link
                  href="/sdks"
                  className="px-5 py-3 rounded-xl bg-primary text-primary-foreground text-xs font-bold flex items-center gap-2 hover:opacity-90 transition-all shadow-md shadow-primary/20"
                >
                  <Cpu className="w-4 h-4" />
                  <span>Explore SDK Overview</span>
                </Link>
                <Link
                  href="/contact"
                  className="px-5 py-3 rounded-xl border border-border bg-card/70 hover:bg-muted text-foreground text-xs font-bold flex items-center gap-2 transition-all"
                >
                  <Mail className="w-4 h-4 text-cyan-600 dark:text-cyan-400" />
                  <span>Discuss Architecture</span>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5 p-6 rounded-3xl border border-border/80 bg-background/50 space-y-4">
              <div className="flex items-center justify-between border-b border-border/60 pb-3">
                <span className="text-xs font-bold text-foreground flex items-center gap-2">
                  <Terminal className="w-4 h-4 text-cyan-600 dark:text-cyan-400" />
                  <span>SDK Design Principles</span>
                </span>
                <span className="text-[10px] font-mono text-muted-foreground">NDA-Safe Summary</span>
              </div>
              <div className="space-y-3 text-xs text-muted-foreground font-light leading-relaxed">
                <div className="p-3 rounded-2xl bg-card/60 border border-border/60">
                  <div className="font-semibold text-foreground mb-1">Clean Public API Surface</div>
                  <div>Ergonomic Kotlin &amp; Java builder/listener APIs designed for quick client onboarding and QA testing.</div>
                </div>
                <div className="p-3 rounded-2xl bg-card/60 border border-border/60">
                  <div className="font-semibold text-foreground mb-1">Confidentiality &amp; Security</div>
                  <div>Proprietary source code, internal endpoints, integration guides, and AAR binaries are intentionally excluded.</div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* 6. Technical Skills Matrix */}
      <section id="skills" className="max-w-7xl mx-auto px-6 scroll-mt-28">
        <motion.div
          variants={revealVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          className="space-y-3 mb-12 text-center max-w-2xl mx-auto"
        >
          <span className="inline-flex items-center gap-1.5 text-[10px] font-bold tracking-widest text-primary uppercase bg-primary/10 px-3.5 py-1.5 rounded-full border border-primary/20">
            <Code2 className="w-3.5 h-3.5" />
            <span>Technical Capabilities</span>
          </span>
          <h2
            className="font-display font-bold tracking-[-0.03em] text-foreground"
            style={{ fontSize: "clamp(1.85rem, 3.6vw, 3rem)" }}
          >
            Skills &amp; Engineering Stack
          </h2>
          <p className="text-sm text-muted-foreground font-light">
            Technologies, frameworks, and tooling used daily across native Android applications and SDK development.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((cat, idx) => {
            const Icon = cat.icon;
            return (
              <motion.div
                key={cat.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.45, delay: idx * 0.05, ease: [0.16, 1, 0.3, 1] }}
                className={`p-6 rounded-3xl glass-panel space-y-4 ${
                  idx === 4 ? "md:col-span-2 lg:col-span-1" : ""
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className={`p-2.5 rounded-xl bg-muted/60 ${cat.accent}`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="font-display text-base font-bold text-foreground">
                    {cat.title}
                  </h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {cat.items.map((skill) => (
                    <span
                      key={skill}
                      className="px-3 py-1.5 rounded-xl border border-border bg-background/50 text-xs font-medium text-foreground/90 hover:border-primary/40 transition-colors"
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

      {/* 7. Education & Engineering Consistency */}
      <section id="education" className="max-w-7xl mx-auto px-6 space-y-10 scroll-mt-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <motion.div
            variants={revealVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="lg:col-span-5 p-8 rounded-3xl glass-panel flex flex-col justify-between space-y-6"
          >
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-600 dark:text-amber-400 text-[10px] font-bold uppercase tracking-widest">
                <GraduationCap className="w-3.5 h-3.5" />
                <span>Education &amp; Certification</span>
              </div>
              <h2 className="font-display text-2xl font-bold text-foreground">
                Vindhya Institute of Technology and Science, Satna
              </h2>
              <p className="text-sm font-medium text-primary">
                Computer Science &amp; Engineering
              </p>
              <p className="text-xs font-mono text-muted-foreground">
                Jul 2015 – Jun 2019
              </p>
            </div>

            <div className="p-4 rounded-2xl border border-border bg-background/40 flex items-center justify-between">
              <div>
                <div className="text-[10px] uppercase tracking-wider text-muted-foreground font-bold">
                  Certification
                </div>
                <div className="text-sm font-bold text-foreground">Core Java</div>
              </div>
              <CheckCircle2 className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
            </div>
          </motion.div>

          <div className="lg:col-span-7">
            <ResumeSnapshot />
          </div>
        </div>
      </section>

      {/* 8. Direct Portfolio Contact Card */}
      <section className="max-w-5xl mx-auto px-6">
        <motion.div
          variants={revealVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="p-8 sm:p-12 rounded-3xl glass-panel text-center space-y-6 relative overflow-hidden"
        >
          <div className="absolute -top-20 left-1/2 -translate-x-1/2 w-96 h-48 rounded-full glow-spot-1 pointer-events-none" />
          <div className="space-y-3 relative z-10">
            <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-primary">
              Get in Touch
            </span>
            <h2 className="font-display text-2xl sm:text-4xl font-bold tracking-tight text-foreground">
              Interested in working together?
            </h2>
            <p className="text-xs sm:text-sm text-muted-foreground max-w-lg mx-auto font-light leading-relaxed">
              Reach out for Senior Android Developer roles, Kotlin/Compose architecture, or custom Android SDK collaborations.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3 relative z-10 pt-2">
            <Link
              href="/contact"
              className="px-6 py-3.5 rounded-xl bg-primary text-primary-foreground text-xs font-bold flex items-center gap-2 hover:opacity-90 transition-all shadow-lg shadow-primary/25"
            >
              <Mail className="w-4 h-4" />
              <span>Send a Message</span>
            </Link>
            <a
              href="tel:+916260966455"
              className="px-6 py-3.5 rounded-xl border border-border bg-card/70 hover:bg-muted text-foreground text-xs font-bold flex items-center gap-2 transition-all font-mono"
            >
              <Phone className="w-4 h-4 text-cyan-600 dark:text-cyan-400" />
              <span>+91 6260966455</span>
            </a>
          </div>
        </motion.div>
      </section>
    </div>
  );
}
