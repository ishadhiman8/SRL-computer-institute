import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { X, CheckCircle2, Clock, Award, Briefcase, ArrowRight } from 'lucide-react';

export default function CourseModal({ course, onClose }) {
  useEffect(() => {
    if (!course) return;
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [course, onClose]);

  if (!course) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0a1933]/65 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-[#cbe2f5] animate-fade-up"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative h-48 sm:h-56 overflow-hidden">
          <img src={course.image} alt={course.title} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#11284d] via-[#11284d]/45 to-transparent" />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close course syllabus"
            className="absolute top-4 right-4 p-2 rounded-full bg-white/90 hover:bg-white text-[#11284d] shadow-md cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
          <div className="absolute bottom-4 left-6 right-6 text-white">
            <div className="flex items-center gap-2 mb-1.5">
              <span className="font-mono text-xs px-2 py-0.5 rounded bg-gradient-to-r from-[#0e79b8] to-[#149bd7] text-white">
                {course.code}
              </span>
              <span className="text-xs text-[#e6f2fb] font-medium">{course.level}</span>
            </div>
            <h3 className="font-display text-xl sm:text-2xl font-bold leading-snug">{course.title}</h3>
          </div>
        </div>

        <div className="p-6 sm:p-8 space-y-6">
          <p className="text-slate-600 text-sm sm:text-base leading-relaxed">{course.summary}</p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="p-3.5 rounded-xl bg-[#f3f8fd] border border-[#cbe2f5]">
              <div className="flex items-center gap-1.5 text-xs text-slate-500 mb-1">
                <Clock className="w-3.5 h-3.5 text-[#0e79b8]" />
                Duration
              </div>
              <div className="font-bold text-[#11284d] text-sm">{course.duration}</div>
            </div>
            <div className="p-3.5 rounded-xl bg-[#f3f8fd] border border-[#cbe2f5]">
              <div className="flex items-center gap-1.5 text-xs text-slate-500 mb-1">
                <Award className="w-3.5 h-3.5 text-[#b29556]" />
                Eligibility
              </div>
              <div className="font-bold text-[#11284d] text-sm">{course.eligibility}</div>
            </div>
            <div className="p-3.5 rounded-xl bg-[#f3f8fd] border border-[#cbe2f5]">
              <div className="flex items-center gap-1.5 text-xs text-slate-500 mb-1">
                <Briefcase className="w-3.5 h-3.5 text-[#0e79b8]" />
                Program Level
              </div>
              <div className="font-bold text-[#0e79b8] text-sm">{course.level}</div>
            </div>
          </div>

          <div>
            <h4 className="font-display font-bold text-[#11284d] text-base mb-3">
              Core Syllabus &amp; Practical Modules
            </h4>
            <ul className="space-y-2.5">
              {course.syllabus.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2.5 text-sm text-slate-700">
                  <CheckCircle2 className="w-4 h-4 text-[#0e79b8] shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-display font-bold text-[#11284d] text-sm mb-2.5 uppercase tracking-wide">
              Career Roles After Completion
            </h4>
            <div className="flex flex-wrap gap-2">
              {course.outcomes.map((role) => (
                <span
                  key={role}
                  className="px-3 py-1 rounded-full bg-[#e6f2fb] text-[#11284d] border border-[#cbe2f5] text-xs font-semibold"
                >
                  {role}
                </span>
              ))}
            </div>
          </div>

          <div className="pt-4 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-3">
            <span className="text-xs text-slate-500">Learning Mode: {course.mode}</span>
            <div className="w-full sm:w-auto flex flex-col sm:flex-row items-center gap-2.5">
              {course.detailPath && (
                <Link
                  to={course.detailPath}
                  onClick={onClose}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 px-5 py-3 rounded-xl border border-[#cbe2f5] bg-[#f3f8fd] hover:bg-[#e6f2fb] text-[#11284d] text-sm font-semibold transition-colors"
                >
                  <span>Full Program Page</span>
                </Link>
              )}
              <Link
                to={`/admission?course=${course.id}`}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-brand-gradient hover:opacity-95 text-white text-sm font-semibold shadow-sm transition-opacity"
              >
                <span>Apply for This Course</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
