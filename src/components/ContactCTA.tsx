'use client';

import React, { useState } from 'react';
import { studioConfig } from '@/data/studioConfig';
import { Mail, MessageSquare, CheckCircle2, AlertCircle } from 'lucide-react';

export default function ContactCTA() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    business: '',
    projectType: 'Business Website',
    message: '',
  });

  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [errorMsg, setErrorMsg] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      setStatus('error');
      setErrorMsg('Mohon lengkapi nama, alamat email, dan gambaran kebutuhan bisnis Anda.');
      return;
    }

    setErrorMsg('');
    setStatus('submitting');

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (!res.ok) {
        const data = await res.json().catch(() => null);
        throw new Error(data?.error || 'Server email sedang tidak merespons. Silakan kirim langsung lewat WhatsApp atau email di samping.');
      }

      setStatus('success');
    } catch (err: unknown) {
      const message =
        err instanceof Error
          ? err.message
          : 'Pengiriman formulir gagal. Anda tetap bisa langsung menghubungi kami lewat WhatsApp atau email.';
      setErrorMsg(message);
      setStatus('error');
    }
  };

  const generateWhatsAppUrl = () => {
    const text = encodeURIComponent(
      `Halo NARA Dev Studio, saya ${formData.name || 'calon klien'}${
        formData.business ? ` dari ${formData.business}` : ''
      }. Saya ingin berkonsultasi mengenai ${formData.projectType}:\n\n${
        formData.message || 'Kebutuhan website / sistem bisnis.'
      }`
    );
    return `https://wa.me/${studioConfig.contacts.whatsapp}?text=${text}`;
  };

  const generateMailtoUrl = () => {
    const subject = encodeURIComponent(
      `[Diskusi Proyek] ${formData.name || 'Klien'} - ${formData.projectType}`
    );
    const body = encodeURIComponent(
      `Halo Tim NARA Dev,\n\nNama: ${formData.name}\nEmail: ${formData.email}\nBisnis: ${
        formData.business || '-'
      }\nJenis Kebutuhan: ${formData.projectType}\n\nPesan Kebutuhan:\n${formData.message}`
    );
    return `mailto:${studioConfig.contacts.email}?subject=${subject}&body=${body}`;
  };

  return (
    <section
      id="contact"
      className="py-20 sm:py-28 border-t border-[var(--border-subtle)] bg-[var(--bg-surface-elevated)]"
      aria-label="Kontak dan Diskusi Proyek"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 sm:p-10 lg:p-14 reveal">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Left Column: Direct Consultation Context */}
            <div className="lg:col-span-5 space-y-6">
              <div className="space-y-3">
                <p className="text-sm font-semibold text-[var(--accent)]">
                  Mulai Diskusi
                </p>
                <h2 className="text-[clamp(1.75rem,3vw,2.4rem)] font-extrabold tracking-[-0.025em] text-[var(--text-primary)] leading-[1.16]">
                  Ceritakan kendala atau rencana digital usaha Anda.
                </h2>
                <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
                  Belum yakin harus mulai dari website profil atau sistem operasional? Obrolkan saja dulu, konsultasi awal gratis tanpa komitmen.
                </p>
              </div>

              <ul className="space-y-2.5 pt-4 border-t border-[var(--border-subtle)] text-sm text-[var(--text-secondary)]">
                <li>
                  <strong className="text-[var(--text-primary)]">Anggaran fleksibel:</strong> Prioritas fitur disusun menyesuaikan kebutuhan usaha Anda.
                </li>
                <li>
                  <strong className="text-[var(--text-primary)]">Estimasi tertulis:</strong> Ruang lingkup kerja dan jadwal disepakati jelas sebelum mulai.
                </li>
              </ul>

              <div className="pt-4 border-t border-[var(--border-subtle)] space-y-3">
                <div className="text-xs font-bold text-[var(--text-muted)]">
                  Hubungi langsung:
                </div>

                <div className="space-y-2.5">
                  <a
                    href={generateWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="min-h-[52px] flex items-center gap-3.5 px-4 py-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] hover:border-[var(--accent)] text-[var(--text-primary)] transition-colors"
                  >
                    <MessageSquare className="w-5 h-5 text-[var(--accent)] shrink-0" />
                    <div className="min-w-0">
                      <div className="text-xs text-[var(--text-muted)]">WhatsApp Studio</div>
                      <div className="text-sm font-semibold truncate">
                        {studioConfig.contacts.whatsappDisplay}
                      </div>
                    </div>
                  </a>

                  <a
                    href={`mailto:${studioConfig.contacts.email}`}
                    className="min-h-[52px] flex items-center gap-3.5 px-4 py-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] hover:border-[var(--accent)] text-[var(--text-primary)] transition-colors"
                  >
                    <Mail className="w-5 h-5 text-[var(--accent)] shrink-0" />
                    <div className="min-w-0">
                      <div className="text-xs text-[var(--text-muted)]">Email Studio</div>
                      <div className="text-sm font-semibold truncate">
                        {studioConfig.contacts.email}
                      </div>
                    </div>
                  </a>
                </div>
              </div>
            </div>

            {/* Right Column: Project Brief Form */}
            <div className="lg:col-span-7 bg-[var(--bg-primary)] p-5 sm:p-8 rounded-xl border border-[var(--border-subtle)]">
              {status === 'success' ? (
                <div className="py-6 space-y-5 panel-enter" role="status" aria-live="polite">
                  <div className="flex items-center gap-3 text-[var(--text-primary)]">
                    <CheckCircle2 className="w-6 h-6 text-[var(--accent)] shrink-0" />
                    <h3 className="text-xl font-bold">Pesan Anda Berhasil Terkirim</h3>
                  </div>

                  <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                    Terima kasih, <strong className="text-[var(--text-primary)]">{formData.name}</strong>. Ringkasan kebutuhan proyek Anda sudah masuk ke inbox kami di{' '}
                    <span className="font-semibold text-[var(--text-primary)]">{studioConfig.contacts.email}</span>. Kami merespons maksimal 1x24 jam kerja.
                  </p>

                  <div className="p-4 rounded-lg bg-[var(--bg-surface)] border border-[var(--border-subtle)] text-sm space-y-1.5">
                    <div>
                      <span className="text-[var(--text-muted)]">Kebutuhan: </span>
                      <span className="font-semibold text-[var(--text-primary)]">{formData.projectType}</span>
                    </div>
                    {formData.business && (
                      <div>
                        <span className="text-[var(--text-muted)]">Bisnis: </span>
                        <span className="font-semibold text-[var(--text-primary)]">{formData.business}</span>
                      </div>
                    )}
                    <div>
                      <span className="text-[var(--text-muted)]">Email: </span>
                      <span className="font-semibold text-[var(--text-primary)]">{formData.email}</span>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-3 pt-1">
                    <a
                      href={generateWhatsAppUrl()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-interactive min-h-[44px] inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg text-sm font-semibold bg-[var(--accent)] text-[var(--accent-contrast)] hover:bg-[var(--accent-hover)]"
                    >
                      <MessageSquare className="w-4 h-4" />
                      <span>Lanjut via WhatsApp</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        setStatus('idle');
                        setFormData({
                          name: '',
                          email: '',
                          business: '',
                          projectType: 'Business Website',
                          message: '',
                        });
                      }}
                      className="min-h-[44px] px-4 py-2.5 rounded-lg text-sm font-semibold border border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--text-primary)] hover:bg-[var(--bg-surface-elevated)] cursor-pointer"
                    >
                      Kirim Pesan Lain
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4" noValidate>
                  <h3 className="text-lg font-bold text-[var(--text-primary)]">
                    Formulir Ringkasan Kebutuhan
                  </h3>

                  {status === 'error' && errorMsg && (
                    <div
                      role="alert"
                      className="p-4 rounded-lg text-sm bg-[var(--accent-subtle)] text-[var(--text-primary)] border border-[var(--accent)] space-y-2"
                    >
                      <div className="flex items-start gap-2.5">
                        <AlertCircle className="w-5 h-5 text-[var(--accent)] shrink-0 mt-0.5" />
                        <span>{errorMsg}</span>
                      </div>
                      <div className="flex flex-wrap gap-3 pl-7 text-xs font-semibold">
                        <a
                          href={generateWhatsAppUrl()}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-[var(--accent)] underline underline-offset-4"
                        >
                          Kirim lewat WhatsApp
                        </a>
                        <a
                          href={generateMailtoUrl()}
                          className="text-[var(--accent)] underline underline-offset-4"
                        >
                          Buka di Aplikasi Email
                        </a>
                      </div>
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="contact-name" className="block text-xs font-bold text-[var(--text-primary)] mb-1.5">
                        Nama Anda *
                      </label>
                      <input
                        type="text"
                        id="contact-name"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="Nama lengkap Anda"
                        className="w-full min-h-[44px] px-3.5 py-2.5 rounded-lg text-sm bg-[var(--bg-surface)] border border-[var(--border-strong)] text-[var(--text-primary)] placeholder:text-[var(--text-muted)]"
                      />
                    </div>

                    <div>
                      <label htmlFor="contact-business" className="block text-xs font-bold text-[var(--text-primary)] mb-1.5">
                        Nama Usaha / Organisasi
                      </label>
                      <input
                        type="text"
                        id="contact-business"
                        value={formData.business}
                        onChange={(e) => setFormData({ ...formData, business: e.target.value })}
                        placeholder="Nama usaha (opsional)"
                        className="w-full min-h-[44px] px-3.5 py-2.5 rounded-lg text-sm bg-[var(--bg-surface)] border border-[var(--border-strong)] text-[var(--text-primary)] placeholder:text-[var(--text-muted)]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="contact-email" className="block text-xs font-bold text-[var(--text-primary)] mb-1.5">
                        Alamat Email *
                      </label>
                      <input
                        type="email"
                        id="contact-email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="email@domainanda.com"
                        className="w-full min-h-[44px] px-3.5 py-2.5 rounded-lg text-sm bg-[var(--bg-surface)] border border-[var(--border-strong)] text-[var(--text-primary)] placeholder:text-[var(--text-muted)]"
                      />
                    </div>

                    <div>
                      <label htmlFor="contact-type" className="block text-xs font-bold text-[var(--text-primary)] mb-1.5">
                        Jenis Kebutuhan
                      </label>
                      <select
                        id="contact-type"
                        value={formData.projectType}
                        onChange={(e) => setFormData({ ...formData, projectType: e.target.value })}
                        className="w-full min-h-[44px] px-3.5 py-2.5 rounded-lg text-sm bg-[var(--bg-surface)] border border-[var(--border-strong)] text-[var(--text-primary)]"
                      >
                        <option value="Business Website">Website Profil Usaha & UMKM</option>
                        <option value="Booking & Reservation System">Sistem Booking & Reservasi</option>
                        <option value="Inventory & Management System">Sistem Inventaris & Manajemen</option>
                        <option value="Order Management">Sistem Manajemen Pesanan</option>
                        <option value="Custom Business Dashboard">Dashboard & ERP Internal</option>
                        <option value="Aplikasi Mobile">Aplikasi Mobile</option>
                        <option value="Lainnya / Kebutuhan Kustom">Lainnya / Kebutuhan Kustom</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="contact-message" className="block text-xs font-bold text-[var(--text-primary)] mb-1.5">
                      Gambaran Masalah atau Kebutuhan *
                    </label>
                    <textarea
                      id="contact-message"
                      required
                      rows={4}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Ceritakan proses usaha yang ingin dirapikan atau website yang ingin dibuat..."
                      className="w-full px-3.5 py-2.5 rounded-lg text-sm bg-[var(--bg-surface)] border border-[var(--border-strong)] text-[var(--text-primary)] placeholder:text-[var(--text-muted)]"
                    />
                  </div>

                  <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <button
                      type="submit"
                      disabled={status === 'submitting'}
                      className="btn-interactive min-h-[48px] w-full sm:w-auto px-6 py-3 rounded-lg text-sm font-semibold bg-[var(--accent)] text-[var(--accent-contrast)] hover:bg-[var(--accent-hover)] disabled:opacity-60 cursor-pointer"
                    >
                      {status === 'submitting' ? 'Sedang Mengirim Pesan...' : 'Kirim Ringkasan Kebutuhan'}
                    </button>
                    <p className="text-xs text-[var(--text-muted)]">
                      Konsultasi awal gratis dan tanpa kewajiban.
                    </p>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
