import React, { useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import Navbar from "./Navbar.jsx";
import Footer from "./Footer.jsx";

// Scroll restoration component to reset view to top on route change
function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

export default function RootLayout() {
  return (
    <div className="flex flex-col min-h-screen bg-slate-950 text-white selection:bg-emerald-500 selection:text-slate-950">
      <ScrollToTop />
      <Navbar />
      
      {/* Page Content area with top margin to account for fixed navbar */}
      <main className="flex-grow pt-24 pb-16">
        <Outlet />
      </main>

      <Footer />
    </div>
  );
}