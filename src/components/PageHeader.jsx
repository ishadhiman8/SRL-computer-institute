import { Link } from 'react-router-dom';
import { ChevronRight, Home } from 'lucide-react';

export default function PageHeader({ badge, title, subtitle, breadcrumb }) {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-[#f3f8fd] via-white to-[#e6f2fb] border-b border-[#cbe2f5]">
      <div className="absolute inset-0 bg-grid-soft opacity-60 pointer-events-none" />
      <div className="absolute -top-24 -right-24 w-72 h-72 rounded-full bg-[#149bd7]/15 blur-3xl pointer-events-none" />
      <div className="absolute -bottom-24 -left-16 w-64 h-64 rounded-full bg-[#b29556]/10 blur-3xl pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 text-center">
        <nav
          aria-label="Breadcrumb"
          className="flex items-center justify-center gap-2 text-xs sm:text-sm text-slate-500 mb-4"
        >
          <Link to="/" className="inline-flex items-center gap-1 hover:text-[#0e79b8] transition-colors font-medium">
            <Home className="w-3.5 h-3.5" />
            Home
          </Link>
          <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
          <span className="text-[#11284d] font-semibold">{breadcrumb || title}</span>
        </nav>

        <div className="w-full flex flex-col items-center animate-fade-up">
          {badge && (
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white text-[#0e79b8] border border-[#cbe2f5] text-xs font-semibold tracking-wide uppercase shadow-xs mb-4">
              <span className="w-1.5 h-1.5 rounded-full bg-[#b29556]" />
              {badge}
            </span>
          )}
          <h1 className="text-2xl sm:text-3xl lg:text-[2rem] xl:text-[2.35rem] font-extrabold text-[#11284d] tracking-tight leading-tight 2xl:whitespace-nowrap">
            {title}
          </h1>
          {subtitle && (
            <p className="mt-3.5 text-sm sm:text-base lg:text-[17px] text-slate-600 leading-relaxed max-w-6xl mx-auto 2xl:whitespace-nowrap">
              {subtitle}
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
