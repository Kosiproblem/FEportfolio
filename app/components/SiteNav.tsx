"use client";

import { useState } from "react";

const links = [
  { href: "#work", label: "Work" },
  { href: "#experience", label: "Experience" },
  { href: "#stack", label: "Stack" },
];

export default function SiteNav({ contactEmail }: { contactEmail: string }) {
  const [open, setOpen] = useState(false);

  return (
    <nav
      className="nav"
      style={{
        border: "none",
        padding: "var(--space-6) 0",
        flexDirection: "column",
        alignItems: "stretch",
        gap: 0,
      }}
    >
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <span className="nav-brand" style={{ textTransform: "uppercase" }}>
          Kosiso Ngene
        </span>

        <div className="hidden md:flex" style={{ alignItems: "center", gap: "var(--space-6)" }}>
          {links.map((link) => (
            <a key={link.href} href={link.href} style={{ fontSize: 14, color: "var(--color-neutral-200)" }}>
              {link.label}
            </a>
          ))}
          <a href={`mailto:${contactEmail}`} className="btn btn-primary" style={{ padding: "8px 18px" }}>
            Get in touch
          </a>
        </div>

        <button
          type="button"
          className="inline-flex md:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          style={{
            alignItems: "center",
            justifyContent: "center",
            width: 36,
            height: 36,
            border: "1px solid var(--color-divider)",
            borderRadius: "var(--radius-md)",
            background: "transparent",
            color: "var(--color-text)",
            cursor: "pointer",
          }}
        >
          {open ? (
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6">
              <path d="M1.5 1.5l13 13M14.5 1.5l-13 13" strokeLinecap="round" />
            </svg>
          ) : (
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6">
              <path d="M1.5 4h13M1.5 8h13M1.5 12h13" strokeLinecap="round" />
            </svg>
          )}
        </button>
      </div>

      {open && (
        <div
          className="flex md:hidden"
          style={{ flexDirection: "column", gap: "var(--space-4)", paddingTop: "var(--space-6)" }}
        >
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              style={{ fontSize: 16, color: "var(--color-neutral-200)" }}
            >
              {link.label}
            </a>
          ))}
          <a
            href={`mailto:${contactEmail}`}
            className="btn btn-primary"
            style={{ padding: "8px 18px", alignSelf: "flex-start" }}
            onClick={() => setOpen(false)}
          >
            Get in touch
          </a>
        </div>
      )}
    </nav>
  );
}
