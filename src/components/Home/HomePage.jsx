import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { getAllNews } from "../../services/news-service";
import StatCard from "../ui/StatCard";
import NewsCard from "../ui/NewsCard";
import SectionTitle from "../ui/SectionTitle";
import BaseButton from "../ui/BaseButton";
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

export default function HomePage() {
  const [latestNews, setLatestNews] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchLatestNews() {
      try {
        const news = await getAllNews();
        if (news.length > 0) {
          setLatestNews(news.slice(0, 3));
        } else {
          setLatestNews(MOCK_NEWS);
        }
      } catch (error) {
        console.error("Gagal memuat berita teranyar:", error);
        setLatestNews(MOCK_NEWS);
      } finally {
        setLoading(false);
      }
    }
    fetchLatestNews();
  }, []);

  return (
    <div className="space-y-24">
      {/* 1. Hero Section */}
      <section className="relative min-h-[85vh] flex items-center justify-center overflow-hidden px-6 -mt-24 pt-24 bg-slate-950">
        {/* Background glow effects */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-teal-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: "2s" }} />
        
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10 w-full py-12">
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            <span className="text-xs font-semibold tracking-wider text-emerald-400 uppercase bg-emerald-500/10 px-4 py-2 rounded-full inline-block">
              Madrasah Tsanawiyah Negeri Betung
            </span>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-white tracking-tight leading-tight">
              Membentuk Generasi <br className="hidden sm:inline" />
              <span className="bg-gradient-to-r from-emerald-400 to-teal-300 bg-clip-text text-transparent">
                Cerdas & Berakhlak Mulia
              </span>
            </h1>
            <p className="text-slate-350 text-base md:text-lg max-w-xl mx-auto lg:mx-0 leading-relaxed">
              Selamat datang di portal resmi MTsN Betung. Kami mendampingi siswa tumbuh dengan landasan iman, ketakwaan, serta wawasan ilmu pengetahuan yang luas.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start pt-4">
              <Link to="/profil">
                <BaseButton className="w-full sm:w-auto">Jelajahi Profil</BaseButton>
              </Link>
              <Link to="/kontak">
                <BaseButton variant="outline" className="w-full sm:w-auto">Hubungi Kami</BaseButton>
              </Link>
            </div>
          </div>
          
          <div className="lg:col-span-5 flex justify-center">
            <div className="relative w-full max-w-[420px] aspect-[4/5] rounded-3xl overflow-hidden border border-slate-800 shadow-2xl group">
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent z-10" />
              <img
                src="https://images.unsplash.com/photo-1541339907198-e08756dedf3f?q=80&w=600&auto=format&fit=crop"
                alt="Lingkungan Madrasah"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute bottom-6 left-6 right-6 z-20">
                <p className="text-emerald-400 text-xs font-semibold uppercase tracking-wider mb-1">MTsN Betung</p>
                <h3 className="text-white font-bold text-lg">Membangun Masa Depan Gemilang</h3>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Sambutan Kepala Sekolah */}
      <section className="max-w-7xl mx-auto px-6">
        <div className="bg-slate-900/40 border border-slate-900 rounded-3xl p-8 md:p-12 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-4 flex justify-center">
            <div className="relative w-48 h-48 sm:w-56 sm:h-56 rounded-full overflow-hidden border-4 border-emerald-500/20 shadow-xl shadow-emerald-950/20">
              <img
                src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=400&auto=format&fit=crop"
                alt="Kepala Sekolah"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
          
          <div className="lg:col-span-8 space-y-5">
            <div className="text-emerald-400 text-xs font-bold tracking-widest uppercase">
              Sambutan Kepala Madrasah
            </div>
            <h3 className="text-2xl font-extrabold text-white">
              Assalamu'alaikum Warahmatullahi Wabarakatuh
            </h3>
            <p className="text-slate-350 leading-relaxed text-sm md:text-base">
              "Puji syukur kita panjatkan ke hadirat Allah SWT atas segala rahmat-Nya. Di era globalisasi ini, MTsN Betung senantiasa berkomitmen untuk menyajikan pendidikan islami yang adaptif dan inovatif. Kami percaya bahwa setiap anak memiliki potensi emas yang patut diasah dengan pendekatan intelektual, emosional, serta spiritual yang seimbang. Terima kasih atas kepercayaan Bapak/Ibu sekalian kepada lembaga kami."
            </p>
            <div>
              <h4 className="text-white font-bold text-base leading-none">Dra. Hj. Fitriani, M.Pd.</h4>
              <span className="text-xs text-slate-500">Kepala Madrasah Tsanawiyah Negeri Betung</span>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Statistik Sekolah */}
      <section className="max-w-7xl mx-auto px-6">
        <SectionTitle 
          title="Madrasah Dalam Angka" 
          subtitle="Statistik Kami" 
          center 
        />
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <StatCard
            value="450+"
            label="Siswa Aktif"
            icon={
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
              </svg>
            }
          />
          <StatCard
            value="35"
            label="Pendidik Profesional"
            icon={
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
            }
          />
          <StatCard
            value="15"
            label="Rombongan Belajar"
            icon={
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
              </svg>
            }
          />
          <StatCard
            value="10+"
            label="Fasilitas & Lab"
            icon={
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
            }
          />
        </div>
      </section>

      {/* 4. Berita Terbaru */}
      <section className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10">
          <SectionTitle 
            title="Kabar & Aktivitas Terbaru" 
            subtitle="Berita Sekolah" 
            className="mb-0!"
          />
          <Link to="/berita" className="mt-4 md:mt-0 group inline-flex items-center text-sm font-semibold text-emerald-400 hover:text-emerald-300">
            Lihat Semua Berita
            <svg className="ml-1 w-4 h-4 transform group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        </div>

        {loading ? (
          <div className="py-12">
            <LoadingSpinner />
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {latestNews.map((news) => (
              <NewsCard key={news.id} news={news} />
            ))}
          </div>
        )}
      </section>

      {/* 5. Call-To-Action Section */}
      <section className="max-w-7xl mx-auto px-6">
        <div className="relative rounded-3xl overflow-hidden bg-gradient-to-r from-emerald-700 to-teal-600 px-8 py-12 md:py-16 text-center shadow-2xl">
          {/* Decorative shapes */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -mr-20 -mt-20 blur-xl" />
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-black/10 rounded-full -ml-20 -mb-20 blur-xl" />
          
          <div className="relative z-10 max-w-2xl mx-auto space-y-6">
            <h3 className="text-3xl font-extrabold text-white leading-tight">
              Ingin Menjadi Bagian dari MTsN Betung?
            </h3>
            <p className="text-emerald-100 text-sm md:text-base leading-relaxed">
              Bergabunglah dengan lingkungan belajar yang suportif, islami, dan berorientasi masa depan. Informasi pendaftaran siswa baru dan kunjungan sekolah dapat diakses melalui tombol di bawah.
            </p>
            <div className="pt-4 flex justify-center gap-4">
              <Link to="/kontak">
                <BaseButton variant="secondary" className="bg-white hover:bg-slate-100 text-slate-900 border-none shadow-lg">
                  Hubungi PPDB
                </BaseButton>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}