"use client";
import Link from "next/link";
import { useState } from "react";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  return (
    <nav className="sticky top-0 z-50 bg-white/90 backdrop-blur border-b border-light">
      <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
        <Link href="/" className="text-xl font-bold text-denim tracking-tight">
          Oravitaal
        </Link>
        {/* Desktop */}
        <div className="hidden md:flex items-center gap-8">
          <Link href="/" className="text-navy hover:text-denim transition text-sm font-medium">Home</Link>
          <Link href="/over-ons" className="text-navy hover:text-denim transition text-sm font-medium">Over Ons</Link>
          <Link href="#contact" className="bg-amber hover:bg-amber-dark text-white px-5 py-2 rounded-full text-sm font-semibold transition">
            Plan een afspraak
          </Link>
        </div>
        {/* Mobile toggle */}
        <button onClick={() => setOpen(!open)} className="md:hidden p-2" aria-label="Menu">
          <svg className="w-6 h-6 text-navy" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            {open ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </div>
      {/* Mobile menu */}
      {open && (
        <div className="md:hidden bg-white border-t border-light px-4 pb-4 space-y-3">
          <Link href="/" onClick={() => setOpen(false)} className="block py-2 text-navy font-medium">Home</Link>
          <Link href="/over-ons" onClick={() => setOpen(false)} className="block py-2 text-navy font-medium">Over Ons</Link>
          <Link href="#contact" onClick={() => setOpen(false)} className="block bg-amber text-white text-center px-5 py-2.5 rounded-full font-semibold">
            Plan een afspraak
          </Link>
        </div>
      )}
    </nav>
  );
}
