import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { getAllNews, deleteNews } from "../../services/news-service";
import LoadingSpinner from "../ui/LoadingSpinner";
import BaseButton from "../ui/BaseButton";

const MOCK_NEWS = [
  {
    id: "mock-1",
    title: "MTsN Betung Meraih Juara Umum Olimpiade Sains Tingkat Kabupaten",
    author: "Humas MTsN",
    imageUrl: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?q=80&w=600&auto=format&fit=crop",
    createdAt: new Date()
  },
  {
    id: "mock-2",
    title: "Penerimaan Peserta Didik Baru (PPDB) Tahun Ajaran 2026/2027 Resmi Dibuka",
    author: "Panitia PPDB",
    imageUrl: "https://images.unsplash.com/photo-1546410531-bb4caa6b424d?q=80&w=600&auto=format&fit=crop",
    createdAt: new Date(Date.now() - 86400000)
  },
  {
    id: "mock-3",
    title: "Kegiatan Ekstrakurikuler Pramuka Membentuk Karakter Mandiri Siswa",
    author: "Pembina Pramuka",
    imageUrl: "https://images.unsplash.com/photo-1502086223501-7ea6ecd79368?q=80&w=600&auto=format&fit=crop",
    createdAt: new Date(Date.now() - 172800000)
  }
];

export default function NewsManagePage() {
  const [newsList, setNewsList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [deletingId, setDeletingId] = useState(null);

  const isDemo = localStorage.getItem("mtsn_admin_demo") === "true";

  async function loadNews() {
    try {
      setLoading(true);
      const data = await getAllNews();
      if (data.length > 0) {
        setNewsList(data);
      } else {
        setNewsList(MOCK_NEWS);
      }
    } catch (error) {
      console.error("Gagal memuat berita:", error);
      // fallback in demo mode or error
      setNewsList(MOCK_NEWS);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadNews();
  }, []);

  const handleDelete = async (id, title, imageUrl) => {
    if (window.confirm(`Apakah Anda yakin ingin menghapus berita:\n"${title}"?`)) {
      try {
        setDeletingId(id);
        if (isDemo || id.startsWith("mock-")) {
          // Local filter state for demo
          setNewsList((prev) => prev.filter((item) => item.id !== id));
        } else {
          // Delete from Firestore
          await deleteNews(id, imageUrl);
          setNewsList((prev) => prev.filter((item) => item.id !== id));
        }
      } catch (error) {
        alert("Gagal menghapus berita: " + error.message);
      } finally {
        setDeletingId(null);
      }
    }
  };

  const filteredNews = newsList.filter((item) => {
    const term = searchTerm.toLowerCase();
    return (
      item.title.toLowerCase().includes(term) ||
      (item.author && item.author.toLowerCase().includes(term))
    );
  });

  const formatDate = (dateObj) => {
    if (!dateObj) return "";
    const date = new Date(dateObj);
    return date.toLocaleDateString("id-ID", {
      day: "numeric",
      month: "short",
      year: "numeric"
    });
  };

  return (
    <div className="space-y-6">
      {/* Header Panel */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-extrabold text-white tracking-tight">Daftar Berita</h2>
          <p className="text-slate-400 text-sm mt-0.5">Kelola publikasi kabar, artikel, dan pengumuman madrasah.</p>
        </div>
        <Link to="/admin/news/create" className="shrink-0">
          <BaseButton>
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4" />
            </svg>
            Tulis Berita Baru
          </BaseButton>
        </Link>
      </div>

      {/* Filter and Search */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 flex items-center justify-between gap-4">
        <div className="relative w-full max-w-md">
          <input
            type="text"
            placeholder="Cari berdasarkan judul atau penulis..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 pl-10 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500/50 transition-colors"
          />
          <svg className="absolute left-3.5 top-3 w-4 h-4 text-slate-505" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
        </div>
        
        <button 
          onClick={loadNews}
          className="p-2.5 bg-slate-950 border border-slate-800 rounded-xl text-slate-400 hover:text-white transition-colors hover:border-slate-700"
          title="Segarkan Data"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 1121.283 8H18" />
          </svg>
        </button>
      </div>

      {/* News Table */}
      {loading ? (
        <div className="py-20">
          <LoadingSpinner />
        </div>
      ) : filteredNews.length > 0 ? (
        <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow-xl">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-950/60 border-b border-slate-800 text-xs font-semibold text-slate-400 uppercase tracking-wider">
                  <th className="px-6 py-4">Judul Berita</th>
                  <th className="px-6 py-4">Penulis</th>
                  <th className="px-6 py-4">Tanggal Rilis</th>
                  <th className="px-6 py-4 text-right">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-850 text-sm">
                {filteredNews.map((item) => (
                  <tr key={item.id} className="hover:bg-slate-850/20 transition-colors">
                    <td className="px-6 py-4 max-w-xs md:max-w-md">
                      <div className="flex items-center gap-4">
                        {item.imageUrl && (
                          <div className="w-12 h-12 rounded-lg overflow-hidden shrink-0 border border-slate-800 bg-slate-950">
                            <img src={item.imageUrl} alt={item.title} className="w-full h-full object-cover" />
                          </div>
                        )}
                        <div className="truncate">
                          <p className="font-bold text-slate-100 truncate">{item.title}</p>
                          {item.id.startsWith("mock-") && (
                            <span className="text-[9px] bg-slate-800 text-slate-400 px-1.5 py-0.5 rounded mt-0.5 inline-block">Demo Data</span>
                          )}
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-slate-300 font-medium whitespace-nowrap">
                      {item.author || "Admin"}
                    </td>
                    <td className="px-6 py-4 text-slate-400 whitespace-nowrap">
                      {formatDate(item.createdAt)}
                    </td>
                    <td className="px-6 py-4 text-right whitespace-nowrap">
                      <div className="flex items-center justify-end gap-3.5">
                        <Link 
                          to={`/admin/news/${item.id}`}
                          className="text-xs font-bold text-emerald-450 hover:text-emerald-400 hover:underline transition-colors"
                        >
                          Edit
                        </Link>
                        <button
                          onClick={() => handleDelete(item.id, item.title, item.imageUrl)}
                          disabled={deletingId === item.id}
                          className="text-xs font-bold text-rose-450 hover:text-rose-400 hover:underline transition-colors disabled:opacity-50 cursor-pointer"
                        >
                          {deletingId === item.id ? "Menghapus..." : "Hapus"}
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ) : (
        <div className="text-center py-20 bg-slate-900 border border-slate-800 rounded-2xl">
          <p className="text-slate-500 text-xs">Belum ada berita terdaftar yang cocok dengan pencarian.</p>
        </div>
      )}
    </div>
  );
}
