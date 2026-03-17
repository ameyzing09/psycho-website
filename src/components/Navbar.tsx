"use client";

import { useState } from "react";
import { Menu, X } from "lucide-react";

const navLinks = [
  { label: "Services", href: "#services" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const closeMenu = () => setIsOpen(false);

  return (
    <header className="fixed top-0 w-full z-50 bg-cream/90 backdrop-blur-md border-b border-sage/10">
      <nav className="max-w-6xl mx-auto px-5 md:px-8 flex items-center justify-between h-16">
        <a href="#" className="font-serif text-xl font-bold text-navy">
          Dr. [Name]
        </a>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-navy hover:text-sage transition-colors text-sm font-medium"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#contact"
            className="bg-sage text-white rounded-full px-6 py-2 min-h-10 inline-flex items-center text-sm font-medium hover:bg-sage-dark transition-colors"
          >
            Book Now
          </a>
        </div>

        {/* Mobile hamburger */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden min-h-12 min-w-12 flex items-center justify-center text-navy"
          aria-label={isOpen ? "Close menu" : "Open menu"}
        >
          {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </nav>

      {/* Mobile full-screen overlay */}
      {isOpen && (
        <div className="md:hidden fixed inset-0 top-16 bg-cream z-40 flex flex-col items-center justify-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={closeMenu}
              className="text-navy text-2xl font-serif font-medium hover:text-sage transition-colors"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#contact"
            onClick={closeMenu}
            className="bg-sage text-white rounded-full px-8 py-3 min-h-12 inline-flex items-center text-lg font-medium hover:bg-sage-dark transition-colors"
          >
            Book Now
          </a>
        </div>
      )}
    </header>
  );
}
