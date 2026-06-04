import React, { useState, useEffect } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { getNewsById } from "../../services/news-service";
import LoadingSpinner from "../ui/LoadingSpinner";
import BaseButton from "../ui/BaseButton";

// Mock news data fallback
const MOCK_NEWS = [
  {
    id: "mock-1",
    title: "MTsN Betung Meraih Juara Umum Olimpiade Sains Tingkat Kabupaten",
    content: "Siswa-siswi Madrasah Tsanawiyah Negeri Betung kembali menorehkan prestasi gemilang dengan menyabet gelar Juara Umum pada ajang Olimpiade Sains tingkat Kabupaten Banyuasin tahun ini. Keberhasilan ini didapatkan setelah membawa pulang 3 medali emas, 2 perak, dan 1 perunggu dalam berbagai cabang kompetisi matematika dan sains.\n\nKepala Madrasah mengungkapkan rasa bangganya terhadap dedikasi para siswa dan guru pembina. Prestasi ini tidak didapat secara instan melainkan hasil dari latihan insentif yang dilakukan setiap sore di sekolah.\n\nDiharapkan pencapaian ini menjadi batu loncatan bagi para siswa untuk bersiap menghadapi kompetisi serupa di tingkat provinsi yang akan berlangsung bulan depan.",
    imageUrl: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?q=80&w=600&auto=format&fit=crop",
    author: "Humas MTsN",
    createdAt: new Date()
  },
  {
    id: "mock-2",
    title: "Penerimaan Peserta Didik Baru (PPDB) Tahun Ajaran 2026/2027 Resmi Dibuka",
    content: "Pendaftaran siswa baru untuk tahun ajaran 2026/2027 telah resmi dibuka secara daring maupun luring. Calon wali murid dapat mengisi berkas registrasi melalui website resmi ini atau langsung datang ke posko PPDB di lingkungan Madrasah dengan menaati alur pendaftaran yang telah disediakan.\n\nPersyaratan administrasi mencakup fotokopi kartu keluarga, akta kelahiran, pasfoto terbaru, serta surat keterangan lulus dari Sekolah Dasar (SD) atau Madrasah Ibtidaiyah (MI) asal.\n\nProses pendaftaran gelombang pertama ini akan dibuka hingga akhir bulan depan sebelum dilanjutkan ke tahap seleksi berkas dan tes wawancara.",
    imageUrl: "https://images.unsplash.com/photo-1546410531-bb4caa6b424d?q=80&w=600&auto=format&fit=crop",
    author: "Panitia PPDB",
    createdAt: new Date(Date.now() - 86400000)
  },
  {
    id: "mock-3",
    title: "Kegiatan Ekstrakurikuler Pramuka Membentuk Karakter Mandiri Siswa",
    content: "Dalam rangka membentuk karakter kepemimpinan, kemandirian, dan kerjasama tim, kegiatan ekstrakurikuler kepramukaan di MTsN Betung mengadakan perkemahan sabtu minggu (Persami). Kegiatan ini diikuti oleh seluruh siswa kelas VII dengan antusiasme yang tinggi serta pendampingan penuh dari pembina Pramuka.\n\nSelama perkemahan, para siswa dibekali dengan keterampilan bertahan hidup (survival skills), sandi pramuka, tali-temali, serta ditutup dengan api unggun gembira.\n\nMenurut Kepala Sekolah, Pramuka merupakan media penempaan watak yang efektif di luar kelas agar anak didik peka secara sosial.",
    imageUrl: "https://images.unsplash.com/photo-1502086223501-7ea6ecd79368?q=80&w=600&auto=format&fit=crop",
    author: "Pembina Pramuka",
    createdAt: new Date(Date.now() - 172800000)
  }
];

export default function NewsDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [news, setNews] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchNewsDetail() {
      try {
        setLoading(true);
        setError("");
        
        // If it's a mock ID
        if (id && id.startsWith("mock-")) {
          const mockItem = MOCK_NEWS.find((item) => item.id === id);
          if (mockItem) {
            setNews(mockItem);
          } else {
            throw new Error("Berita tidak ditemukan.");
          }
        } else {
          // Fetch from Firestore
          const docData = await getNewsById(id);
          setNews(docData);
        }
      } catch (err) {
        console.error("Gagal memuat berita:", err);
        setError(err.message || "Gagal memuat berita dari server.");
      } finally {
        setLoading(false);
      }
    }

    fetchNewsDetail();
  }, [id]);

  const formatDate = (dateObj) => {
    if (!dateObj) return "";
    const date = new Date(dateObj);
    return date.toLocaleDateString("id-ID", {
      day: "numeric",
      month: "long",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit"
    });
  };

  if (loading) return <LoadingSpinner fullPage />;

  if (error || !news) {
    return (
      <div className="max-w-2xl mx-auto px-6 py-20 text-center space-y-6">
        <div className="text-red-500 text-5xl font-extrabold">404</div>
        <h2 className="text-white font-bold text-xl">Berita Tidak Ditemukan</h2>
        <p className="text-slate-400 text-sm">{error || "Halaman berita yang Anda cari tidak tersedia."}</p>
        <Link to="/berita" className="inline-block">
          <BaseButton>Kembali ke Berita</BaseButton>
        </Link>
      </div>
    );
  }

  const defaultImage = "https://images.unsplash.com/photo-1546410531-bb4caa6b424d?q=80&w=1200&auto=format&fit=crop";

  return (
    <article className="max-w-3xl mx-auto px-6 space-y-8">
      {/* Back Button */}
      <div>
        <Link
          to="/berita"
          className="inline-flex items-center text-sm font-semibold text-slate-400 hover:text-emerald-450 transition-colors"
        >
          <svg className="mr-2 w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
          </svg>
          Kembali ke Berita
        </Link>
      </div>

      {/* Header Info */}
      <div className="space-y-4">
        <h1 className="text-3xl sm:text-4xl font-extrabold text-white leading-tight tracking-tight">
          {news.title}
        </h1>
        <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-slate-400 border-b border-slate-900 pb-4">
          <span className="flex items-center gap-1.5">
            <svg className="w-4 h-4 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
            </svg>
            Oleh {news.author || "Admin"}
          </span>
          <span className="flex items-center gap-1.5">
            <svg className="w-4 h-4 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
            {formatDate(news.createdAt)}
          </span>
        </div>
      </div>

      {/* Main Image */}
      <div className="w-full aspect-video rounded-3xl overflow-hidden border border-slate-900 shadow-2xl bg-slate-950">
        <img
          src={news.imageUrl || defaultImage}
          alt={news.title}
          className="w-full h-full object-cover"
        />
      </div>

      {/* Main Content Paragraphs */}
      <div className="text-slate-300 leading-relaxed text-base md:text-lg space-y-6">
        {news.content.split("\n\n").map((paragraph, index) => (
          <p key={index}>{paragraph}</p>
        ))}
      </div>
    </article>
  );
}
