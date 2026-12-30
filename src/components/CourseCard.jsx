import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

export default function CourseCard({ course, compact = false }) {
  const detailsTarget = course.detailPath || `/courses/${course.id}`;

  return (
    <article className="group h-full bg-white rounded-2xl border border-[#cbe2f5]/90 shadow-xs hover:shadow-xl hover:shadow-[#11284d]/10 hover:border-[#149bd7] hover:-translate-y-1 transition-all duration-300 flex flex-col overflow-hidden">
      <div className="relative aspect-[16/9] shrink-0 overflow-hidden bg-white border-b border-[#cbe2f5]/70">
        <img
          src={course.image}
          alt={course.title}
          className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-500"
          loading="lazy"
        />
      </div>

      <div
        className={`flex flex-col flex-1 justify-between ${
          compact ? 'p-2.5 sm:p-3.5' : 'p-3 sm:p-5 lg:p-6'
        }`}
      >
        <div className="min-w-0">
          <h3
            className={`font-display font-extrabold text-[#11284d] tracking-tight leading-snug line-clamp-1 group-hover:text-[#0e79b8] transition-colors ${
              compact ? 'text-xs sm:text-sm lg:text-base' : 'text-sm sm:text-lg lg:text-xl'
            }`}
          >
            <Link to={detailsTarget}>{course.shortName || course.id.toUpperCase()}</Link>
          </h3>

          <p
            className={`font-semibold text-[#0e79b8] leading-snug ${
              compact
                ? 'mt-0.5 text-[11px] sm:text-xs line-clamp-1'
                : 'mt-1 text-[11px] sm:text-sm line-clamp-2 min-h-[2rem] sm:min-h-[2.5rem]'
            }`}
          >
            {course.cardSubtitle || course.title}
          </p>

          <p
            className={`text-slate-600 leading-relaxed line-clamp-2 ${
              compact
                ? 'mt-1 text-[11px] sm:text-xs min-h-[2rem]'
                : 'mt-1.5 sm:mt-2.5 text-[11px] sm:text-sm min-h-[2rem] sm:min-h-[2.75rem]'
            }`}
          >
            {course.summary}
          </p>
        </div>

        <div
          className={`grid grid-cols-2 ${
            compact ? 'mt-2.5 sm:mt-3 gap-1.5 sm:gap-2' : 'mt-3 sm:mt-5 gap-1.5 sm:gap-3'
          }`}
        >
          <Link
            to={`/admission?course=${course.id}`}
            className={`inline-flex items-center justify-center bg-[#f3f8fd] hover:bg-[#e6f2fb] text-[#11284d] border border-[#cbe2f5] font-bold shadow-xs transition-colors whitespace-nowrap ${
              compact
                ? 'px-1.5 sm:px-2.5 py-1.5 sm:py-2 rounded-lg text-[10px] sm:text-xs'
                : 'px-1.5 sm:px-4 py-2 sm:py-2.5 rounded-lg sm:rounded-xl text-[10px] sm:text-sm'
            }`}
          >
            <span>Enroll Now</span>
          </Link>
          <Link
            to={detailsTarget}
            className={`inline-flex items-center justify-center bg-brand-gradient hover:opacity-95 text-white font-bold shadow-xs transition-opacity whitespace-nowrap ${
              compact
                ? 'gap-1 px-1.5 sm:px-2.5 py-1.5 sm:py-2 rounded-lg text-[10px] sm:text-xs'
                : 'gap-1 sm:gap-1.5 px-1.5 sm:px-4 py-2 sm:py-2.5 rounded-lg sm:rounded-xl text-[10px] sm:text-sm'
            }`}
          >
            <span>Details</span>
            <ArrowRight className="w-3 h-3 sm:w-3.5 sm:h-3.5 shrink-0" />
          </Link>
        </div>
      </div>
    </article>
  );
}
