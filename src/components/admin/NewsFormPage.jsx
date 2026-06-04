import React, { useState, useEffect } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { getNewsById, createNews, updateNews, uploadImage } from "../../services/news-service";
import LoadingSpinner from "../ui/LoadingSpinner";
import BaseButton from "../ui/BaseButton";

export default function NewsFormPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEdit = !!id;

  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("Admin");
  const [content, setContent] = useState("");
  
  // Image Options: 'file' or 'url'
  const [imageType, setImageType] = useState("url");
  const [imageUrl, setImageUrl] = useState("");
  const [imageFile, setImageFile] = useState(null);
  const [imagePreview, setImagePreview] = useState("");

  const [loading, setLoading] = useState(false);
  const [pageLoading, setPageLoading] = useState(false);
  const [error, setError] = useState("");

  const isDemo = localStorage.getItem("mtsn_admin_demo") === "true";

  // If in edit mode, fetch existing news item
  useEffect(() => {
    if (isEdit) {
      async function loadNewsDetails() {
        try {
          setPageLoading(true);
          setError("");
          
          if (isDemo || id.startsWith("mock-")) {
            // Simulate editing a mock item
            // Let's create static fallbacks for mock IDs
            const mockNewsList = [
              {
                id: "mock-1",
                title: "MTsN Betung Meraih Juara Umum Olimpiade Sains Tingkat Kabupaten",
                author: "Humas MTsN",
                content: "Siswa-siswi Madrasah Tsanawiyah Negeri Betung kembali menorehkan prestasi gemilang dengan menyabet gelar Juara Umum pada ajang Olimpiade Sains tingkat Kabupaten Banyuasin tahun ini. Keberhasilan ini didapatkan setelah membawa pulang 3 medali emas, 2 perak, dan 1 perunggu dalam berbagai cabang kompetisi matematika dan sains.",
                imageUrl: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?q=80&w=600&auto=format&fit=crop"
              },
              {
                id: "mock-2",
                title: "Penerimaan Peserta Didik Baru (PPDB) Tahun Ajaran 2026/2027 Resmi Dibuka",
                author: "Panitia PPDB",
                content: "Pendaftaran siswa baru untuk tahun ajaran 2026/2027 telah resmi dibuka secara daring maupun luring. Calon wali murid dapat mengisi berkas registrasi melalui website resmi ini atau langsung datang ke posko PPDB di lingkungan Madrasah dengan menaati alur pendaftaran yang telah disediakan.",
                imageUrl: "https://images.unsplash.com/photo-1546410531-bb4caa6b424d?q=80&w=600&auto=format&fit=crop"
              },
              {
                id: "mock-3",
                title: "Kegiatan Ekstrakurikuler Pramuka Membentuk Karakter Mandiri Siswa",
                author: "Pembina Pramuka",
                content: "Dalam rangka membentuk karakter kepemimpinan, kemandirian, dan kerjasama tim, kegiatan ekstrakurikuler kepramukaan di MTsN Betung mengadakan perkemahan sabtu minggu (Persami). Kegiatan ini diikuti oleh seluruh siswa kelas VII dengan antusiasme yang tinggi serta pendampingan penuh dari pembina Pramuka.",
                imageUrl: "https://images.unsplash.com/photo-1502086223501-7ea6ecd79368?q=80&w=600&auto=format&fit=crop"
              }
            ];
            const item = mockNewsList.find((news) => news.id === id);
            if (item) {
              setTitle(item.title);
              setAuthor(item.author);
              setContent(item.content);
              setImageUrl(item.imageUrl);
              setImagePreview(item.imageUrl);
            } else {
              throw new Error("Berita demo tidak ditemukan.");
            }
          } else {
            // Real fetch from Firestore
            const item = await getNewsById(id);
            setTitle(item.title);
            setAuthor(item.author);
            setContent(item.content);
            setImageUrl(item.imageUrl);
            setImagePreview(item.imageUrl);
          }
        } catch (err) {
          console.error("Gagal memuat berita:", err);
          setError("Gagal memuat berita untuk diedit: " + err.message);
        } finally {
          setPageLoading(false);
        }
      }
      loadNewsDetails();
    }
  }, [id, isEdit, isDemo]);

  // Handle local image file selections
  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImageFile(file);
      // Create local preview URL
      const previewUrl = URL.createObjectURL(file);
      setImagePreview(previewUrl);
    }
  };

  const handleUrlChange = (e) => {
    const url = e.target.value;
    setImageUrl(url);
    setImagePreview(url);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!title.trim() || !content.trim()) {
      return setError("Judul dan isi berita wajib diisi.");
    }

    try {
      setError("");
      setLoading(true);

      let finalImageUrl = imageUrl;

      // Handle file upload if image type is set to file and a new file is chosen
      if (imageType === "file" && imageFile) {
        if (isDemo) {
          // Mock uploading delay
          await new Promise((resolve) => setTimeout(resolve, 800));
          finalImageUrl = imagePreview; // Use the blob url as mock url
        } else {
          finalImageUrl = await uploadImage(imageFile);
        }
      }

      const newsData = {
        title,
        content,
        author,
        imageUrl: finalImageUrl
      };

      if (isDemo || (isEdit && id.startsWith("mock-"))) {
        // Simulate save
        await new Promise((resolve) => setTimeout(resolve, 600));
        alert(isEdit ? "Berita demo diperbarui!" : "Berita demo baru ditambahkan!");
      } else {
        // Save to Firebase Firestore
        if (isEdit) {
          await updateNews(id, newsData);
        } else {
          await createNews(newsData);
        }
      }

      navigate("/admin/news");
    } catch (err) {
      console.error("Gagal menyimpan berita:", err);
      setError("Gagal menyimpan berita: " + (err.message || err.toString()));
    } finally {
      setLoading(false);
    }
  };

  if (pageLoading) return <LoadingSpinner fullPage />;

  return (
    <div className="space-y-6 max-w-4xl">
      {/* Header and Back navigation */}
      <div>
        <Link to="/admin/news" className="text-xs font-semibold text-slate-450 hover:text-white flex items-center gap-1.5 mb-2">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
          </svg>
          Kembali ke Daftar Berita
        </Link>
        <h2 className="text-2xl font-extrabold text-white tracking-tight">
          {isEdit ? "Edit Berita" : "Tulis Berita Baru"}
        </h2>
        <p className="text-slate-400 text-sm mt-0.5">
          {isEdit ? "Perbarui informasi pada berita terpilih." : "Terbitkan info atau pengumuman baru untuk dibaca siswa."}
        </p>
      </div>

      {error && (
        <div className="bg-red-500/10 border border-red-500/25 text-red-400 rounded-2xl p-4 text-xs font-medium flex gap-2">
          <svg className="w-4 h-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <span>{error}</span>
        </div>
      )}

      {/* Form Container */}
      <form onSubmit={handleSubmit} className="bg-slate-900 border border-slate-800 rounded-3xl p-6 md:p-8 space-y-6 shadow-xl">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Main Info Inputs (left 2/3 cols) */}
          <div className="md:col-span-2 space-y-5">
            <div className="space-y-1.5">
              <label htmlFor="title" className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Judul Berita</label>
              <input
                type="text"
                id="title"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Masukkan judul berita yang menarik"
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-emerald-500/50 transition-colors"
              />
            </div>

            <div className="space-y-1.5">
              <label htmlFor="author" className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Nama Penulis</label>
              <input
                type="text"
                id="author"
                required
                value={author}
                onChange={(e) => setAuthor(e.target.value)}
                placeholder="Contoh: Humas MTsN Betung"
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-emerald-500/50 transition-colors"
              />
            </div>
            
            <div className="space-y-1.5">
              <label htmlFor="content" className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Isi Berita</label>
              <textarea
                id="content"
                required
                rows="10"
                value={content}
                onChange={(e) => setContent(e.target.value)}
                placeholder="Tulis artikel berita secara lengkap di sini. Gunakan baris baru ganda untuk memisahkan paragraf."
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-emerald-500/50 transition-colors resize-none leading-relaxed"
              ></textarea>
            </div>
          </div>

          {/* Media Inputs & Preview (right 1/3 col) */}
          <div className="space-y-5">
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider block">Gambar Berita</span>
            
            {/* Image Selector Choice */}
            <div className="flex bg-slate-950 p-1 rounded-xl border border-slate-800">
              <button
                type="button"
                onClick={() => setImageType("url")}
                className={`flex-1 text-center py-2 text-xs font-semibold rounded-lg transition-colors cursor-pointer ${
                  imageType === "url" ? "bg-slate-900 text-emerald-450 border border-slate-800" : "text-slate-400"
                }`}
              >
                Gunakan URL
              </button>
              <button
                type="button"
                onClick={() => setImageType("file")}
                className={`flex-1 text-center py-2 text-xs font-semibold rounded-lg transition-colors cursor-pointer ${
                  imageType === "file" ? "bg-slate-900 text-emerald-450 border border-slate-800" : "text-slate-400"
                }`}
              >
                Unggah File
              </button>
            </div>

            {/* URL Input */}
            {imageType === "url" && (
              <div className="space-y-1.5">
                <input
                  type="url"
                  value={imageUrl}
                  onChange={handleUrlChange}
                  placeholder="https://images.unsplash.com/..."
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-xs text-white focus:outline-none focus:border-emerald-500/50 transition-colors"
                />
                <span className="text-[10px] text-slate-500 block leading-tight">Paste link gambar online dari Unsplash atau sumber lainnya.</span>
              </div>
            )}

            {/* File Input */}
            {imageType === "file" && (
              <div className="space-y-1.5">
                <div className="relative border-2 border-dashed border-slate-800 hover:border-emerald-500/20 rounded-xl p-4 flex flex-col items-center justify-center text-center cursor-pointer bg-slate-950 transition-colors group">
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleFileChange}
                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                  />
                  <svg className="w-8 h-8 text-slate-500 mb-2 group-hover:text-emerald-400 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" />
                  </svg>
                  <span className="text-xs font-semibold text-slate-400">Pilih File Gambar</span>
                  <span className="text-[10px] text-slate-600 mt-1 block">JPG, PNG, atau WEBP</span>
                </div>
              </div>
            )}

            {/* Image Preview thumbnail container */}
            <div className="aspect-video w-full rounded-2xl overflow-hidden border border-slate-800 bg-slate-950 flex items-center justify-center relative">
              {imagePreview ? (
                <img src={imagePreview} alt="Preview thumbnail" className="w-full h-full object-cover" />
              ) : (
                <div className="text-center p-4">
                  <svg className="mx-auto h-8 w-8 text-slate-700 mb-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                  <span className="text-[10px] text-slate-500">Pratinjau gambar akan muncul di sini</span>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-4 border-t border-slate-800 pt-6">
          <BaseButton type="submit" isLoading={loading}>
            {isEdit ? "Simpan Perubahan" : "Terbitkan Berita"}
          </BaseButton>
          <Link to="/admin/news">
            <BaseButton variant="secondary" type="button">
              Batal
            </BaseButton>
          </Link>
        </div>
      </form>
    </div>
  );
}
