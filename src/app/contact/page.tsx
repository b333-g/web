"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowLeft,
  Mail,
  Phone,
  MapPin,
  Send,
  CheckCircle,
  Loader2,
  Briefcase,
  Cpu,
  Copy,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";
import confetti from "canvas-confetti";
import {
  collectVisitContext,
  VISIT_CONTEXT_KEY,
  type VisitContext,
} from "@/components/VisitSourceTracker";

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

const topicLabels: Record<string, string> = {
  hiring: "Android Developer / Software Engineer Role",
  sdk: "Android SDK Architecture & Media Engineering",
  collaboration: "Project Discussion / Technical Collaboration",
  general: "General Inquiry",
};

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "hiring",
    message: "",
    botcheck: "",
  });
  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [copiedField, setCopiedField] = useState<string | null>(null);

  const copyValue = (value: string, label: string) => {
    navigator.clipboard.writeText(value);
    setCopiedField(label);
    setTimeout(() => setCopiedField(null), 1800);
  };

  const validate = () => {
    const tempErrors: { [key: string]: string } = {};
    if (!formData.name.trim()) tempErrors.name = "Name is required";

    if (!formData.email.trim()) {
      tempErrors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      tempErrors.email = "Invalid email format";
    }

    if (!formData.message.trim()) {
      tempErrors.message = "Message is required";
    } else if (formData.message.trim().length < 10) {
      tempErrors.message = "Message must be at least 10 characters long";
    }

    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
    if (submitError) setSubmitError(null);
  };

  const getVisitDetails = (): VisitContext | null => {
    try {
      const saved = sessionStorage.getItem(VISIT_CONTEXT_KEY);
      if (saved) return JSON.parse(saved) as VisitContext;
      return collectVisitContext();
    } catch {
      return null;
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    if (formData.botcheck) return; // Honeypot spam trap

    const accessKey = process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY;
    if (!accessKey) {
      setSubmitError(
        "Web3Forms key is not configured yet (NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY). You can email directly at badrigautam333@gmail.com."
      );
      return;
    }

    setIsSubmitting(true);
    setSubmitError(null);

    const visit = getVisitDetails();
    const topicText = topicLabels[formData.subject] || formData.subject;

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: accessKey,
          subject: `[Portfolio] ${topicText} — from ${formData.name.trim()}`,
          from_name: formData.name.trim(),
          name: formData.name.trim(),
          email: formData.email.trim(),
          replyto: formData.email.trim(),
          topic: topicText,
          message: formData.message.trim(),
          visitor_source: visit?.source || "Direct",
          instagram_in_app: visit?.inAppBrowser ? "Yes" : "No",
          referrer_url: visit?.referrer || "None",
          landing_page: visit?.landingPath || "/contact",
          device_os: visit?.deviceOs || "Unknown",
          timezone: visit?.timezone || "Unknown",
          arrived_at: visit?.arrivedAt || new Date().toISOString(),
        }),
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || "Failed to send message via Web3Forms.");
      }

      setIsSuccess(true);
      setFormData({
        name: "",
        email: "",
        subject: "hiring",
        message: "",
        botcheck: "",
      });

      confetti({
        particleCount: 120,
        spread: 75,
        origin: { y: 0.6 },
        colors: ["#6366f1", "#06b6d4", "#a855f7"],
      });
    } catch (err) {
      setSubmitError(
        err instanceof Error
          ? err.message
          : "Unable to send message right now. Please email badrigautam333@gmail.com directly."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-6 pt-32 pb-24 relative min-h-screen">
      <div className="absolute top-10 left-10 w-96 h-96 rounded-full glow-spot-1 pointer-events-none" />

      {/* Header */}
      <div className="space-y-4 mb-14 text-center md:text-left">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-xs font-semibold text-primary hover:underline group"
        >
          <ArrowLeft className="w-3.5 h-3.5 transition-transform group-hover:-translate-x-0.5" />
          <span>Back to Portfolio</span>
        </Link>
        <h1
          className="font-display font-bold text-foreground tracking-[-0.03em]"
          style={{ fontSize: "clamp(2.1rem, 4.2vw, 3.25rem)" }}
        >
          Get in Touch
        </h1>
        <p className="text-sm text-muted-foreground font-light max-w-xl">
          Reach out regarding Android Software Engineer opportunities, Jetpack Compose architecture, reusable Android SDK development, or technical collaborations.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        {/* Left Column: Direct Personal Contact Cards */}
        <div className="lg:col-span-5 space-y-5">
          {/* Direct Contact Info */}
          <div className="p-6 rounded-3xl glass-panel space-y-4 relative overflow-hidden">
            <div className="flex items-center gap-3.5">
              <div className="relative w-12 h-12 rounded-2xl overflow-hidden border border-primary/30 shrink-0 shadow-md">
                <Image
                  src="/images/badri-avatar.jpg"
                  alt="Badri Prasad Gautam"
                  fill
                  unoptimized
                  className="object-cover object-center"
                />
              </div>
              <div>
                <h2 className="font-display font-bold text-foreground text-base">
                  Badri Prasad Gautam
                </h2>
                <p className="text-[11px] font-mono text-primary">
                  Android Developer | Software Engineer
                </p>
              </div>
            </div>

            <div className="space-y-3 text-xs font-mono">
              <div className="flex items-center justify-between gap-2 p-3 rounded-xl bg-background/50 border border-border/70">
                <a
                  href="mailto:badrigautam333@gmail.com"
                  className="flex items-center gap-2 text-foreground hover:text-primary transition-colors truncate"
                >
                  <Mail className="w-3.5 h-3.5 text-primary shrink-0" />
                  <span className="truncate">badrigautam333@gmail.com</span>
                </a>
                <button
                  type="button"
                  onClick={() => copyValue("badrigautam333@gmail.com", "email")}
                  className="text-muted-foreground hover:text-foreground cursor-pointer shrink-0"
                  aria-label="Copy email"
                >
                  {copiedField === "email" ? (
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                  ) : (
                    <Copy className="w-3.5 h-3.5" />
                  )}
                </button>
              </div>

              <div className="flex items-center justify-between gap-2 p-3 rounded-xl bg-background/50 border border-border/70">
                <a
                  href="tel:+916260966455"
                  className="flex items-center gap-2 text-foreground hover:text-primary transition-colors"
                >
                  <Phone className="w-3.5 h-3.5 text-cyan-600 dark:text-cyan-400 shrink-0" />
                  <span>+91 6260966455</span>
                </a>
                <button
                  type="button"
                  onClick={() => copyValue("+91 6260966455", "phone")}
                  className="text-muted-foreground hover:text-foreground cursor-pointer shrink-0"
                  aria-label="Copy phone number"
                >
                  {copiedField === "phone" ? (
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                  ) : (
                    <Copy className="w-3.5 h-3.5" />
                  )}
                </button>
              </div>

              <div className="flex items-center gap-2 p-3 rounded-xl bg-background/50 border border-border/70 text-muted-foreground">
                <MapPin className="w-3.5 h-3.5 text-violet-600 dark:text-violet-400 shrink-0" />
                <span>Indore, India</span>
              </div>
            </div>
          </div>

          {/* What I Can Help With */}
          <div className="p-6 rounded-3xl glass-panel space-y-3">
            <div className="flex items-center gap-2.5">
              <div className="p-2 rounded-xl bg-cyan-500/10 text-cyan-600 dark:text-cyan-400">
                <Briefcase className="w-4 h-4" />
              </div>
              <h3 className="font-display font-bold text-foreground text-sm">
                Role &amp; Collaboration Focus
              </h3>
            </div>
            <p className="text-xs text-muted-foreground font-light leading-relaxed">
              4+ years across production Android apps, reusable Kotlin/Java SDKs, camera/media capture, DeepFilterNet3 real-time audio denoising, and gRPC/REST architectures.
            </p>
            <div className="flex flex-wrap gap-2 pt-1">
              {[
                "Android Engineer",
                "Jetpack Compose",
                "Android SDK Architecture",
                "Audio / Video Pipelines",
              ].map((badge) => (
                <span
                  key={badge}
                  className="text-[10px] font-mono font-semibold px-2.5 py-1 rounded-lg bg-cyan-500/10 border border-cyan-500/20 text-cyan-600 dark:text-cyan-400"
                >
                  {badge}
                </span>
              ))}
            </div>
          </div>

          {/* LinkedIn & Quick Nav */}
          <div className="p-6 rounded-3xl glass-panel flex items-center justify-between gap-4">
            <div className="space-y-0.5">
              <div className="text-xs font-bold text-foreground flex items-center gap-1.5">
                <Cpu className="w-3.5 h-3.5 text-primary" />
                <span>Professional Profile</span>
              </div>
              <div className="text-[11px] font-mono text-muted-foreground">
                linkedin.com/in/badri-gautam
              </div>
            </div>
            <a
              href="https://www.linkedin.com/in/badri-gautam"
              target="_blank"
              rel="noreferrer"
              className="px-4 py-2.5 rounded-xl border border-border bg-card hover:bg-muted text-foreground text-xs font-bold flex items-center gap-2 transition-all"
            >
              <LinkedinIcon className="w-4 h-4 text-primary" />
              <span>Connect</span>
            </a>
          </div>
        </div>

        {/* Right Column: Contact Form */}
        <div className="lg:col-span-7">
          <div className="glass-panel p-8 rounded-3xl relative">
            {!isSuccess ? (
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Honeypot spam protection */}
                <input
                  type="checkbox"
                  name="botcheck"
                  className="hidden"
                  tabIndex={-1}
                  autoComplete="off"
                  checked={Boolean(formData.botcheck)}
                  onChange={(e) =>
                    setFormData((prev) => ({
                      ...prev,
                      botcheck: e.target.checked ? "1" : "",
                    }))
                  }
                />

                {submitError && (
                  <div className="p-3.5 rounded-xl border border-rose-500/30 bg-rose-500/10 text-rose-600 dark:text-rose-400 text-xs flex items-start gap-2.5">
                    <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                    <div className="space-y-1">
                      <p className="font-medium">{submitError}</p>
                      <a
                        href={`mailto:badrigautam333@gmail.com?subject=${encodeURIComponent(
                          topicLabels[formData.subject] || "Portfolio Inquiry"
                        )}&body=${encodeURIComponent(formData.message)}`}
                        className="underline font-semibold inline-block"
                      >
                        Open default email app instead
                      </a>
                    </div>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="space-y-1.5">
                    <label
                      htmlFor="name"
                      className="text-xs font-bold text-foreground/85 uppercase tracking-wider"
                    >
                      Your Name
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      className={`w-full px-4 py-3 rounded-xl border bg-background/60 text-foreground text-xs outline-none transition-all focus:ring-2 focus:ring-primary/25 ${
                        errors.name
                          ? "border-rose-500/80 focus:border-rose-500"
                          : "border-border focus:border-primary"
                      }`}
                      placeholder="Recruiter / Engineering Lead"
                    />
                    {errors.name && (
                      <p className="text-[10px] text-rose-500 font-semibold">{errors.name}</p>
                    )}
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="email"
                      className="text-xs font-bold text-foreground/85 uppercase tracking-wider"
                    >
                      Email Address
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      className={`w-full px-4 py-3 rounded-xl border bg-background/60 text-foreground text-xs outline-none transition-all focus:ring-2 focus:ring-primary/25 ${
                        errors.email
                          ? "border-rose-500/80 focus:border-rose-500"
                          : "border-border focus:border-primary"
                      }`}
                      placeholder="name@company.com"
                    />
                    {errors.email && (
                      <p className="text-[10px] text-rose-500 font-semibold">{errors.email}</p>
                    )}
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="subject"
                    className="text-xs font-bold text-foreground/85 uppercase tracking-wider"
                  >
                    Topic
                  </label>
                  <select
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 rounded-xl border border-border bg-background/60 text-foreground text-xs outline-none focus:border-primary focus:ring-2 focus:ring-primary/25 cursor-pointer font-semibold"
                  >
                    <option value="hiring">Android Developer / Software Engineer Role</option>
                    <option value="sdk">Android SDK Architecture &amp; Media Engineering</option>
                    <option value="collaboration">Project Discussion / Technical Collaboration</option>
                    <option value="general">General Inquiry</option>
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="message"
                    className="text-xs font-bold text-foreground/85 uppercase tracking-wider"
                  >
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    rows={5}
                    className={`w-full px-4 py-3 rounded-xl border bg-background/60 text-foreground text-xs outline-none transition-all focus:ring-2 focus:ring-primary/25 resize-none ${
                      errors.message
                        ? "border-rose-500/80 focus:border-rose-500"
                        : "border-border focus:border-primary"
                    }`}
                    placeholder="Share role details, project requirements, or questions..."
                  />
                  {errors.message && (
                    <p className="text-[10px] text-rose-500 font-semibold">{errors.message}</p>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-3.5 rounded-xl bg-primary text-primary-foreground font-semibold flex items-center justify-center gap-2 transition-all hover:opacity-95 disabled:opacity-50 cursor-pointer text-xs shadow-lg shadow-primary/20"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Sending to Gmail...</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      <span>Send Message</span>
                    </>
                  )}
                </button>
              </form>
            ) : (
              <div className="py-12 flex flex-col items-center justify-center text-center space-y-4">
                <CheckCircle className="w-16 h-16 text-emerald-500" />
                <h3 className="font-display text-2xl font-bold text-foreground">
                  Message Sent!
                </h3>
                <p className="text-xs text-muted-foreground max-w-sm font-light leading-relaxed">
                  Your message has been delivered to{" "}
                  <a
                    href="mailto:badrigautam333@gmail.com"
                    className="text-primary font-semibold hover:underline"
                  >
                    badrigautam333@gmail.com
                  </a>
                  . I&apos;ll get back to you soon — or feel free to call{" "}
                  <span className="font-mono">+91 6260966455</span>.
                </p>
                <button
                  onClick={() => setIsSuccess(false)}
                  className="mt-4 px-6 py-2.5 rounded-xl border border-border bg-card text-xs font-semibold hover:bg-muted transition-colors cursor-pointer"
                >
                  Send Another Message
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
