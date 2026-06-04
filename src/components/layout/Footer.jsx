import React from "react";
import { Link } from "react-router-dom";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-950 border-t border-slate-900 pt-16 pb-8 text-slate-400 text-sm">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-10 mb-12">
        {/* About Column */}
        <div className="flex flex-col gap-4">
          <Link to="/" className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-gradient-to-tr from-emerald-600 to-teal-500 flex items-center justify-center font-bold text-white text-base">
              MTs
            </div>
            <h2 className="font-extrabold text-base text-white tracking-tight">
              MTsN Betung
            </h2>
          </Link>
          <p className="leading-relaxed text-slate-400 mt-2">
            Madrasah Tsanawiyah Negeri Betung berkomitmen untuk menyelenggarakan pendidikan berkualitas, mengintegrasikan nilai-nilai Islam dengan ilmu pengetahuan dan teknologi demi mencetak generasi unggul berakhlak mulia.
          </p>
        </div>

        {/* Quick Links Column */}
        <div className="flex flex-col gap-4">
          <h3 className="font-bold text-white tracking-wide text-sm uppercase border-b border-slate-900 pb-2">
            Navigasi Cepat
          </h3>
          <ul className="space-y-2.5">
            <li>
              <Link to="/" className="hover:text-emerald-400 transition-colors">Home</Link>
            </li>
            <li>
              <Link to="/profil" className="hover:text-emerald-400 transition-colors">Profil Sekolah</Link>
            </li>
            <li>
              <Link to="/berita" className="hover:text-emerald-400 transition-colors">Berita & Pengumuman</Link>
            </li>
            <li>
              <Link to="/kontak" className="hover:text-emerald-400 transition-colors">Kontak</Link>
            </li>
            <li>
              <Link to="/admin/login" className="hover:text-emerald-400 transition-colors">Login Admin</Link>
            </li>
          </ul>
        </div>

        {/* Contact Info Column */}
        <div className="flex flex-col gap-4">
          <h3 className="font-bold text-white tracking-wide text-sm uppercase border-b border-slate-900 pb-2">
            Hubungi Kami
          </h3>
          <ul className="space-y-3">
            <li className="flex items-start gap-3">
              <svg className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              <span>Jl. Raya Palembang-Betung, Kec. Betung, Kab. Banyuasin, Sumatera Selatan.</span>
            </li>
            <li className="flex items-center gap-3">
              <svg className="w-5 h-5 text-emerald-400 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.94.725l.548 2.2a1 1 0 01-.321.988l-1.305.98a10.582 10.582 0 004.872 4.872l.98-1.305a1 1 0 01.988-.321l2.2.548a1 1 0 01.725.94V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
              <span>+62 812-3456-7890</span>
            </li>
            <li className="flex items-center gap-3">
              <svg className="w-5 h-5 text-emerald-400 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
              <span>info@mtsnbetung.sch.id</span>
            </li>
          </ul>
        </div>
      </div>

      {/* Copyright */}
      <div className="max-w-7xl mx-auto px-6 border-t border-slate-900/60 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-slate-500">
        <p>© {currentYear} Madrasah Tsanawiyah Negeri Betung. Hak Cipta Dilindungi.</p>
        <div className="flex gap-4">
          <span className="hover:text-slate-400 transition-colors">Kebijakan Privasi</span>
          <span>•</span>
          <span className="hover:text-slate-400 transition-colors">Syarat Ketentuan</span>
        </div>
      </div>
    </footer>
  );
}
