import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../../contexts/AuthContext";
import BaseButton from "../ui/BaseButton";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { login } = useAuth();

  // Check if Firebase is configured (API key is filled)
  const isFirebaseConfigured = !!import.meta.env.VITE_FIREBASE_API_KEY;

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email || !password) return setError("Email dan password wajib diisi.");

    try {
      setError("");
      setLoading(true);
      await login(email, password);
      navigate("/admin/dashboard");
    } catch (err) {
      console.error(err);
      if (err.code === "auth/invalid-credential") {
        setError("Email atau password salah.");
      } else if (err.code === "auth/network-request-failed") {
        setError("Koneksi jaringan terputus.");
      } else {
        setError(err.message || "Gagal masuk ke panel admin.");
      }
    } finally {
      setLoading(false);
    }
  };

  // Demo Login handler for local test when Firebase is not connected yet
  const handleDemoLogin = () => {
    // If not configured, we write a dummy token in localStorage and redirect
    localStorage.setItem("mtsn_admin_demo", "true");
    // Reload to let AuthContext read or just force routing since our ProtectedRoute will handle it
    window.location.href = "/admin/dashboard";
  };

  return (
    <div className="min-h-screen bg-slate-950 flex flex-col items-center justify-center px-6 relative selection:bg-emerald-500 selection:text-slate-950">
      {/* Glow shapes */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-emerald-500/10 rounded-full blur-3xl" />

      <div className="w-full max-w-md bg-slate-900 border border-slate-800 rounded-3xl p-8 shadow-2xl relative z-10 space-y-6">
        {/* Branding header */}
        <div className="text-center space-y-2">
          <Link to="/" className="inline-flex items-center gap-2.5 mb-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-emerald-600 to-teal-500 flex items-center justify-center font-bold text-white text-sm">
              MTs
            </div>
            <span className="font-extrabold text-sm text-white tracking-tight">MTsN Betung</span>
          </Link>
          <h2 className="text-2xl font-extrabold text-white tracking-tight">Masuk Admin</h2>
          <p className="text-slate-400 text-xs">Kelola konten & berita madrasah</p>
        </div>

        {/* Warning banner if Firebase environment variables are empty */}
        {!isFirebaseConfigured && (
          <div className="bg-amber-500/10 border border-amber-500/25 rounded-2xl p-4 space-y-2.5">
            <div className="flex gap-2 text-amber-400 text-xs font-semibold">
              <svg className="w-4 h-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
              </svg>
              <span>Firebase Belum Terkoneksi</span>
            </div>
            <p className="text-[11px] text-slate-400 leading-relaxed">
              Kunci konfigurasi Firebase di file <code className="text-amber-300">.env</code> belum diisi. Anda dapat menggunakan tombol demo di bawah untuk mencoba dashboard admin.
            </p>
            <button
              type="button"
              onClick={handleDemoLogin}
              className="w-full bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold py-2 rounded-xl text-xs transition-colors cursor-pointer"
            >
              Coba Demo Dashboard (Bypass)
            </button>
          </div>
        )}

        {error && (
          <div className="bg-red-500/10 border border-red-500/25 text-red-400 rounded-2xl p-4 text-xs font-medium flex gap-2">
            <svg className="w-4 h-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="space-y-1.5">
            <label htmlFor="email" className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider">Email Address</label>
            <input
              type="email"
              id="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-emerald-500/50 transition-colors"
              placeholder="admin@mtsnbetung.sch.id"
            />
          </div>

          <div className="space-y-1.5">
            <label htmlFor="password" className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider">Password</label>
            <input
              type="password"
              id="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-emerald-500/50 transition-colors"
              placeholder="••••••••"
            />
          </div>

          <BaseButton type="submit" isLoading={loading} className="w-full py-3">
            Masuk ke Dashboard
          </BaseButton>
        </form>

        <div className="text-center pt-2">
          <Link to="/" className="text-xs text-slate-500 hover:text-slate-400 transition-colors">
            ← Kembali ke Website Utama
          </Link>
        </div>
      </div>
    </div>
  );
}
