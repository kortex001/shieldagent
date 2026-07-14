/** Top navigation bar — wordmark, primary nav, refresh + reach-developers controls.
 *
 * Restyled to the audit / brutalist-pixel-craft system: the wordmark uses the
 * same pixel pink mark + Bitcount Prop Single lowercase name as the audit
 * report, and each nav link is a `.tab` with a sharp pink underline on the
 * active route. No lucide icons in the bar itself — the chrome stays text-
 * forward to match the rest of the design system.
 */
"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ReachDevelopers } from "@/components/reach-developers";
import { RefreshButton } from "@/app/components/refresh-button";
import { usePostHog } from "@/contexts/PostHogContext";

const NAV_LINKS = [
  { href: "/projects", label: "projects" },
  { href: "/policies", label: "policies" },
  { href: "/audit", label: "audit" },
];

const LOCAL_LOGO_URL = "/logo.svg";

const useBrandLogo = (): string => {
  return LOCAL_LOGO_URL;
};

export const Navbar: React.FC<{
  disabledPages?: string[];
}> = ({ disabledPages = [] }) => {
  const pathname = usePathname();
  const { capture } = usePostHog();
  const logoSrc = useBrandLogo();

  const sectionLabel = (() => {
    if (pathname.startsWith("/policies")) return "policies";
    if (pathname.startsWith("/audit")) return "audit";
    if (pathname.startsWith("/projects") || pathname.startsWith("/project/")) return "projects";
    return "";
  })();

  return (
    <header className="app-header">
      {/* Brand — logo mark + name only (no version/section here) */}
      <a
        href="https://github.com/kortex001/shieldagent"
        target="_blank"
        rel="noopener noreferrer"
        className="h-brand"
        style={{ flex: "none" }}
        aria-label="shieldagent ai · GitHub"
      >
        <img src={logoSrc} alt="shieldagent_ai" style={{ height: 18, display: "block", flexShrink: 0 }} />
      </a>

      {/* Nav links — swapped to sit right after the brand */}
      <nav className="tabs" style={{ border: "none", padding: 0, gap: 0 }}>
        {NAV_LINKS.filter(({ href }) => {
          const key = href.slice(1);
          return !disabledPages.includes(key);
        }).map(({ href, label }) => {
          const active = href === "/projects"
            ? pathname === "/projects" || pathname.startsWith("/project/")
            : pathname.startsWith(href);
          return (
            <Link
              key={href}
              href={href}
              className={`tab${active ? " is-active" : ""}`}
              aria-current={active ? "page" : undefined}
              onClick={() => {
                if (href !== "/audit") return;
                capture("audit_nav_clicked", {
                  from_path: pathname,
                  is_active_tab: active,
                });
              }}
            >
              {label}
            </Link>
          );
        })}
      </nav>

      {/* Spacer pushes version/section + actions to the right */}
      <div style={{ flex: 1 }} />

      {/* Version + section label — swapped to right of nav */}
      {(process.env.NEXT_PUBLIC_APP_VERSION || sectionLabel) && (
        <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
          {process.env.NEXT_PUBLIC_APP_VERSION && (
            <span
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: 10,
                letterSpacing: "0.18em",
                textTransform: "uppercase",
                color: "var(--dim)",
              }}
            >
              v{process.env.NEXT_PUBLIC_APP_VERSION}
            </span>
          )}
          {sectionLabel && process.env.NEXT_PUBLIC_APP_VERSION && (
            <span className="h-brand-sep" aria-hidden="true">·</span>
          )}
          {sectionLabel && <span className="h-brand-section">{sectionLabel}</span>}
        </div>
      )}

      <div className="h-actions">
        <RefreshButton />
        <span style={{ width: 1, height: 18, background: "var(--line)", margin: "0 6px" }} />
        <ReachDevelopers />
      </div>
    </header>
  );
};
