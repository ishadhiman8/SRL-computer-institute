import { Link, Navigate, useParams } from 'react-router-dom';
import {
  ArrowRight,
  Award,
  BookOpen,
  Briefcase,
  CheckCircle2,
  Clock,
  FileCheck2,
  GraduationCap,
  Layers,
  ShieldCheck,
} from 'lucide-react';
import PageHeader from '../components/PageHeader';
import SectionHeading from '../components/SectionHeading';
import { COURSES } from '../data/courses';
import { COURSE_DETAIL_PAGES } from '../data/courseDetails';

export default function CourseDetailPage() {
  const { courseId } = useParams();
  const normalizedId = courseId?.toLowerCase();
  const course = COURSES.find((c) => c.id === normalizedId);
  const details = course ? COURSE_DETAIL_PAGES[course.id] : null;

  if (!course || !details) {
    return <Navigate to="/courses" replace />;
  }

  const otherCourses = COURSES.filter((c) => c.id !== course.id);

  return (
    <div>
      <PageHeader
        badge={details.badge}
        title={details.headerTitle}
        subtitle={details.headerSubtitle}
        breadcrumb={details.breadcrumb}
      />

      {/* Course Overview Hero Card */}
      <section className="py-12 sm:py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="grid lg:grid-cols-12 gap-6 sm:gap-8 items-stretch bg-[#f3f8fd] border border-[#cbe2f5] rounded-3xl p-4 sm:p-8">
            <div className="lg:col-span-5 min-w-0 flex flex-col justify-between gap-4">
              <div className="aspect-[16/9] rounded-2xl overflow-hidden border border-[#cbe2f5] bg-white shadow-xs">
                <img
                  src={course.image}
                  alt={course.title}
                  className="w-full h-full object-contain"
                />
              </div>

              <div className="grid grid-cols-2 gap-3 text-xs">
                <div className="p-3.5 rounded-xl bg-white border border-[#cbe2f5]">
                  <span className="text-slate-500 block mb-0.5">Course Code</span>
                  <span className="font-mono font-bold text-[#0e79b8]">{course.code}</span>
                </div>
                <div className="p-3.5 rounded-xl bg-white border border-[#cbe2f5]">
                  <span className="text-slate-500 block mb-0.5">Duration</span>
                  <span className="font-bold text-[#11284d]">{course.duration}</span>
                </div>
                <div className="p-3.5 rounded-xl bg-white border border-[#cbe2f5]">
                  <span className="text-slate-500 block mb-0.5">Eligibility</span>
                  <span className="font-bold text-[#11284d]">{course.eligibility}</span>
                </div>
                <div className="p-3.5 rounded-xl bg-white border border-[#cbe2f5]">
                  <span className="text-slate-500 block mb-0.5">Learning Mode</span>
                  <span className="font-bold text-[#0e79b8]">{course.mode}</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 min-w-0 flex flex-col justify-between gap-6">
              <div className="space-y-4">
                <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-[#cbe2f5] text-[#0e79b8] text-[11px] font-bold uppercase tracking-wider">
                  <Clock className="w-3.5 h-3.5" />
                  <span>{course.level}</span>
                </span>

                <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#11284d]">
                  {details.overviewHeading}
                </h2>

                <div className="space-y-3 text-sm sm:text-base text-slate-600 leading-relaxed text-justify">
                  {details.overviewParagraphs.map((para, idx) => (
                    <p key={idx}>{para}</p>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-2 border-t border-[#cbe2f5]">
                <Link
                  to={`/admission?course=${course.id}`}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-brand-gradient hover:opacity-95 text-white text-sm font-semibold shadow-sm transition-opacity"
                >
                  <GraduationCap className="w-4 h-4" />
                  <span>Apply Now for {details.breadcrumb}</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/courses"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white border border-[#cbe2f5] hover:bg-[#e6f2fb] text-[#11284d] text-sm font-semibold transition-colors"
                >
                  <BookOpen className="w-4 h-4 text-[#0e79b8]" />
                  <span>All Courses Overview</span>
                </Link>
              </div>
            </div>
          </div>

          {/* Complete Module-by-Module Curriculum */}
          <div className="space-y-8">
            <SectionHeading
              align="center"
              badge="Detailed Syllabus"
              title={details.curriculumTitle}
              subtitle={details.curriculumSubtitle}
            />

            <div className="grid md:grid-cols-2 gap-6">
              {details.modules.map((mod) => (
                <div
                  key={mod.name}
                  className="h-full rounded-3xl bg-[#f3f8fd] border border-[#cbe2f5] p-6 sm:p-7 flex flex-col justify-between space-y-4"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <span className="px-2.5 py-1 rounded-lg bg-white border border-[#cbe2f5] text-[#0e79b8] font-mono text-[11px] font-bold">
                        {mod.tag}
                      </span>
                      <span className="text-[11px] font-bold uppercase tracking-wider text-[#b29556]">
                        {mod.focus}
                      </span>
                    </div>

                    <h3 className="font-display text-lg sm:text-xl font-bold text-[#11284d]">
                      {mod.name}
                    </h3>

                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed text-justify">
                      {mod.description}
                    </p>
                  </div>

                  <ul className="space-y-2 pt-3 border-t border-[#cbe2f5]">
                    {mod.topics.map((topic) => (
                      <li key={topic} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700 text-justify">
                        <CheckCircle2 className="w-4 h-4 text-[#0e79b8] shrink-0 mt-0.5" />
                        <span>{topic}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Lab Methodology & Training Highlights */}
      <section className="py-12 sm:py-14 bg-[#f3f8fd] border-y border-[#cbe2f5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="text-center max-w-4xl mx-auto space-y-2.5">
            <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white border border-[#cbe2f5] text-[#0e79b8] text-xs font-semibold uppercase tracking-wide">
              <Layers className="w-3.5 h-3.5" />
              <span>1:1 Lab Learning Approach</span>
            </span>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#11284d]">
              Practical Training &amp; Student Support
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed text-justify">
              {details.labSummary}
            </p>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5 items-stretch">
            {details.highlights.map((item) => (
              <div
                key={item.title}
                className="min-w-0 bg-white rounded-2xl p-3.5 sm:p-5 border border-[#cbe2f5] shadow-xs space-y-2"
              >
                <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-[#e6f2fb] text-[#0e79b8] flex items-center justify-center">
                  <Award className="w-4 h-4" />
                </div>
                <h3 className="font-display font-bold text-xs sm:text-base text-[#11284d] leading-snug">
                  {item.title}
                </h3>
                <p className="text-[11px] sm:text-sm text-slate-600 leading-relaxed text-justify">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Eligibility, Examination Pattern & Career Scope */}
      <section className="py-12 sm:py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="grid lg:grid-cols-12 gap-8 items-stretch">
            <div className="lg:col-span-6 h-full rounded-3xl bg-[#f3f8fd] border border-[#cbe2f5] p-6 sm:p-8 flex flex-col justify-between space-y-5">
              <div className="space-y-4">
                <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#0e79b8]">
                  <ShieldCheck className="w-4 h-4" />
                  <span>Eligibility &amp; Admission Guidelines</span>
                </div>
                <h3 className="font-display text-xl sm:text-2xl font-bold text-[#11284d]">
                  Admission Requirements &amp; Batches
                </h3>
                <ul className="space-y-3 text-sm text-slate-700 text-justify">
                  {details.admissionRequirements.map((req) => (
                    <li key={req} className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-[#149bd7] shrink-0 mt-0.5" />
                      <span>{req}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-4 border-t border-[#cbe2f5]">
                <Link
                  to={`/admission?course=${course.id}`}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#11284d] hover:bg-[#0e79b8] text-white text-xs font-semibold transition-colors"
                >
                  <span>Proceed to Admission Enquiry</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6 h-full rounded-3xl bg-[#11284d] text-white p-6 sm:p-8 flex flex-col justify-between space-y-5">
              <div className="space-y-4">
                <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#c8a762]">
                  <FileCheck2 className="w-4 h-4" />
                  <span>Assessment &amp; Career Outcomes</span>
                </div>
                <h3 className="font-display text-xl sm:text-2xl font-bold text-white">
                  Examination Pattern &amp; Job Roles
                </h3>
                <ul className="space-y-2.5 text-sm text-slate-200 text-justify">
                  {details.examPattern.map((step) => (
                    <li key={step} className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-[#c8a762] shrink-0 mt-0.5" />
                      <span>{step}</span>
                    </li>
                  ))}
                </ul>
                <p className="text-xs sm:text-sm text-sky-100/90 leading-relaxed pt-2 border-t border-white/15 text-justify">
                  {details.careerText}
                </p>
              </div>

              <div className="flex flex-wrap gap-2 pt-1">
                {course.outcomes.map((role) => (
                  <span
                    key={role}
                    className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 border border-white/20 text-xs font-semibold text-sky-100"
                  >
                    <Briefcase className="w-3 h-3 text-[#c8a762]" />
                    <span>{role}</span>
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Explore Other Separate Courses */}
          <div className="rounded-3xl bg-[#f3f8fd] border border-[#cbe2f5] p-4 sm:p-8 space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="min-w-0">
                <h3 className="font-display text-lg sm:text-xl font-bold text-[#11284d]">
                  Explore Other SRL Computer Courses
                </h3>
                <p className="text-xs sm:text-sm text-slate-600">
                  Switch directly to another dedicated program syllabus page.
                </p>
              </div>
              <Link
                to="/courses"
                className="text-xs sm:text-sm font-semibold text-[#0e79b8] hover:text-[#11284d] inline-flex items-center gap-1 shrink-0"
              >
                <span>Compare All Courses</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
              {otherCourses.map((other) => (
                <Link
                  key={other.id}
                  to={`/courses/${other.id}`}
                  className="min-w-0 w-full overflow-hidden flex items-center justify-between gap-3 p-3.5 sm:p-4 rounded-2xl bg-white border border-[#cbe2f5] hover:border-[#0e79b8] hover:shadow-sm transition-all group"
                >
                  <div className="min-w-0 flex-1">
                    <span className="font-mono text-[11px] font-bold text-[#0e79b8] block truncate">
                      {other.code} • {other.duration}
                    </span>
                    <h4 className="font-display font-bold text-sm sm:text-base text-[#11284d] group-hover:text-[#0e79b8] leading-snug line-clamp-2 break-words">
                      {other.title}
                    </h4>
                  </div>
                  <ArrowRight className="w-4 h-4 text-[#0e79b8] shrink-0 group-hover:translate-x-0.5 transition-transform" />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
