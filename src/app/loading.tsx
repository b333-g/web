"use client";

import React from "react";
import { motion } from "framer-motion";

export default function Loading() {
  return (
    <div className="min-h-[75vh] flex flex-col items-center justify-center px-6 relative overflow-hidden">
      <div className="fixed top-0 left-0 right-0 h-1 bg-muted/30 overflow-hidden z-[70]">
        <motion.div
          className="h-full w-1/3 bg-gradient-to-r from-transparent via-primary to-cyan-400"
          animate={{ x: ["-100%", "400%"] }}
          transition={{ duration: 1.4, repeat: Infinity, ease: "easeInOut" }}
        />
      </div>

      <motion.div
        initial={{ opacity: 0, scale: 0.92 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
        className="flex flex-col items-center gap-4"
      >
        <div className="relative w-14 h-14 rounded-2xl bg-gradient-to-br from-primary to-cyan-500 flex items-center justify-center text-white font-display font-extrabold text-xl shadow-lg shadow-primary/25">
          BG
          <span className="absolute -inset-1 rounded-2xl border border-primary/40 animate-ping opacity-30" />
        </div>
        <div className="text-center space-y-1">
          <p className="text-xs font-semibold tracking-widest uppercase text-foreground">
            Badri Prasad Gautam
          </p>
          <p className="text-[11px] font-mono text-muted-foreground">
            Loading portfolio view...
          </p>
        </div>
      </motion.div>
    </div>
  );
}
