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
    if (formData.botcheck) return;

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
        particleCount: 80,
        spread: 60,
        origin: { y: 0.6 },
        colors: ["#e4e4e7", "#a1a1aa", "#10b981"],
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
    <div className="max-w-6xl mx-auto px-6 pt-32 pb-24 relative min-h-screen">
      {/* Header */}
      <div className="space-y-3 mb-12">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground hover:text-foreground transition-colors group"
        >
          <ArrowLeft className="w-3.5 h-3.5 transition-transform group-hover:-translate-x-0.5" />
          <span>Back to Portfolio</span>
        </Link>
        <h1
          className="font-display font-semibold text-foreground tracking-[-0.03em]"
          style={{ fontSize: "clamp(2rem, 4vw, 3rem)" }}
        >
          Get in Touch
        </h1>
        <p className="text-sm text-muted-foreground max-w-xl leading-relaxed">
          Reach out regarding Android Software Engineer opportunities, Jetpack Compose architecture, reusable Android SDK development, or technical collaborations.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column: Direct Personal Contact Cards */}
        <div className="lg:col-span-5 space-y-5">
          <div className="p-6 rounded-2xl glass-panel space-y-5">
            <div className="flex items-center gap-3.5">
              <div className="relative w-12 h-12 rounded-xl overflow-hidden border border-border shrink-0">
                <Image
                  src="/images/badri-avatar.jpg"
                  alt="Badri Prasad Gautam"
                  fill
                  unoptimized
                  className="object-cover object-center"
                />
              </div>
              <div>
                <h2 className="font-display font-semibold text-foreground text-base">
                  Badri Prasad Gautam
                </h2>
                <p className="text-xs font-mono text-muted-foreground">
                  Android Developer | Software Engineer
                </p>
              </div>
            </div>

            <div className="space-y-2.5 text-xs font-mono">
              <div className="flex items-center justify-between gap-2 p-3 rounded-xl bg-muted/40 border border-border">
                <a
                  href="mailto:badrigautam333@gmail.com"
                  className="flex items-center gap-2 text-foreground hover:underline truncate"
                >
                  <Mail className="w-3.5 h-3.5 text-muted-foreground shrink-0" />
                  <span className="truncate">badrigautam333@gmail.com</span>
                </a>
                <button
                  type="button"
                  onClick={() => copyValue("badrigautam333@gmail.com", "email")}
                  className="text-muted-foreground hover:text-foreground cursor-pointer shrink-0"
                  aria-label="Copy email"
                >
                  {copiedField === "email" ? (
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
                  ) : (
                    <Copy className="w-3.5 h-3.5" />
                  )}
                </button>
              </div>

              <div className="flex items-center justify-between gap-2 p-3 rounded-xl bg-muted/40 border border-border">
                <a
                  href="tel:+916260966455"
                  className="flex items-center gap-2 text-foreground hover:underline"
                >
                  <Phone className="w-3.5 h-3.5 text-muted-foreground shrink-0" />
                  <span>+91 6260966455</span>
                </a>
                <button
                  type="button"
                  onClick={() => copyValue("+91 6260966455", "phone")}
                  className="text-muted-foreground hover:text-foreground cursor-pointer shrink-0"
                  aria-label="Copy phone number"
                >
                  {copiedField === "phone" ? (
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
                  ) : (
                    <Copy className="w-3.5 h-3.5" />
                  )}
                </button>
              </div>

              <div className="flex items-center gap-2 p-3 rounded-xl bg-muted/40 border border-border text-muted-foreground">
                <MapPin className="w-3.5 h-3.5 shrink-0" />
                <span>Indore, India</span>
              </div>
            </div>
          </div>

          <div className="p-6 rounded-2xl glass-panel space-y-3">
            <div className="flex items-center gap-2">
              <Briefcase className="w-4 h-4 text-muted-foreground" />
              <h3 className="font-display font-semibold text-foreground text-sm">
                Role &amp; Collaboration Focus
              </h3>
            </div>
            <p className="text-xs text-muted-foreground leading-relaxed">
              4+ years across production Android apps, reusable Kotlin/Java SDKs, camera/media capture, DeepFilterNet3 real-time audio denoising, and gRPC/REST architectures.
            </p>
            <div className="flex flex-wrap gap-1.5 pt-1">
              {[
                "Android Engineer",
                "Jetpack Compose",
                "Android SDK Architecture",
                "Audio / Video Pipelines",
              ].map((badge) => (
                <span
                  key={badge}
                  className="text-[10px] font-mono px-2.5 py-1 rounded-full bg-muted border border-border text-muted-foreground"
                >
                  {badge}
                </span>
              ))}
            </div>
          </div>

          <div className="p-5 rounded-2xl glass-panel flex items-center justify-between gap-4">
            <div className="space-y-0.5">
              <div className="text-xs font-semibold text-foreground flex items-center gap-1.5">
                <Cpu className="w-3.5 h-3.5 text-muted-foreground" />
                <span>LinkedIn</span>
              </div>
              <div className="text-[11px] font-mono text-muted-foreground">
                linkedin.com/in/badri-gautam
              </div>
            </div>
            <a
              href="https://www.linkedin.com/in/badri-gautam"
              target="_blank"
              rel="noreferrer"
              className="px-4 py-2 rounded-full border border-border bg-card hover:bg-muted text-foreground text-xs font-medium flex items-center gap-2 transition-colors"
            >
              <LinkedinIcon className="w-3.5 h-3.5" />
              <span>Connect</span>
            </a>
          </div>
        </div>

        {/* Right Column: Contact Form */}
        <div className="lg:col-span-7">
          <div className="glass-panel p-7 sm:p-8 rounded-2xl">
            {!isSuccess ? (
              <form onSubmit={handleSubmit} className="space-y-5">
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

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="space-y-1.5">
                    <label
                      htmlFor="name"
                      className="text-xs font-medium text-foreground"
                    >
                      Your Name
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      className={`w-full px-3.5 py-2.5 rounded-xl border bg-background text-foreground text-xs outline-none transition-colors focus:ring-2 focus:ring-foreground/15 ${
                        errors.name
                          ? "border-rose-500 focus:border-rose-500"
                          : "border-border focus:border-foreground/40"
                      }`}
                      placeholder="Recruiter / Engineering Lead"
                    />
                    {errors.name && (
                      <p className="text-[10px] text-rose-500 font-medium">{errors.name}</p>
                    )}
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="email"
                      className="text-xs font-medium text-foreground"
                    >
                      Email Address
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      className={`w-full px-3.5 py-2.5 rounded-xl border bg-background text-foreground text-xs outline-none transition-colors focus:ring-2 focus:ring-foreground/15 ${
                        errors.email
                          ? "border-rose-500 focus:border-rose-500"
                          : "border-border focus:border-foreground/40"
                      }`}
                      placeholder="name@company.com"
                    />
                    {errors.email && (
                      <p className="text-[10px] text-rose-500 font-medium">{errors.email}</p>
                    )}
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="subject"
                    className="text-xs font-medium text-foreground"
                  >
                    Topic
                  </label>
                  <select
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleInputChange}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-border bg-background text-foreground text-xs outline-none focus:border-foreground/40 focus:ring-2 focus:ring-foreground/15 cursor-pointer font-medium"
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
                    className="text-xs font-medium text-foreground"
                  >
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    rows={5}
                    className={`w-full px-3.5 py-2.5 rounded-xl border bg-background text-foreground text-xs outline-none transition-colors focus:ring-2 focus:ring-foreground/15 resize-none ${
                      errors.message
                        ? "border-rose-500 focus:border-rose-500"
                        : "border-border focus:border-foreground/40"
                    }`}
                    placeholder="Share role details, project requirements, or questions..."
                  />
                  {errors.message && (
                    <p className="text-[10px] text-rose-500 font-medium">{errors.message}</p>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-3 rounded-full bg-primary text-primary-foreground font-medium flex items-center justify-center gap-2 transition-opacity hover:opacity-90 disabled:opacity-50 cursor-pointer text-xs"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Sending...</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-3.5 h-3.5" />
                      <span>Send Message</span>
                    </>
                  )}
                </button>
              </form>
            ) : (
              <div className="py-12 flex flex-col items-center justify-center text-center space-y-4">
                <CheckCircle className="w-12 h-12 text-emerald-500" />
                <h3 className="font-display text-2xl font-semibold text-foreground">
                  Message Sent
                </h3>
                <p className="text-xs text-muted-foreground max-w-sm leading-relaxed">
                  Your message has been delivered to{" "}
                  <a
                    href="mailto:badrigautam333@gmail.com"
                    className="text-foreground font-medium underline"
                  >
                    badrigautam333@gmail.com
                  </a>
                  . I&apos;ll get back to you soon — or feel free to call{" "}
                  <span className="font-mono">+91 6260966455</span>.
                </p>
                <button
                  onClick={() => setIsSuccess(false)}
                  className="mt-2 px-5 py-2 rounded-full border border-border bg-card text-xs font-medium hover:bg-muted transition-colors cursor-pointer"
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
