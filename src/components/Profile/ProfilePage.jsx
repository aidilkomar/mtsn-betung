import React from "react";
import SectionTitle from "../ui/SectionTitle";
import BaseCard from "../ui/BaseCard";

export default function ProfilePage() {
  const facilities = [
    {
      title: "Gedung Ruang Kelas",
      description: "Gedung kelas yang nyaman, bersih, dan dilengkapi dengan kipas angin serta media proyektor untuk mendukung proses belajar mengajar."
    },
    {
      title: "Laboratorium Komputer",
      description: "Fasilitas komputer modern dengan koneksi internet berkecepatan tinggi untuk menunjang pembelajaran TIK dan ujian online."
    },
    {
      title: "Perpustakaan Madrasah",
      description: "Koleksi buku lengkap mulai dari buku mata pelajaran, ensiklopedia, hingga novel fiksi untuk mendukung literasi siswa."
    },
    {
      title: "Lab IPA",
      description: "Dilengkapi dengan berbagai alat peraga sains, mikroskop, dan bahan eksperimen kimia/biologi dasar untuk praktikum."
    },
    {
      title: "Lapangan Serbaguna",
      description: "Lapangan outdoor yang luas untuk upacara bendera, kegiatan olahraga (futsal, basket, voli), serta kegiatan pentas seni."
    },
    {
      title: "Masjid Baitul Ilmi",
      description: "Masjid di dalam area sekolah yang luas sebagai pusat pembinaan ibadah, sholat jamaah, sholat dhuha, dan kajian keagamaan."
    }
  ];

  return (
    <div className="max-w-7xl mx-auto px-6 space-y-16">
      {/* Page Header */}
      <div>
        <SectionTitle
          title="Profil Madrasah"
          subtitle="Tentang Kami"
        />
        <p className="text-slate-400 max-w-3xl leading-relaxed">
          Kenali lebih dekat Madrasah Tsanawiyah Negeri Betung, sejarah perjuangan kami, mimpi besar kami dalam mendidik putra-putri bangsa, serta fasilitas penunjang yang tersedia.
        </p>
      </div>

      {/* Sejarah Singkat */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <div className="space-y-4">
          <h3 className="text-2xl font-bold text-white tracking-tight">Sejarah Singkat</h3>
          <div className="h-1 w-12 bg-emerald-500 rounded-full" />
          <p className="text-slate-350 leading-relaxed text-sm md:text-base">
            Madrasah Tsanawiyah Negeri Betung didirikan untuk merespon kebutuhan masyarakat akan pendidikan tingkat menengah yang tidak hanya berfokus pada kecakapan akademik umum, tetapi juga dibekali dengan pemahaman agama Islam yang kokoh. 
          </p>
          <p className="text-slate-350 leading-relaxed text-sm md:text-base">
            Sejak awal didirikan hingga kini bertransformasi menjadi Madrasah Negeri, MTsN Betung terus melakukan pembenahan kurikulum, peningkatan sarana prasarana, serta membina tenaga pendidik yang berkompeten. Kami bangga telah melahirkan ribuan alumni yang kini berkiprah di berbagai bidang profesional dengan tetap memegang teguh nilai akhlakul karimah.
          </p>
        </div>
        <div className="rounded-2xl overflow-hidden border border-slate-800 shadow-xl aspect-video bg-slate-900">
          <img
            src="https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?q=80&w=600&auto=format&fit=crop"
            alt="Sejarah sekolah"
            className="w-full h-full object-cover"
          />
        </div>
      </section>

      {/* Visi & Misi */}
      <section className="bg-slate-900/30 border border-slate-900 rounded-3xl p-8 md:p-12 grid grid-cols-1 md:grid-cols-12 gap-8">
        <div className="md:col-span-5 space-y-3">
          <span className="text-emerald-400 text-xs font-bold uppercase tracking-widest">Arah & Tujuan</span>
          <h3 className="text-3xl font-extrabold text-white">Visi & Misi</h3>
          <p className="text-slate-400 text-sm leading-relaxed">
            Menjadi acuan dalam membentuk kepribadian siswa yang seimbang antara kemajuan IPTEK dan penguatan IMTAK.
          </p>
        </div>
        
        <div className="md:col-span-7 space-y-6">
          <div className="bg-slate-950/60 p-6 rounded-2xl border border-slate-850">
            <h4 className="font-bold text-emerald-400 text-base mb-2">Visi Sekolah</h4>
            <p className="text-white font-medium italic text-base leading-relaxed">
              "Terwujudnya insan yang religius, unggul dalam prestasi, cerdas dalam Iptek, dan berwawasan lingkungan."
            </p>
          </div>
          
          <div className="bg-slate-950/60 p-6 rounded-2xl border border-slate-850 space-y-3">
            <h4 className="font-bold text-emerald-400 text-base mb-2">Misi Sekolah</h4>
            <ol className="list-decimal list-inside space-y-2 text-slate-300 text-sm leading-relaxed">
              <li>Menyelenggarakan tata kelola madrasah yang berintegritas dan transparan berbasis akhlak mulia.</li>
              <li>Meningkatkan mutu proses belajar mengajar dengan mengintegrasikan nilai keislaman dan teknologi informasi.</li>
              <li>Menumbuhkan semangat berkompetisi secara sehat di bidang akademik maupun non-akademik.</li>
              <li>Menciptakan lingkungan madrasah yang bersih, asri, sehat, dan kondusif untuk mendukung kenyamanan belajar.</li>
            </ol>
          </div>
        </div>
      </section>

      {/* Fasilitas */}
      <section className="space-y-8">
        <SectionTitle
          title="Fasilitas Madrasah"
          subtitle="Sarana & Prasarana"
        />
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {facilities.map((fac, idx) => (
            <BaseCard
              key={idx}
              title={fac.title}
              description={fac.description}
              hoverEffect={true}
            />
          ))}
        </div>
      </section>
    </div>
  );
}
