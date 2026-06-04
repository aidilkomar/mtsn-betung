import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { getAllNews } from "../../services/news-service";
import LoadingSpinner from "../ui/LoadingSpinner";

export default function DashboardPage() {
  const [newsCount, setNewsCount] = useState(0);
  const [recentNews, setRecentNews] = useState([]);
  const [loading, setLoading] = useState(true);
  
  const isDemo = localStorage.getItem("mtsn_admin_demo") === "true";

  useEffect(() => {
    async function loadStats() {
      try {
        const news = await getAllNews();
        setNewsCount(news.length);
        setRecentNews(news.slice(0, 3));
      } catch (error) {
        console.error("Gagal memuat statistik dashboard:", error);
        // Fallback for mock/demo
        setNewsCount(3);
        setRecentNews([
          { id: "mock-1", title: "MTsN Betung Meraih Juara Umum Olimpiade Sains", author: "Humas MTsN", createdAt: new Date() },
          { id: "mock-2", title: "Penerimaan Peserta Didik Baru (PPDB) Resmi Dibuka", author: "Panitia PPDB", createdAt: new Date() },
          { id: "mock-3", title: "Kegiatan Ekstrakurikuler Pramuka Membentuk Karakter", author: "Pembina Pramuka", createdAt: new Date() }
        ]);
      } finally {
        setLoading(false);
      }
    }

    loadStats();
  }, []);

  const formatDate = (dateObj) => {
    if (!dateObj) return "";
    const date = new Date(dateObj);
    return date.toLocaleDateString("id-ID", {
      day: "numeric",
      month: "short",
      year: "numeric"
    });
  };

  if (loading) return <LoadingSpinner />;

  return (
    <div className="space-y-8">
      {/* Welcome Block */}
      <div>
        <h2 className="text-2xl font-extrabold text-white tracking-tight">Selamat Datang, Admin!</h2>
        <p className="text-slate-400 text-sm mt-1">
          {isDemo 
            ? "Anda masuk menggunakan bypass mode demo. Data yang Anda buat akan disimpan sementara jika database belum terhubung."
            : "Kelola data berita dan website sekolah Anda dari satu panel kontrol terpadu."
          }
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Card 1: News Count */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 flex items-center justify-between group hover:border-emerald-500/20 transition-all duration-300">
          <div className="space-y-1.5">
            <span className="text-slate-400 text-xs font-semibold uppercase tracking-wider">Total Berita</span>
            <div className="text-4xl font-black text-white leading-none tracking-tight">
              {newsCount}
            </div>
            <p className="text-[11px] text-slate-500">Berita terbit di website</p>
          </div>
          <div className="p-4 bg-emerald-500/10 text-emerald-400 rounded-2xl group-hover:scale-105 transition-transform">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 4a2 2 0 012 2v5a2 2 0 01-2 2zM9 9h1.01M9 12h1.01M9 15h1.01M13 9h1.01M13 12h1.01" />
            </svg>
          </div>
        </div>

        {/* Card 2: Admin Status */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 flex items-center justify-between group hover:border-teal-500/20 transition-all duration-300">
          <div className="space-y-1.5">
            <span className="text-slate-400 text-xs font-semibold uppercase tracking-wider">Status Akun</span>
            <div className="text-lg font-bold text-white leading-tight">
              {isDemo ? "Demo User" : "Administrator"}
            </div>
            <p className="text-[11px] text-slate-500">Level Hak Akses: Super</p>
          </div>
          <div className="p-4 bg-teal-500/10 text-teal-400 rounded-2xl group-hover:scale-105 transition-transform">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
            </svg>
          </div>
        </div>

        {/* Card 3: Platform */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 flex items-center justify-between group hover:border-sky-500/20 transition-all duration-300">
          <div className="space-y-1.5">
            <span className="text-slate-400 text-xs font-semibold uppercase tracking-wider">Database</span>
            <div className="text-lg font-bold text-white leading-tight">
              {isDemo ? "Offline / In-Memory" : "Firebase DB"}
            </div>
            <p className="text-[11px] text-slate-500">Firestore cloud sync</p>
          </div>
          <div className="p-4 bg-sky-500/10 text-sky-400 rounded-2xl group-hover:scale-105 transition-transform">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
            </svg>
          </div>
        </div>
      </div>

      {/* Quick Action & Recent News split grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Quick Actions Panel (4 cols) */}
        <div className="lg:col-span-4 bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-4">
          <h3 className="text-sm font-bold text-white uppercase tracking-wider border-b border-slate-800 pb-2">Aksi Cepat</h3>
          <div className="flex flex-col gap-3">
            <Link
              to="/admin/news/create"
              className="flex items-center gap-3 px-4 py-3 bg-emerald-600 hover:bg-emerald-500 text-slate-950 font-bold rounded-xl text-xs transition-colors"
            >
              <svg className="w-4 h-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4" />
              </svg>
              Tulis Berita Baru
            </Link>
            
            <Link
              to="/admin/news"
              className="flex items-center gap-3 px-4 py-3 bg-slate-950 hover:bg-slate-800/80 text-slate-350 border border-slate-800 rounded-xl text-xs font-semibold transition-colors"
            >
              <svg className="w-4 h-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
              </svg>
              Kelola Semua Berita
            </Link>

            <Link
              to="/"
              target="_blank"
              className="flex items-center gap-3 px-4 py-3 bg-slate-950 hover:bg-slate-800/80 text-slate-350 border border-slate-800 rounded-xl text-xs font-semibold transition-colors"
            >
              <svg className="w-4 h-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
              </svg>
              Lihat Website Live
            </Link>
          </div>
        </div>

        {/* Recent Activity Table (8 cols) */}
        <div className="lg:col-span-8 bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-4">
          <h3 className="text-sm font-bold text-white uppercase tracking-wider border-b border-slate-800 pb-2">Berita Terakhir Ditulis</h3>
          
          {recentNews.length > 0 ? (
            <div className="divide-y divide-slate-850">
              {recentNews.map((item) => (
                <div key={item.id} className="py-3 flex items-center justify-between gap-4 first:pt-0 last:pb-0">
                  <div className="min-w-0">
                    <p className="text-xs font-bold text-slate-200 truncate hover:text-emerald-400 transition-colors">
                      <Link to={`/admin/news/${item.id}`}>{item.title}</Link>
                    </p>
                    <span className="text-[10px] text-slate-500 mt-1 block">Oleh {item.author || "Admin"}</span>
                  </div>
                  <div className="shrink-0 flex items-center gap-4">
                    <span className="text-[10px] text-slate-400">{formatDate(item.createdAt)}</span>
                    <Link
                      to={`/admin/news/${item.id}`}
                      className="text-xs font-semibold text-emerald-400 hover:text-emerald-350"
                    >
                      Edit
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-8 text-slate-500 text-xs">Belum ada berita tertulis.</div>
          )}
        </div>
      </div>
    </div>
  );
}
