'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { Menu, X, Sun, Moon } from 'lucide-react';

const navLinks = [
  { name: 'Layanan', href: '#services' },
  { name: 'Solusi UMKM', href: '#solutions' },
  { name: 'Proyek', href: '#projects' },
  { name: 'Testimoni', href: '#testimonials' },
  { name: 'Cara Kerja', href: '#process' },
  { name: 'Tentang', href: '#about' },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 16);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsDarkMode(document.documentElement.classList.contains('dark'));
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileMenuOpen]);

  const toggleTheme = () => {
    const nextDark = !isDarkMode;
    document.documentElement.classList.toggle('dark', nextDark);
    localStorage.setItem('nara-theme', nextDark ? 'dark' : 'light');
    setIsDarkMode(nextDark);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-colors duration-200 ${
        isScrolled || mobileMenuOpen
          ? 'studio-nav-glass border-b border-[var(--border-subtle)]'
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      <div className="h-[2px] w-full bg-transparent overflow-hidden" aria-hidden="true">
        <div className="h-full scroll-progress-bar" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="h-16 sm:h-20 flex items-center justify-between gap-4">
          <a
            href="#hero"
            className="inline-flex items-center min-h-[44px] py-1 shrink-0"
            aria-label="NARA Dev Digital Product Studio, kembali ke atas"
          >
            <Image
              src="/images/LogoNara1.png"
              alt="NARA Dev Digital Product Studio"
              width={180}
              height={36}
              className="h-7 sm:h-8 w-auto object-contain logo-theme-light"
              priority
            />
            <Image
              src="/images/LogoNara1-dark.png"
              alt="NARA Dev Digital Product Studio"
              width={180}
              height={36}
              className="h-7 sm:h-8 w-auto object-contain logo-theme-dark"
              priority
            />
          </a>

          <nav className="hidden lg:flex items-center gap-7" aria-label="Navigasi Utama">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="relative py-2 text-sm font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] whitespace-nowrap transition-colors after:content-[''] after:absolute after:bottom-1 after:left-0 after:w-0 after:h-[2px] after:bg-[var(--accent)] hover:after:w-full after:transition-all after:duration-200"
              >
                {link.name}
              </a>
            ))}
          </nav>

          <div className="hidden lg:flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={toggleTheme}
              aria-pressed={isDarkMode}
              aria-label={isDarkMode ? 'Beralih ke mode terang' : 'Beralih ke mode gelap'}
              className="min-w-[44px] min-h-[44px] px-3 rounded-lg text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-surface-elevated)] border border-[var(--border-subtle)] inline-flex items-center justify-center gap-2 text-xs font-semibold transition-colors cursor-pointer"
            >
              {isDarkMode ? (
                <>
                  <Sun className="w-4 h-4 text-[var(--accent)]" />
                  <span>Terang</span>
                </>
              ) : (
                <>
                  <Moon className="w-4 h-4" />
                  <span>Gelap</span>
                </>
              )}
            </button>

            <a
              href="#contact"
              className="btn-interactive min-h-[44px] inline-flex items-center justify-center px-5 py-2.5 text-sm font-semibold rounded-lg bg-[var(--accent)] text-[var(--accent-contrast)] hover:bg-[var(--accent-hover)] whitespace-nowrap"
            >
              Diskusi Proyek
            </a>
          </div>

          <div className="flex items-center gap-2 lg:hidden">
            <button
              type="button"
              onClick={toggleTheme}
              aria-pressed={isDarkMode}
              aria-label={isDarkMode ? 'Beralih ke mode terang' : 'Beralih ke mode gelap'}
              className="min-w-[44px] min-h-[44px] rounded-lg text-[var(--text-primary)] border border-[var(--border-subtle)] bg-[var(--bg-surface)] inline-flex items-center justify-center transition-colors cursor-pointer"
            >
              {isDarkMode ? <Sun className="w-4 h-4 text-[var(--accent)]" /> : <Moon className="w-4 h-4" />}
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={mobileMenuOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
              className="min-h-[44px] px-3.5 rounded-lg text-sm font-semibold text-[var(--text-primary)] border border-[var(--border-subtle)] bg-[var(--bg-surface)] inline-flex items-center gap-2 transition-colors cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
              <span>{mobileMenuOpen ? 'Tutup' : 'Menu'}</span>
            </button>
          </div>
        </div>
      </div>

      {mobileMenuOpen && (
        <div
          id="mobile-nav-drawer"
          className="lg:hidden bg-[var(--bg-primary)] border-t border-[var(--border-subtle)] px-4 pt-3 pb-6 space-y-3 panel-enter"
        >
          <nav className="flex flex-col space-y-1" aria-label="Navigasi Seluler">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="min-h-[44px] px-3 py-2.5 rounded-lg text-base font-medium text-[var(--text-primary)] hover:bg-[var(--bg-surface-elevated)] flex items-center transition-colors"
              >
                {link.name}
              </a>
            ))}
          </nav>
          <div className="pt-3 border-t border-[var(--border-subtle)]">
            <a
              href="#contact"
              onClick={() => setMobileMenuOpen(false)}
              className="min-h-[48px] w-full flex items-center justify-center px-5 py-3 rounded-lg text-sm font-semibold bg-[var(--accent)] text-[var(--accent-contrast)] hover:bg-[var(--accent-hover)] transition-colors"
            >
              Diskusi Proyek Sekarang
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
