import type { Metadata } from 'next';
import { Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css';

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  display: 'swap',
  variable: '--font-sans',
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://naradev.web.id';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'NARA Dev Digital Product Studio | Solusi Digital untuk Bisnis',
    template: '%s | NARA Dev Digital Product Studio',
  },
  description:
    'NARA Dev Digital Product Studio membantu UMKM, bisnis, dan organisasi membangun website profesional, sistem operasional, ERP, dan aplikasi mobile sesuai kebutuhan nyata.',
  keywords: [
    'NARA Dev Digital Product Studio',
    'NARA Dev',
    'Digital Product Studio Surabaya',
    'Jasa Pembuatan Website UMKM',
    'Jasa Pembuatan Website Bisnis',
    'Pengembangan Sistem ERP Bisnis',
    'Pembuatan Aplikasi Mobile',
    'Software Development Studio',
  ],
  authors: [{ name: 'NARA Dev Digital Product Studio' }],
  creator: 'NARA Dev Digital Product Studio',
  publisher: 'NARA Dev Digital Product Studio',
  alternates: {
    canonical: '/',
  },
  icons: {
    icon: '/images/IconNara.png',
    shortcut: '/images/IconNara.png',
    apple: '/images/IconNara.png',
  },
  openGraph: {
    title: 'NARA Dev Digital Product Studio | Solusi Digital untuk Bisnis',
    description:
      'Kami membantu bisnis mengubah proses manual, kebutuhan operasional, dan ide menjadi solusi digital yang lebih sederhana, terstruktur, dan siap berkembang.',
    url: siteUrl,
    siteName: 'NARA Dev Digital Product Studio',
    images: [
      {
        url: '/images/IconNara.png',
        width: 800,
        height: 800,
        alt: 'NARA Dev Digital Product Studio',
      },
    ],
    type: 'website',
    locale: 'id_ID',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'NARA Dev Digital Product Studio | Solusi Digital untuk Bisnis',
    description:
      'Solusi digital, dibangun untuk bisnis Anda. Jasa pembuatan website bisnis, sistem operasional, dan aplikasi mobile.',
    images: ['/images/IconNara.png'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'ProfessionalService',
  name: 'NARA Dev Digital Product Studio',
  url: siteUrl,
  logo: `${siteUrl}/images/IconNara.png`,
  image: `${siteUrl}/images/IconNara.png`,
  description:
    'Digital product studio di Surabaya yang berfokus pada pembangunan solusi digital praktis untuk UMKM, bisnis, dan organisasi: website bisnis, business systems, dan aplikasi mobile.',
  telephone: '+6285602743489',
  email: 'naradigital.creative@gmail.com',
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Surabaya',
    addressRegion: 'Jawa Timur',
    addressCountry: 'ID',
  },
  priceRange: '$$',
};

const themeInitScript = `
(function() {
  try {
    var saved = localStorage.getItem('nara-theme');
    var prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    if (saved === 'dark' || (!saved && prefersDark)) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  } catch (e) {}
})();
`;

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id" className={`${plusJakartaSans.variable} scroll-smooth`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-screen flex flex-col font-sans selection:bg-[var(--accent)] selection:text-white">
        {children}
      </body>
    </html>
  );
}
