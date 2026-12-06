"use client";

import React, { useState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import {
  Search,
  FileText,
  Cpu,
  Briefcase,
  GraduationCap,
  Code2,
  X,
  CornerDownLeft,
} from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { portfolioProjects } from "@/data/versions";

interface SearchItem {
  id: string;
  category: "Projects" | "SDKs" | "Experience" | "Skills" | "Profile";
  title: string;
  subtitle: string;
  url: string;
}

export default function SearchDialog() {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<SearchItem[]>([]);
  const [selectedIndex, setSelectedIndex] = useState(0);
  const router = useRouter();
  const inputRef = useRef<HTMLInputElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [searchIndex, setSearchIndex] = useState<SearchItem[]>([]);

  useEffect(() => {
    const index: SearchItem[] = [];

    index.push(
      {
        id: "exp_five_exceptions",
        category: "Experience",
        title: "Five Exceptions Software Solutions — Software Engineer",
        subtitle: "Oct 2025 – Present · Indore · Kotlin, Jetpack Compose, MVVM, Retrofit, Coroutines",
        url: "/#experience",
      },
      {
        id: "exp_apogaeis",
        category: "Experience",
        title: "Apogaeis — Application Developer",
        subtitle: "Mar 2022 – Sep 2025 · Bengaluru · Java, Kotlin, MVVM, Room, SQLite, gRPC, Firebase",
        url: "/#experience",
      }
    );

    portfolioProjects.forEach((proj) => {
      index.push({
        id: `proj_${proj.id}`,
        category: proj.category === "sdk" ? "SDKs" : "Projects",
        title: proj.name,
        subtitle: proj.summary,
        url: proj.detailPath,
      });
    });

    index.push(
      {
        id: "skill_lang",
        category: "Skills",
        title: "Languages & Architecture (Kotlin, Java, C++ NDK, MVVM, Clean Architecture)",
        subtitle: "4+ years native Android & reusable SDK engineering",
        url: "/#skills",
      },
      {
        id: "skill_media",
        category: "Skills",
        title: "Media, Audio & SDKs (DeepFilterNet3, AudioRecord, Camera/Video SDKs, AAR, MRAID)",
        subtitle: "Real-time noise cancellation, video processing & ad-tech attribution",
        url: "/#skills",
      },
      {
        id: "edu_vits",
        category: "Profile",
        title: "Education: Vindhya Institute of Technology and Science, Satna",
        subtitle: "B.E. (Bachelor of Engineering) — Computer Science & Engineering (Jul 2015 – Jun 2019) · Core Java Certification",
        url: "/about",
      },
      {
        id: "profile_contact",
        category: "Profile",
        title: "Contact Badri Prasad Gautam",
        subtitle: "badrigautam333@gmail.com · +91 6260966455 · Indore, India",
        url: "/contact",
      }
    );

    setSearchIndex(index);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setIsOpen((prev) => !prev);
      } else if (e.key === "Escape") {
        setIsOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  useEffect(() => {
    if (!query.trim()) {
      setResults([]);
      return;
    }

    const q = query.toLowerCase();
    const filtered = searchIndex
      .filter(
        (item) =>
          item.title.toLowerCase().includes(q) ||
          item.subtitle.toLowerCase().includes(q) ||
          item.category.toLowerCase().includes(q)
      )
      .slice(0, 8);

    setResults(filtered);
    setSelectedIndex(0);
  }, [query, searchIndex]);

  const handleSelect = (url: string) => {
    setIsOpen(false);
    setQuery("");
    router.push(url);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (results.length === 0) return;
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setSelectedIndex((prev) => (prev + 1) % results.length);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setSelectedIndex((prev) => (prev - 1 + results.length) % results.length);
    } else if (e.key === "Enter") {
      e.preventDefault();
      handleSelect(results[selectedIndex].url);
    }
  };

  const getCategoryIcon = (category: SearchItem["category"]) => {
    switch (category) {
      case "Projects":
        return <FileText className="w-4 h-4 text-muted-foreground" />;
      case "SDKs":
        return <Cpu className="w-4 h-4 text-muted-foreground" />;
      case "Experience":
        return <Briefcase className="w-4 h-4 text-muted-foreground" />;
      case "Skills":
        return <Code2 className="w-4 h-4 text-muted-foreground" />;
      case "Profile":
        return <GraduationCap className="w-4 h-4 text-muted-foreground" />;
    }
  };

  return (
    <>
      <button
        onClick={() => setIsOpen(true)}
        className="flex items-center gap-2 px-3 py-1.5 rounded-full border border-border/80 bg-card/50 hover:bg-muted transition-colors text-muted-foreground hover:text-foreground text-[11px] font-medium cursor-pointer outline-none"
        title="Search portfolio (Ctrl+K)"
        aria-label="Open portfolio search"
      >
        <Search className="w-3.5 h-3.5" />
        <span className="hidden sm:inline">Search</span>
        <kbd className="hidden sm:inline-flex items-center h-4 select-none rounded border border-border bg-muted px-1.5 font-mono text-[9px] font-medium text-muted-foreground leading-none">
          ⌘K
        </kbd>
      </button>

      <AnimatePresence>
        {isOpen && (
          <div className="fixed inset-0 z-[100] flex items-start justify-center pt-[10vh] px-4 sm:px-6">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 bg-black/50 backdrop-blur-sm"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.97, y: -12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97, y: -12 }}
              transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
              ref={containerRef}
              className="w-full max-w-2xl rounded-2xl border border-border bg-card shadow-2xl flex flex-col overflow-hidden relative z-10"
            >
              <div className="flex items-center px-4 py-3.5 border-b border-border gap-3 relative">
                <Search className="w-4 h-4 text-muted-foreground shrink-0" />
                <input
                  ref={inputRef}
                  type="text"
                  autoFocus
                  placeholder="Search experience, projects, SDKs, skills..."
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  onKeyDown={handleKeyDown}
                  className="w-full bg-transparent text-sm text-foreground placeholder:text-muted-foreground outline-none border-none pr-8 font-normal"
                />
                <button
                  onClick={() => setIsOpen(false)}
                  className="p-1 rounded hover:bg-muted text-muted-foreground hover:text-foreground absolute right-4 transition-colors cursor-pointer"
                  aria-label="Close search"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="max-h-[360px] overflow-y-auto p-2 space-y-1">
                {results.length > 0 ? (
                  results.map((item, idx) => {
                    const isSelected = idx === selectedIndex;
                    return (
                      <button
                        key={item.id}
                        onClick={() => handleSelect(item.url)}
                        onMouseEnter={() => setSelectedIndex(idx)}
                        className={`w-full text-left p-3 rounded-xl flex items-center justify-between transition-colors cursor-pointer ${
                          isSelected
                            ? "bg-muted text-foreground"
                            : "bg-transparent text-muted-foreground hover:bg-muted/50"
                        }`}
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <div className="p-2 rounded-lg bg-background border border-border">
                            {getCategoryIcon(item.category)}
                          </div>
                          <div className="min-w-0">
                            <div className="text-xs font-semibold text-foreground flex items-center gap-2 flex-wrap">
                              <span>{item.title}</span>
                              <span className="text-[9px] px-1.5 py-0.5 rounded font-mono bg-background text-muted-foreground uppercase border border-border">
                                {item.category}
                              </span>
                            </div>
                            <div className="text-[11px] text-muted-foreground truncate max-w-[440px] pt-0.5">
                              {item.subtitle}
                            </div>
                          </div>
                        </div>

                        {isSelected && (
                          <div className="flex items-center gap-1 text-[9px] text-muted-foreground bg-background border border-border px-1.5 py-0.5 rounded font-mono shrink-0">
                            <span>Open</span>
                            <CornerDownLeft className="w-3 h-3" />
                          </div>
                        )}
                      </button>
                    );
                  })
                ) : query.trim() ? (
                  <div className="py-12 text-center text-xs text-muted-foreground">
                    No portfolio entries match &quot;{query}&quot;
                  </div>
                ) : (
                  <div className="py-8 px-4 text-center text-xs text-muted-foreground space-y-3">
                    <p>
                      Quick jump across <strong className="text-foreground font-medium">Experience, Projects, SDKs &amp; Skills</strong>
                    </p>
                    <div className="flex flex-wrap justify-center gap-2 pt-1">
                      {[
                        "TruVideo",
                        "NCKit",
                        "DeepFilterNet3",
                        "GreatGoga",
                        "PublisherSDK",
                        "Bhagavad Gita",
                        "Five Exceptions",
                        "Apogaeis",
                      ].map((tag) => (
                        <button
                          key={tag}
                          onClick={() => setQuery(tag)}
                          className="px-2.5 py-1 rounded-full bg-muted/60 hover:bg-muted border border-border text-[10px] text-foreground font-medium cursor-pointer transition-colors"
                        >
                          {tag}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              <div className="px-4 py-2 bg-muted/30 border-t border-border flex justify-between items-center text-[10px] text-muted-foreground font-mono">
                <div className="flex items-center gap-4">
                  <span className="flex items-center gap-1">
                    <kbd className="px-1 bg-background rounded border border-border">↑↓</kbd> Navigate
                  </span>
                  <span className="flex items-center gap-1">
                    <kbd className="px-1 bg-background rounded border border-border">Enter</kbd> Open
                  </span>
                </div>
                <span>ESC to Close</span>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
