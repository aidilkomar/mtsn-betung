import React from "react";

/**
 * Premium reusable button component
 * @param {Object} props
 * @param {React.ReactNode} props.children
 * @param {string} [props.variant] - 'primary' | 'secondary' | 'danger' | 'outline' | 'success'
 * @param {boolean} [props.isLoading]
 * @param {string} [props.className]
 */
export default function BaseButton({
  children,
  variant = "primary",
  isLoading = false,
  className = "",
  disabled = false,
  ...props
}) {
  const baseStyle = "px-5 py-2.5 rounded-xl font-medium transition-all duration-300 transform active:scale-98 flex items-center justify-center gap-2 text-sm cursor-pointer shadow-sm";
  
  const variants = {
    primary: "bg-gradient-to-r from-emerald-600 to-teal-500 hover:from-emerald-500 hover:to-teal-400 text-white shadow-emerald-950/20 hover:shadow-lg hover:shadow-emerald-500/20 hover:-translate-y-0.5",
    secondary: "bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 hover:-translate-y-0.5",
    danger: "bg-gradient-to-r from-rose-600 to-red-500 hover:from-rose-500 hover:to-red-400 text-white shadow-rose-950/20 hover:shadow-lg hover:shadow-rose-500/20 hover:-translate-y-0.5",
    success: "bg-gradient-to-r from-teal-600 to-emerald-500 hover:from-teal-500 hover:to-emerald-400 text-white hover:-translate-y-0.5",
    outline: "border border-emerald-500/30 text-emerald-400 hover:bg-emerald-500/10 hover:-translate-y-0.5"
  };

  const currentVariant = variants[variant] || variants.primary;
  const isDisabled = disabled || isLoading;

  return (
    <button
      className={`${baseStyle} ${currentVariant} ${isDisabled ? "opacity-50 cursor-not-allowed transform-none active:scale-100 hover:translate-y-0 hover:shadow-none" : ""} ${className}`}
      disabled={isDisabled}
      {...props}
    >
      {isLoading && (
        <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-current" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
        </svg>
      )}
      {children}
    </button>
  );
}