import React from "react";

/**
 * Animated Loading Spinner
 * @param {Object} props
 * @param {boolean} [props.fullPage] - renders a full height page loader
 * @param {string} [props.size] - 'sm' | 'md' | 'lg'
 */
export default function LoadingSpinner({ fullPage = false, size = "md" }) {
  const sizes = {
    sm: "h-6 w-6 border-2",
    md: "h-10 w-10 border-3",
    lg: "h-16 w-16 border-4"
  };

  const spinnerSize = sizes[size] || sizes.md;

  const content = (
    <div className="flex flex-col items-center justify-center">
      <div className={`animate-spin rounded-full border-t-emerald-500 border-r-transparent border-b-transparent border-l-transparent ${spinnerSize}`}></div>
      {fullPage && (
        <p className="text-slate-400 mt-4 text-sm animate-pulse">Memuat halaman...</p>
      )}
    </div>
  );

  if (fullPage) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center bg-slate-950">
        {content}
      </div>
    );
  }

  return content;
}
