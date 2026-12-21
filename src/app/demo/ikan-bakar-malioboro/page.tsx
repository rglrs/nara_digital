'use client';

import React, { useState, useMemo, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  MapPin,
  Clock,
  MessageSquare,
  Search,
  Plus,
  Minus,
  Trash2,
  X,
  Send,
  Calendar,
  ShoppingBag,
  Menu,
  AlertCircle,
  Utensils,
} from 'lucide-react';
import { malioboroRestoData, MenuItem } from '@/data/restoDemoData';

function formatRupiah(num: number): string {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0,
  }).format(num);
}

export default function IkanBakarMalioboroDemo() {
  const data = malioboroRestoData;

  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [cart, setCart] = useState<{ item: MenuItem; qty: number }[]>([]);
  const [showCartDrawer, setShowCartDrawer] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const [reservationForm, setReservationForm] = useState({
    name: '',
    guestCount: '4',
    date: '',
    time: '18:30',
    notes: '',
  });
  const [formError, setFormError] = useState('');

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setShowCartDrawer(false);
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const filteredMenus = useMemo(() => {
    return data.menus.filter((item) => {
      const matchCategory = selectedCategory === 'all' || item.category === selectedCategory;
      const q = searchQuery.trim().toLowerCase();
      const matchSearch =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q);
      return matchCategory && matchSearch;
    });
  }, [selectedCategory, searchQuery, data.menus]);

  const addToCart = (item: MenuItem) => {
    setCart((prev) => {
      const existing = prev.find((i) => i.item.id === item.id);
      if (existing) {
        return prev.map((i) => (i.item.id === item.id ? { ...i, qty: i.qty + 1 } : i));
      }
      return [...prev, { item, qty: 1 }];
    });
  };

  const updateCartQty = (id: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((i) => {
          if (i.item.id === id) {
            const nextQty = i.qty + delta;
            return nextQty > 0 ? { ...i, qty: nextQty } : null;
          }
          return i;
        })
        .filter(Boolean) as { item: MenuItem; qty: number }[]
    );
  };

  const totalCartPrice = useMemo(
    () => cart.reduce((acc, curr) => acc + curr.item.price * curr.qty, 0),
    [cart]
  );

  const totalCartCount = useMemo(
    () => cart.reduce((acc, curr) => acc + curr.qty, 0),
    [cart]
  );

  const handleCheckoutWa = () => {
    let orderText = `Halo ${data.name}, saya ingin memesan menu:\n\n`;
    cart.forEach((c, idx) => {
      orderText += `${idx + 1}. ${c.item.name} (${c.qty}x) = ${formatRupiah(c.item.price * c.qty)}\n`;
    });
    orderText += `\nTotal Estimasi: ${formatRupiah(totalCartPrice)}\n\nMohon konfirmasi ketersediaan menu. Terima kasih.`;
    window.open(
      `https://wa.me/${data.whatsappNumber}?text=${encodeURIComponent(orderText)}`,
      '_blank',
      'noopener,noreferrer'
    );
  };

  const handleReservationSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reservationForm.name.trim()) {
      setFormError('Mohon isi nama pemesan terlebih dahulu.');
      return;
    }
    setFormError('');

    const text =
      `Halo ${data.name}, saya ingin reservasi meja:\n\n` +
      `Nama: ${reservationForm.name}\n` +
      `Jumlah Orang: ${reservationForm.guestCount} orang\n` +
      `Tanggal: ${reservationForm.date || 'Hari ini'}\n` +
      `Jam: ${reservationForm.time} WIB\n` +
      (reservationForm.notes ? `Catatan: ${reservationForm.notes}\n` : '');
    window.open(
      `https://wa.me/${data.whatsappNumber}?text=${encodeURIComponent(text)}`,
      '_blank',
      'noopener,noreferrer'
    );
  };

  const navItems = [
    { label: 'Daftar Menu', href: '#menu' },
    { label: 'Fasilitas Resto', href: '#fasilitas' },
    { label: 'Reservasi Meja', href: '#reservasi' },
  ];

  return (
    <div className="min-h-screen bg-[#FBF8F3] text-[#1C1917] font-sans antialiased pb-24 sm:pb-0">
      {/* Static Preview Banner */}
      <div className="bg-[#1C1917] text-[#E7E5E4] px-4 py-2.5 text-xs border-b border-[#332E2A]">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2 text-center sm:text-left">
          <span>
            Pratinjau Konsep Website Restoran untuk <strong className="text-white">{data.shortName}</strong> oleh{' '}
            <Link href="/" className="text-[#F5B097] underline underline-offset-2 hover:text-white">
              NARA Dev Studio
            </Link>
          </span>
          <a
            href={`https://wa.me/6285602743489?text=${encodeURIComponent(
              `Halo NARA Dev, saya tertarik konsultasi website restoran seperti ${data.shortName}`
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#F5B097] hover:text-white font-semibold underline underline-offset-2"
          >
            Pesan Website Seperti Ini
          </a>
        </div>
      </div>

      {/* Navbar */}
      <header className="sticky top-0 z-40 bg-[#FBF8F3]/95 backdrop-blur-md border-b border-[#E7DFD3]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 sm:h-20 flex items-center justify-between gap-4">
          <a href="#top" className="flex items-center gap-3 min-h-[44px] min-w-0">
            <div className="w-10 h-10 rounded-lg bg-[#9F2B1D] text-white flex items-center justify-center shrink-0">
              <Utensils className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <span className="font-extrabold text-base sm:text-lg text-[#1C1917] block leading-tight truncate">
                {data.shortName}
              </span>
              <span className="text-xs text-[#57534E] block truncate">
                Ikan Bakar Rempah & Seafood
              </span>
            </div>
          </a>

          <nav className="hidden lg:flex items-center gap-7 text-sm font-semibold text-[#44403C]" aria-label="Navigasi Restoran">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="whitespace-nowrap py-2 hover:text-[#9F2B1D] transition-colors"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setShowCartDrawer(true)}
              aria-label={`Buka keranjang pesanan, ${totalCartCount} item`}
              className="min-h-[44px] px-4 rounded-lg bg-[#9F2B1D] hover:bg-[#7F2015] text-white font-bold text-xs inline-flex items-center gap-2 cursor-pointer transition-colors"
            >
              <ShoppingBag className="w-4 h-4" />
              <span>Pesanan ({totalCartCount})</span>
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-controls="resto-mobile-menu"
              aria-label={mobileMenuOpen ? 'Tutup menu' : 'Buka menu'}
              className="lg:hidden min-h-[44px] px-3.5 rounded-lg border border-[#D6CBC0] text-[#1C1917] text-sm font-semibold inline-flex items-center gap-2 cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
              <span>{mobileMenuOpen ? 'Tutup' : 'Menu'}</span>
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div id="resto-mobile-menu" className="lg:hidden bg-[#FBF8F3] border-t border-[#E7DFD3] px-4 pt-3 pb-6 space-y-2 panel-enter">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="min-h-[44px] px-3 rounded-lg text-sm font-semibold text-[#1C1917] hover:bg-[#F2EAE0] flex items-center"
              >
                {item.label}
              </a>
            ))}
          </div>
        )}
      </header>

      {/* Hero Section */}
      <section id="top" className="py-14 sm:py-20 lg:py-24 border-b border-[#E7DFD3]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-6 space-y-6">
              <p className="text-sm font-bold text-[#9F2B1D] flex items-center gap-1.5">
                <Clock className="w-4 h-4" />
                <span>{data.openingHours}</span>
              </p>

              <h1 className="text-[clamp(2rem,4.2vw,3.35rem)] font-extrabold tracking-[-0.025em] text-[#1C1917] leading-[1.14]">
                Ikan bakar arang rempah nusantara untuk makan bersama keluarga.
              </h1>

              <p className="text-base text-[#57534E] leading-relaxed">
                Pilih menu langsung dari katalog digital di bawah ini, hitung total belanja otomatis, dan kirim pesanan atau reservasi meja langsung ke WhatsApp kasir.
              </p>

              <div className="flex flex-col sm:flex-row gap-3.5 pt-2">
                <a
                  href="#menu"
                  className="btn-interactive min-h-[48px] px-6 py-3.5 rounded-lg bg-[#9F2B1D] hover:bg-[#7F2015] text-white font-bold text-sm inline-flex items-center justify-center"
                >
                  Lihat Menu & Pesan Sekarang
                </a>
                <a
                  href="#reservasi"
                  className="btn-interactive min-h-[48px] px-6 py-3.5 rounded-lg border border-[#1C1917] text-[#1C1917] hover:bg-[#F2EAE0] font-bold text-sm inline-flex items-center justify-center gap-2"
                >
                  <Calendar className="w-4 h-4" />
                  <span>Reservasi Meja Rombongan</span>
                </a>
              </div>

              <div className="pt-2 text-xs text-[#57534E] flex items-start gap-2">
                <MapPin className="w-4 h-4 text-[#9F2B1D] shrink-0 mt-0.5" />
                <span>{data.address}</span>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative aspect-[4/3] rounded-2xl overflow-hidden border border-[#E7DFD3]">
                <Image
                  src={data.heroImage}
                  alt="Hidangan Gurame Bakar Bumbu Malioboro"
                  fill
                  priority
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Digital Menu & Cart */}
      <section id="menu" className="py-16 sm:py-24 bg-white border-b border-[#E7DFD3]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
            <div>
              <p className="text-sm font-bold text-[#9F2B1D] mb-2">Katalog Menu Digital</p>
              <h2 className="text-2xl sm:text-3xl font-extrabold tracking-[-0.02em] text-[#1C1917]">
                Pilih hidangan dan kirim pesanan lewat WhatsApp.
              </h2>
            </div>

            <div className="relative w-full lg:w-72">
              <Search className="w-4 h-4 text-[#57534E] absolute left-3.5 top-1/2 -translate-y-1/2" aria-hidden="true" />
              <label htmlFor="menu-search" className="sr-only">
                Cari nama menu
              </label>
              <input
                id="menu-search"
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Cari gurame, udang, sambal..."
                className="w-full min-h-[44px] pl-10 pr-4 py-2 rounded-lg border border-[#C7BCB0] bg-[#FBF8F3] text-sm text-[#1C1917]"
              />
            </div>
          </div>

          {/* Categories */}
          <div className="flex flex-wrap gap-2 mb-8" role="group" aria-label="Filter kategori menu">
            {data.categories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                aria-pressed={selectedCategory === cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`min-h-[44px] px-4 py-2 rounded-lg text-xs font-bold border transition-colors cursor-pointer ${
                  selectedCategory === cat.id
                    ? 'bg-[#9F2B1D] text-white border-[#9F2B1D]'
                    : 'bg-[#FBF8F3] text-[#44403C] border-[#E7DFD3] hover:border-[#9F2B1D]'
                }`}
              >
                {cat.name}
              </button>
            ))}
          </div>

          {/* Empty state for search (R-27) */}
          {filteredMenus.length === 0 ? (
            <div className="p-10 rounded-xl border border-[#E7DFD3] bg-[#FBF8F3] text-center space-y-3">
              <p className="text-base font-bold text-[#1C1917]">
                Menu &ldquo;{searchQuery}&rdquo; tidak ditemukan.
              </p>
              <p className="text-sm text-[#57534E]">
                Coba kata kunci lain atau tampilkan semua menu.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setSelectedCategory('all');
                }}
                className="min-h-[44px] px-5 py-2 rounded-lg bg-[#9F2B1D] text-white text-sm font-bold cursor-pointer"
              >
                Reset Pencarian
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredMenus.map((item) => {
                const inCart = cart.find((c) => c.item.id === item.id);
                return (
                  <article
                    key={item.id}
                    className="rounded-xl border border-[#E7DFD3] bg-[#FBF8F3] overflow-hidden flex flex-col justify-between"
                  >
                    <div>
                      {item.image && (
                        <div className="relative aspect-[16/10] bg-[#1C1917]">
                          <Image src={item.image} alt={item.name} fill className="object-cover" />
                        </div>
                      )}
                      <div className="p-5 space-y-2">
                        <div className="flex items-center justify-between gap-2 text-xs">
                          <span className="font-bold text-[#9F2B1D]">{item.portion || 'Porsi Reguler'}</span>
                          {item.isSignature && (
                            <span className="font-bold text-[#1C1917]">Menu Andalan</span>
                          )}
                        </div>
                        <h3 className="text-base font-bold text-[#1C1917]">{item.name}</h3>
                        <p className="text-xs sm:text-sm text-[#57534E] leading-relaxed">{item.description}</p>
                      </div>
                    </div>

                    <div className="px-5 py-4 border-t border-[#E7DFD3] bg-white flex items-center justify-between gap-3">
                      <span className="text-base font-extrabold text-[#1C1917] tabular-nums">
                        {formatRupiah(item.price)}
                      </span>

                      {inCart ? (
                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => updateCartQty(item.id, -1)}
                            aria-label={`Kurangi jumlah ${item.name}`}
                            className="min-w-[40px] min-h-[40px] rounded-lg border border-[#C7BCB0] inline-flex items-center justify-center text-[#1C1917] cursor-pointer"
                          >
                            <Minus className="w-4 h-4" />
                          </button>
                          <span className="w-6 text-center text-sm font-bold tabular-nums">{inCart.qty}</span>
                          <button
                            type="button"
                            onClick={() => updateCartQty(item.id, 1)}
                            aria-label={`Tambah jumlah ${item.name}`}
                            className="min-w-[40px] min-h-[40px] rounded-lg bg-[#9F2B1D] text-white inline-flex items-center justify-center cursor-pointer"
                          >
                            <Plus className="w-4 h-4" />
                          </button>
                        </div>
                      ) : (
                        <button
                          type="button"
                          onClick={() => addToCart(item)}
                          className="min-h-[44px] px-4 rounded-lg bg-[#1C1917] hover:bg-[#9F2B1D] text-white text-xs font-bold inline-flex items-center gap-1.5 transition-colors cursor-pointer"
                        >
                          <Plus className="w-4 h-4" />
                          <span>Tambah</span>
                        </button>
                      )}
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* Facilities */}
      <section id="fasilitas" className="py-16 sm:py-20 bg-[#FBF8F3] border-b border-[#E7DFD3]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <p className="text-sm font-bold text-[#9F2B1D] mb-2">Kenyamanan Lokasi</p>
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-[-0.02em] text-[#1C1917]">
              Fasilitas untuk keluarga, arisan, dan rombongan kantor.
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 border-t border-[#D6CBC0] pt-8">
            {data.facilities.map((fac, idx) => (
              <div key={fac.title} className="space-y-1.5">
                <span className="text-xs font-bold text-[#9F2B1D] tabular-nums">0{idx + 1}</span>
                <h3 className="text-base font-bold text-[#1C1917]">{fac.title}</h3>
                <p className="text-sm text-[#57534E] leading-relaxed">{fac.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Reservation Form */}
      <section id="reservasi" className="py-16 sm:py-20 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-8 space-y-2">
            <p className="text-sm font-bold text-[#9F2B1D]">Reservasi Meja</p>
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-[-0.02em] text-[#1C1917]">
              Pesan Meja Lebih Awal untuk Rombongan
            </h2>
          </div>

          <form onSubmit={handleReservationSubmit} noValidate className="rounded-2xl border border-[#E7DFD3] bg-[#FBF8F3] p-6 sm:p-8 space-y-4">
            {formError && (
              <div role="alert" className="p-3.5 rounded-lg bg-[#FEF2F2] border border-[#DC2626] text-[#991B1B] text-sm flex items-start gap-2.5">
                <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
                <span>{formError}</span>
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="r-name" className="block text-xs font-bold text-[#1C1917] mb-1.5">
                  Nama Pemesan *
                </label>
                <input
                  id="r-name"
                  type="text"
                  required
                  placeholder="Nama lengkap Anda"
                  value={reservationForm.name}
                  onChange={(e) => setReservationForm({ ...reservationForm, name: e.target.value })}
                  className="w-full min-h-[44px] px-3.5 py-2.5 rounded-lg border border-[#C7BCB0] bg-white text-sm text-[#1C1917]"
                />
              </div>
              <div>
                <label htmlFor="r-guests" className="block text-xs font-bold text-[#1C1917] mb-1.5">
                  Jumlah Orang
                </label>
                <input
                  id="r-guests"
                  type="number"
                  min="1"
                  max="100"
                  value={reservationForm.guestCount}
                  onChange={(e) => setReservationForm({ ...reservationForm, guestCount: e.target.value })}
                  className="w-full min-h-[44px] px-3.5 py-2.5 rounded-lg border border-[#C7BCB0] bg-white text-sm text-[#1C1917]"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="r-date" className="block text-xs font-bold text-[#1C1917] mb-1.5">
                  Tanggal Kedatangan
                </label>
                <input
                  id="r-date"
                  type="date"
                  value={reservationForm.date}
                  onChange={(e) => setReservationForm({ ...reservationForm, date: e.target.value })}
                  className="w-full min-h-[44px] px-3.5 py-2.5 rounded-lg border border-[#C7BCB0] bg-white text-sm text-[#1C1917]"
                />
              </div>
              <div>
                <label htmlFor="r-time" className="block text-xs font-bold text-[#1C1917] mb-1.5">
                  Jam Kedatangan
                </label>
                <input
                  id="r-time"
                  type="time"
                  value={reservationForm.time}
                  onChange={(e) => setReservationForm({ ...reservationForm, time: e.target.value })}
                  className="w-full min-h-[44px] px-3.5 py-2.5 rounded-lg border border-[#C7BCB0] bg-white text-sm text-[#1C1917]"
                />
              </div>
            </div>

            <div>
              <label htmlFor="r-notes" className="block text-xs font-bold text-[#1C1917] mb-1.5">
                Permintaan Area / Catatan (Opsional)
              </label>
              <textarea
                id="r-notes"
                rows={3}
                placeholder="Contoh: area ruang ber-AC atau dekat musholla..."
                value={reservationForm.notes}
                onChange={(e) => setReservationForm({ ...reservationForm, notes: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-lg border border-[#C7BCB0] bg-white text-sm text-[#1C1917]"
              />
            </div>

            <button
              type="submit"
              className="btn-interactive min-h-[48px] w-full rounded-lg bg-[#9F2B1D] hover:bg-[#7F2015] text-white font-bold text-sm flex items-center justify-center gap-2 cursor-pointer"
            >
              <Send className="w-4 h-4" />
              <span>Kirim Reservasi via WhatsApp</span>
            </button>
          </form>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#1C1917] text-[#D6D3D1] py-10 text-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <strong className="text-white text-sm block">{data.name}</strong>
            <span>Halaman pratinjau konsep website restoran oleh NARA Dev Studio.</span>
          </div>
          <Link href="/" className="text-[#F5B097] hover:text-white font-semibold underline underline-offset-4">
            Kembali ke NARA Dev Studio
          </Link>
        </div>
      </footer>

      {/* Cart Drawer (Escape-closable) */}
      {showCartDrawer && (
        <div role="dialog" aria-modal="true" aria-labelledby="cart-drawer-title" className="fixed inset-0 z-50 flex justify-end">
          <div className="fixed inset-0 bg-black/60" onClick={() => setShowCartDrawer(false)} aria-hidden="true" />
          <div className="relative z-10 w-full max-w-md bg-white h-full flex flex-col justify-between shadow-2xl">
            <div className="px-5 py-4 border-b border-[#E7DFD3] flex items-center justify-between">
              <h2 id="cart-drawer-title" className="text-base font-extrabold text-[#1C1917]">
                Keranjang Pesanan ({totalCartCount})
              </h2>
              <button
                type="button"
                onClick={() => setShowCartDrawer(false)}
                aria-label="Tutup keranjang pesanan"
                className="min-w-[44px] min-h-[44px] rounded-lg border border-[#E7DFD3] inline-flex items-center justify-center text-[#1C1917] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-5">
              {cart.length === 0 ? (
                <div className="py-12 text-center space-y-3">
                  <p className="text-sm font-bold text-[#1C1917]">Keranjang masih kosong.</p>
                  <p className="text-xs text-[#57534E]">
                    Pilih menu terlebih dahulu pada katalog di halaman utama.
                  </p>
                  <button
                    type="button"
                    onClick={() => setShowCartDrawer(false)}
                    className="min-h-[44px] px-5 rounded-lg bg-[#9F2B1D] text-white text-xs font-bold cursor-pointer"
                  >
                    Pilih Menu
                  </button>
                </div>
              ) : (
                <ul className="divide-y divide-[#E7DFD3]">
                  {cart.map(({ item, qty }) => (
                    <li key={item.id} className="py-4 flex items-center justify-between gap-3">
                      <div className="min-w-0">
                        <div className="text-sm font-bold text-[#1C1917] truncate">{item.name}</div>
                        <div className="text-xs text-[#57534E] tabular-nums">
                          {formatRupiah(item.price)} x {qty}
                        </div>
                      </div>
                      <div className="flex items-center gap-1.5 shrink-0">
                        <button
                          type="button"
                          onClick={() => updateCartQty(item.id, -1)}
                          aria-label={`Kurangi ${item.name}`}
                          className="min-w-[36px] min-h-[36px] rounded-md border border-[#C7BCB0] inline-flex items-center justify-center cursor-pointer"
                        >
                          {qty === 1 ? <Trash2 className="w-3.5 h-3.5 text-[#9F2B1D]" /> : <Minus className="w-3.5 h-3.5" />}
                        </button>
                        <span className="w-6 text-center text-xs font-bold tabular-nums">{qty}</span>
                        <button
                          type="button"
                          onClick={() => updateCartQty(item.id, 1)}
                          aria-label={`Tambah ${item.name}`}
                          className="min-w-[36px] min-h-[36px] rounded-md bg-[#9F2B1D] text-white inline-flex items-center justify-center cursor-pointer"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {cart.length > 0 && (
              <div className="p-5 border-t border-[#E7DFD3] bg-[#FBF8F3] space-y-3">
                <div className="flex items-center justify-between text-sm">
                  <span className="font-semibold text-[#57534E]">Total Estimasi</span>
                  <span className="text-lg font-extrabold text-[#1C1917] tabular-nums">
                    {formatRupiah(totalCartPrice)}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={handleCheckoutWa}
                  className="min-h-[48px] w-full rounded-lg bg-[#9F2B1D] hover:bg-[#7F2015] text-white font-bold text-sm flex items-center justify-center gap-2 cursor-pointer"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>Kirim Pesanan via WhatsApp</span>
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Mobile Sticky Bar */}
      <div className="fixed bottom-0 left-0 right-0 z-40 bg-[#1C1917] border-t border-[#332E2A] p-3 sm:hidden flex items-center justify-between gap-3">
        <div className="pl-1">
          <span className="text-[11px] text-[#D6D3D1] block">Pesanan ({totalCartCount} item)</span>
          <span className="text-xs font-bold text-[#F5B097] tabular-nums">{formatRupiah(totalCartPrice)}</span>
        </div>
        <button
          type="button"
          onClick={() => setShowCartDrawer(true)}
          className="min-h-[44px] flex-1 px-4 rounded-lg bg-[#9F2B1D] text-white font-bold text-xs flex items-center justify-center gap-2 cursor-pointer"
        >
          <ShoppingBag className="w-4 h-4" />
          <span>Lihat Pesanan</span>
        </button>
      </div>
    </div>
  );
}
