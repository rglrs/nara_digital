# DESIGN.md — NARA Dev Digital Product Studio

## Identity
- **Brand:** NARA Dev Digital Product Studio (`naradev.web.id`), Surabaya, Indonesia
- **Founders:** Fina (Product & Design), Ragil (Development & Technology)
- **Logo Assets:** Existing brand marks preserved (`public/images/LogoNara1.png`, `public/images/LogoNara1-dark.png`, `public/images/IconNara.png`)
- **Audience:** Pelaku UMKM, pemilik bisnis lokal (kuliner, katering, klinik, otomotif, kontraktor), dan organisasi yang ingin mendigitalisasi operasional atau meningkatkan kredibilitas online.

## Personality & Mood
- **User Brief:** Tegas, bersih, hangat, dan dekat dengan UMKM.
- **Voice:** Bahasa Indonesia yang lugas, ramah, membumi, tanpa istilah pemasaran kosong atau jargon AI. Menjelaskan manfaat nyata untuk operasional bisnis.

## Dials
- `Dial: ENERGY 2 / RHYTHM 2 / MOTION 3`
  - **ENERGY 2 (Balanced):** Percaya diri dan profesional tanpa berteriak; satu titik fokus utama di setiap layar.
  - **RHYTHM 2 (Consistent with purposeful breaks):** Komposisi antar bagian bervariasi (split hero dengan switcher proyek nyata, indeks layanan asimetris, eksplorator masalah UMKM interaktif, daftar studi kasus + live demo, kutipan editorial, alur kerja bertahap) sehingga tidak menjadi barisan kartu yang seragam.
  - **MOTION 3 (Dynamic & Choreographed):** Koreografi gerak yang terasa hidup saat digulir dan berinteraksi (staggered scroll-reveal terkoordinasi, transisi tab/switcher halus, indikator progres baca di atas halaman, interaksi kalkulator dan filter yang responsif), tanpa animasi berulang tanpa ujung (`animate-pulse`, floating loop) dan menghormati `prefers-reduced-motion`.

## Theme & Palette (Light + Dark Toggle Mandatory)
Warna utama dan aksen diselaraskan langsung dengan warna tinta arang pada `LogoNara1.png` dan warna alabaster hangat pada `LogoNara1-dark.png`, dipadukan dengan aksen terakota/tembaga hangat agar terasa tegas, bersih, dan dekat dengan UMKM (menghindari gradien biru-ungu generik AI). Seluruh pasangan teks terverifikasi WCAG AA (>= 5.4:1).

### Light Mode (Warm Paper & Obsidian Ink)
- **Canvas (`--bg-primary`):** `#FAF8F4` (Warm Paper)
- **Surface (`--bg-surface`):** `#FFFFFF`
- **Elevated Surface (`--bg-surface-elevated`):** `#F2EFE9` (Warm Stone)
- **Border Subtle / Strong:** `#E3DDD3` / `#C9C0B2`
- **Primary Ink (`--text-primary`):** `#141921` (16.63:1 on `#FAF8F4`)
- **Secondary Ink (`--text-secondary`):** `#474F5C` (7.79:1 on `#FAF8F4`)
- **Muted Ink (`--text-muted`):** `#5A6270` (5.80:1 on `#FAF8F4`, 6.15:1 on `#FFFFFF`)
- **Deliberate Accent (`--accent`):** `#B53D12` (Burnt Terracotta, 5.44:1 on `#FAF8F4`, 5.77:1 on `#FFFFFF`; hover `#96300C`)
- **Accent Subtle / Border:** `#FDF1EC` / `#F2C9B8`

### Dark Mode (Obsidian Charcoal & Warm Alabaster)
- **Canvas (`--bg-primary`):** `#0E1116`
- **Surface (`--bg-surface`):** `#161B22`
- **Elevated Surface (`--bg-surface-elevated`):** `#1E242E`
- **Border Subtle / Strong:** `#272E3A` / `#3B4454`
- **Primary Ink (`--text-primary`):** `#F3F1EC` (16.75:1 on `#0E1116`)
- **Secondary Ink (`--text-secondary`):** `#B8BEC9` (10.13:1 on `#0E1116`)
- **Muted Ink (`--text-muted`):** `#9CA3B0` (6.82:1 on `#161B22`)
- **Deliberate Accent (`--accent`):** `#F07C4A` (Warm Copper, 6.92:1 on `#0E1116`, 6.33:1 on `#161B22`; hover `#F5966C`)
- **Accent Subtle / Border:** `#2B1810` / `#5E2E1A`

