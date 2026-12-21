import React from 'react';

const principles = [
  {
    number: '01',
    title: 'Dirancang dari Kebutuhan Nyata',
    description:
      'Kami mulai dari kebiasaan kerja dan target bisnis Anda, bukan memaksakan satu template yang sama untuk semua usaha.',
  },
  {
    number: '02',
    title: 'Bahasa Manusia, Bukan Jargon Teknis',
    description:
      'Prioritas fitur, jadwal rilis, dan perkiraan biaya dijelaskan secara langsung agar mudah dipahami oleh pemilik usaha.',
  },
  {
    number: '03',
    title: 'Fondasi Siap Bertumbuh',
    description:
      'Struktur kode dan basis data disusun rapi agar website atau sistem dapat ditambah modulnya seiring bisnis berkembang.',
  },
  {
    number: '04',
    title: 'Tetap Ada Setelah Rilis',
    description:
      'Pekerjaan tidak selesai saat website tayang. Kami menyediakan dukungan pemeliharaan dan penyesuaian berkala bila dibutuhkan.',
  },
];

export default function WhyNara() {
  return (
    <section
      className="py-20 sm:py-24 border-t border-[var(--border-subtle)] bg-[var(--bg-surface-elevated)]"
      aria-label="Prinsip Kerja NARA Dev"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          <div className="lg:col-span-5 space-y-4 reveal-slide">
            <p className="text-sm font-semibold text-[var(--accent)]">
              Prinsip Kerja Kami
            </p>
            <h2 className="text-[clamp(1.75rem,3vw,2.5rem)] font-extrabold tracking-[-0.025em] text-[var(--text-primary)] leading-[1.16]">
              Teknologi seharusnya meringankan kerja tim, bukan menambah kerumitan.
            </h2>
            <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
              Setiap keputusan tampilan dan fitur dipilih karena ada manfaat langsungnya bagi pelanggan atau tim operasional Anda.
            </p>
          </div>

          {/* Typographic Manifesto Grid divided by crisp hairlines (no boxed cards) */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 border-t border-[var(--border-subtle)]">
            {principles.map((item, idx) => (
              <div
                key={item.number}
                className={`py-6 sm:p-7 border-b border-[var(--border-subtle)] ${
                  idx % 2 === 0 ? 'sm:border-r sm:pl-0' : 'sm:pr-0'
                } reveal reveal-delay-${(idx % 2 + 1) * 100}`}
              >
                <div className="text-xs font-bold tabular-nums text-[var(--accent)] mb-2">
                  {item.number}
                </div>
                <h3 className="text-base sm:text-lg font-bold text-[var(--text-primary)]">
                  {item.title}
                </h3>
                <p className="text-sm text-[var(--text-secondary)] leading-relaxed mt-2">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
