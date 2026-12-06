"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Sun, Moon, Menu, X, ArrowUpRight } from "lucide-react";
import { useTheme } from "./ThemeProvider";
import SearchDialog from "./SearchDialog";

const navItems = [
  { path: "/", label: "Home" },
  { path: "/projects", label: "Projects", matchPrefix: "/products" },
  { path: "/sdks", label: "SDKs" },
  { path: "/about", label: "About" },
  { path: "/contact", label: "Contact" },
];

export default function Navbar() {
  const { theme, toggleTheme } = useTheme();
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "glass-navbar py-3 shadow-sm shadow-black/5"
          : "bg-transparent py-4.5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between gap-4">
        {/* Personal Portfolio Brand */}
        <Link
          href="/"
          className="font-display text-base sm:text-lg font-bold tracking-tight text-foreground flex items-center gap-2.5 group"
        >
          <span className="relative w-8 h-8 rounded-xl overflow-hidden border border-primary/40 shadow-md shadow-primary/20 group-hover:scale-105 transition-transform shrink-0">
            <Image
              src="/images/badri-avatar.jpg"
              alt="Badri Prasad Gautam"
              fill
              unoptimized
              className="object-cover object-center"
            />
          </span>
          <span className="flex items-center gap-2">
            <span className="text-foreground">Badri Gautam</span>
            <span className="hidden sm:inline-block text-[10px] font-mono font-semibold text-primary px-2 py-0.5 rounded-full bg-primary/10 border border-primary/20">
              Android Dev
            </span>
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-3.5 shrink-0" aria-label="Primary Navigation">
          <ul className="flex items-center gap-1 p-1 rounded-2xl border border-border/60 bg-card/30 backdrop-blur-md">
            {navItems.map((item) => {
              const targetHref = item.path === "/projects" ? "/products" : item.path;
              const isActive =
                pathname === targetHref ||
                (item.matchPrefix && pathname.startsWith(item.matchPrefix));

              return (
                <li key={item.path} className="relative">
                  <Link
                    href={targetHref}
                    className={`relative z-10 px-3.5 py-1.5 rounded-xl text-xs font-semibold tracking-wide transition-colors duration-200 block ${
                      isActive
                        ? "text-foreground"
                        : "text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="activeNavPill"
                        transition={{ type: "spring", stiffness: 420, damping: 32 }}
                        className="absolute inset-0 rounded-xl bg-primary/15 border border-primary/25 -z-10"
                      />
                    )}
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>

          <div className="h-4 w-px bg-border" />

          <SearchDialog />

          <button
            onClick={toggleTheme}
            className="p-2 rounded-xl border border-border/70 bg-card/40 hover:bg-muted text-foreground/80 hover:text-foreground transition-colors cursor-pointer"
            aria-label="Toggle theme"
          >
            {theme === "dark" ? (
              <Sun className="w-4 h-4 text-amber-400" />
            ) : (
              <Moon className="w-4 h-4 text-indigo-600" />
            )}
          </button>

          <Link
            href="/contact"
            className="px-4 py-2 rounded-xl bg-primary text-primary-foreground text-xs font-semibold flex items-center gap-1.5 hover:opacity-90 transition-all shadow-md shadow-primary/20"
          >
            <span>Let&apos;s Talk</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
        </nav>

        {/* Mobile Navbar Controls */}
        <div className="flex items-center gap-2.5 lg:hidden">
          <SearchDialog />

          <button
            onClick={toggleTheme}
            className="p-2 rounded-xl border border-border/70 bg-card/40 hover:bg-muted text-foreground/80 hover:text-foreground transition-colors cursor-pointer"
            aria-label="Toggle theme"
          >
            {theme === "dark" ? (
              <Sun className="w-4.5 h-4.5 text-amber-400" />
            ) : (
              <Moon className="w-4.5 h-4.5 text-indigo-600" />
            )}
          </button>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 rounded-xl border border-border/70 bg-card/40 hover:bg-muted text-foreground/80 hover:text-foreground transition-colors cursor-pointer"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="lg:hidden glass-navbar overflow-hidden border-t border-border mt-3"
          >
            <nav className="max-w-6xl mx-auto px-6 py-6" aria-label="Mobile Navigation">
              <ul className="flex flex-col gap-2">
                {navItems.map((item, idx) => {
                  const targetHref = item.path === "/projects" ? "/products" : item.path;
                  const isActive =
                    pathname === targetHref ||
                    (item.matchPrefix && pathname.startsWith(item.matchPrefix));

                  return (
                    <motion.li
                      key={item.path}
                      initial={{ x: -16, opacity: 0 }}
                      animate={{ x: 0, opacity: 1 }}
                      transition={{ delay: idx * 0.04 }}
                    >
                      <Link
                        href={targetHref}
                        onClick={() => setMobileMenuOpen(false)}
                        className={`text-sm font-semibold block px-4 py-2.5 rounded-xl transition-colors ${
                          isActive
                            ? "bg-primary/15 text-primary border border-primary/20"
                            : "text-foreground/80 hover:bg-muted/40 hover:text-foreground"
                        }`}
                      >
                        {item.label}
                      </Link>
                    </motion.li>
                  );
                })}
              </ul>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
