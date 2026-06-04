import React from "react";

/**
 * Premium section title component with gradient accents
 * @param {Object} props
 * @param {string} props.title
 * @param {string} [props.subtitle]
 * @param {boolean} [props.center]
 * @param {string} [props.className]
 */
export default function SectionTitle({
  title,
  subtitle,
  center = false,
  className = ""
}) {
  return (
    <div className={`mb-10 ${center ? "text-center" : "text-left"} ${className}`}>
      {subtitle && (
        <span className="text-xs font-semibold tracking-wider text-emerald-400 uppercase bg-emerald-500/10 px-3.5 py-1.5 rounded-full inline-block mb-3">
          {subtitle}
        </span>
      )}
      <h2 className="text-3xl md:text-4xl font-extrabold text-white tracking-tight">
        {title}
      </h2>
      <div
        className={`h-1.5 w-16 bg-gradient-to-r from-emerald-500 to-teal-400 rounded-full mt-4 ${
          center ? "mx-auto" : ""
        }`}
      />
    </div>
  );
}