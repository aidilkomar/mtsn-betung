import React, { useState } from "react";
import SectionTitle from "../ui/SectionTitle";
import BaseButton from "../ui/BaseButton";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: ""
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    
    // Simulate API call
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
      setFormData({ name: "", email: "", subject: "", message: "" });
    }, 1200);
  };

  return (
    <div className="max-w-7xl mx-auto px-6 space-y-16">
      {/* Header */}
      <div>
        <SectionTitle
          title="Hubungi Kami"
          subtitle="Kontak & Lokasi"
        />
        <p className="text-slate-400 max-w-3xl leading-relaxed">
          Punya pertanyaan seputar penerimaan siswa baru, kemitraan, atau ingin menyampaikan kritik dan saran? Silakan hubungi kami melalui formulir atau kontak di bawah ini.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        {/* Contact Info & Map (Left Column) */}
        <div className="lg:col-span-5 space-y-8">
          <div className="space-y-6 bg-slate-900/30 border border-slate-900 rounded-3xl p-6 md:p-8">
            <h3 className="text-xl font-bold text-white">Informasi Hubung</h3>
            
            <div className="flex gap-4">
              <div className="w-10 h-10 rounded-xl bg-emerald-500/10 text-emerald-400 flex items-center justify-center shrink-0">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              </div>
              <div>
                <h4 className="text-white font-semibold text-sm">Alamat Sekolah</h4>
                <p className="text-slate-400 text-xs mt-1 leading-relaxed">
                  Jl. Raya Palembang-Betung, Kec. Betung, Kab. Banyuasin, Sumatera Selatan.
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="w-10 h-10 rounded-xl bg-emerald-500/10 text-emerald-400 flex items-center justify-center shrink-0">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.94.725l.548 2.2a1 1 0 01-.321.988l-1.305.98a10.582 10.582 0 004.872 4.872l.98-1.305a1 1 0 01.988-.321l2.2.548a1 1 0 01.725.94V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
              </div>
              <div>
                <h4 className="text-white font-semibold text-sm">Telepon & WhatsApp</h4>
                <p className="text-slate-400 text-xs mt-1 leading-relaxed">
                  +62 812-3456-7890
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="w-10 h-10 rounded-xl bg-emerald-500/10 text-emerald-400 flex items-center justify-center shrink-0">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </div>
              <div>
                <h4 className="text-white font-semibold text-sm">Email Resmi</h4>
                <p className="text-slate-400 text-xs mt-1 leading-relaxed">
                  info@mtsnbetung.sch.id
                </p>
              </div>
            </div>
          </div>

          {/* Map Embed (Betung Banyuasin area) */}
          <div className="h-64 rounded-3xl overflow-hidden border border-slate-900 shadow-lg relative bg-slate-900">
            <iframe
              title="Google Map MTsN Betung"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15939.814392437021!2d104.22556534571994!3d-2.92985834892404!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e3b97a224ba361f%3A0xe6bf44b9ffbe8645!2sBetung%2C%20Kab.%20Banyuasin%2C%20Sumatera%20Selatan!5e0!3m2!1sid!2sid!4v1717464000000!5m2!1sid!2sid"
              className="w-full h-full border-0 grayscale opacity-80 hover:grayscale-0 hover:opacity-100 transition-all duration-500"
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>
        </div>

        {/* Inquiry Form (Right Column) */}
        <div className="lg:col-span-7 bg-slate-900/20 border border-slate-900 rounded-3xl p-8 shadow-xl">
          {submitted ? (
            <div className="h-full flex flex-col items-center justify-center text-center space-y-4 py-12">
              <div className="w-16 h-16 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 rounded-full flex items-center justify-center text-3xl">
                ✓
              </div>
              <h3 className="text-xl font-bold text-white">Pesan Terkirim!</h3>
              <p className="text-slate-400 text-sm max-w-sm">
                Terima kasih telah menghubungi kami. Tim administrasi MTsN Betung akan segera memproses pesan Anda.
              </p>
              <BaseButton onClick={() => setSubmitted(false)} variant="outline" className="mt-4">
                Kirim Pesan Baru
              </BaseButton>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <h3 className="text-xl font-bold text-white">Kirim Pesan</h3>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label htmlFor="name" className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Nama Lengkap</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-emerald-500/50 transition-colors"
                    placeholder="Masukkan nama Anda"
                  />
                </div>
                <div className="space-y-2">
                  <label htmlFor="email" className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Alamat Email</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-emerald-500/50 transition-colors"
                    placeholder="nama@email.com"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label htmlFor="subject" className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Subjek</label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  required
                  value={formData.subject}
                  onChange={handleChange}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-emerald-500/50 transition-colors"
                  placeholder="Contoh: Info PPDB"
                />
              </div>

              <div className="space-y-2">
                <label htmlFor="message" className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Pesan Anda</label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows="5"
                  value={formData.message}
                  onChange={handleChange}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-emerald-500/50 transition-colors resize-none"
                  placeholder="Tulis pesan Anda di sini..."
                ></textarea>
              </div>

              <BaseButton type="submit" isLoading={loading} className="w-full sm:w-auto">
                Kirim Pesan
              </BaseButton>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
