import { Link } from 'react-router-dom';
import { GraduationCap, ArrowRight, BookOpen } from 'lucide-react';

export default function CourseCard({ course, onInspect }) {
  return (
    <article className="group h-full bg-white rounded-2xl border border-[#cbe2f5]/80 shadow-xs hover:shadow-xl hover:shadow-[#11284d]/8 hover:border-[#149bd7] transition-all duration-300 flex flex-col overflow-hidden">
      <div className="relative aspect-[16/9] shrink-0 overflow-hidden bg-white border-b border-[#cbe2f5]/70">
        <img
          src={course.image}
          alt={course.title}
          className="w-full h-full object-contain group-hover:scale-[1.02] transition-transform duration-500"
          loading="lazy"
        />
      </div>

      <div className="p-5 sm:p-6 flex flex-col flex-1">
        <div className="flex items-center justify-between gap-2 mb-2.5">
          <span className="px-2.5 py-0.5 rounded-lg bg-[#f3f8fd] text-[#11284d] border border-[#cbe2f5] text-[11px] font-bold tracking-wide">
            {course.category}
          </span>
          <span className="font-mono text-[11px] font-semibold px-2 py-0.5 rounded bg-[#e6f2fb] text-[#0e79b8]">
            {course.code}
          </span>
        </div>

        <h3 className="font-display text-lg font-bold text-[#11284d] leading-snug line-clamp-2 min-h-[3.1rem] group-hover:text-[#0e79b8] transition-colors">
          {course.detailPath ? (
            <Link to={course.detailPath} className="hover:underline">
              {course.title}
            </Link>
          ) : (
            course.title
          )}
        </h3>
        <p className="mt-2.5 text-sm text-slate-600 leading-relaxed line-clamp-3 min-h-[4.25rem]">
          {course.summary}
        </p>

        <div className="mt-auto pt-4">
          <div className="pt-4 border-t border-slate-100 grid grid-cols-2 gap-3 text-xs">
            <div>
              <span className="text-slate-400 block mb-0.5">Eligibility</span>
              <span className="font-semibold text-[#11284d] block truncate">{course.eligibility}</span>
            </div>
            <div>
              <span className="text-slate-400 block mb-0.5">Learning Mode</span>
              <span className="font-semibold text-[#0e79b8] block truncate">{course.mode}</span>
            </div>
          </div>

          <div className="mt-5 flex items-center gap-2">
            {course.detailPath ? (
              <Link
                to={course.detailPath}
                className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl border border-[#cbe2f5] bg-[#f3f8fd] hover:bg-[#e6f2fb] text-[#11284d] text-xs font-semibold transition-colors"
              >
                <BookOpen className="w-3.5 h-3.5 text-[#0e79b8]" />
                <span>Course Details</span>
              </Link>
            ) : (
              onInspect && (
                <button
                  type="button"
                  onClick={() => onInspect(course)}
                  className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl border border-[#cbe2f5] bg-[#f3f8fd] hover:bg-[#e6f2fb] text-[#11284d] text-xs font-semibold transition-colors cursor-pointer"
                >
                  <BookOpen className="w-3.5 h-3.5 text-[#0e79b8]" />
                  <span>Syllabus</span>
                </button>
              )
            )}
            <Link
              to={`/admission?course=${course.id}`}
              className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl bg-[#11284d] hover:bg-[#0e79b8] text-white text-xs font-semibold transition-colors shadow-xs"
            >
              <GraduationCap className="w-3.5 h-3.5 text-[#c8a762]" />
              <span>Enroll</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}
