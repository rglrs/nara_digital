'use client';

import React, { useState, useMemo, useEffect, Suspense } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import {
  Calendar,
  Clock,
  MessageCircle,
  ShieldCheck,
  ChevronDown,
  ChevronUp,
  Check,
  Send,
  Car,
  Menu,
  X,
  AlertCircle,
} from 'lucide-react';
import {
  defaultDetailingConfig,
  carSizeOptions,
  detailingPackages,
  detailingFacilities,
  detailingFaqs,
  CarSize,
} from '@/data/autoDetailingData';

function formatRupiah(num: number): string {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0,
  }).format(num);
}

function AutoDetailingContent() {
  const searchParams = useSearchParams();
  const brandParam = searchParams.get('brand');

  const brandName = useMemo(() => {
    if (!brandParam) return defaultDetailingConfig.defaultBrand;
    const clean = brandParam.trim();
    if (
      clean.toLowerCase().includes('detailing') ||
      clean.toLowerCase().includes('coating') ||
      clean.toLowerCase().includes('auto')
    ) {
      return clean;
    }
    return `${clean} Auto Detailing`;
  }, [brandParam]);

  const [selectedSize, setSelectedSize] = useState<CarSize>('medium');
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const [formData, setFormData] = useState({
    ownerName: '',
    ownerPhone: '',
    carModel: '',
    carSize: 'medium' as CarSize,
    selectedPackage: 'Nano Ceramic Coating 9H (Double Layer)',
    preferredDate: '',
    notes: '',
  });
  const [formError, setFormError] = useState('');

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileMenuOpen]);

  const handleConsultWa = (packageName?: string) => {
    const sizeLabel = carSizeOptions.find((s) => s.id === selectedSize)?.name || selectedSize;
    const text = packageName
      ? `Halo ${brandName}, saya ingin bertanya jadwal dan rincian paket ${packageName} untuk ukuran mobil ${sizeLabel}.`
      : `Halo ${brandName}, saya ingin bertanya ketersediaan slot auto detailing dan coating minggu ini.`;
    window.open(`https://wa.me/6285602743489?text=${encodeURIComponent(text)}`, '_blank', 'noopener,noreferrer');
  };

  const handleBookingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.ownerName.trim() || !formData.ownerPhone.trim() || !formData.carModel.trim()) {
      setFormError('Mohon isi nama pemilik, nomor WhatsApp aktif, dan tipe mobil Anda.');
      return;
    }
    setFormError('');

    const sizeName = carSizeOptions.find((s) => s.id === formData.carSize)?.name || formData.carSize;
    const message =
      `Halo ${brandName}, saya ingin booking slot detailing / coating:\n\n` +
      `Nama Pemilik: ${formData.ownerName}\n` +
      `No. WhatsApp: ${formData.ownerPhone}\n` +
      `Mobil: ${formData.carModel} (${sizeName})\n` +
      `Paket: ${formData.selectedPackage}\n` +
      `Rencana Tanggal Masuk: ${formData.preferredDate || 'Menyesuaikan jadwal workshop'}\n` +
      (formData.notes ? `Catatan Kondisi Cat: ${formData.notes}\n` : '');
    window.open(`https://wa.me/6285602743489?text=${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer');
  };

  const navItems = [
    { label: 'Daftar Harga', href: '#paket' },
    { label: 'Standar Workshop', href: '#fasilitas' },
    { label: 'Tanya Jawab', href: '#faq' },
    { label: 'Booking Slot', href: '#booking' },
  ];

  return (
    <div className="min-h-screen bg-[#101214] text-[#F4F4F5] font-sans antialiased pb-24 sm:pb-0">
      {/* Static Preview Banner */}
      <div className="bg-[#0A0B0D] text-[#D4D4D8] px-4 py-2.5 text-xs border-b border-[#242830]">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2 text-center sm:text-left">
          <span>
            Pratinjau Konsep Website untuk <strong className="text-white">{brandName}</strong> oleh{' '}
            <Link href="/" className="text-[#E5A033] underline underline-offset-2 hover:text-white">
              NARA Dev Studio
            </Link>
          </span>
          <a
            href={`https://wa.me/6285602743489?text=${encodeURIComponent(
              `Halo NARA Dev, saya tertarik konsultasi website auto detailing untuk ${brandName}`
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#E5A033] hover:text-white font-semibold underline underline-offset-2"
          >
            Pesan Website Seperti Ini
          </a>
        </div>
      </div>

      {/* Navbar */}
      <header className="sticky top-0 z-40 bg-[#101214]/95 backdrop-blur-md border-b border-[#242830]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 sm:h-20 flex items-center justify-between gap-4">
          <a href="#top" className="flex items-center gap-3 min-h-[44px] min-w-0">
            <div className="w-10 h-10 rounded-lg bg-[#E5A033] text-[#101214] flex items-center justify-center shrink-0">
              <Car className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <span className="font-extrabold text-base sm:text-lg text-white block leading-tight truncate">
                {brandName}
              </span>
              <span className="text-xs text-[#A1A7B3] block truncate">
                Paint Correction & Ceramic Coating
              </span>
            </div>
          </a>

          <nav className="hidden lg:flex items-center gap-7 text-sm font-semibold text-[#C2C7D0]" aria-label="Navigasi Auto Detailing">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="whitespace-nowrap py-2 hover:text-[#E5A033] transition-colors"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2 shrink-0">
            <a
              href="#booking"
              className="hidden sm:inline-flex items-center justify-center min-h-[44px] px-5 py-2.5 rounded-lg bg-[#E5A033] hover:bg-[#D48F22] text-[#101214] font-extrabold text-xs uppercase tracking-wider transition-colors whitespace-nowrap"
            >
              Booking Slot
            </a>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-controls="detailing-mobile-menu"
              aria-label={mobileMenuOpen ? 'Tutup menu' : 'Buka menu'}
              className="lg:hidden min-h-[44px] px-3.5 rounded-lg border border-[#323844] text-white text-sm font-semibold inline-flex items-center gap-2 cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
              <span>{mobileMenuOpen ? 'Tutup' : 'Menu'}</span>
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div id="detailing-mobile-menu" className="lg:hidden bg-[#16191F] border-t border-[#242830] px-4 pt-3 pb-6 space-y-2 panel-enter">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="min-h-[44px] px-3 rounded-lg text-sm font-semibold text-[#F4F4F5] hover:bg-[#222730] flex items-center"
              >
                {item.label}
              </a>
            ))}
            <a
              href="#booking"
              onClick={() => setMobileMenuOpen(false)}
              className="mt-2 min-h-[48px] w-full rounded-lg bg-[#E5A033] text-[#101214] font-extrabold text-sm flex items-center justify-center"
            >
              Booking Slot Workshop
            </a>
          </div>
        )}
      </header>

      {/* Hero Section */}
      <section id="top" className="py-14 sm:py-20 lg:py-24 border-b border-[#242830]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-6 space-y-6">
              <p className="text-sm font-bold text-[#E5A033]">
                {defaultDetailingConfig.operatingHours}
              </p>

              <h1 className="text-[clamp(2rem,4.2vw,3.35rem)] font-extrabold tracking-[-0.025em] text-white leading-[1.14]">
                Koreksi baret halus dan proteksi nano ceramic dalam ruang tertutup.
              </h1>

              <p className="text-base text-[#C2C7D0] leading-relaxed">
                Mengembalikan kejernihan vernis cat mobil harian maupun koleksi Anda melalui 3-step paint correction dan lapisan coating bergaransi tertulis.
              </p>

              <div className="flex flex-col sm:flex-row gap-3.5 pt-2">
                <a
                  href="#paket"
                  className="btn-interactive min-h-[48px] px-6 py-3.5 rounded-lg bg-[#E5A033] hover:bg-[#D48F22] text-[#101214] font-extrabold text-sm inline-flex items-center justify-center"
                >
                  Cek Harga Berdasarkan Ukuran Mobil
                </a>
                <a
                  href="#booking"
                  className="btn-interactive min-h-[48px] px-6 py-3.5 rounded-lg border border-[#424957] text-white hover:bg-[#1B1F27] font-bold text-sm inline-flex items-center justify-center gap-2"
                >
                  <Calendar className="w-4 h-4" />
                  <span>Reservasi Jadwal</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative aspect-[4/3] rounded-2xl overflow-hidden border border-[#2A2F38]">
                <Image
                  src={defaultDetailingConfig.heroImage}
                  alt="Mobil hitam mengilap di dalam studio auto detailing"
                  fill
                  priority
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Car Size Pricing Selector */}
      <section id="paket" className="py-16 sm:py-24 bg-[#14171C] border-b border-[#242830]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <p className="text-sm font-bold text-[#E5A033] mb-2">Transparansi Harga Paket</p>
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-[-0.02em] text-white">
              Pilih ukuran mobil Anda untuk melihat harga pasti.
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 mb-10" role="tablist" aria-label="Pilih ukuran mobil">
            {carSizeOptions.map((size) => {
              const active = selectedSize === size.id;
              return (
                <button
                  key={size.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => {
                    setSelectedSize(size.id);
                    setFormData((prev) => ({ ...prev, carSize: size.id }));
                  }}
                  className={`min-h-[76px] p-4 rounded-xl border text-left transition-colors cursor-pointer ${
                    active
                      ? 'border-[#E5A033] bg-[#211D14] text-white'
                      : 'border-[#2A2F38] bg-[#181B20] text-[#C2C7D0] hover:border-[#4A5262]'
                  }`}
                >
                  <span className={`block text-sm font-bold ${active ? 'text-[#E5A033]' : 'text-white'}`}>
                    {size.name}
                  </span>
                  <span className="text-xs text-[#A1A7B3] block mt-1">{size.examples}</span>
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {detailingPackages.map((pkg) => (
              <article
                key={pkg.id}
                className={`rounded-2xl border p-6 sm:p-7 flex flex-col justify-between gap-6 ${
                  pkg.popular
                    ? 'border-[#E5A033] bg-[#181B20]'
                    : 'border-[#2A2F38] bg-[#181B20]'
                }`}
              >
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                    <span className="font-bold text-[#E5A033]">{pkg.warranty}</span>
                    <span className="text-[#A1A7B3] inline-flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5" />
                      {pkg.duration}
                    </span>
                  </div>

                  <div>
                    <h3 className="text-xl font-extrabold text-white">{pkg.name}</h3>
                    <p className="text-sm text-[#C2C7D0] mt-2 leading-relaxed">{pkg.description}</p>
                  </div>

                  <div className="py-4 border-y border-[#2A2F38]">
                    <span className="text-xs text-[#A1A7B3] block">
                      Harga untuk kategori {carSizeOptions.find((s) => s.id === selectedSize)?.name}:
                    </span>
                    <span className="text-2xl sm:text-3xl font-extrabold text-[#E5A033] tabular-nums">
                      {formatRupiah(pkg.basePrice[selectedSize])}
                    </span>
                  </div>

                  <ul className="space-y-2 text-sm text-[#D4D4D8]">
                    {pkg.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2.5">
                        <Check className="w-4 h-4 text-[#E5A033] shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() => handleConsultWa(pkg.name)}
                  className={`min-h-[48px] w-full rounded-lg font-extrabold text-sm transition-colors cursor-pointer ${
                    pkg.popular
                      ? 'bg-[#E5A033] hover:bg-[#D48F22] text-[#101214]'
                      : 'border border-[#424957] text-white hover:border-[#E5A033] hover:text-[#E5A033]'
                  }`}
                >
                  Booking Paket Ini via WhatsApp
                </button>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Workshop Standards */}
      <section id="fasilitas" className="py-16 sm:py-20 bg-[#101214] border-b border-[#242830]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6 space-y-6">
              <div>
                <p className="text-sm font-bold text-[#E5A033] mb-2">Standar Pengerjaan Workshop</p>
                <h2 className="text-2xl sm:text-3xl font-extrabold tracking-[-0.02em] text-white">
                  Ruang khusus bebas debu untuk hasil lapisan maksimal.
                </h2>
              </div>

              <div className="divide-y divide-[#242830] border-y border-[#242830]">
                {detailingFacilities.map((fac) => (
                  <div key={fac.title} className="py-4 space-y-1">
                    <h3 className="text-base font-bold text-white">{fac.title}</h3>
                    <p className="text-sm text-[#C2C7D0] leading-relaxed">{fac.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="relative aspect-[4/3] rounded-xl overflow-hidden border border-[#2A2F38]">
                <Image src={defaultDetailingConfig.coatingImage} alt="Proses aplikasi ceramic coating pada kap mobil" fill className="object-cover" />
              </div>
              <div className="relative aspect-[4/3] rounded-xl overflow-hidden border border-[#2A2F38]">
                <Image src={defaultDetailingConfig.interiorImage} alt="Hasil pembersihan interior kulit mobil" fill className="object-cover" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="py-16 sm:py-20 bg-[#14171C] border-b border-[#242830]">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-[-0.02em] text-white mb-8">
            Pertanyaan Seputar Ceramic Coating & Detailing
          </h2>

          <div className="space-y-3">
            {detailingFaqs.map((faq, idx) => {
              const isOpen = openFaqIndex === idx;
              return (
                <div key={faq.q} className="rounded-xl border border-[#2A2F38] bg-[#181B20] overflow-hidden">
                  <button
                    type="button"
                    onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="w-full min-h-[56px] p-5 text-left flex items-center justify-between gap-4 font-bold text-sm text-white cursor-pointer"
                  >
                    <span>{faq.q}</span>
                    {isOpen ? <ChevronUp className="w-4 h-4 text-[#E5A033] shrink-0" /> : <ChevronDown className="w-4 h-4 text-[#A1A7B3] shrink-0" />}
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-5 text-sm text-[#C2C7D0] leading-relaxed border-t border-[#242830] pt-3 panel-enter">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Booking Form */}
      <section id="booking" className="py-16 sm:py-20 bg-[#101214]">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-8 space-y-2">
            <p className="text-sm font-bold text-[#E5A033]">Reservasi Workshop</p>
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-[-0.02em] text-white">
              Amankan Slot Pengerjaan Mobil Anda
            </h2>
          </div>

          <form onSubmit={handleBookingSubmit} noValidate className="rounded-2xl border border-[#2A2F38] bg-[#181B20] p-6 sm:p-8 space-y-4">
            {formError && (
              <div role="alert" className="p-3.5 rounded-lg bg-[#2B1414] border border-[#EF4444] text-[#FECACA] text-sm flex items-start gap-2.5">
                <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
                <span>{formError}</span>
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="a-name" className="block text-xs font-bold text-[#E4E4E7] mb-1.5">
                  Nama Pemilik *
                </label>
                <input
                  id="a-name"
                  type="text"
                  required
                  placeholder="Nama lengkap Anda"
                  value={formData.ownerName}
                  onChange={(e) => setFormData({ ...formData, ownerName: e.target.value })}
                  className="w-full min-h-[44px] px-3.5 py-2.5 rounded-lg border border-[#3B4252] bg-[#101214] text-sm text-white placeholder:text-[#7F8796]"
                />
              </div>
              <div>
                <label htmlFor="a-phone" className="block text-xs font-bold text-[#E4E4E7] mb-1.5">
                  Nomor WhatsApp Aktif *
                </label>
                <input
                  id="a-phone"
                  type="tel"
                  required
                  placeholder="08xxxxxxxxxx"
                  value={formData.ownerPhone}
                  onChange={(e) => setFormData({ ...formData, ownerPhone: e.target.value })}
                  className="w-full min-h-[44px] px-3.5 py-2.5 rounded-lg border border-[#3B4252] bg-[#101214] text-sm text-white placeholder:text-[#7F8796]"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="a-car" className="block text-xs font-bold text-[#E4E4E7] mb-1.5">
                  Tipe & Warna Mobil *
                </label>
                <input
                  id="a-car"
                  type="text"
                  required
                  placeholder="Contoh: Innova Zenix Hitam 2024"
                  value={formData.carModel}
                  onChange={(e) => setFormData({ ...formData, carModel: e.target.value })}
                  className="w-full min-h-[44px] px-3.5 py-2.5 rounded-lg border border-[#3B4252] bg-[#101214] text-sm text-white placeholder:text-[#7F8796]"
                />
              </div>
              <div>
                <label htmlFor="a-pkg" className="block text-xs font-bold text-[#E4E4E7] mb-1.5">
                  Paket yang Dipilih
                </label>
                <select
                  id="a-pkg"
                  value={formData.selectedPackage}
                  onChange={(e) => setFormData({ ...formData, selectedPackage: e.target.value })}
                  className="w-full min-h-[44px] px-3.5 py-2.5 rounded-lg border border-[#3B4252] bg-[#101214] text-sm text-white"
                >
                  {detailingPackages.map((p) => (
                    <option key={p.id} value={p.name}>
                      {p.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label htmlFor="a-notes" className="block text-xs font-bold text-[#E4E4E7] mb-1.5">
                Catatan Kondisi Cat (Opsional)
              </label>
              <textarea
                id="a-notes"
                rows={3}
                placeholder="Contoh: banyak jamur kaca dan baret halus di pintu kanan..."
                value={formData.notes}
                onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-lg border border-[#3B4252] bg-[#101214] text-sm text-white placeholder:text-[#7F8796]"
              />
            </div>

            <button
              type="submit"
              className="btn-interactive min-h-[48px] w-full rounded-lg bg-[#E5A033] hover:bg-[#D48F22] text-[#101214] font-extrabold text-sm flex items-center justify-center gap-2 cursor-pointer"
            >
              <Send className="w-4 h-4" />
              <span>Kirim Permintaan Slot via WhatsApp</span>
            </button>
          </form>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#0A0B0D] text-[#A1A7B3] py-10 border-t border-[#242830] text-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <strong className="text-white text-sm block">{brandName}</strong>
            <span>Halaman pratinjau konsep website auto detailing oleh NARA Dev Studio.</span>
          </div>
          <Link href="/" className="text-[#E5A033] hover:text-white font-semibold underline underline-offset-4">
            Kembali ke NARA Dev Studio
          </Link>
        </div>
      </footer>

      {/* Mobile Sticky Bar */}
      <div className="fixed bottom-0 left-0 right-0 z-50 bg-[#14171C] border-t border-[#2A2F38] p-3 sm:hidden flex items-center justify-between gap-3">
        <div className="pl-1">
          <span className="text-[11px] text-[#A1A7B3] block">Slot Workshop</span>
          <span className="text-xs font-bold text-[#E5A033]">Cek Jadwal Kosong</span>
        </div>
        <button
          type="button"
          onClick={() => handleConsultWa()}
          className="min-h-[44px] flex-1 px-4 rounded-lg bg-[#E5A033] text-[#101214] font-extrabold text-xs flex items-center justify-center gap-2 cursor-pointer"
        >
          <MessageCircle className="w-4 h-4" />
          <span>Chat WhatsApp</span>
        </button>
      </div>
    </div>
  );
}

export default function AutoDetailingDemoPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#101214] flex items-center justify-center text-white text-sm font-medium">
          Memuat pratinjau auto detailing...
        </div>
      }
    >
      <AutoDetailingContent />
    </Suspense>
  );
}
