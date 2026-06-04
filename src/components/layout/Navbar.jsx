import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  const menus = [
    { name: "Home", link: "/" },
    { name: "Profil", link: "/profil" },
    { name: "Berita", link: "/berita" },
    { name: "Kontak", link: "/kontak" }
  ];

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 10) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setIsOpen(false);
  }, [location.pathname]);

  const isActive = (path) => {
    if (path === "/") {
      return location.pathname === "/";
    }
    return location.pathname.startsWith(path);
  };

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        scrolled
          ? "bg-slate-950/80 backdrop-blur-md border-b border-slate-900/80 py-3 shadow-lg"
          : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        {/* Brand/Logo */}
        <Link to="/" className="flex items-center gap-3 group">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-emerald-600 to-teal-500 flex items-center justify-center font-bold text-white text-lg shadow-md shadow-emerald-500/10 group-hover:scale-105 transition-transform duration-300">
            MTs
          </div>
          <div>
            <h1 className="font-extrabold text-base md:text-lg text-white leading-none tracking-tight">
              MTsN Betung
            </h1>
            <span className="text-[10px] text-emerald-400 font-medium tracking-wide uppercase">
              Madrasah Unggul
            </span>
          </div>
        </Link>

        {/* Desktop Menus */}
        <div className="hidden md:flex items-center gap-8">
          {menus.map((menu) => (
            <Link
              key={menu.link}
              to={menu.link}
              className={`text-sm font-medium transition-colors duration-300 relative py-1 ${
                isActive(menu.link)
                  ? "text-emerald-400 font-semibold"
                  : "text-slate-300 hover:text-white"
              }`}
            >
              {menu.name}
              {isActive(menu.link) && (
                <span className="absolute bottom-0 left-0 w-full h-0.5 bg-gradient-to-r from-emerald-500 to-teal-400 rounded-full" />
              )}
            </Link>
          ))}
          
          <Link
            to="/admin/login"
            className="text-xs font-semibold text-slate-400 hover:text-white border border-slate-800 hover:border-slate-700 bg-slate-900/50 hover:bg-slate-900 px-4 py-2 rounded-xl transition-all duration-300"
          >
            Admin Panel
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden text-slate-300 hover:text-white focus:outline-none p-1.5 bg-slate-900/50 border border-slate-800 rounded-xl"
          aria-label="Toggle menu"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            {isOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </div>

      {/* Mobile Drawer Dropdown */}
      <div
        className={`md:hidden absolute top-full left-0 w-full bg-slate-950/95 border-b border-slate-900 backdrop-blur-lg transition-all duration-300 ease-in-out ${
          isOpen ? "opacity-100 translate-y-0 visible" : "opacity-0 -translate-y-4 invisible pointer-events-none"
        }`}
      >
        <div className="px-6 py-6 flex flex-col gap-4">
          {menus.map((menu) => (
            <Link
              key={menu.link}
              to={menu.link}
              className={`text-base font-semibold py-2 px-3 rounded-lg transition-colors ${
                isActive(menu.link)
                  ? "text-emerald-400 bg-emerald-500/5"
                  : "text-slate-300 hover:text-white hover:bg-slate-900/50"
              }`}
            >
              {menu.name}
            </Link>
          ))}
          <div className="h-px bg-slate-900 my-2" />
          <Link
            to="/admin/login"
            className="text-center font-semibold text-slate-300 border border-slate-800 bg-slate-900/50 px-4 py-2.5 rounded-xl transition-colors hover:bg-slate-900 hover:text-white"
          >
            Admin Panel
          </Link>
        </div>
      </div>
    </nav>
  );
}