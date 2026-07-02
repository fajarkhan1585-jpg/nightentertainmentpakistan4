"use client";

import { useState } from "react";
import { NAV_LINKS, SITE_CONTENT } from "@/lib/constants";

export function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 border-b border-white/10 bg-night-950/80 backdrop-blur-xl">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6">
        <a href="#home" className="font-display text-lg font-bold tracking-tight text-white sm:text-xl" aria-label="Home">
          <span className="text-night-accent">{SITE_CONTENT.brandAccent}</span> {SITE_CONTENT.brandRest}
        </a>
        <nav className="hidden items-center gap-1 md:flex" aria-label="Main navigation">
          {NAV_LINKS.map((link) => (
            <a key={link.href} href={link.href} className="rounded-lg px-3 py-2 text-sm text-gray-300 transition hover:bg-white/5 hover:text-white">{link.label}</a>
          ))}
        </nav>
        <button type="button" className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 text-white md:hidden" onClick={() => setOpen(!open)} aria-expanded={open} aria-label={open ? "Close menu" : "Open menu"}>
          <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={open ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"} /></svg>
        </button>
      </div>
      {open && (
        <nav className="border-t border-white/10 bg-night-950 px-4 py-4 md:hidden" aria-label="Mobile navigation">
          <ul className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <li key={link.href}><a href={link.href} className="block rounded-lg px-3 py-3 text-gray-300 transition hover:bg-white/5 hover:text-white" onClick={() => setOpen(false)}>{link.label}</a></li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
