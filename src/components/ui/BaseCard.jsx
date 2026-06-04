import React from "react";

/**
 * Premium Card component
 * @param {Object} props
 * @param {string} [props.title]
 * @param {string} [props.description]
 * @param {string} [props.imageUrl]
 * @param {React.ReactNode} [props.children]
 * @param {string} [props.className]
 * @param {boolean} [props.hoverEffect]
 */
export default function BaseCard({
  title,
  description,
  imageUrl,
  children,
  className = "",
  hoverEffect = true,
  ...props
}) {
  return (
    <div
      className={`bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden transition-all duration-300 ${
        hoverEffect ? "hover:-translate-y-1 hover:shadow-xl hover:shadow-emerald-500/5 hover:border-emerald-500/20" : ""
      } ${className}`}
      {...props}
    >
      {imageUrl && (
        <div className="relative aspect-video overflow-hidden">
          <img
            src={imageUrl}
            alt={title || "Card image"}
            className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
            loading="lazy"
          />
        </div>
      )}
      
      <div className="p-6">
        {title && (
          <h3 className="font-bold text-lg text-slate-100 mb-2 leading-tight">
            {title}
          </h3>
        )}
        
        {description && (
          <p className="text-slate-400 text-sm leading-relaxed mb-4">
            {description}
          </p>
        )}
        
        {children}
      </div>
    </div>
  );
}