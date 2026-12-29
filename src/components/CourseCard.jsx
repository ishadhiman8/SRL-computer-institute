import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

export default function CourseCard({ course }) {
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

      <div className="p-5 sm:p-6 flex flex-col flex-1 justify-between">
        <div>
          <h3 className="font-display text-lg sm:text-xl font-extrabold text-[#11284d] tracking-tight leading-snug line-clamp-1 group-hover:text-[#0e79b8] transition-colors">
            <Link to={detailsTarget}>{course.shortName || course.id.toUpperCase()}</Link>
          </h3>

          <p className="mt-1 text-sm font-semibold text-[#0e79b8] leading-snug min-h-[2.5rem]">
            {course.cardSubtitle || course.title}
          </p>

          <p className="mt-2.5 text-sm text-slate-600 leading-relaxed line-clamp-2 min-h-[2.75rem]">
            {course.summary}
          </p>
        </div>

        <div className="mt-5 grid grid-cols-2 gap-3">
          <Link
            to={`/admission?course=${course.id}`}
            className="inline-flex items-center justify-center px-4 py-2.5 rounded-xl bg-[#f3f8fd] hover:bg-[#e6f2fb] text-[#11284d] border border-[#cbe2f5] text-xs sm:text-sm font-bold shadow-xs transition-colors"
          >
            <span>Enroll Now</span>
          </Link>
          <Link
            to={detailsTarget}
            className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-brand-gradient hover:opacity-95 text-white text-xs sm:text-sm font-bold shadow-xs transition-opacity"
          >
            <span>Details</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </article>
  );
}
