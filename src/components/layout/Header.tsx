"use client";
import Link from "next/link";
import { useState } from "react";
import { Menu, X, Phone } from "lucide-react";
import { cn } from "@/lib/utils/cn";
const navLinks = [
  { href: "/autoink", label: "Járműveink" },
  { href: "/foglalas", label: "Foglalás" },
  { href: "/#rolunk", label: "Rólunk" },
  { href: "/#kapcsolat", label: "Kapcsolat" },
];
export function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-md border-b border-gray-100">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        <Link
          href="/"
          className="font-display font-bold text-2xl tracking-tight text-brand-950"
        >
          Rent<span className="text-brand-600">51</span>
        </Link>
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-gray-600 hover:text-brand-600 transition-colors"
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <div className="hidden md:flex items-center gap-4">
          <a
            href="tel:+36207736161"
            className="flex items-center gap-2 text-sm text-gray-600 hover:text-brand-600 transition-colors"
          >
            <Phone size={15} />
            +36 20 773 6161
          </a>
          <Link
            href="/foglalas"
            className="bg-brand-600 hover:bg-brand-700 text-white text-sm font-semibold px-5 py-2 rounded-xl transition-colors"
          >
            Foglaljon most
          </Link>
        </div>
        <button
          className="md:hidden p-2 text-gray-600"
          onClick={() => setOpen(!open)}
          aria-label="Menü"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>
      <div
        className={cn(
          "md:hidden border-t border-gray-100 bg-white overflow-hidden transition-all duration-200",
          open ? "max-h-96" : "max-h-0",
        )}
      >
        <nav className="flex flex-col px-4 py-4 gap-1">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="py-2.5 text-sm font-medium text-gray-700 hover:text-brand-600 transition-colors"
            >
              {link.label}
            </Link>
          ))}
          <div className="pt-3 mt-2 border-t border-gray-100 flex flex-col gap-3">
            <a
              href="tel:+36207736161"
              className="flex items-center gap-2 text-sm text-gray-600"
            >
              <Phone size={15} />
              +36 20 773 6161
            </a>
            <Link
              href="/foglalas"
              onClick={() => setOpen(false)}
              className="bg-brand-600 text-white text-sm font-semibold px-5 py-2.5 rounded-xl text-center"
            >
              Foglaljon most
            </Link>
          </div>
        </nav>
      </div>
    </header>
  );
}
