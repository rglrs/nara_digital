'use client';

import React, { useState, useMemo, useEffect, Suspense } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import {
  Calendar,
  MessageCircle,
  MapPin,
  ShieldCheck,
  Calculator,
  Check,
  Send,
  Ruler,
  Hammer,
  FileText,
  Home,
  Compass,
  Menu,
  X,
  AlertCircle,
} from 'lucide-react';

function formatRupiah(num: number): string {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0,
  }).format(num);
}

const sampleScopes = [
  {
    title: 'Pembangunan Rumah 2 Lantai Modern',
    category: 'Bangun Baru',
    specs: 'Estimasi Luas 180 m² | Struktur Beton Bertulang SNI',
    image: '/images/demo/interior-living.jpg',
    duration: 'Contoh Ruang Lingkup',
    desc: 'Pekerjaan dari awal mencakup galian fondasi, struktur tahan gempa, dinding bata ringan, hingga finishing lantai granit dan sanitair.',
  },
  {
    title: 'Renovasi Total & Penambahan Lantai 2',
    category: 'Renovasi',
    specs: 'Estimasi Area 110 m² | Dak Beton Bondek & Baja Ringan',
    image: '/images/demo/interior-kitchen.jpg',
    duration: 'Contoh Ruang Lingkup',
    desc: 'Penguatan struktur fondasi cakar ayam bawah, pengecoran dak lantai dua, penambahan kamar, ruang keluarga, dan bukaan sirkulasi udara.',
  },
  {
    title: 'Custom Kitchen Set & Interior Residensial',
    category: 'Interior',
    specs: 'Multiplek Meranti 18mm | HPL Doff | Table Top Granit',
    image: '/images/demo/interior-bedroom.jpg',
    duration: 'Contoh Ruang Lingkup',
    desc: 'Fabrikasi custom furniture di workshop sendiri dengan engsel slow-motion, jalur kabel tersembunyi, dan pencahayaan hangat.',
  },
];

