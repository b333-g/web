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
      setIsScrolled(window.scrollY > 16);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-200 ${
        isScrolled ? "glass-navbar py-3" : "bg-transparent py-4"
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 flex items-center justify-between gap-4">
        {/* Clean Personal Identity */}
        <Link
          href="/"
          className="font-display text-sm sm:text-base font-semibold tracking-tight text-foreground flex items-center gap-2.5 group"
        >
          <span className="relative w-7 h-7 rounded-full overflow-hidden border border-border group-hover:border-foreground/30 transition-colors shrink-0">
            <Image
              src="/images/badri-avatar.jpg"
              alt="Badri Prasad Gautam"
              fill
              unoptimized
              className="object-cover object-center"
            />
          </span>
          <span>Badri Gautam</span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-3 shrink-0" aria-label="Primary Navigation">
          <ul className="flex items-center gap-1 p-1 rounded-full border border-border/80 bg-card/50 backdrop-blur-md">
            {navItems.map((item) => {
              const targetHref = item.path === "/projects" ? "/products" : item.path;
              const isActive =
                pathname === targetHref ||
                (item.matchPrefix && pathname.startsWith(item.matchPrefix));

              return (
                <li key={item.path} className="relative">
                  <Link
                    href={targetHref}
                    className={`relative z-10 px-3.5 py-1.5 rounded-full text-xs font-medium transition-colors duration-200 block ${
                      isActive
                        ? "text-foreground"
                        : "text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="activeNavPill"
                        transition={{ type: "spring", stiffness: 420, damping: 34 }}
                        className="absolute inset-0 rounded-full bg-muted border border-border -z-10"
                      />
                    )}
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>

          <SearchDialog />

          <button
            onClick={toggleTheme}
            className="p-2 rounded-full border border-border/80 bg-card/50 hover:bg-muted text-muted-foreground hover:text-foreground transition-colors cursor-pointer"
            aria-label="Toggle theme"
          >
            {theme === "dark" ? (
              <Sun className="w-4 h-4" />
            ) : (
              <Moon className="w-4 h-4" />
            )}
          </button>

          <Link
            href="/contact"
            className="px-4 py-2 rounded-full bg-primary text-primary-foreground text-xs font-medium flex items-center gap-1.5 hover:opacity-90 transition-opacity"
          >
            <span>Get in touch</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
        </nav>

        {/* Mobile Navbar Controls */}
        <div className="flex items-center gap-2 lg:hidden">
          <SearchDialog />

          <button
            onClick={toggleTheme}
            className="p-2 rounded-full border border-border bg-card/60 hover:bg-muted text-muted-foreground hover:text-foreground transition-colors cursor-pointer"
            aria-label="Toggle theme"
          >
            {theme === "dark" ? (
              <Sun className="w-4 h-4" />
            ) : (
              <Moon className="w-4 h-4" />
            )}
          </button>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 rounded-full border border-border bg-card/60 hover:bg-muted text-muted-foreground hover:text-foreground transition-colors cursor-pointer"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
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
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="lg:hidden glass-navbar overflow-hidden border-t border-border mt-3"
          >
            <nav className="max-w-6xl mx-auto px-6 py-5" aria-label="Mobile Navigation">
              <ul className="flex flex-col gap-1.5">
                {navItems.map((item, idx) => {
                  const targetHref = item.path === "/projects" ? "/products" : item.path;
                  const isActive =
                    pathname === targetHref ||
                    (item.matchPrefix && pathname.startsWith(item.matchPrefix));

                  return (
                    <motion.li
                      key={item.path}
                      initial={{ x: -12, opacity: 0 }}
                      animate={{ x: 0, opacity: 1 }}
                      transition={{ delay: idx * 0.03 }}
                    >
                      <Link
                        href={targetHref}
                        onClick={() => setMobileMenuOpen(false)}
                        className={`text-sm font-medium block px-4 py-2.5 rounded-xl transition-colors ${
                          isActive
                            ? "bg-muted text-foreground border border-border"
                            : "text-muted-foreground hover:bg-muted/50 hover:text-foreground"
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
