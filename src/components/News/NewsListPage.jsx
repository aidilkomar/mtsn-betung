import React, { useState, useEffect } from "react";
import { getAllNews } from "../../services/news-service";
import NewsCard from "../ui/NewsCard";
import SectionTitle from "../ui/SectionTitle";
import LoadingSpinner from "../ui/LoadingSpinner";

// Mock news data if database is empty initially
const MOCK_NEWS = [
  {
    id: "mock-1",
    title: "MTsN Betung Meraih Juara Umum Olimpiade Sains Tingkat Kabupaten",
    content: "Siswa-siswi Madrasah Tsanawiyah Negeri Betung kembali menorehkan prestasi gemilang dengan menyabet gelar Juara Umum pada ajang Olimpiade Sains tingkat Kabupaten Banyuasin tahun ini. Keberhasilan ini didapatkan setelah membawa pulang 3 medali emas, 2 perak, dan 1 perunggu dalam berbagai cabang kompetisi matematika dan sains.",
    imageUrl: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?q=80&w=600&auto=format&fit=crop",
    author: "Humas MTsN",
    createdAt: new Date()
  },
  {
    id: "mock-2",
    title: "Penerimaan Peserta Didik Baru (PPDB) Tahun Ajaran 2026/2027 Resmi Dibuka",
    content: "Pendaftaran siswa baru untuk tahun ajaran 2026/2027 telah resmi dibuka secara daring maupun luring. Calon wali murid dapat mengisi berkas registrasi melalui website resmi ini atau langsung datang ke posko PPDB di lingkungan Madrasah dengan menaati alur pendaftaran yang telah disediakan.",
    imageUrl: "https://images.unsplash.com/photo-1546410531-bb4caa6b424d?q=80&w=600&auto=format&fit=crop",
    author: "Panitia PPDB",
    createdAt: new Date(Date.now() - 86400000)
  },
  {
    id: "mock-3",
    title: "Kegiatan Ekstrakurikuler Pramuka Membentuk Karakter Mandiri Siswa",
    content: "Dalam rangka membentuk karakter kepemimpinan, kemandirian, dan kerjasama tim, kegiatan ekstrakurikuler kepramukaan di MTsN Betung mengadakan perkemahan sabtu minggu (Persami). Kegiatan ini diikuti oleh seluruh siswa kelas VII dengan antusiasme yang tinggi serta pendampingan penuh dari pembina Pramuka.",
    imageUrl: "https://images.unsplash.com/photo-1502086223501-7ea6ecd79368?q=80&w=600&auto=format&fit=crop",
    author: "Pembina Pramuka",
    createdAt: new Date(Date.now() - 172800000)
  }
];

export default function NewsListPage() {
  const [newsList, setNewsList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    async function fetchNews() {
      try {
        const data = await getAllNews();
        if (data.length > 0) {
          setNewsList(data);
        } else {
          setNewsList(MOCK_NEWS);
        }
      } catch (error) {
        console.error("Gagal mengambil data berita:", error);
        setNewsList(MOCK_NEWS);
      } finally {
        setLoading(false);
      }
    }
    fetchNews();
  }, []);

  const filteredNewsList = newsList.filter((news) => {
    const term = searchTerm.toLowerCase();
    return (
      news.title.toLowerCase().includes(term) ||
      news.content.toLowerCase().includes(term) ||
      (news.author && news.author.toLowerCase().includes(term))
    );
  });

  return (
    <div className="max-w-7xl mx-auto px-6 space-y-12">
      {/* Header and Search Box */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="max-w-xl">
          <SectionTitle
            title="Berita & Pengumuman"
            subtitle="Kabar Madrasah"
            className="mb-4!"
          />
          <p className="text-slate-400 text-sm leading-relaxed">
            Ikuti terus perkembangan aktivitas siswa, prestasi akademik, pengumuman resmi, dan aneka agenda kegiatan di lingkungan MTsN Betung.
          </p>
        </div>

        {/* Search Input */}
        <div className="relative w-full md:w-80 shrink-0">
          <input
            type="text"
            placeholder="Cari berita..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-slate-900 border border-slate-800 rounded-xl px-4 py-2.5 pl-10 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500/50 transition-colors"
          />
          <svg
            className="absolute left-3.5 top-3 w-4 h-4 text-slate-500"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
            />
          </svg>
        </div>
      </div>

      {/* Grid List */}
      {loading ? (
        <div className="py-20">
          <LoadingSpinner />
        </div>
      ) : filteredNewsList.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredNewsList.map((news) => (
            <NewsCard key={news.id} news={news} />
          ))}
        </div>
      ) : (
        <div className="text-center py-20 bg-slate-900/20 border border-slate-900 rounded-2xl">
          <svg
            className="mx-auto h-12 w-12 text-slate-650 mb-3"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="1.5"
              d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
            />
          </svg>
          <h3 className="text-white font-bold text-base mb-1">Berita Tidak Ditemukan</h3>
          <p className="text-slate-500 text-xs">Coba cari kata kunci lainnya.</p>
        </div>
      )}
    </div>
  );
}
