import React from 'react';

const steps = [
  {
    number: '01',
    title: 'Pahami Masalah',
    description:
      'Kami mendengarkan alur kerja harian, kendala tim, dan target usaha sebelum berbicara soal teknologi.',
    deliverable: 'Ringkasan kebutuhan & ruang lingkup kerja',
  },
  {
    number: '02',
    title: 'Rancang Alur & Biaya',
    description:
      'Menyusun tampilan awal, struktur fitur prioritas, serta estimasi waktu dan biaya yang transparan.',
    deliverable: 'Rancangan antarmuka & kesepakatan jadwal',
  },
  {
    number: '03',
    title: 'Bangun & Uji Bertahap',
    description:
      'Pengembangan dilakukan bertahap dengan pratinjau rutin agar Anda bisa mencoba dan memberi masukan lebih awal.',
    deliverable: 'Pratinjau live yang dapat diuji langsung',
  },
  {
    number: '04',
    title: 'Rilis & Dampingi',
    description:
      'Penerapan ke domain atau server produksi, panduan pemakaian untuk tim, serta dukungan pemeliharaan berkelanjutan.',
    deliverable: 'Website atau sistem aktif siap pakai',
  },
];

export default function Process() {
  return (
    <section
      id="process"
      className="py-20 sm:py-28 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
      aria-label="Cara Kerja NARA Dev"
    >
      <div className="max-w-2xl mb-14 reveal">
        <p className="text-sm font-semibold text-[var(--accent)] mb-2">
          Cara Kerja Studio
        </p>
        <h2 className="text-[clamp(1.75rem,3vw,2.5rem)] font-extrabold tracking-[-0.025em] text-[var(--text-primary)] leading-[1.16]">
          Tahapan rapi, progres jelas di setiap langkah.
        </h2>
        <p className="mt-3 text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
          Tidak ada proses yang tiba-tiba berubah di tengah jalan. Anda mengetahui apa yang sedang dikerjakan dan kapan siap diuji.
        </p>
      </div>

      {/* Horizontal Stepped Track (No identical boxed cards) */}
      <ol className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-6 border-t border-[var(--border-strong)] pt-8">
        {steps.map((step, idx) => (
          <li
            key={step.number}
            className={`space-y-3 reveal reveal-delay-${(idx + 1) * 100}`}
          >
            <div className="flex items-center gap-3">
              <span className="text-sm font-extrabold tabular-nums text-[var(--accent)]">
                {step.number}
              </span>
              <span className="h-[1px] flex-1 bg-[var(--border-subtle)]" aria-hidden="true" />
            </div>

            <h3 className="text-lg font-bold text-[var(--text-primary)]">
              {step.title}
            </h3>

            <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
              {step.description}
            </p>

            <p className="text-xs font-semibold text-[var(--text-muted)] pt-2">
              Hasil: {step.deliverable}
            </p>
          </li>
        ))}
      </ol>
    </section>
  );
}
