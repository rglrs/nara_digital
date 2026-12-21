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
  Calculator,
  ChevronDown,
  ChevronUp,
  Check,
  Send,
  Menu,
  X,
  AlertCircle,
} from 'lucide-react';
import {
  defaultDentalConfig,
  dentalTreatments,
  dentalDoctors,
  dentalFaqs,
} from '@/data/dentalClinicData';

function formatRupiah(num: number): string {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0,
  }).format(num);
}

function getInitials(name: string): string {
  const clean = name.replace(/drg\.\s*/i, '').split(',')[0].trim();
  const parts = clean.split(/\s+/);
  return ((parts[0]?.[0] || '') + (parts[1]?.[0] || '')).toUpperCase();
}

function DentalClinicContent() {
  const searchParams = useSearchParams();
  const brandParam = searchParams.get('brand');

  const brandName = useMemo(() => {
    if (!brandParam) return defaultDentalConfig.defaultBrand;
    const clean = brandParam.trim();
    if (clean.toLowerCase().includes('dental') || clean.toLowerCase().includes('gigi')) {
      return clean;
    }
    return `${clean} Dental Care`;
  }, [brandParam]);

  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [selectedTreatments, setSelectedTreatments] = useState<string[]>(['scaling']);
  const [installmentMonths, setInstallmentMonths] = useState<number>(6);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const [formData, setFormData] = useState({
    patientName: '',
    patientPhone: '',
    selectedService: 'Scaling & Pembersihan Karang Gigi',
    preferredDate: '',
    preferredShift: 'Pagi (09.00 - 13.00)',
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

  const filteredTreatments = useMemo(() => {
    if (activeCategory === 'all') return dentalTreatments;
    return dentalTreatments.filter((t) => t.category === activeCategory);
  }, [activeCategory]);

  const calculatedTotal = useMemo(() => {
    return selectedTreatments.reduce((acc, tId) => {
      const item = dentalTreatments.find((t) => t.id === tId);
      return acc + (item ? item.priceStart : 0);
    }, 0);
  }, [selectedTreatments]);

  const monthlyInstallment = calculatedTotal > 0 ? Math.round(calculatedTotal / installmentMonths) : 0;

  const toggleTreatmentSelection = (id: string) => {
    setSelectedTreatments((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleConsultWa = (treatmentName?: string) => {
    const text = treatmentName
      ? `Halo ${brandName}, saya ingin bertanya jadwal dan biaya untuk perawatan ${treatmentName}.`
      : `Halo ${brandName}, saya ingin menjadwalkan pemeriksaan gigi minggu ini.`;
    window.open(`https://wa.me/6285602743489?text=${encodeURIComponent(text)}`, '_blank', 'noopener,noreferrer');
  };

  const handleSendSimulationWa = () => {
    const names = selectedTreatments
      .map((id) => dentalTreatments.find((t) => t.id === id)?.name)
      .filter(Boolean)
      .join(', ');
    const text =
      `Halo ${brandName}, saya mencoba simulasi biaya perawatan gigi:\n` +
      `Perawatan: ${names || 'Belum dipilih'}\n` +
      `Perkiraan Mulai: ${formatRupiah(calculatedTotal)}\n` +
      `Simulasi Cicilan: ${formatRupiah(monthlyInstallment)}/bln (${installmentMonths} bulan)\n\n` +
      `Apakah bisa konsultasi jadwal dokter terlebih dahulu?`;
    window.open(`https://wa.me/6285602743489?text=${encodeURIComponent(text)}`, '_blank', 'noopener,noreferrer');
  };

  const handleBookingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.patientName.trim() || !formData.patientPhone.trim()) {
      setFormError('Mohon isi nama pasien dan nomor WhatsApp aktif Anda.');
      return;
    }
    setFormError('');

    const text =
      `Halo ${brandName}, saya ingin mendaftar jadwal periksa gigi:\n\n` +
      `Nama Pasien: ${formData.patientName}\n` +
      `No. WhatsApp: ${formData.patientPhone}\n` +
      `Layanan: ${formData.selectedService}\n` +
      `Tanggal: ${formData.preferredDate || 'Menyesuaikan jadwal dokter'}\n` +
      `Sesi: ${formData.preferredShift}\n` +
      (formData.notes ? `Keluhan: ${formData.notes}\n` : '');
    window.open(`https://wa.me/6285602743489?text=${encodeURIComponent(text)}`, '_blank', 'noopener,noreferrer');
  };

  const navItems = [
    { label: 'Layanan', href: '#layanan' },
    { label: 'Simulasi Biaya', href: '#estimator' },
    { label: 'Jadwal Dokter', href: '#dokter' },
    { label: 'Tanya Jawab', href: '#faq' },
  ];

  return (
    <div className="min-h-screen bg-[#F6FAFA] text-[#0F2A2E] font-sans antialiased pb-24 sm:pb-0">
      {/* Static Preview Banner */}
      <div className="bg-[#0F2A2E] text-[#D8ECEE] px-4 py-2.5 text-xs border-b border-[#1D464C]">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2 text-center sm:text-left">
          <span>
            Pratinjau Konsep Website untuk <strong className="text-white">{brandName}</strong> oleh{' '}
            <Link href="/" className="text-[#7EDCE2] underline underline-offset-2 hover:text-white">
              NARA Dev Studio
            </Link>
          </span>
          <a
            href={`https://wa.me/6285602743489?text=${encodeURIComponent(
              `Halo NARA Dev, saya tertarik konsultasi website klinik gigi untuk ${brandName}`
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#7EDCE2] hover:text-white font-semibold underline underline-offset-2"
          >
            Pesan Website Seperti Ini
          </a>
        </div>
      </div>

      {/* Navbar */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-[#D5E6E8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 sm:h-20 flex items-center justify-between gap-4">
          <a href="#top" className="flex items-center gap-3 min-h-[44px] min-w-0">
            <div className="w-10 h-10 rounded-lg bg-[#0F6B75] text-white flex items-center justify-center shrink-0">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <span className="font-extrabold text-base sm:text-lg text-[#0F2A2E] block leading-tight truncate">
                {brandName}
              </span>
              <span className="text-xs text-[#3E5C61] block truncate">
                Perawatan Gigi & Spesialis
              </span>
            </div>
          </a>

          <nav className="hidden lg:flex items-center gap-7 text-sm font-semibold text-[#2E4C51]" aria-label="Navigasi Klinik Gigi">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="whitespace-nowrap py-2 hover:text-[#0F6B75] transition-colors"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2 shrink-0">
            <a
              href="#reservasi"
              className="hidden sm:inline-flex items-center justify-center min-h-[44px] px-5 py-2.5 rounded-lg bg-[#0F6B75] hover:bg-[#0B535B] text-white font-bold text-xs uppercase tracking-wider transition-colors whitespace-nowrap"
            >
              Reservasi Jadwal
            </a>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-controls="dental-mobile-menu"
              aria-label={mobileMenuOpen ? 'Tutup menu' : 'Buka menu'}
              className="lg:hidden min-h-[44px] px-3.5 rounded-lg border border-[#BBD5D8] text-[#0F2A2E] text-sm font-semibold inline-flex items-center gap-2 cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
              <span>{mobileMenuOpen ? 'Tutup' : 'Menu'}</span>
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div id="dental-mobile-menu" className="lg:hidden bg-white border-t border-[#D5E6E8] px-4 pt-3 pb-6 space-y-2 panel-enter">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="min-h-[44px] px-3 rounded-lg text-sm font-semibold text-[#0F2A2E] hover:bg-[#EDF6F7] flex items-center"
              >
                {item.label}
              </a>
            ))}
            <a
              href="#reservasi"
              onClick={() => setMobileMenuOpen(false)}
              className="mt-2 min-h-[48px] w-full rounded-lg bg-[#0F6B75] text-white font-bold text-sm flex items-center justify-center"
            >
              Buat Janji Temu
            </a>
          </div>
        )}
      </header>

      {/* Hero Section */}
      <section id="top" className="py-14 sm:py-20 lg:py-24 border-b border-[#D5E6E8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-6 space-y-6">
              <p className="text-sm font-bold text-[#0F6B75]">
                {defaultDentalConfig.operatingHours}
              </p>

              <h1 className="text-[clamp(2rem,4.2vw,3.35rem)] font-extrabold tracking-[-0.025em] text-[#0F2A2E] leading-[1.14]">
                Perawatan gigi yang nyaman, steril, dan jelas rincian biayanya.
              </h1>

              <p className="text-base text-[#3E5C61] leading-relaxed">
                Dari pembersihan karang gigi rutin, tambal estetik, pemasangan behel, hingga bedah gigi bungsu. Seluruh estimasi biaya disampaikan sebelum tindakan dilakukan.
              </p>

              <div className="flex flex-col sm:flex-row gap-3.5 pt-2">
                <a
                  href="#reservasi"
                  className="btn-interactive min-h-[48px] px-6 py-3.5 rounded-lg bg-[#0F6B75] hover:bg-[#0B535B] text-white font-bold text-sm inline-flex items-center justify-center gap-2"
                >
                  <Calendar className="w-4 h-4" />
                  <span>Buat Janji Temu</span>
                </a>
                <a
                  href="#estimator"
                  className="btn-interactive min-h-[48px] px-6 py-3.5 rounded-lg border border-[#0F2A2E] text-[#0F2A2E] hover:bg-[#E7F2F3] font-bold text-sm inline-flex items-center justify-center gap-2"
                >
                  <Calculator className="w-4 h-4" />
                  <span>Hitung Estimasi Biaya</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative aspect-[4/3] rounded-2xl overflow-hidden border border-[#D5E6E8]">
                <Image
                  src={defaultDentalConfig.heroImage}
                  alt="Ruang perawatan klinik dokter gigi modern"
                  fill
                  priority
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Treatments Directory */}
      <section id="layanan" className="py-16 sm:py-24 bg-white border-b border-[#D5E6E8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div className="max-w-2xl">
              <p className="text-sm font-bold text-[#0F6B75] mb-2">Daftar Perawatan</p>
              <h2 className="text-2xl sm:text-3xl font-extrabold tracking-[-0.02em] text-[#0F2A2E]">
                Layanan perawatan gigi dan acuan tarif awal.
              </h2>
            </div>

            <div className="flex flex-wrap gap-2" role="group" aria-label="Filter kategori perawatan">
              {[
                { id: 'all', label: 'Semua' },
                { id: 'kesehatan', label: 'Kesehatan Dasar' },
                { id: 'estetik', label: 'Estetik' },
                { id: 'behel', label: 'Behel & Aligner' },
                { id: 'anak', label: 'Gigi Anak' },
              ].map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  aria-pressed={activeCategory === cat.id}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`min-h-[44px] px-4 py-2 rounded-lg text-xs font-bold border transition-colors cursor-pointer ${
                    activeCategory === cat.id
                      ? 'bg-[#0F6B75] text-white border-[#0F6B75]'
                      : 'bg-[#F6FAFA] text-[#2E4C51] border-[#D5E6E8] hover:border-[#0F6B75]'
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredTreatments.map((item) => (
              <article
                key={item.id}
                className="rounded-xl border border-[#D5E6E8] bg-[#F6FAFA] p-6 flex flex-col justify-between gap-5"
              >
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between gap-2 text-xs text-[#3E5C61]">
                    <span className="font-bold text-[#0F6B75]">{item.badge}</span>
                    <span className="inline-flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5" />
                      {item.duration}
                    </span>
                  </div>
                  <h3 className="text-lg font-bold text-[#0F2A2E]">{item.name}</h3>
                  <p className="text-sm text-[#3E5C61] leading-relaxed">{item.description}</p>
                </div>

                <div className="pt-4 border-t border-[#D5E6E8] flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <span className="text-xs text-[#3E5C61] block">Mulai dari</span>
                    <span className="text-lg font-extrabold text-[#0F2A2E] tabular-nums">
                      {formatRupiah(item.priceStart)}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleConsultWa(item.name)}
                    className="min-h-[44px] px-4 py-2 rounded-lg bg-[#0F6B75] hover:bg-[#0B535B] text-white text-xs font-bold cursor-pointer"
                  >
                    Tanya Perawatan Ini
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Treatment Cost Estimator */}
      <section id="estimator" className="py-16 sm:py-24 bg-[#F6FAFA] border-b border-[#D5E6E8]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <p className="text-sm font-bold text-[#0F6B75] mb-2">Simulasi Biaya</p>
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-[-0.02em] text-[#0F2A2E]">
              Pilih beberapa perawatan untuk cek estimasi total.
            </h2>
          </div>

          <div className="bg-white rounded-2xl border border-[#C6DCE0] p-6 sm:p-8 space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {dentalTreatments.slice(0, 6).map((item) => {
                const checked = selectedTreatments.includes(item.id);
                return (
                  <label
                    key={item.id}
                    className={`min-h-[56px] p-4 rounded-xl border flex items-center justify-between gap-3 cursor-pointer transition-colors ${
                      checked
                        ? 'border-[#0F6B75] bg-[#EDF7F8]'
                        : 'border-[#D5E6E8] hover:border-[#0F6B75]'
                    }`}
                  >
                    <span className="flex items-center gap-3 min-w-0">
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={() => toggleTreatmentSelection(item.id)}
                        className="w-4 h-4 accent-[#0F6B75] shrink-0"
                      />
                      <span className="text-sm font-bold text-[#0F2A2E] truncate">{item.name}</span>
                    </span>
                    <span className="text-xs font-bold text-[#0F6B75] tabular-nums shrink-0">
                      {formatRupiah(item.priceStart)}
                    </span>
                  </label>
                );
              })}
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <span className="text-xs font-bold text-[#3E5C61]">Simulasi Cicilan (Jika Behel/Estetik):</span>
              {[3, 6, 12].map((m) => (
                <button
                  key={m}
                  type="button"
                  onClick={() => setInstallmentMonths(m)}
                  className={`min-h-[40px] px-4 py-1.5 rounded-lg text-xs font-bold border cursor-pointer ${
                    installmentMonths === m
                      ? 'bg-[#0F2A2E] text-white border-[#0F2A2E]'
                      : 'bg-white text-[#0F2A2E] border-[#C6DCE0]'
                  }`}
                >
                  {m} Bulan
                </button>
              ))}
            </div>

            <div className="rounded-xl bg-[#0F2A2E] text-white p-6 flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div>
                <span className="text-xs font-semibold text-[#7EDCE2] block">
                  Perkiraan Total ({selectedTreatments.length} perawatan dipilih):
                </span>
                <div className="text-2xl sm:text-3xl font-extrabold tabular-nums mt-1">
                  {formatRupiah(calculatedTotal)}
                </div>
                {calculatedTotal > 0 && (
                  <p className="text-xs text-[#D8ECEE] mt-1">
                    Atau sekitar {formatRupiah(monthlyInstallment)} / bulan untuk {installmentMonths}x pembayaran.
                  </p>
                )}
              </div>
              <button
                type="button"
                disabled={selectedTreatments.length === 0}
                onClick={handleSendSimulationWa}
                className="btn-interactive min-h-[48px] px-6 py-3 rounded-lg bg-[#0F6B75] hover:bg-[#13838F] text-white font-bold text-sm inline-flex items-center justify-center gap-2 disabled:opacity-50 cursor-pointer shrink-0"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Tanyakan Estimasi Ini</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Doctors Schedule (Clean initials, no emoji avatars) */}
      <section id="dokter" className="py-16 sm:py-20 bg-white border-b border-[#D5E6E8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <p className="text-sm font-bold text-[#0F6B75] mb-2">Contoh Struktur Jadwal Praktik</p>
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-[-0.02em] text-[#0F2A2E]">
              Jadwal dokter spesialis yang mudah dicek pasien.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {dentalDoctors.map((doc) => (
              <div key={doc.id} className="rounded-xl border border-[#D5E6E8] bg-[#F6FAFA] p-6 flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-[#0F6B75] text-white font-extrabold text-sm flex items-center justify-center shrink-0">
                  {getInitials(doc.name)}
                </div>
                <div className="space-y-2 min-w-0">
                  <div>
                    <h3 className="text-base font-bold text-[#0F2A2E]">{doc.name}</h3>
                    <p className="text-xs font-semibold text-[#0F6B75]">{doc.title}</p>
                  </div>
                  <ul className="text-xs text-[#3E5C61] space-y-1">
                    {doc.schedule.map((sch) => (
                      <li key={sch.days}>
                        <strong className="text-[#0F2A2E]">{sch.days}:</strong> {sch.hours}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Relevant Product FAQ */}
      <section id="faq" className="py-16 sm:py-20 bg-[#F6FAFA] border-b border-[#D5E6E8]">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-[-0.02em] text-[#0F2A2E] mb-8">
            Pertanyaan yang Sering Ditanyakan Pasien
          </h2>

          <div className="space-y-3">
            {dentalFaqs.map((faq, idx) => {
              const isOpen = openFaqIndex === idx;
              return (
                <div key={faq.q} className="rounded-xl border border-[#D5E6E8] bg-white overflow-hidden">
                  <button
                    type="button"
                    onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="w-full min-h-[56px] p-5 text-left flex items-center justify-between gap-4 font-bold text-sm text-[#0F2A2E] cursor-pointer"
                  >
                    <span>{faq.q}</span>
                    {isOpen ? <ChevronUp className="w-4 h-4 text-[#0F6B75] shrink-0" /> : <ChevronDown className="w-4 h-4 text-[#3E5C61] shrink-0" />}
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-5 text-sm text-[#3E5C61] leading-relaxed border-t border-[#EDF5F6] pt-3 panel-enter">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Appointment Form */}
      <section id="reservasi" className="py-16 sm:py-20 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-8 space-y-2">
            <p className="text-sm font-bold text-[#0F6B75]">Pendaftaran Online</p>
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-[-0.02em] text-[#0F2A2E]">
              Reservasi Jadwal Periksa Tanpa Antre
            </h2>
          </div>

          <form onSubmit={handleBookingSubmit} noValidate className="rounded-2xl border border-[#D5E6E8] bg-[#F6FAFA] p-6 sm:p-8 space-y-4">
            {formError && (
              <div role="alert" className="p-3.5 rounded-lg bg-[#FEF2F2] border border-[#DC2626] text-[#991B1B] text-sm flex items-start gap-2.5">
                <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
                <span>{formError}</span>
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="d-name" className="block text-xs font-bold text-[#0F2A2E] mb-1.5">
                  Nama Pasien *
                </label>
                <input
                  id="d-name"
                  type="text"
                  required
                  placeholder="Nama lengkap pasien"
                  value={formData.patientName}
                  onChange={(e) => setFormData({ ...formData, patientName: e.target.value })}
                  className="w-full min-h-[44px] px-3.5 py-2.5 rounded-lg border border-[#A5C6CB] bg-white text-sm text-[#0F2A2E]"
                />
              </div>
              <div>
                <label htmlFor="d-phone" className="block text-xs font-bold text-[#0F2A2E] mb-1.5">
                  Nomor WhatsApp Aktif *
                </label>
                <input
                  id="d-phone"
                  type="tel"
                  required
                  placeholder="08xxxxxxxxxx"
                  value={formData.patientPhone}
                  onChange={(e) => setFormData({ ...formData, patientPhone: e.target.value })}
                  className="w-full min-h-[44px] px-3.5 py-2.5 rounded-lg border border-[#A5C6CB] bg-white text-sm text-[#0F2A2E]"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="d-service" className="block text-xs font-bold text-[#0F2A2E] mb-1.5">
                  Jenis Perawatan
                </label>
                <select
                  id="d-service"
                  value={formData.selectedService}
                  onChange={(e) => setFormData({ ...formData, selectedService: e.target.value })}
                  className="w-full min-h-[44px] px-3.5 py-2.5 rounded-lg border border-[#A5C6CB] bg-white text-sm text-[#0F2A2E]"
                >
                  {dentalTreatments.map((t) => (
                    <option key={t.id} value={t.name}>
                      {t.name}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label htmlFor="d-date" className="block text-xs font-bold text-[#0F2A2E] mb-1.5">
                  Rencana Tanggal Kunjungan
                </label>
                <input
                  id="d-date"
                  type="date"
                  value={formData.preferredDate}
                  onChange={(e) => setFormData({ ...formData, preferredDate: e.target.value })}
                  className="w-full min-h-[44px] px-3.5 py-2.5 rounded-lg border border-[#A5C6CB] bg-white text-sm text-[#0F2A2E]"
                />
              </div>
            </div>

            <div>
              <label htmlFor="d-notes" className="block text-xs font-bold text-[#0F2A2E] mb-1.5">
                Keluhan Singkat (Opsional)
              </label>
              <textarea
                id="d-notes"
                rows={3}
                placeholder="Contoh: gigi geraham belakang ngilu saat minum dingin..."
                value={formData.notes}
                onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-lg border border-[#A5C6CB] bg-white text-sm text-[#0F2A2E]"
              />
            </div>

            <button
              type="submit"
              className="btn-interactive min-h-[48px] w-full rounded-lg bg-[#0F6B75] hover:bg-[#0B535B] text-white font-bold text-sm flex items-center justify-center gap-2 cursor-pointer"
            >
              <Send className="w-4 h-4" />
              <span>Kirim Pendaftaran via WhatsApp</span>
            </button>
          </form>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#0F2A2E] text-[#D8ECEE] py-10 text-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <strong className="text-white text-sm block">{brandName}</strong>
            <span>Halaman pratinjau konsep website klinik gigi oleh NARA Dev Studio.</span>
          </div>
          <Link href="/" className="text-[#7EDCE2] hover:text-white font-semibold underline underline-offset-4">
            Kembali ke NARA Dev Studio
          </Link>
        </div>
      </footer>

      {/* Mobile Sticky Bar */}
      <div className="fixed bottom-0 left-0 right-0 z-50 bg-[#0F2A2E] border-t border-[#1D464C] p-3 sm:hidden flex items-center justify-between gap-3">
        <div className="pl-1">
          <span className="text-[11px] text-[#D8ECEE] block">Reservasi Pasien</span>
          <span className="text-xs font-bold text-[#7EDCE2]">Tanpa Antre</span>
        </div>
        <button
          type="button"
          onClick={() => handleConsultWa()}
          className="min-h-[44px] flex-1 px-4 rounded-lg bg-[#0F6B75] text-white font-bold text-xs flex items-center justify-center gap-2 cursor-pointer"
        >
          <MessageCircle className="w-4 h-4" />
          <span>Chat WhatsApp</span>
        </button>
      </div>
    </div>
  );
}

export default function DentalClinicDemoPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#F6FAFA] flex items-center justify-center text-[#0F2A2E] text-sm font-medium">
          Memuat pratinjau klinik gigi...
        </div>
      }
    >
      <DentalClinicContent />
    </Suspense>
  );
}
