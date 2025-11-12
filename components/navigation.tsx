"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Navigation() {
  const [isOpen, setIsOpen] = useState(false);

  const navItems = [
    { label: "Beranda", href: "/" },
    { label: "Tentang Kami", href: "/#about" },
    { label: "Pengurus", href: "/pengurus" },
    { label: "Kursus", href: "/courses" },
    { label: "Partners", href: "/partners" },
  ];

  return (
    <nav className="fixed top-0 w-full bg-white/95 backdrop-blur-md border-b border-border shadow-sm z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-lg">CE</span>
            </div>
            <span className="font-bold text-lg text-foreground hidden sm:inline">
              Computer Education
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-foreground hover:text-primary transition-colors font-medium"
              >
                {item.label}
              </Link>
            ))}
          </div>

          {/* Desktop Auth Buttons */}
          <div className="hidden md:flex items-center gap-3">
            <Button asChild variant="outline" title="Login ke dashboard">
              <Link href="/auth/login">Masuk</Link>
            </Button>
            <Button
              asChild
              className="bg-primary hover:bg-primary/90 text-white"
              title="Daftar akun baru"
            >
              <Link href="/auth/register">Daftar</Link>
            </Button>
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden inline-flex items-center justify-center p-2"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="md:hidden pb-4 border-t border-border space-y-2">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="block px-4 py-2 text-foreground hover:bg-primary/5 rounded-md transition-colors"
                onClick={() => setIsOpen(false)}
              >
                {item.label}
              </Link>
            ))}
            {/* Mobile Auth Buttons */}
            <div className="px-4 py-2 space-y-2 border-t border-border mt-2 pt-2">
              <Button
                asChild
                variant="outline"
                className="w-full bg-transparent"
              >
                <Link href="/auth/login">Masuk</Link>
              </Button>
              <Button
                asChild
                className="w-full bg-primary hover:bg-primary/90 text-white"
              >
                <Link href="/auth/register">Daftar</Link>
              </Button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