## Typography
- **Primary Sans-Serif:** `Plus Jakarta Sans` (dirancang oleh Tokotype Indonesia; modern, bersih, geometris-tegas namun tetap hangat untuk pembaca Indonesia, digunakan untuk seluruh judul dan isi).
- **Scale & Hierarchy:** Skala tipografi responsif (`clamp()` / breakpoint step) dengan bobot kontras tinggi (700/800 untuk judul ketat `-0.025em`, 400/500 untuk isi berjarak nyaman `1.65`). Tidak menggunakan label uppercase berjarak lebar atau monospace besar sebagai dekorasi.

## Identity Motif & Radius System
- **Identity Motif:** Penomoran indeks studio (`01`, `02`, ...) dengan garis batas tipis hangat (`1px solid var(--border-subtle)`) dan satu aksen terakota hanya pada titik interaksi utama (tombol aksi primer, status aktif, dan indikator fokus).
- **Border Radius:** Terukur untuk hierarki: `6px` untuk tag/chip fungsional, `8px` untuk tombol & input, `12px-16px` untuk kontainer konten utama. Tidak menyeragamkan semua elemen menjadi bentuk kapsul (`rounded-full`).
- **Glass & Shadow Caps:** `backdrop-filter` hanya digunakan pada navbar saat digulir (maks 1 elemen). Shadow dipakai selektif pada modal/drawer dan kartu fokus saja.

## Industry Demo Palettes (5 Live Demos)
Setiap halaman demo mempertahankan identitas warna industrinya masing-masing dengan kepatuhan penuh pada antislop (tanpa testimoni fiktif, tanpa angka klaim buatan, tanpa emoji di UI, tanpa em dash, kontras >= 4.5:1, navigasi mobile & aksesibilitas keyboard penuh):
1. **Ikan Bakar Malioboro (`/demo/ikan-bakar-malioboro`):** Warm Cream `#FBF8F3` + Charcoal `#1C1917` + Sambal Terracotta `#9F2B1D`.
2. **Katering Pernikahan (`/demo/katering-pernikahan`):** Ivory `#FBF9F5` + Deep Espresso `#231D19` + Deep Forest `#1E3A2F` & Warm Bronze `#825115`.
3. **Klinik Gigi (`/demo/klinik-gigi`):** Clean Mint Paper `#F6FAFA` + Deep Teal Ink `#0F2A2E` + Clinical Teal `#0F6B75`.
4. **Auto Detailing (`/demo/auto-detailing`):** Carbon Dark `#101214` (sesuai konteks bengkel coating/pencahayaan studio mobil) + Surface `#181B20` + Ivory `#F4F4F5` + Warm Amber `#E5A033`.
5. **Kontraktor & Interior (`/demo/kontraktor-interior`):** Alabaster `#F7F8FA` + Deep Architectural Navy `#0F2242` + Cobalt `#1B499B` & Brass Gold `#EAB839` (di atas Navy).

## Content Honesty Policy (R-17, R-18, R-23, R-36, R-38)
- **Main NARA Site:** Metrik nyata (`6+ Digital Projects`, `6+ Digital Solutions`, `3+ Years of Experience`) dan testimoni klien nyata (`Ziven`, `Labisal`, `Umzah`, `Candra`) dipertahankan tanpa tambahan klaim fiktif atau rating bintang buatan.
- **5 Demo Pages:** Seluruh testimoni fiktif dan klaim statistik/rating buatan dihapus; digantikan dengan fitur fungsional murni (katalog menu/layanan, kalkulator estimasi interaktif, perbandingan spesifikasi nyata, alur kerja, dan formulir pemesanan WhatsApp) dengan label jelas bahwa halaman merupakan pratinjau konsep oleh NARA Dev.
