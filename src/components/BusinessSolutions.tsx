'use client';

import React, { useState } from 'react';
import Link from 'next/link';

interface SolutionScenario {
  id: string;
  painLabel: string;
  title: string;
  before: string;
  after: string;
  suitableFor: string;
  demoHref?: string;
  demoLabel?: string;
}

const scenarios: SolutionScenario[] = [
  {
    id: 'website',
    painLabel: 'Belum punya website resmi',
    title: 'Website Profil Usaha & Katalog WhatsApp',
    before: 'Calon pembeli hanya melihat info terpotong di media sosial atau tautan gratisan, lalu ragu untuk bertanya lebih lanjut.',
    after: 'Usaha tampil kredibel dengan domain sendiri, katalog layanan rapi di HP, kalkulator perkiraan biaya, dan tombol pesan langsung ke WhatsApp.',
    suitableFor: 'Kontraktor, katering, restoran, klinik, bengkel, dan UMKM jasa.',
    demoHref: '/demo/kontraktor-interior',
    demoLabel: 'Lihat Contoh Website Kontraktor',
  },
  {
    id: 'order',
    painLabel: 'Orderan tercecer di WhatsApp',
    title: 'Sistem Manajemen Pesanan (Order Management)',
    before: 'Pesanan pelanggan bercampur di chat pribadi, estimasi harga dihitung manual satu per satu, dan status produksi sering terlewat.',
    after: 'Setiap pesanan tercatat di satu layar dengan kalkulasi biaya otomatis serta tahapan status dari masuk hingga selesai kirim.',
    suitableFor: 'Percetakan, konveksi, katering, dan usaha produksi custom.',
    demoHref: '/demo/ikan-bakar-malioboro',
    demoLabel: 'Lihat Contoh Katalog Order WA',
  },
  {
    id: 'booking',
    painLabel: 'Jadwal & reservasi sering bentrok',
    title: 'Sistem Booking & Penjadwalan Layanan',
    before: 'Admin repot membalas pertanyaan jam kosong secara berulang, sementara jadwal pelanggan rawan dobel.',
    after: 'Pelanggan memilih layanan, tanggal, dan jam tersedia secara mandiri sebelum terkonfirmasi langsung ke tim operasional.',
    suitableFor: 'Klinik gigi, salon, auto detailing, bimbingan belajar, dan jasa survey.',
    demoHref: '/demo/klinik-gigi',
    demoLabel: 'Lihat Contoh Reservasi Klinik',
  },
  {
    id: 'inventory',
    painLabel: 'Stok & laporan masih spreadsheet',
    title: 'Sistem Inventaris, HR & Dashboard Operasional',
    before: 'Rekap kehadiran, stok barang, dan laporan keuangan tersebar di banyak file Excel yang rawan selisih data.',
    after: 'Data tim, stok, dokumen, dan ringkasan harian terpusat dalam satu dashboard dengan hak akses terpisah untuk admin dan pemilik.',
    suitableFor: 'Distributor, toko cabang, perusahaan jasa, dan lembaga pendidikan.',
  },
];

export default function BusinessSolutions() {
  const [activeId, setActiveId] = useState<string>(scenarios[0].id);
  const active = scenarios.find((s) => s.id === activeId) || scenarios[0];

  return (
    <section
      id="solutions"
      className="py-20 sm:py-28 border-y border-[var(--border-subtle)] bg-[var(--bg-surface-elevated)]"
      aria-label="Solusi Masalah Harian UMKM dan Bisnis"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-10 sm:mb-14 reveal">
          <p className="text-sm font-semibold text-[var(--accent)] mb-2">
            Dekat dengan Kendala Harian UMKM
          </p>
          <h2 className="text-[clamp(1.75rem,3vw,2.5rem)] font-extrabold tracking-[-0.025em] text-[var(--text-primary)] leading-[1.16]">
            Pilih kendala yang paling sering terjadi di usaha Anda.
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
            Tidak harus mulai dari sistem besar. Kami bantu selesaikan satu masalah paling menghambat terlebih dahulu.
          </p>
        </div>

        {/* Interactive Explorer */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch reveal">
          {/* Left Selector Buttons */}
          <div
            className="lg:col-span-5 flex flex-col gap-2.5"
            role="tablist"
            aria-label="Daftar kendala operasional bisnis"
          >
            {scenarios.map((item, idx) => {
              const isSelected = item.id === activeId;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  aria-controls={`solution-panel-${item.id}`}
                  onClick={() => setActiveId(item.id)}
                  className={`min-h-[56px] w-full text-left px-5 py-4 rounded-xl border transition-all duration-200 cursor-pointer flex items-center justify-between gap-4 ${
                    isSelected
                      ? 'bg-[var(--bg-surface)] border-[var(--accent)] text-[var(--text-primary)] shadow-xs'
                      : 'bg-transparent border-[var(--border-subtle)] text-[var(--text-secondary)] hover:bg-[var(--bg-surface)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  <span className="flex items-center gap-3.5">
                    <span
                      className={`text-xs font-bold tabular-nums ${
                        isSelected ? 'text-[var(--accent)]' : 'text-[var(--text-muted)]'
                      }`}
                    >
                      0{idx + 1}
                    </span>
                    <span className="text-sm sm:text-base font-bold">{item.painLabel}</span>
                  </span>
                </button>
              );
            })}
          </div>

          {/* Right Detail Panel */}
          <div
            key={active.id}
            id={`solution-panel-${active.id}`}
            role="tabpanel"
            className="lg:col-span-7 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 sm:p-8 lg:p-10 flex flex-col justify-between gap-8 panel-enter"
          >
            <div className="space-y-6">
              <div>
                <div className="text-xs font-semibold text-[var(--accent)] mb-1.5">
                  Rekomendasi Solusi
                </div>
                <h3 className="text-2xl sm:text-3xl font-extrabold tracking-[-0.02em] text-[var(--text-primary)]">
                  {active.title}
                </h3>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-4 rounded-xl bg-[var(--bg-surface-elevated)] border border-[var(--border-subtle)]">
                  <div className="text-xs font-bold text-[var(--text-muted)] mb-1.5">
                    Kondisi Sebelumnya
                  </div>
                  <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                    {active.before}
                  </p>
                </div>
                <div className="p-4 rounded-xl bg-[var(--accent-subtle)] border border-[var(--accent-border)]">
                  <div className="text-xs font-bold text-[var(--accent)] mb-1.5">
                    Setelah Dirapikan
                  </div>
                  <p className="text-sm text-[var(--text-primary)] leading-relaxed">
                    {active.after}
                  </p>
                </div>
              </div>

              <p className="text-xs sm:text-sm text-[var(--text-secondary)]">
                <strong className="text-[var(--text-primary)]">Cocok untuk:</strong> {active.suitableFor}
              </p>
            </div>

            <div className="pt-5 border-t border-[var(--border-subtle)] flex flex-col sm:flex-row sm:items-center gap-3">
              <a
                href="#contact"
                className="btn-interactive min-h-[44px] px-5 py-2.5 rounded-lg text-sm font-semibold bg-[var(--accent)] text-[var(--accent-contrast)] hover:bg-[var(--accent-hover)] inline-flex items-center justify-center"
              >
                Diskusikan Solusi Ini
              </a>
              {active.demoHref && active.demoLabel && (
                <Link
                  href={active.demoHref}
                  className="btn-interactive min-h-[44px] px-5 py-2.5 rounded-lg text-sm font-semibold border border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--text-primary)] hover:bg-[var(--bg-surface-elevated)] inline-flex items-center justify-center"
                >
                  {active.demoLabel}
                </Link>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
