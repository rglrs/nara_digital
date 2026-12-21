import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { studioConfig } from '@/data/studioConfig';
import { Mail, MessageSquare, ArrowUp } from 'lucide-react';

const navLinks = [
  { name: 'Layanan', href: '#services' },
  { name: 'Solusi UMKM', href: '#solutions' },
  { name: 'Proyek', href: '#projects' },
  { name: 'Testimoni', href: '#testimonials' },
  { name: 'Cara Kerja', href: '#process' },
  { name: 'Tentang', href: '#about' },
  { name: 'Kontak', href: '#contact' },
];

const demoLinks = [
  { name: 'Kontraktor & Interior', href: '/demo/kontraktor-interior' },
  { name: 'Katering Pernikahan', href: '/demo/katering-pernikahan' },
  { name: 'Klinik Gigi', href: '/demo/klinik-gigi' },
  { name: 'Auto Detailing', href: '/demo/auto-detailing' },
  { name: 'Restoran Kuliner', href: '/demo/ikan-bakar-malioboro' },
];

export default function Footer() {
  return (
    <footer
      className="border-t border-[var(--border-subtle)] bg-[var(--bg-primary)] py-14"
      aria-label="Informasi Penutup NARA Dev Digital Product Studio"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-10 border-b border-[var(--border-subtle)]">
          {/* Brand Summary */}
          <div className="md:col-span-5 space-y-3">
            <div className="flex items-center">
              <Image
                src="/images/LogoNara1.png"
                alt="NARA Dev Digital Product Studio"
                width={180}
                height={38}
                className="h-8 sm:h-9 w-auto object-contain logo-theme-light"
              />
              <Image
                src="/images/LogoNara1-dark.png"
                alt="NARA Dev Digital Product Studio"
                width={180}
                height={38}
                className="h-8 sm:h-9 w-auto object-contain logo-theme-dark"
              />
            </div>
            <p className="text-sm text-[var(--text-secondary)] max-w-sm leading-relaxed">
              Studio produk digital berbasis di Surabaya. Membantu UMKM dan bisnis membangun website serta sistem kerja yang rapi.
            </p>
            <div className="flex items-center gap-2.5 pt-2">
              <a
                href={`mailto:${studioConfig.contacts.email}`}
                aria-label="Hubungi NARA Dev via Email"
                className="min-w-[44px] min-h-[44px] rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-primary)] hover:border-[var(--accent)] hover:text-[var(--accent)] inline-flex items-center justify-center transition-colors"
              >
                <Mail className="w-4 h-4" />
              </a>
              <a
                href={`https://wa.me/${studioConfig.contacts.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Hubungi NARA Dev via WhatsApp"
                className="min-w-[44px] min-h-[44px] rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-primary)] hover:border-[var(--accent)] hover:text-[var(--accent)] inline-flex items-center justify-center transition-colors"
              >
                <MessageSquare className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Studio Navigation */}
          <div className="md:col-span-3 space-y-3">
            <div className="text-xs font-bold text-[var(--text-primary)]">Navigasi</div>
            <nav className="flex flex-col space-y-1.5 text-sm text-[var(--text-secondary)]" aria-label="Navigasi Footer">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="py-1 hover:text-[var(--accent)] transition-colors w-fit"
                >
                  {link.name}
                </a>
              ))}
            </nav>
          </div>

          {/* Live Demo Previews */}
          <div className="md:col-span-4 space-y-3">
            <div className="text-xs font-bold text-[var(--text-primary)]">Pratinjau Industri</div>
            <nav className="flex flex-col space-y-1.5 text-sm text-[var(--text-secondary)]" aria-label="Tautan Demo Industri">
              {demoLinks.map((demo) => (
                <Link
                  key={demo.href}
                  href={demo.href}
                  className="py-1 hover:text-[var(--accent)] transition-colors w-fit"
                >
                  {demo.name}
                </Link>
              ))}
            </nav>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[var(--text-muted)]">
          <span>&copy; 2026 {studioConfig.studioName}. Surabaya, Indonesia.</span>
          <a
            href="#hero"
            aria-label="Kembali ke atas halaman"
            className="min-h-[44px] px-3.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-primary)] hover:border-[var(--accent)] inline-flex items-center gap-2 font-semibold transition-colors"
          >
            <span>Ke Atas</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </footer>
  );
}
