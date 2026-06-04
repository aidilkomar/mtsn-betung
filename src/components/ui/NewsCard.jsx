import React from "react";
import { Link } from "react-router-dom";

/**
 * Reusable News Card Component
 * @param {Object} props
 * @param {Object} props.news - News data object
 * @param {string} props.news.id
 * @param {string} props.news.title
 * @param {string} props.news.content
 * @param {string} [props.news.imageUrl]
 * @param {Date|string} props.news.createdAt
 * @param {string} [props.news.author]
 */
export default function NewsCard({ news }) {
  const { id, title, content, imageUrl, createdAt, author = "Admin" } = news;

  // Format date in Indonesian locale
  const formatDate = (dateObj) => {
    if (!dateObj) return "";
    const date = new Date(dateObj);
    return date.toLocaleDateString("id-ID", {
      day: "numeric",
      month: "long",
      year: "numeric"
    });
  };

  // Strip HTML/Markdown and get first 100 characters for snippet
  const getExcerpt = (text) => {
    if (!text) return "";
    const stripped = text.replace(/<[^>]*>/g, ""); // basic HTML tag strip
    if (stripped.length <= 100) return stripped;
    return stripped.substring(0, 100) + "...";
  };

  const defaultImage = "https://images.unsplash.com/photo-1546410531-bb4caa6b424d?q=80&w=600&auto=format&fit=crop";

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-emerald-500/5 hover:border-emerald-500/20 flex flex-col h-full group">
      {/* Image Section */}
      <div className="relative aspect-video w-full overflow-hidden bg-slate-950">
        <img
          src={imageUrl || defaultImage}
          alt={title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          loading="lazy"
        />
        <div className="absolute top-3 left-3 bg-slate-900/80 backdrop-blur-md px-3 py-1 rounded-full border border-slate-750 text-xs text-slate-300 font-medium">
          {formatDate(createdAt)}
        </div>
      </div>

      {/* Content Section */}
      <div className="p-6 flex flex-col flex-grow">
        <div className="flex items-center text-xs text-emerald-400 font-semibold uppercase tracking-wider mb-2">
          <span>Oleh {author}</span>
        </div>
        
        <h3 className="text-lg font-bold text-white mb-2 leading-tight group-hover:text-emerald-400 transition-colors duration-200 line-clamp-2">
          <Link to={`/berita/${id}`}>{title}</Link>
        </h3>
        
        <p className="text-slate-400 text-sm leading-relaxed mb-6 flex-grow line-clamp-3">
          {getExcerpt(content)}
        </p>

        <div className="mt-auto">
          <Link
            to={`/berita/${id}`}
            className="inline-flex items-center text-sm font-semibold text-emerald-400 hover:text-emerald-300 transition-colors group/link"
          >
            Baca Selengkapnya
            <svg 
              className="ml-1.5 w-4 h-4 transform group-hover/link:translate-x-1 transition-transform" 
              fill="none" 
              stroke="currentColor" 
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        </div>
      </div>
    </div>
  );
}
