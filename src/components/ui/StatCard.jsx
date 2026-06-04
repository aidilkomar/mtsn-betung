import React from "react";

/**
 * Reusable Statistic Card Component
 * @param {Object} props
 * @param {string} props.value - Big number/stat to show
 * @param {string} props.label - Description label
 * @param {React.ReactNode} [props.icon] - Icon slot
 */
export default function StatCard({ value, label, icon }) {
  return (
    <div className="bg-slate-900/50 backdrop-blur-md border border-slate-800/80 rounded-2xl p-6 flex items-center gap-5 hover:border-emerald-500/30 transition-all duration-300 group">
      {icon && (
        <div className="p-4 bg-emerald-500/10 rounded-xl text-emerald-400 group-hover:scale-110 transition-transform duration-300">
          {icon}
        </div>
      )}
      <div>
        <div className="text-3xl font-extrabold text-white tracking-tight leading-none mb-1.5 bg-gradient-to-r from-white to-slate-300 bg-clip-text text-transparent">
          {value}
        </div>
        <div className="text-sm font-medium text-slate-400">
          {label}
        </div>
      </div>
    </div>
  );
}