function ContractorShowcaseContent() {
  const searchParams = useSearchParams();
  const brandParam = searchParams.get('brand');

  const brandName = useMemo(() => {
    if (!brandParam) return 'Karya Bangun Kontraktor';
    const clean = brandParam.trim();
    if (
      clean.toLowerCase().includes('kontraktor') ||
      clean.toLowerCase().includes('bangun') ||
      clean.toLowerCase().includes('interior')
    ) {
      return clean;
    }
    return `${clean} Kontraktor`;
  }, [brandParam]);

  const [estimateMode, setEstimateMode] = useState<'bangun' | 'renovasi' | 'interior'>('bangun');
  const [luasBangunan, setLuasBangunan] = useState<number>(120);
  const [kualitasMaterial, setKualitasMaterial] = useState<'standar' | 'medium' | 'premium'>('medium');
  const [jumlahLantai, setJumlahLantai] = useState<number>(2);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    location: '',
    serviceType: 'Pembangunan Rumah Baru dari Nol',
    estimatedBudget: 'Rp 150 Juta - Rp 350 Juta',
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

  const calculationResult = useMemo(() => {
    if (estimateMode === 'bangun') {
      let hargaPerM2 = 3800000;
      if (kualitasMaterial === 'medium') hargaPerM2 = 4600000;
      if (kualitasMaterial === 'premium') hargaPerM2 = 5800000;
      const faktorLantai = jumlahLantai === 2 ? 1.05 : 1.0;
      const total = Math.round(luasBangunan * hargaPerM2 * faktorLantai);
      return {
        hargaPerM2: Math.round(hargaPerM2 * faktorLantai),
        totalMin: Math.round(total * 0.95),
        totalMax: Math.round(total * 1.08),
        unitLabel: 'per m² luas lantai',
      };
    }

    if (estimateMode === 'renovasi') {
      let hargaPerM2 = 2400000;
      if (kualitasMaterial === 'medium') hargaPerM2 = 3200000;
      if (kualitasMaterial === 'premium') hargaPerM2 = 4200000;
      const total = luasBangunan * hargaPerM2;
      return {
        hargaPerM2,
        totalMin: Math.round(total * 0.9),
        totalMax: Math.round(total * 1.15),
        unitLabel: 'per m² area renovasi',
      };
    }

    const panjangMeterLari = Math.max(3, Math.round(luasBangunan / 15));
    let hargaPerMeter = 2400000;
    if (kualitasMaterial === 'medium') hargaPerMeter = 2900000;
    if (kualitasMaterial === 'premium') hargaPerMeter = 3800000;
    const total = panjangMeterLari * hargaPerMeter;
    return {
      hargaPerM2: hargaPerMeter,
      totalMin: Math.round(total * 0.95),
      totalMax: Math.round(total * 1.1),
      unitLabel: 'per meter lari',
    };
  }, [estimateMode, luasBangunan, kualitasMaterial, jumlahLantai]);

  const handleConsultWa = (topic?: string) => {
    const text = topic
      ? `Halo ${brandName}, saya ingin konsultasi mengenai ${topic}. Apakah bisa dijadwalkan survey lokasi awal?`
      : `Halo ${brandName}, saya berencana bangun atau renovasi rumah. Boleh konsultasi teknis dan perkiraan RAB-nya?`;
    window.open(`https://wa.me/6285602743489?text=${encodeURIComponent(text)}`, '_blank', 'noopener,noreferrer');
  };

  const handleSendRabToWa = () => {
    const modeLabel =
      estimateMode === 'bangun'
        ? `Bangun Rumah Baru (${jumlahLantai} Lantai)`
        : estimateMode === 'renovasi'
        ? 'Renovasi Rumah'
        : 'Interior & Kitchen Set';
    const gradeLabel =
      kualitasMaterial === 'standar'
        ? 'Standar SNI'
        : kualitasMaterial === 'medium'
        ? 'Medium Berkualitas'
        : 'Premium';

    const text =
      `Halo ${brandName}, saya mencoba simulasi estimasi biaya di website:\n\n` +
      `Rencana Proyek: ${modeLabel}\n` +
      `Perkiraan Ukuran: ${
        estimateMode === 'interior'
          ? `${Math.max(3, Math.round(luasBangunan / 15))} meter lari`
          : `${luasBangunan} m²`
      }\n` +
      `Spesifikasi Bahan: ${gradeLabel}\n` +
      `Estimasi Anggaran: ${formatRupiah(calculationResult.totalMin)} s/d ${formatRupiah(
        calculationResult.totalMax
      )}\n\n` +
      `Boleh dijadwalkan survey lokasi untuk pengukuran pasti?`;

    window.open(`https://wa.me/6285602743489?text=${encodeURIComponent(text)}`, '_blank', 'noopener,noreferrer');
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.phone.trim() || !formData.location.trim()) {
      setFormError('Mohon isi nama lengkap, nomor WhatsApp aktif, dan lokasi rumah atau tanah Anda.');
      return;
    }
    setFormError('');

    const text =
      `Halo ${brandName}, saya ingin menjadwalkan survey lokasi:\n\n` +
      `Nama: ${formData.name}\n` +
      `No. WhatsApp: ${formData.phone}\n` +
      `Lokasi: ${formData.location}\n` +
      `Jenis Pekerjaan: ${formData.serviceType}\n` +
      `Alokasi Anggaran: ${formData.estimatedBudget}\n` +
      (formData.notes ? `Catatan: ${formData.notes}\n\n` : '\n') +
      `Mohon info jadwal survey yang tersedia.`;

    window.open(`https://wa.me/6285602743489?text=${encodeURIComponent(text)}`, '_blank', 'noopener,noreferrer');
  };

  const navItems = [
    { label: 'Standar Kerja', href: '#keunggulan' },
    { label: 'Kalkulator RAB', href: '#kalkulator' },
    { label: 'Layanan', href: '#layanan' },
    { label: 'Tahapan', href: '#proses' },
    { label: 'Contoh Proyek', href: '#proyek' },
  ];

  return (
    <div className="min-h-screen bg-[#F7F8FA] text-[#0F2242] font-sans antialiased pb-24 sm:pb-0">
      {/* Static Preview Banner */}
      <div className="bg-[#0B172E] text-[#E2E8F0] px-4 py-2.5 text-xs border-b border-[#1D325A]">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2 text-center sm:text-left">
          <span>
            Pratinjau Konsep Website untuk <strong className="text-white">{brandName}</strong> oleh{' '}
            <Link href="/" className="text-[#EAB839] underline underline-offset-2 hover:text-white">
              NARA Dev Studio
            </Link>
          </span>
          <a
            href={`https://wa.me/6285602743489?text=${encodeURIComponent(
              `Halo NARA Dev, saya tertarik konsultasi website kontraktor untuk ${brandName}`
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#EAB839] hover:text-white font-semibold underline underline-offset-2"
          >
            Pesan Website Seperti Ini
          </a>
        </div>
      </div>

      {/* Main Sticky Navbar */}
      <header className="sticky top-0 z-40 bg-white border-b border-[#DCE2EC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 sm:h-20 flex items-center justify-between gap-4">
          <a href="#top" className="flex items-center gap-3 min-h-[44px] min-w-0">
            <div className="w-10 h-10 rounded-lg bg-[#0F2242] text-[#EAB839] flex items-center justify-center shrink-0">
              <Compass className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <span className="font-extrabold text-base sm:text-lg text-[#0F2242] block leading-tight truncate">
                {brandName}
              </span>
              <span className="text-xs text-[#475569] block truncate">
                Jasa Bangun, Renovasi & Interior
              </span>
            </div>
          </a>

          <nav className="hidden lg:flex items-center gap-7 text-sm font-semibold text-[#334155]" aria-label="Navigasi Kontraktor">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="whitespace-nowrap py-2 hover:text-[#1B499B] transition-colors"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2 shrink-0">
            <a
              href="#kontak"
              className="hidden sm:inline-flex items-center justify-center min-h-[44px] px-5 py-2.5 rounded-lg bg-[#0F2242] hover:bg-[#1B499B] text-white font-bold text-xs uppercase tracking-wider transition-colors whitespace-nowrap"
            >
              Jadwalkan Survey
            </a>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-controls="contractor-mobile-menu"
              aria-label={mobileMenuOpen ? 'Tutup menu' : 'Buka menu'}
              className="lg:hidden min-h-[44px] px-3.5 rounded-lg border border-[#CBD5E1] text-[#0F2242] text-sm font-semibold inline-flex items-center gap-2 cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
              <span>{mobileMenuOpen ? 'Tutup' : 'Menu'}</span>
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div id="contractor-mobile-menu" className="lg:hidden bg-white border-t border-[#DCE2EC] px-4 pt-3 pb-6 space-y-2 panel-enter">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="min-h-[44px] px-3 rounded-lg text-sm font-semibold text-[#0F2242] hover:bg-[#F1F5F9] flex items-center"
              >
                {item.label}
              </a>
            ))}
            <a
              href="#kontak"
              onClick={() => setMobileMenuOpen(false)}
              className="mt-2 min-h-[48px] w-full rounded-lg bg-[#0F2242] text-white font-bold text-sm flex items-center justify-center"
            >
              Jadwalkan Survey Gratis
            </a>
          </div>
        )}
      </header>

      {/* Hero Section: Deep Architectural Navy */}
      <section id="top" className="bg-[#0F2242] text-white py-14 sm:py-20 lg:py-24 border-b border-[#1D325A]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-7 space-y-6">
              <p className="text-sm font-bold text-[#EAB839]">
                {brandName}
              </p>

              <h1 className="text-[clamp(2rem,4.2vw,3.35rem)] font-extrabold tracking-[-0.025em] text-white leading-[1.14]">
                Membangun rumah <span className="text-[#EAB839]">tuntas dan terukur</span>, dari fondasi sampai serah terima kunci.
              </h1>

              <p className="text-[#CBD5E1] text-base leading-relaxed max-w-2xl">
                Menangani pembangunan rumah baru, renovasi total, serta interior custom sesuai gambar kerja teknis.
                Setiap pekerjaan dilengkapi rincian RAB terbuka dan laporan progres berkala.
              </p>

              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1 text-sm text-[#E2E8F0]">
                <li className="flex items-center gap-2.5">
                  <Check className="w-4 h-4 text-[#EAB839] shrink-0" />
                  <span>Struktur beton bertulang standar SNI</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Check className="w-4 h-4 text-[#EAB839] shrink-0" />
                  <span>Rincian RAB transparan di awal kontrak</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Check className="w-4 h-4 text-[#EAB839] shrink-0" />
                  <span>Dokumentasi progres mingguan</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Check className="w-4 h-4 text-[#EAB839] shrink-0" />
                  <span>Masa retensi dan garansi pemeliharaan</span>
                </li>
              </ul>

              <div className="flex flex-col sm:flex-row gap-3.5 pt-2">
                <a
                  href="#kalkulator"
                  className="btn-interactive min-h-[48px] px-6 py-3.5 rounded-lg bg-[#EAB839] hover:bg-[#D9A726] text-[#0F2242] font-extrabold text-sm inline-flex items-center justify-center gap-2"
                >
                  <Calculator className="w-4 h-4" />
                  <span>Hitung Estimasi Biaya (RAB)</span>
                </a>
                <a
                  href="#kontak"
                  className="btn-interactive min-h-[48px] px-6 py-3.5 rounded-lg bg-[#19335E] hover:bg-[#22437A] text-white border border-[#3B598C] font-bold text-sm inline-flex items-center justify-center gap-2"
                >
                  <Calendar className="w-4 h-4" />
                  <span>Jadwalkan Survey Lokasi</span>
                </a>
              </div>
            </div>

            {/* Technical Architectural Elevation Drawing (Genuine domain visual, R-22) */}
            <div className="lg:col-span-5">
              <div className="rounded-xl bg-[#0A1830] border border-[#274475] p-5 sm:p-6">
                <div className="flex items-center justify-between border-b border-[#1E365F] pb-3 mb-4 text-xs font-semibold text-[#93C5FD]">
                  <span>GAMBAR KERJA TAMPAK DEPAN</span>
                  <span>SKALA 1:100</span>
                </div>

                <div className="relative aspect-[4/3] w-full border border-[#1E365F] rounded-lg p-4 bg-[#0D1E3B] flex items-center justify-center">
                  <svg
                    viewBox="0 0 400 300"
                    className="w-full h-full stroke-[#7DD3FC] fill-none stroke-[1.5]"
                    role="img"
                    aria-label="Ilustrasi teknis gambar kerja tampak depan rumah 2 lantai"
                  >
                    <line x1="20" y1="260" x2="380" y2="260" stroke="#EAB839" strokeWidth="2" />
                    <rect x="40" y="250" width="320" height="10" strokeDasharray="4 2" />
                    <rect x="50" y="160" width="300" height="90" />
                    <rect x="180" y="180" width="45" height="70" />
                    <circle cx="218" cy="215" r="2" fill="#7DD3FC" />
                    <rect x="75" y="180" width="60" height="50" />
                    <line x1="105" y1="180" x2="105" y2="230" />
                    <rect x="265" y="180" width="65" height="50" />
                    <line x1="297" y1="180" x2="297" y2="230" />
                    <rect x="65" y="70" width="270" height="90" />
                    <rect x="65" y="125" width="110" height="35" strokeDasharray="3 3" />
                    <line x1="65" y1="140" x2="175" y2="140" />
                    <rect x="90" y="85" width="60" height="40" />
                    <rect x="210" y="85" width="95" height="55" />
                    <line x1="257" y1="85" x2="257" y2="140" />
                    <polygon points="50,70 200,20 350,70" stroke="#EAB839" strokeWidth="2" />
                    <text x="148" y="46" fill="#EAB839" fontSize="10" fontFamily="sans-serif">EL. +9.20 m</text>
                    <text x="216" y="106" fill="#BAE6FD" fontSize="9" fontFamily="sans-serif">LANTAI 2 (+3.75 m)</text>
                    <text x="234" y="206" fill="#BAE6FD" fontSize="9" fontFamily="sans-serif">LANTAI 1 (+0.00 m)</text>
                  </svg>
                </div>

                <div className="mt-4 flex items-center justify-between text-xs text-[#CBD5E1]">
                  <span>Termasuk Gambar DED & 3D Render</span>
                  <span className="text-[#EAB839] font-semibold">Acuan Kontrak Resmi</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Standar Kerja (Clean Editorial Row, not 3 identical floating cards) */}
      <section id="keunggulan" className="py-16 sm:py-20 bg-white border-b border-[#DCE2EC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <p className="text-sm font-bold text-[#1B499B] mb-2">Standar Pelaksanaan</p>
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-[-0.02em] text-[#0F2242]">
              Dikerjakan dengan acuan yang bisa Anda periksa langsung.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[#DCE2EC] border-t border-[#DCE2EC] pt-8">
            <div className="py-5 md:py-0 md:pr-8 space-y-2">
              <ShieldCheck className="w-6 h-6 text-[#1B499B]" />
              <h3 className="text-lg font-bold text-[#0F2242]">Spesifikasi Material Tertulis</h3>
              <p className="text-sm text-[#475569] leading-relaxed">
                Merek semen, diameter besi beton SNI, jenis bata, hingga kabel listrik dicantumkan rinci di RAB sebelum proyek dimulai.
              </p>
            </div>

            <div className="py-5 md:py-0 md:px-8 space-y-2">
              <FileText className="w-6 h-6 text-[#1B499B]" />
              <h3 className="text-lg font-bold text-[#0F2242]">Laporan Progres Mingguan</h3>
              <p className="text-sm text-[#475569] leading-relaxed">
                Dokumentasi foto, video, dan pencocokan bobot kerja dikirim setiap pekan agar Anda mudah memantau dari mana saja.
              </p>
            </div>

            <div className="py-5 md:py-0 md:pl-8 space-y-2">
              <Home className="w-6 h-6 text-[#1B499B]" />
              <h3 className="text-lg font-bold text-[#0F2242]">Garansi Masa Retensi</h3>
              <p className="text-sm text-[#475569] leading-relaxed">
                Setelah serah terima kunci, tersedia masa garansi pemeliharaan untuk memastikan tidak ada kebocoran atap atau kendala pipa.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive RAB Estimator */}
      <section id="kalkulator" className="py-16 sm:py-24 bg-[#F7F8FA] border-b border-[#DCE2EC]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <p className="text-sm font-bold text-[#1B499B] mb-2">Simulasi Anggaran</p>
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-[-0.02em] text-[#0F2242]">
              Kalkulator Estimasi Biaya Bangun & Renovasi
            </h2>
            <p className="text-sm text-[#475569] mt-2">
              Hitung gambaran anggaran awal sebelum survey pengukuran resmi di lokasi.
            </p>
          </div>

          <div className="bg-white rounded-2xl border border-[#CBD5E1] p-6 sm:p-8 space-y-8">
            {/* Step 1 */}
            <div>
              <span className="block text-xs font-bold text-[#475569] mb-3">
                1. Pilih Kategori Pekerjaan
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {[
                  { id: 'bangun', label: 'Bangun Rumah Baru', sub: 'Dari tanah kavling kosong' },
                  { id: 'renovasi', label: 'Renovasi / Tambah Lantai', sub: 'Perluasan dan ubah tata ruang' },
                  { id: 'interior', label: 'Interior & Kitchen Set', sub: 'Custom furniture multiplek' },
                ].map((item) => {
                  const active = estimateMode === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setEstimateMode(item.id as 'bangun' | 'renovasi' | 'interior')}
                      className={`min-h-[60px] p-4 rounded-xl border text-left transition-colors cursor-pointer ${
                        active
                          ? 'border-[#1B499B] bg-[#EFF4FF] text-[#0F2242]'
                          : 'border-[#CBD5E1] hover:border-[#94A3B8] bg-white text-[#334155]'
                      }`}
                    >
                      <span className="block font-bold text-sm text-[#0F2242]">{item.label}</span>
                      <span className="text-xs text-[#475569] block mt-0.5">{item.sub}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 2 */}
            <div className="bg-[#F7F8FA] p-5 rounded-xl border border-[#DCE2EC]">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                <label htmlFor="rab-luas" className="text-xs font-bold text-[#334155] flex items-center gap-1.5">
                  <Ruler className="w-4 h-4 text-[#1B499B]" />
                  <span>
                    2. {estimateMode === 'interior' ? 'Perkiraan Panjang Ruang:' : 'Perkiraan Luas Bangunan:'}
                  </span>
                </label>
                <span className="font-extrabold text-xl text-[#0F2242] tabular-nums">
                  {estimateMode === 'interior'
                    ? `${Math.max(3, Math.round(luasBangunan / 15))} Meter Lari`
                    : `${luasBangunan} m²`}
                </span>
              </div>
              <input
                id="rab-luas"
                type="range"
                min="45"
                max="400"
                step="5"
                value={luasBangunan}
                onChange={(e) => setLuasBangunan(parseInt(e.target.value, 10))}
                className="w-full h-2.5 bg-[#CBD5E1] rounded-lg cursor-pointer accent-[#1B499B]"
              />
              <div className="flex justify-between text-xs text-[#475569] mt-2">
                <span>45 m²</span>
                <span>120 m²</span>
                <span>400 m²</span>
              </div>
            </div>

            {/* Step 3 & 4 */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <span className="block text-xs font-bold text-[#475569] mb-2.5">
                  3. Standar Spesifikasi Material
                </span>
                <div className="space-y-2.5">
                  {[
                    { id: 'standar', label: 'Standar SNI', desc: 'Bata ringan, granit 60x60, sanitair standar' },
                    { id: 'medium', label: 'Medium Berkualitas', desc: 'Bata merah/hebel, granit glazed, sanitair TOTO' },
                    { id: 'premium', label: 'Premium', desc: 'Granit slab besar, kayu solid, sanitair kelas atas' },
                  ].map((grade) => {
                    const active = kualitasMaterial === grade.id;
                    return (
                      <label
                        key={grade.id}
                        className={`flex items-start gap-3 p-3.5 rounded-xl border cursor-pointer transition-colors ${
                          active
                            ? 'border-[#1B499B] bg-[#EFF4FF]'
                            : 'border-[#CBD5E1] hover:border-[#94A3B8]'
                        }`}
                      >
                        <input
                          type="radio"
                          name="material-grade"
                          checked={active}
                          onChange={() => setKualitasMaterial(grade.id as 'standar' | 'medium' | 'premium')}
                          className="mt-1 accent-[#1B499B]"
                        />
                        <div>
                          <span className="block text-sm font-bold text-[#0F2242]">{grade.label}</span>
                          <span className="text-xs text-[#475569] block">{grade.desc}</span>
                        </div>
                      </label>
                    );
                  })}
                </div>
              </div>

              <div className="space-y-4">
                <div>
                  <span className="block text-xs font-bold text-[#475569] mb-2.5">
                    4. Rencana Jumlah Lantai
                  </span>
                  <div className="grid grid-cols-2 gap-3">
                    {[
                      { lantai: 1, label: '1 Lantai', sub: 'Fondasi tapak / cakar ayam' },
                      { lantai: 2, label: '2 Lantai', sub: 'Dak beton & struktur 2 lantai' },
                    ].map((l) => (
                      <button
                        key={l.lantai}
                        type="button"
                        onClick={() => setJumlahLantai(l.lantai)}
                        className={`min-h-[60px] p-3.5 rounded-xl border text-left cursor-pointer transition-colors ${
                          jumlahLantai === l.lantai
                            ? 'border-[#1B499B] bg-[#EFF4FF]'
                            : 'border-[#CBD5E1] hover:border-[#94A3B8]'
                        }`}
                      >
                        <span className="block font-bold text-sm text-[#0F2242]">{l.label}</span>
                        <span className="text-xs text-[#475569] block mt-0.5">{l.sub}</span>
                      </button>
                    ))}
                  </div>
                </div>

                <div className="bg-[#F7F8FA] p-4 rounded-xl border border-[#DCE2EC] text-xs text-[#334155] space-y-1.5">
                  <div className="font-bold text-[#0F2242]">Cakupan simulasi:</div>
                  <div>Gambar kerja arsitektur, tenaga tukang & pengawas, serta garansi retensi.</div>
                </div>
              </div>
            </div>

            {/* Result Output */}
            <div className="rounded-xl bg-[#0F2242] text-white p-6 sm:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
              <div>
                <span className="text-xs font-bold text-[#EAB839] block mb-1">
                  Perkiraan Anggaran Awal (Simulasi):
                </span>
                <div className="text-2xl sm:text-3xl font-extrabold tabular-nums">
                  {formatRupiah(calculationResult.totalMin)}{' '}
                  <span className="text-[#CBD5E1] text-base font-normal">s/d</span>{' '}
                  {formatRupiah(calculationResult.totalMax)}
                </div>
                <p className="text-xs text-[#CBD5E1] mt-2">
                  Acuan {formatRupiah(calculationResult.hargaPerM2)} {calculationResult.unitLabel}. Angka pasti ditetapkan setelah survey lokasi.
                </p>
              </div>

              <button
                type="button"
                onClick={handleSendRabToWa}
                className="btn-interactive min-h-[48px] w-full md:w-auto px-6 py-3.5 rounded-lg bg-[#EAB839] hover:bg-[#D9A726] text-[#0F2242] font-extrabold text-sm inline-flex items-center justify-center gap-2 shrink-0 cursor-pointer"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Kirim Simulasi ke WhatsApp</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="layanan" className="py-16 sm:py-20 bg-white border-b border-[#DCE2EC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <p className="text-sm font-bold text-[#1B499B] mb-2">Layanan Terpadu</p>
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-[-0.02em] text-[#0F2242]">
              Satu tim untuk desain, konstruksi, dan interior.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                icon: <Home className="w-5 h-5" />,
                title: 'Pembangunan Rumah Baru',
                desc: 'Konstruksi dari tanah kosong hingga siap huni: fondasi, struktur beton, dinding, atap, serta instalasi listrik dan air.',
                cta: 'Tanya Bangun Baru',
              },
              {
                icon: <Hammer className="w-5 h-5" />,
                title: 'Renovasi & Tambah Lantai',
                desc: 'Peningkatan lantai 2, perbaikan atap, perubahan tata ruang, hingga pembaruan fasad tanpa mengganggu tetangga sekitar.',
                cta: 'Tanya Renovasi',
              },
              {
                icon: <Compass className="w-5 h-5" />,
                title: 'Desain & Interior Custom',
                desc: 'Gambar 3D render sebelum pembangunan serta pembuatan kitchen set, backdrop TV, dan lemari dari workshop sendiri.',
                cta: 'Tanya Desain & Interior',
              },
            ].map((srv) => (
              <div
                key={srv.title}
                className="rounded-xl border border-[#DCE2EC] bg-[#F7F8FA] p-6 sm:p-7 flex flex-col justify-between gap-6"
              >
                <div className="space-y-3">
                  <div className="w-10 h-10 rounded-lg bg-[#0F2242] text-[#EAB839] flex items-center justify-center">
                    {srv.icon}
                  </div>
                  <h3 className="text-lg font-bold text-[#0F2242]">{srv.title}</h3>
                  <p className="text-sm text-[#475569] leading-relaxed">{srv.desc}</p>
                </div>
                <button
                  type="button"
                  onClick={() => handleConsultWa(srv.title)}
                  className="min-h-[44px] w-full rounded-lg border border-[#0F2242] text-[#0F2242] hover:bg-[#0F2242] hover:text-white font-bold text-sm transition-colors cursor-pointer"
                >
                  {srv.cta}
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Workflow Steps */}
      <section id="proses" className="py-16 sm:py-20 bg-[#F7F8FA] border-b border-[#DCE2EC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <p className="text-sm font-bold text-[#1B499B] mb-2">Tahapan Kerja</p>
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-[-0.02em] text-[#0F2242]">
              Empat langkah dari survey hingga serah terima kunci.
            </h2>
          </div>

          <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 border-t border-[#CBD5E1] pt-8">
            {[
              { step: '01', title: 'Survey & Pengukuran', desc: 'Tim datang mengukur lahan atau rumah eksisting dan mencatat kebutuhan ruang keluarga.' },
              { step: '02', title: 'Desain 3D & RAB', desc: 'Menyusun visualisasi desain dan dokumen rincian biaya beserta daftar merek material.' },
              { step: '03', title: 'Kontrak & Pengerjaan', desc: 'Penandatanganan SPK dengan termin pembayaran bertahap sesuai progres fisik.' },
              { step: '04', title: 'Serah Terima & Garansi', desc: 'Pemeriksaan checklist bersama pemilik rumah dan penyerahan garansi pemeliharaan.' },
            ].map((p) => (
              <li key={p.step} className="space-y-2">
                <span className="text-sm font-extrabold text-[#1B499B] tabular-nums">{p.step}</span>
                <h3 className="text-base font-bold text-[#0F2242]">{p.title}</h3>
                <p className="text-sm text-[#475569] leading-relaxed">{p.desc}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Sample Project Scopes (Honest Showcase without fabricated client testimonials) */}
      <section id="proyek" className="py-16 sm:py-20 bg-white border-b border-[#DCE2EC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <p className="text-sm font-bold text-[#1B499B] mb-2">Contoh Cakupan Proyek</p>
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-[-0.02em] text-[#0F2242]">
              Referensi ruang lingkup pengerjaan.
            </h2>
            <p className="text-sm text-[#475569] mt-2">
              Bagian ini akan diisi dengan foto proyek asli dan alamat perumahan klien Anda saat website diaktifkan.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {sampleScopes.map((item) => (
              <article
                key={item.title}
                className="rounded-xl border border-[#DCE2EC] bg-[#F7F8FA] overflow-hidden flex flex-col justify-between"
              >
                <div>
                  <div className="relative aspect-[4/3] bg-[#0F2242]">
                    <Image src={item.image} alt={item.title} fill className="object-cover" />
                  </div>
                  <div className="p-5 space-y-2">
                    <div className="text-xs font-bold text-[#1B499B]">{item.category}</div>
                    <h3 className="text-base font-bold text-[#0F2242]">{item.title}</h3>
                    <p className="text-xs text-[#475569] leading-relaxed">{item.desc}</p>
                  </div>
                </div>
                <div className="px-5 py-3.5 border-t border-[#DCE2EC] bg-white flex items-center justify-between gap-2 text-xs">
                  <span className="text-[#475569] truncate">{item.specs.split('|')[0]}</span>
                  <button
                    type="button"
                    onClick={() => handleConsultWa(item.title)}
                    className="font-bold text-[#1B499B] hover:underline shrink-0 cursor-pointer"
                  >
                    Tanya Estimasi
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Survey Form */}
      <section id="kontak" className="py-16 sm:py-20 bg-[#0F2242] text-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-8 space-y-2">
            <p className="text-sm font-bold text-[#EAB839]">Survey Lokasi</p>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
              Jadwalkan Survey & Pengukuran ke Lokasi Anda
            </h2>
            <p className="text-sm text-[#CBD5E1]">
              Isi formulir singkat di bawah ini untuk langsung terhubung ke tim surveyor melalui WhatsApp.
            </p>
          </div>

          <form onSubmit={handleFormSubmit} noValidate className="bg-white text-[#0F2242] rounded-2xl p-6 sm:p-8 space-y-4">
            {formError && (
              <div role="alert" className="p-3.5 rounded-lg bg-[#FEF2F2] border border-[#DC2626] text-[#991B1B] text-sm flex items-start gap-2.5">
                <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
                <span>{formError}</span>
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="c-name" className="block text-xs font-bold text-[#334155] mb-1.5">
                  Nama Lengkap *
                </label>
                <input
                  id="c-name"
                  type="text"
                  required
                  placeholder="Nama lengkap Anda"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full min-h-[44px] px-3.5 py-2.5 rounded-lg border border-[#94A3B8] text-sm text-[#0F2242]"
                />
              </div>

              <div>
                <label htmlFor="c-phone" className="block text-xs font-bold text-[#334155] mb-1.5">
                  Nomor WhatsApp Aktif *
                </label>
                <input
                  id="c-phone"
                  type="tel"
                  required
                  placeholder="08xxxxxxxxxx"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="w-full min-h-[44px] px-3.5 py-2.5 rounded-lg border border-[#94A3B8] text-sm text-[#0F2242]"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="c-loc" className="block text-xs font-bold text-[#334155] mb-1.5">
                  Lokasi Tanah / Rumah *
                </label>
                <input
                  id="c-loc"
                  type="text"
                  required
                  placeholder="Nama perumahan atau kecamatan"
                  value={formData.location}
                  onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                  className="w-full min-h-[44px] px-3.5 py-2.5 rounded-lg border border-[#94A3B8] text-sm text-[#0F2242]"
                />
              </div>

              <div>
                <label htmlFor="c-type" className="block text-xs font-bold text-[#334155] mb-1.5">
                  Jenis Pekerjaan
                </label>
                <select
                  id="c-type"
                  value={formData.serviceType}
                  onChange={(e) => setFormData({ ...formData, serviceType: e.target.value })}
                  className="w-full min-h-[44px] px-3.5 py-2.5 rounded-lg border border-[#94A3B8] text-sm text-[#0F2242] bg-white"
                >
                  <option value="Pembangunan Rumah Baru dari Nol">Pembangunan Rumah Baru dari Nol</option>
                  <option value="Renovasi Total & Tambah Lantai 2">Renovasi Total & Tambah Lantai 2</option>
                  <option value="Desain Arsitektur & Perhitungan RAB">Desain Arsitektur & Perhitungan RAB</option>
                  <option value="Interior Rumah & Kitchen Set Custom">Interior Rumah & Kitchen Set Custom</option>
                </select>
              </div>
            </div>

            <div>
              <label htmlFor="c-notes" className="block text-xs font-bold text-[#334155] mb-1.5">
                Catatan Kebutuhan (Opsional)
              </label>
              <textarea
                id="c-notes"
                rows={3}
                placeholder="Ceritakan jumlah kamar, luas lahan, atau target waktu mulai..."
                value={formData.notes}
                onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-lg border border-[#94A3B8] text-sm text-[#0F2242]"
              />
            </div>

            <button
              type="submit"
              className="btn-interactive min-h-[48px] w-full rounded-lg bg-[#0F2242] hover:bg-[#1B499B] text-white font-bold text-sm flex items-center justify-center gap-2 cursor-pointer"
            >
              <Send className="w-4 h-4" />
              <span>Kirim Jadwal Survey via WhatsApp</span>
            </button>
          </form>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#0A1830] text-[#CBD5E1] py-10 border-t border-[#1D325A] text-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <strong className="text-white text-sm block">{brandName}</strong>
            <span className="text-[#94A3B8]">Halaman pratinjau konsep website kontraktor oleh NARA Dev Studio.</span>
          </div>
          <Link href="/" className="text-[#EAB839] hover:text-white font-semibold underline underline-offset-4">
            Kembali ke NARA Dev Studio
          </Link>
        </div>
      </footer>

      {/* Mobile Sticky CTA Bar */}
      <div className="fixed bottom-0 left-0 right-0 z-50 bg-[#0F2242] border-t border-[#274475] p-3 sm:hidden flex items-center justify-between gap-3">
        <div className="pl-1">
          <span className="text-[11px] text-[#CBD5E1] block">Konsultasi & RAB</span>
          <span className="text-xs font-bold text-[#EAB839]">Survey Gratis</span>
        </div>
        <button
          type="button"
          onClick={() => handleConsultWa()}
          className="min-h-[44px] flex-1 px-4 rounded-lg bg-[#EAB839] text-[#0F2242] font-extrabold text-xs flex items-center justify-center gap-2 cursor-pointer"
        >
          <MessageCircle className="w-4 h-4" />
          <span>Chat WhatsApp</span>
        </button>
      </div>
    </div>
  );
}

export default function ContractorDemoPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#0F2242] flex items-center justify-center text-white text-sm font-medium">
          Memuat pratinjau kontraktor...
        </div>
      }
    >
      <ContractorShowcaseContent />
    </Suspense>
  );
}
