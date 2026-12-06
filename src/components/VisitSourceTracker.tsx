"use client";

import { useEffect } from "react";

export interface VisitContext {
  source: string;
  isInstagram: boolean;
  inAppBrowser: boolean;
  utmSource: string;
  utmMedium: string;
  utmCampaign: string;
  referrer: string;
  landingPath: string;
  deviceOs: string;
  timezone: string;
  screen: string;
  arrivedAt: string;
}

export const VISIT_CONTEXT_KEY = "portfolio_visit_context";
const IG_NOTIFIED_KEY = "portfolio_ig_notified";

function detectDeviceOs(ua: string): string {
  if (/android/i.test(ua)) return "Android";
  if (/iPhone|iPad|iPod/i.test(ua)) return "iOS";
  if (/Windows/i.test(ua)) return "Windows";
  if (/Macintosh|Mac OS X/i.test(ua)) return "macOS";
  if (/Linux/i.test(ua)) return "Linux";
  return "Unknown OS";
}

export function collectVisitContext(): VisitContext {
  const params = new URLSearchParams(window.location.search);
  const utmSource = params.get("utm_source") || params.get("ref") || "";
  const utmMedium = params.get("utm_medium") || "";
  const utmCampaign = params.get("utm_campaign") || "";
  const referrer = document.referrer || "";
  const ua = navigator.userAgent || "";

  const inAppBrowser = /Instagram/i.test(ua);
  const referrerIsIg = /instagram\.com/i.test(referrer);
  const utmIsIg = /instagram|^ig$/i.test(utmSource);
  const isInstagram = inAppBrowser || referrerIsIg || utmIsIg;

  let source = "Direct / Typed URL";
  if (isInstagram) {
    source = inAppBrowser ? "Instagram (In-App Browser)" : "Instagram";
  } else if (utmSource) {
    source = utmSource;
  } else if (referrer) {
    try {
      const host = new URL(referrer).hostname.replace(/^www\./, "");
      if (/linkedin\.com/i.test(host)) source = "LinkedIn";
      else if (/google\./i.test(host)) source = "Google Search";
      else source = host;
    } catch {
      source = referrer;
    }
  }

  return {
    source,
    isInstagram,
    inAppBrowser,
    utmSource,
    utmMedium,
    utmCampaign,
    referrer: referrer || "None",
    landingPath: window.location.pathname + window.location.search,
    deviceOs: detectDeviceOs(ua),
    timezone: Intl.DateTimeFormat().resolvedOptions().timeZone || "Unknown",
    screen: `${window.screen.width}x${window.screen.height}`,
    arrivedAt: new Date().toISOString(),
  };
}

export default function VisitSourceTracker() {
  useEffect(() => {
    try {
      const existingRaw = sessionStorage.getItem(VISIT_CONTEXT_KEY);
      let ctx: VisitContext;

      if (existingRaw) {
        ctx = JSON.parse(existingRaw) as VisitContext;
        // If session started direct and user later entered with utm/ig params, update
        const fresh = collectVisitContext();
        if (fresh.isInstagram && !ctx.isInstagram) {
          ctx = fresh;
          sessionStorage.setItem(VISIT_CONTEXT_KEY, JSON.stringify(ctx));
        }
      } else {
        ctx = collectVisitContext();
        sessionStorage.setItem(VISIT_CONTEXT_KEY, JSON.stringify(ctx));
      }

      // Optional: notify once per session when an Instagram link visitor lands
      // (Requires NEXT_PUBLIC_NOTIFY_INSTAGRAM_VISITS=true & NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY)
      const notifyIg = process.env.NEXT_PUBLIC_NOTIFY_INSTAGRAM_VISITS === "true";
      const accessKey = process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY;

      if (
        notifyIg &&
        accessKey &&
        ctx.isInstagram &&
        !sessionStorage.getItem(IG_NOTIFIED_KEY)
      ) {
        sessionStorage.setItem(IG_NOTIFIED_KEY, "1");
        fetch("https://api.web3forms.com/submit", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({
            access_key: accessKey,
            subject: `[Portfolio Visit] Instagram Link Visitor (${ctx.deviceOs})`,
            from_name: "Portfolio Traffic Alert",
            source: ctx.source,
            in_app_browser: ctx.inAppBrowser ? "Yes (Instagram WebView)" : "No",
            landing_page: ctx.landingPath,
            referrer: ctx.referrer,
            device_os: ctx.deviceOs,
            screen_resolution: ctx.screen,
            timezone: ctx.timezone,
            visited_at: ctx.arrivedAt,
            note: "Note: Instagram does not expose the visitor's Instagram handle, name, or email unless they submit the contact form.",
          }),
        }).catch(() => {
          // Silent failure so visitor UX is never impacted
        });
      }
    } catch {
      // Ignore storage/browser restrictions
    }
  }, []);

  return null;
}
