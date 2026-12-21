'use client';

import React, { useState, useMemo, useEffect, Suspense } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import {
  Calendar,
  MessageCircle,
  Check,
  ChevronDown,
  ChevronUp,
  Send,
  Menu,
  X,
  AlertCircle,
  Utensils,
} from 'lucide-react';
import {
  defaultCateringConfig,
  weddingPackages,
  stallHighlights,
  WeddingPackage,
} from '@/data/weddingCateringData';

function formatRupiah(num: number): string {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0,
  }).format(num);
}

function WeddingCateringContent() {
  const searchParams = useSearchParams();
  const brandParam = searchParams.get('brand');

  const brandName = useMemo(() => {
    if (!brandParam) return defaultCateringConfig.defaultBrand;
    const clean = brandParam.trim();
    if (clean.toLowerCase().includes('catering') || clean.toLowerCase().includes('katering')) {
      return clean;
    }
    return `${clean} Wedding & Catering`;
  }, [brandParam]);

  const [selectedPackage, setSelectedPackage] = useState<WeddingPackage>(weddingPackages[1]);
  const [expandedPackageId, setExpandedPackageId] = useState<string | null>('paket-gold');
  const [guestCount, setGuestCount] = useState<number>(600);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const [formData, setFormData] = useState({
    coupleName: '',
    phone: '',
    weddingDate: '',
    venue: '',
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

  // Practical wedding catering portion recommendation
  const recommendedBuffet = Math.round(guestCount * 0.7);
  const recommendedStalls = Math.round(guestCount * 2.2);
  const estimatedCost = recommendedBuffet * selectedPackage.pricePerPorsi + recommendedStalls * 18000;

  const handleConsultWa = (pkgName?: string) => {
    const text = pkgName
      ? `Halo ${brandName}, saya ingin bertanya rincian ${pkgName} dan jadwal food tasting.`
      : `Halo ${brandName}, saya berencana menggelar acara pernikahan dan ingin berkonsultasi mengenai paket katering.`;
    window.open(`https://wa.me/6285602743489?text=${encodeURIComponent(text)}`, '_blank', 'noopener,noreferrer');
  };

  const handleSendSimulation = () => {
    const text =
      `Halo ${brandName}, saya mencoba simulasi porsi di website:\n\n` +
      `Perkiraan Tamu: ${guestCount} orang\n` +
      `Rekomendasi Prasmanan: ${recommendedBuffet} porsi\n` +
      `Rekomendasi Gubukan: ${recommendedStalls} porsi\n` +
      `Acuan Paket: ${selectedPackage.name}\n` +
      `Estimasi Awal: ${formatRupiah(estimatedCost)}\n\n` +
      `Boleh minta daftar menu lengkap dan jadwal food tasting?`;
    window.open(`https://wa.me/6285602743489?text=${encodeURIComponent(text)}`, '_blank', 'noopener,noreferrer');
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.coupleName.trim() || !formData.phone.trim()) {
      setFormError('Mohon isi nama calon pengantin dan nomor WhatsApp aktif Anda.');
      return;
    }
    setFormError('');

    const text =
      `Halo ${brandName}, saya ingin menjadwalkan food tasting:\n\n` +
      `Nama: ${formData.coupleName}\n` +
      `No. WhatsApp: ${formData.phone}\n` +
      `Rencana Tanggal Acara: ${formData.weddingDate || 'Belum ditentukan'}\n` +
      `Lokasi / Gedung: ${formData.venue || 'Belum ditentukan'}\n` +
      `Paket Diminati: ${selectedPackage.name}\n` +
      (formData.notes ? `Catatan: ${formData.notes}\n` : '');
    window.open(`https://wa.me/6285602743489?text=${encodeURIComponent(text)}`, '_blank', 'noopener,noreferrer');
  };

  const navItems = [
    { label: 'Paket Katering', href: '#paket' },
    { label: 'Menu Gubukan', href: '#gubukan' },
    { label: 'Simulasi Porsi', href: '#simulasi' },
    { label: 'Food Tasting', href: '#tasting' },
  ];

  return (
    <div className="min-h-screen bg-[#FBF9F5] text-[#231D19] font-sans antialiased pb-24 sm:pb-0">
      {/* Static Preview Banner */}
      <div className="bg-[#1E3A2F] text-[#E6EFEA] px-4 py-2.5 text-xs border-b border-[#2C5243]">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2 text-center sm:text-left">
          <span>
            Pratinjau Konsep Website untuk <strong className="text-white">{brandName}</strong> oleh{' '}
            <Link href="/" className="text-[#F5D08A] underline underline-offset-2 hover:text-white">
              NARA Dev Studio
            </Link>
          </span>
          <a
            href={`https://wa.me/6285602743489?text=${encodeURIComponent(
              `Halo NARA Dev, saya tertarik konsultasi website katering untuk ${brandName}`
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#F5D08A] hover:text-white font-semibold underline underline-offset-2"
          >
            Pesan Website Seperti Ini
          </a>
        </div>
      </div>

      {/* Navbar */}
      <header className="sticky top-0 z-40 bg-[#FBF9F5]/95 backdrop-blur-md border-b border-[#E5DDD0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 sm:h-20 flex items-center justify-between gap-4">
          <a href="#top" className="flex items-center gap-3 min-h-[44px] min-w-0">
            <div className="w-10 h-10 rounded-lg bg-[#1E3A2F] text-[#F5D08A] flex items-center justify-center shrink-0">
              <Utensils className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <span className="font-extrabold text-base sm:text-lg text-[#231D19] block leading-tight truncate">
                {brandName}
              </span>
              <span className="text-xs text-[#574D45] block truncate">
                Katering Pernikahan & Acara
              </span>
            </div>
          </a>

          <nav className="hidden lg:flex items-center gap-7 text-sm font-semibold text-[#4A4038]" aria-label="Navigasi Katering">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="whitespace-nowrap py-2 hover:text-[#1E3A2F] transition-colors"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2 shrink-0">
            <a
              href="#tasting"
              className="hidden sm:inline-flex items-center justify-center min-h-[44px] px-5 py-2.5 rounded-lg bg-[#1E3A2F] hover:bg-[#162C23] text-white font-bold text-xs uppercase tracking-wider transition-colors whitespace-nowrap"
            >
              Jadwalkan Food Tasting
            </a>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-controls="catering-mobile-menu"
              aria-label={mobileMenuOpen ? 'Tutup menu' : 'Buka menu'}
              className="lg:hidden min-h-[44px] px-3.5 rounded-lg border border-[#D4C7B5] text-[#231D19] text-sm font-semibold inline-flex items-center gap-2 cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
              <span>{mobileMenuOpen ? 'Tutup' : 'Menu'}</span>
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div id="catering-mobile-menu" className="lg:hidden bg-[#FBF9F5] border-t border-[#E5DDD0] px-4 pt-3 pb-6 space-y-2 panel-enter">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="min-h-[44px] px-3 rounded-lg text-sm font-semibold text-[#231D19] hover:bg-[#F2ECE1] flex items-center"
              >
                {item.label}
              </a>
            ))}
            <a
              href="#tasting"
              onClick={() => setMobileMenuOpen(false)}
              className="mt-2 min-h-[48px] w-full rounded-lg bg-[#1E3A2F] text-white font-bold text-sm flex items-center justify-center"
            >
              Jadwalkan Food Tasting
            </a>
          </div>
        )}
      </header>

      {/* Hero Section */}
      <section id="top" className="py-14 sm:py-20 lg:py-24 border-b border-[#E5DDD0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-6 space-y-6">
              <p className="text-sm font-bold text-[#825115]">
                {defaultCateringConfig.areaCoverage}
              </p>

              <h1 className="text-[clamp(2rem,4.2vw,3.4rem)] font-extrabold tracking-[-0.025em] text-[#231D19] leading-[1.14]">
                Sajian prasmanan dan gubukan yang rapi untuk hari pernikahan Anda.
              </h1>

              <p className="text-base text-[#574D45] leading-relaxed">
                Rincian porsi jelas, penataan meja higienis, dan tim pramusaji terlatih agar keluarga inti dapat fokus menikmati acara tanpa khawatir makanan kurang.
              </p>

              <div className="flex flex-col sm:flex-row gap-3.5 pt-2">
                <a
                  href="#simulasi"
                  className="btn-interactive min-h-[48px] px-6 py-3.5 rounded-lg bg-[#1E3A2F] hover:bg-[#162C23] text-white font-bold text-sm inline-flex items-center justify-center"
                >
                  Hitung Kebutuhan Porsi Tamu
                </a>
                <a
                  href="#tasting"
                  className="btn-interactive min-h-[48px] px-6 py-3.5 rounded-lg border border-[#231D19] text-[#231D19] hover:bg-[#F2ECE1] font-bold text-sm inline-flex items-center justify-center"
                >
                  Booking Jadwal Food Tasting
                </a>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative aspect-[4/3] rounded-2xl overflow-hidden border border-[#E5DDD0]">
                <Image
                  src={defaultCateringConfig.heroImage}
                  alt="Penataan meja prasmanan katering pernikahan"
                  fill
                  priority
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Packages Section */}
      <section id="paket" className="py-16 sm:py-24 bg-white border-b border-[#E5DDD0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <p className="text-sm font-bold text-[#825115] mb-2">Pilihan Paket Resepsi</p>
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-[-0.02em] text-[#231D19]">
              Transparansi porsi prasmanan dan stall gubukan.
            </h2>
            <p className="text-sm text-[#574D45] mt-2">
              Klik rincian menu pada setiap paket untuk melihat daftar hidangan yang tersedia.
            </p>
          </div>

          <div className="space-y-6">
            {weddingPackages.map((pkg) => {
              const isExpanded = expandedPackageId === pkg.id;
              return (
                <article
                  key={pkg.id}
                  className={`rounded-2xl border p-6 sm:p-8 transition-colors ${
                    pkg.popular
                      ? 'border-[#1E3A2F] bg-[#FBF9F5]'
                      : 'border-[#E5DDD0] bg-white'
                  }`}
                >
                  <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
                    <div className="space-y-2 max-w-2xl">
                      <div className="flex flex-wrap items-center gap-3">
                        <h3 className="text-xl sm:text-2xl font-extrabold text-[#231D19]">
                          {pkg.name}
                        </h3>
                        {pkg.popular && (
                          <span className="px-2.5 py-1 rounded-md text-xs font-bold bg-[#1E3A2F] text-white">
                            Rekomendasi Ballroom
                          </span>
                        )}
                      </div>
                      <p className="text-sm text-[#574D45] leading-relaxed">{pkg.description}</p>
                      <div className="flex flex-wrap gap-4 pt-1 text-xs font-semibold text-[#231D19]">
                        <span>Prasmanan: {pkg.porsiPrasmanan} porsi</span>
                        <span>Gubukan: {pkg.totalGubukanPorsi} porsi ({pkg.jumlahStall} stall)</span>
                      </div>
                    </div>

                    <div className="flex flex-col sm:flex-row lg:flex-col items-start sm:items-center lg:items-end gap-3 shrink-0">
                      <div className="text-left lg:text-right">
                        <span className="text-xs text-[#574D45] block">Estimasi paket mulai</span>
                        <span className="text-2xl font-extrabold text-[#1E3A2F] tabular-nums">
                          {formatRupiah(pkg.price)}
                        </span>
                      </div>
                      <div className="flex flex-wrap gap-2.5">
                        <button
                          type="button"
                          onClick={() => setExpandedPackageId(isExpanded ? null : pkg.id)}
                          aria-expanded={isExpanded}
                          className="min-h-[44px] px-4 py-2 rounded-lg border border-[#D4C7B5] bg-white text-[#231D19] text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
                        >
                          <span>{isExpanded ? 'Tutup Menu' : 'Lihat Daftar Menu'}</span>
                          {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                        </button>
                        <button
                          type="button"
                          onClick={() => handleConsultWa(pkg.name)}
                          className="min-h-[44px] px-4 py-2 rounded-lg bg-[#1E3A2F] hover:bg-[#162C23] text-white text-xs font-bold cursor-pointer"
                        >
                          Tanya Paket Ini
                        </button>
                      </div>
                    </div>
                  </div>

                  {isExpanded && (
                    <div className="mt-6 pt-6 border-t border-[#E5DDD0] grid grid-cols-1 md:grid-cols-2 gap-6 text-sm panel-enter">
                      <div>
                        <h4 className="font-bold text-[#231D19] mb-2.5">Fasilitas & Layanan Termasuk</h4>
                        <ul className="space-y-1.5 text-[#574D45] text-xs sm:text-sm">
                          {pkg.features.map((f) => (
                            <li key={f} className="flex items-start gap-2">
                              <Check className="w-4 h-4 text-[#1E3A2F] shrink-0 mt-0.5" />
                              <span>{f}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <h4 className="font-bold text-[#231D19] mb-2.5">Pilihan Menu Gubukan</h4>
                        <ul className="space-y-1.5 text-[#574D45] text-xs sm:text-sm">
                          {pkg.pilihanStall.map((s) => (
                            <li key={s} className="flex items-start gap-2">
                              <Check className="w-4 h-4 text-[#825115] shrink-0 mt-0.5" />
                              <span>{s}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Stall Highlights */}
      <section id="gubukan" className="py-16 sm:py-20 bg-[#FBF9F5] border-b border-[#E5DDD0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <p className="text-sm font-bold text-[#825115] mb-2">Stall Unggulan</p>
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-[-0.02em] text-[#231D19]">
              Pilihan gubukan yang paling dicari tamu resepsi.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {stallHighlights.map((stall) => (
              <article key={stall.id} className="rounded-xl border border-[#E5DDD0] bg-white overflow-hidden">
                <div className="relative aspect-[4/3]">
                  <Image src={stall.image} alt={stall.name} fill className="object-cover" />
                </div>
                <div className="p-5 space-y-2">
                  <div className="text-xs font-bold text-[#825115]">{stall.tag}</div>
                  <h3 className="text-lg font-bold text-[#231D19]">{stall.name}</h3>
                  <p className="text-sm text-[#574D45] leading-relaxed">{stall.description}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Guest Portion Simulator */}
      <section id="simulasi" className="py-16 sm:py-24 bg-white border-b border-[#E5DDD0]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-8">
            <p className="text-sm font-bold text-[#825115] mb-2">Kalkulator Porsi Acara</p>
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-[-0.02em] text-[#231D19]">
              Simulasi kebutuhan porsi sesuai jumlah tamu Anda.
            </h2>
          </div>

          <div className="rounded-2xl border border-[#D4C7B5] bg-[#FBF9F5] p-6 sm:p-8 space-y-6">
            <div>
              <div className="flex items-center justify-between mb-2">
                <label htmlFor="guest-slider" className="text-sm font-bold text-[#231D19]">
                  Perkiraan Total Tamu Hadir
                </label>
                <span className="text-2xl font-extrabold text-[#1E3A2F] tabular-nums">
                  {guestCount} Orang
                </span>
              </div>
              <input
                id="guest-slider"
                type="range"
                min="200"
                max="1500"
                step="50"
                value={guestCount}
                onChange={(e) => setGuestCount(parseInt(e.target.value, 10))}
                className="w-full h-2.5 bg-[#D4C7B5] rounded-lg cursor-pointer accent-[#1E3A2F]"
              />
              <div className="flex justify-between text-xs text-[#574D45] mt-2">
                <span>200 Tamu</span>
                <span>800 Tamu</span>
                <span>1.500 Tamu</span>
              </div>
            </div>

            <div>
              <span className="block text-xs font-bold text-[#574D45] mb-2.5">
                Acuan Kelas Menu
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {weddingPackages.map((pkg) => (
                  <button
                    key={pkg.id}
                    type="button"
                    onClick={() => setSelectedPackage(pkg)}
                    className={`min-h-[48px] px-4 py-3 rounded-lg border text-left text-sm font-bold transition-colors cursor-pointer ${
                      selectedPackage.id === pkg.id
                        ? 'border-[#1E3A2F] bg-[#1E3A2F] text-white'
                        : 'border-[#D4C7B5] bg-white text-[#231D19] hover:border-[#1E3A2F]'
                    }`}
                  >
                    {pkg.name}
                  </button>
                ))}
              </div>
            </div>

            <div className="rounded-xl bg-[#1E3A2F] text-white p-6 flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div className="space-y-1.5">
                <div className="text-xs font-semibold text-[#F5D08A]">
                  Rekomendasi Porsi Aman: {recommendedBuffet} Prasmanan + {recommendedStalls} Gubukan
                </div>
                <div className="text-2xl sm:text-3xl font-extrabold tabular-nums">
                  {formatRupiah(estimatedCost)}
                </div>
                <p className="text-xs text-[#D5E3DC]">
                  Simulasi awal untuk memudahkan perencanaan anggaran resepsi Anda.
                </p>
              </div>
              <button
                type="button"
                onClick={handleSendSimulation}
                className="btn-interactive min-h-[48px] px-5 py-3 rounded-lg bg-[#F5D08A] hover:bg-[#E7BD6D] text-[#1E3A2F] font-extrabold text-sm inline-flex items-center justify-center gap-2 shrink-0 cursor-pointer"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Konsultasi Simulasi Ini</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Food Tasting Form */}
      <section id="tasting" className="py-16 sm:py-20 bg-[#FBF9F5]">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-8 space-y-2">
            <p className="text-sm font-bold text-[#825115]">Uji Cita Rasa</p>
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-[-0.02em] text-[#231D19]">
              Jadwalkan Sesi Food Tasting Bersama Keluarga
            </h2>
          </div>

          <form onSubmit={handleFormSubmit} noValidate className="bg-white rounded-2xl border border-[#E5DDD0] p-6 sm:p-8 space-y-4">
            {formError && (
              <div role="alert" className="p-3.5 rounded-lg bg-[#FEF2F2] border border-[#DC2626] text-[#991B1B] text-sm flex items-start gap-2.5">
                <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
                <span>{formError}</span>
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="w-name" className="block text-xs font-bold text-[#231D19] mb-1.5">
                  Nama Calon Pengantin *
                </label>
                <input
                  id="w-name"
                  type="text"
                  required
                  placeholder="Nama Anda dan pasangan"
                  value={formData.coupleName}
                  onChange={(e) => setFormData({ ...formData, coupleName: e.target.value })}
                  className="w-full min-h-[44px] px-3.5 py-2.5 rounded-lg border border-[#C4B5A0] text-sm text-[#231D19]"
                />
              </div>
              <div>
                <label htmlFor="w-phone" className="block text-xs font-bold text-[#231D19] mb-1.5">
                  Nomor WhatsApp Aktif *
                </label>
                <input
                  id="w-phone"
                  type="tel"
                  required
                  placeholder="08xxxxxxxxxx"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="w-full min-h-[44px] px-3.5 py-2.5 rounded-lg border border-[#C4B5A0] text-sm text-[#231D19]"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="w-date" className="block text-xs font-bold text-[#231D19] mb-1.5">
                  Rencana Tanggal Acara
                </label>
                <input
                  id="w-date"
                  type="date"
                  value={formData.weddingDate}
                  onChange={(e) => setFormData({ ...formData, weddingDate: e.target.value })}
                  className="w-full min-h-[44px] px-3.5 py-2.5 rounded-lg border border-[#C4B5A0] text-sm text-[#231D19]"
                />
              </div>
              <div>
                <label htmlFor="w-venue" className="block text-xs font-bold text-[#231D19] mb-1.5">
                  Rencana Gedung / Lokasi
                </label>
                <input
                  id="w-venue"
                  type="text"
                  placeholder="Nama gedung atau area acara"
                  value={formData.venue}
                  onChange={(e) => setFormData({ ...formData, venue: e.target.value })}
                  className="w-full min-h-[44px] px-3.5 py-2.5 rounded-lg border border-[#C4B5A0] text-sm text-[#231D19]"
                />
              </div>
            </div>

            <div>
              <label htmlFor="w-notes" className="block text-xs font-bold text-[#231D19] mb-1.5">
                Catatan Menu / Permintaan Khusus (Opsional)
              </label>
              <textarea
                id="w-notes"
                rows={3}
                placeholder="Contoh: ingin mencoba Zuppa Soup dan menu tradisional..."
                value={formData.notes}
                onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-lg border border-[#C4B5A0] text-sm text-[#231D19]"
              />
            </div>

            <button
              type="submit"
              className="btn-interactive min-h-[48px] w-full rounded-lg bg-[#1E3A2F] hover:bg-[#162C23] text-white font-bold text-sm flex items-center justify-center gap-2 cursor-pointer"
            >
              <Send className="w-4 h-4" />
              <span>Kirim Permintaan Food Tasting via WhatsApp</span>
            </button>
          </form>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#1E3A2F] text-[#D5E3DC] py-10 text-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <strong className="text-white text-sm block">{brandName}</strong>
            <span>Halaman pratinjau konsep website katering pernikahan oleh NARA Dev Studio.</span>
          </div>
          <Link href="/" className="text-[#F5D08A] hover:text-white font-semibold underline underline-offset-4">
            Kembali ke NARA Dev Studio
          </Link>
        </div>
      </footer>

      {/* Mobile Sticky Bar */}
      <div className="fixed bottom-0 left-0 right-0 z-50 bg-[#1E3A2F] border-t border-[#2C5243] p-3 sm:hidden flex items-center justify-between gap-3">
        <div className="pl-1">
          <span className="text-[11px] text-[#D5E3DC] block">Sesi Food Tasting</span>
          <span className="text-xs font-bold text-[#F5D08A]">Jadwalkan Gratis</span>
        </div>
        <button
          type="button"
          onClick={() => handleConsultWa()}
          className="min-h-[44px] flex-1 px-4 rounded-lg bg-[#F5D08A] text-[#1E3A2F] font-extrabold text-xs flex items-center justify-center gap-2 cursor-pointer"
        >
          <MessageCircle className="w-4 h-4" />
          <span>Chat WhatsApp</span>
        </button>
      </div>
    </div>
  );
}

export default function WeddingCateringDemoPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#FBF9F5] flex items-center justify-center text-[#231D19] text-sm font-medium">
          Memuat pratinjau katering...
        </div>
      }
    >
      <WeddingCateringContent />
    </Suspense>
  );
}
