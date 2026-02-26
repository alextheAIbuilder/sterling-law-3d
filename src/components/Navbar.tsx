"use client";
import { useState } from "react";

const links = [
  { label: "Practice Areas", href: "#practice" },
  { label: "Our Team", href: "#team" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="fixed top-0 w-full z-50 bg-sterling-dark/90 backdrop-blur-md border-b border-sterling-gold/20">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <a href="#" className="font-heading text-xl text-sterling-gold">Sterling & Associates</a>
        <div className="hidden md:flex gap-8">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="text-sm text-sterling-cream/70 hover:text-sterling-gold transition-colors">{l.label}</a>
          ))}
        </div>
        <button className="hidden md:block px-5 py-2 text-sm font-semibold border border-sterling-gold text-sterling-gold rounded hover:bg-sterling-gold hover:text-sterling-navy transition-colors">
          Free Consultation
        </button>
        <button className="md:hidden text-sterling-gold" onClick={() => setOpen(!open)}>
          {open ? "✕" : "☰"}
        </button>
      </div>
      {open && (
        <div className="md:hidden bg-sterling-dark/95 border-t border-sterling-gold/10 px-6 py-4 space-y-3">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="block text-sterling-cream/70 hover:text-sterling-gold" onClick={() => setOpen(false)}>{l.label}</a>
          ))}
        </div>
      )}
    </nav>
  );
}
