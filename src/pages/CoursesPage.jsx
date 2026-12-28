import { useMemo, useState } from 'react';
import { Link, Navigate, useSearchParams } from 'react-router-dom';
import {
  RotateCcw,
  ArrowRight,
  CheckCircle2,
  Clock,
  Award,
  Layers,
  Briefcase,
} from 'lucide-react';
import { COURSE_STREAM_PAGES, COURSES } from '../data/courses';
import { COURSE_DETAIL_PAGES, STREAM_RICH_CONTENT } from '../data/courseDetails';
import PageHeader from '../components/PageHeader';
import CourseCard from '../components/CourseCard';
import CourseModal from '../components/CourseModal';

const COURSES_PER_PAGE = 6;

export default function CoursesPage({ streamSlug = null }) {
  const [searchParams] = useSearchParams();
  const legacyCategory = searchParams.get('category');

  const [durationFilter, setDurationFilter] = useState('All Durations');
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(1);
  const [selectedCourse, setSelectedCourse] = useState(null);

  const activeStream = streamSlug
    ? COURSE_STREAM_PAGES.find((s) => s.slug === streamSlug) || null
    : null;

  const legacyTarget =
    !streamSlug && legacyCategory
      ? COURSE_STREAM_PAGES.find((s) => s.category === legacyCategory)
      : null;

  const filteredCourses = useMemo(() => {
    return COURSES.filter((c) => {
      const matchCategory = activeStream ? c.category === activeStream.category : true;
      const matchQuery =
        !query.trim() ||
        c.title.toLowerCase().includes(query.toLowerCase()) ||
        c.code.toLowerCase().includes(query.toLowerCase()) ||
        c.summary.toLowerCase().includes(query.toLowerCase()) ||
        c.outcomes.some((o) => o.toLowerCase().includes(query.toLowerCase()));

      let matchDuration = true;
      if (durationFilter === '3–4 Months') {
        matchDuration = c.duration.includes('3 ') || c.duration.includes('4 ');
      } else if (durationFilter === '6 Months') {
        matchDuration = c.duration.includes('6');
      } else if (durationFilter === '12+ Months') {
        matchDuration = c.duration.includes('12') || c.duration.includes('36');
      }

      return matchCategory && matchQuery && matchDuration;
    });
  }, [activeStream, durationFilter, query]);

  if (legacyTarget) {
    return <Navigate to={legacyTarget.path} replace />;
  }

  const totalPages = Math.max(1, Math.ceil(filteredCourses.length / COURSES_PER_PAGE));
  const safePage = Math.min(page, totalPages);
  const visibleCourses = activeStream
    ? filteredCourses
    : filteredCourses.slice((safePage - 1) * COURSES_PER_PAGE, safePage * COURSES_PER_PAGE);

  const richContent = STREAM_RICH_CONTENT[activeStream ? activeStream.slug : 'all'];
  const streamOverview = activeStream?.overviewParagraphs || richContent?.overviewParagraphs || [];
  const streamMethodPoints = activeStream?.methodologyPoints || richContent?.methodologyPoints || [];
  const bannerParagraphCount = filteredCourses.length >= 2 ? 1 : 2;

  const resetFilters = () => {
    setDurationFilter('All Durations');
    setQuery('');
    setPage(1);
  };

  return (
    <div>
      <PageHeader
        badge={activeStream ? activeStream.badge : 'Course We Provide'}
        title={activeStream ? activeStream.title : 'ADCA, PGDCA & CCC Courses'}
        subtitle={
          activeStream
            ? activeStream.subtitle
            : 'Focused 1-year diploma and NIELIT CCC programs with 100% practical training.'
        }
        breadcrumb={activeStream ? activeStream.breadcrumb : 'Courses'}
      />

      <section className="py-12 sm:py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Category Switcher Bar */}

          {/* Stream Banner Showcase + Quick Section Jump Bar */}
          {activeStream && (
            <div className="space-y-6 mb-10">
              {activeStream.bannerImage && (
                <div className="grid lg:grid-cols-12 gap-6 items-center bg-[#f3f8fd] border border-[#cbe2f5] rounded-3xl p-5 sm:p-6">
                  <div className="lg:col-span-6 rounded-2xl overflow-hidden border border-[#cbe2f5] bg-white">
                    <img
                      src={activeStream.bannerImage}
                      alt={activeStream.bannerAlt || activeStream.title}
                      className="w-full h-auto max-h-[340px] object-cover"
                    />
                  </div>
                  <div className="lg:col-span-6 space-y-3">
                    <span className="inline-flex items-center px-3 py-1 rounded-full bg-white border border-[#cbe2f5] text-[#0e79b8] text-[11px] font-bold uppercase tracking-wider">
                      {activeStream.badge}
                    </span>
                    <h2 className="font-display font-bold text-xl sm:text-2xl text-[#11284d]">
                      {richContent?.overviewTitle || `${activeStream.label} Complete Syllabus`}
                    </h2>
                    {streamOverview.slice(0, bannerParagraphCount).map((para, idx) => (
                      <p key={idx} className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                        {para}
                      </p>
                    ))}
                    <div className="flex flex-wrap items-center gap-2 pt-1">
                      <span className="text-xs font-bold text-[#11284d]">Jump to Course:</span>
                      {filteredCourses.map((c) => (
                        <a
                          key={c.id}
                          href={`#${c.id}`}
                          className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-[#11284d] text-white text-xs font-semibold hover:bg-[#0e79b8] transition-colors"
                        >
                          <span>{COURSE_DETAIL_PAGES[c.id]?.breadcrumb || c.code}</span>
                          <ArrowRight className="w-3 h-3" />
                        </a>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              <div className="grid sm:grid-cols-3 gap-4">
                {activeStream.highlights.map((item) => (
                  <div
                    key={item.label}
                    className="p-4 rounded-2xl bg-[#f3f8fd] border border-[#cbe2f5] flex items-start gap-3"
                  >
                    <CheckCircle2 className="w-5 h-5 text-[#149bd7] shrink-0 mt-0.5" />
                    <div>
                      <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                        {item.label}
                      </div>
                      <div className="font-display font-bold text-sm text-[#11284d] mt-0.5">
                        {item.value}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Course Summary Cards */}
          {visibleCourses.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7 items-stretch">
              {visibleCourses.map((course) => (
                <CourseCard key={course.id} course={course} onInspect={setSelectedCourse} />
              ))}
            </div>
          ) : (
            <div className="text-center py-16 px-4 rounded-3xl border border-dashed border-[#cbe2f5] bg-[#f3f8fd]/60">
              <p className="font-display text-lg font-bold text-[#11284d]">
                No courses matched your current filter
              </p>
              <p className="text-sm text-slate-600 mt-1">
                Try clearing your search keyword or switching the duration filter.
              </p>
              <button
                type="button"
                onClick={resetFilters}
                className="mt-5 inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-brand-gradient text-white text-sm font-semibold hover:opacity-95 transition-opacity cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
                <span>Reset All Filters</span>
              </button>
            </div>
          )}

          {/* Pagination on All Programs */}
          {!activeStream && totalPages > 1 && (
            <div className="mt-10 flex items-center justify-center gap-2">
              {Array.from({ length: totalPages }, (_, idx) => idx + 1).map((pageNum) => (
                <button
                  key={pageNum}
                  type="button"
                  onClick={() => {
                    setPage(pageNum);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer ${safePage === pageNum
                      ? 'bg-[#11284d] text-white shadow-xs'
                      : 'bg-[#f3f8fd] text-[#11284d] border border-[#cbe2f5] hover:bg-[#e6f2fb]'
                    }`}
                >
                  Page {pageNum}
                </button>
              ))}
            </div>
          )}

          {/* All Courses Full Curriculum Breakdown on Category Pages */}
          {activeStream && (
            <div className="mt-12 space-y-8">
              <div className="space-y-1.5">
                <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#e6f2fb] border border-[#cbe2f5] text-[#0e79b8] text-[11px] font-bold uppercase tracking-widest">
                  Complete Course Information
                </span>
                <h2 className="font-display font-bold text-xl sm:text-2xl text-[#11284d] xl:whitespace-nowrap">
                  Detailed Curriculum for All {activeStream.label}
                </h2>
                <p className="text-xs sm:text-sm text-slate-600 xl:whitespace-nowrap">
                  Review full modules, duration, eligibility, and career roles across every program in this stream.
                </p>
              </div>

              <div className="space-y-6">
                {filteredCourses.map((course) => {
                  const detail = COURSE_DETAIL_PAGES[course.id];
                  if (!detail) return null;
                  return (
                    <article
                      key={course.id}
                      id={course.id}
                      className="scroll-mt-28 rounded-3xl bg-[#f3f8fd] border border-[#cbe2f5] p-6 sm:p-7 space-y-5"
                    >
                      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-4 border-b border-[#cbe2f5]">
                        <div className="space-y-1">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="font-mono text-xs font-bold px-2.5 py-0.5 rounded bg-[#11284d] text-white">
                              {course.code}
                            </span>
                            <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#0e79b8]">
                              <Clock className="w-3.5 h-3.5" />
                              {course.duration}
                            </span>
                            <span className="inline-flex items-center gap-1 text-xs font-semibold text-slate-600">
                              <Award className="w-3.5 h-3.5 text-[#b29556]" />
                              {course.eligibility}
                            </span>
                          </div>
                          <h3 className="font-display font-bold text-xl text-[#11284d]">
                            {course.title}
                          </h3>
                        </div>
                        <Link
                          to={`/admission?course=${course.id}`}
                          className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-brand-gradient text-white text-xs font-semibold shrink-0 hover:opacity-95"
                        >
                          <span>Apply for {detail.breadcrumb}</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </Link>
                      </div>

                      <p className="text-xs sm:text-sm text-slate-600 leading-relaxed text-justify">
                        {filteredCourses.length >= 2 ? course.summary : detail.overviewParagraphs[0]}
                      </p>

                      {(course.id === 'adca' || course.id === 'pgdca' || course.id === 'dca') && (
                        <div className="aspect-[16/9] max-w-2xl rounded-2xl overflow-hidden border border-[#cbe2f5] bg-white">
                          <img
                            src={course.image}
                            alt={`${course.title} practical lab program at SRL Computer Institute`}
                            className="w-full h-full object-contain"
                          />
                        </div>
                      )}

                      <div className="grid md:grid-cols-2 gap-4">
                        {detail.modules.map((mod) => (
                          <div
                            key={mod.name}
                            className="bg-white rounded-2xl p-4 border border-[#cbe2f5] space-y-2"
                          >
                            <div className="flex items-center justify-between gap-2 text-[11px] font-bold uppercase tracking-wider text-[#0e79b8]">
                              <span className="inline-flex items-center gap-1">
                                <Layers className="w-3.5 h-3.5" />
                                {mod.tag}
                              </span>
                              <span className="text-[#11284d]">{mod.focus}</span>
                            </div>
                            <h4 className="font-display font-bold text-sm text-[#11284d]">
                              {mod.name}
                            </h4>
                            {filteredCourses.length === 1 && (
                              <p className="text-xs text-slate-600 leading-relaxed">{mod.description}</p>
                            )}
                            <ul className="space-y-1 pt-0.5">
                              {mod.topics
                                .slice(0, filteredCourses.length === 1 ? 2 : 1)
                                .map((t) => (
                                  <li key={t} className="text-xs text-slate-600 flex items-start gap-1.5">
                                    <CheckCircle2 className="w-3.5 h-3.5 text-[#149bd7] shrink-0 mt-0.5" />
                                    <span>{t}</span>
                                  </li>
                                ))}
                            </ul>
                          </div>
                        ))}
                      </div>

                      <div className="flex flex-wrap items-center gap-2 pt-1 text-xs">
                        <span className="inline-flex items-center gap-1 font-bold text-[#11284d] mr-1">
                          <Briefcase className="w-3.5 h-3.5 text-[#0e79b8]" />
                          Career Roles:
                        </span>
                        {course.outcomes.map((role) => (
                          <span
                            key={role}
                            className="px-2.5 py-1 rounded-full bg-white border border-[#cbe2f5] text-[#11284d] font-semibold"
                          >
                            {role}
                          </span>
                        ))}
                      </div>
                    </article>
                  );
                })}
              </div>

              {streamMethodPoints.length > 0 && (
                <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  {streamMethodPoints.map((point) => (
                    <div
                      key={point.title}
                      className="p-5 rounded-2xl bg-white border border-[#cbe2f5] shadow-xs space-y-1.5"
                    >
                      <h3 className="font-display font-bold text-sm text-[#11284d]">{point.title}</h3>
                      <p className="text-xs text-slate-600 leading-relaxed">{point.detail}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* All Programs Stream Overview Section */}
          {!activeStream && richContent && (
            <div className="mt-12 space-y-10">
              <div className="rounded-3xl bg-[#f3f8fd] border border-[#cbe2f5] p-6 sm:p-8 space-y-5">
                <div className="space-y-1.5">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white border border-[#cbe2f5] text-[#0e79b8] text-[11px] font-bold uppercase tracking-wider">
                    Course Standards &amp; Approach
                  </span>
                  <h2 className="font-display font-bold text-xl sm:text-2xl text-[#11284d]">
                    {richContent.overviewTitle}
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-600">
                    {richContent.overviewSubtitle}
                  </p>
                </div>
                <div className="grid md:grid-cols-2 gap-4">
                  {richContent.overviewParagraphs.map((para, idx) => (
                    <p
                      key={idx}
                      className="text-xs sm:text-sm text-slate-600 leading-relaxed text-justify bg-white p-5 rounded-2xl border border-[#cbe2f5]"
                    >
                      {para}
                    </p>
                  ))}
                </div>
                <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-1">
                  {[
                    {
                      title: '1:1 Lab Systems',
                      desc: 'Every student works on a dedicated desktop PC throughout daily practical sessions.',
                    },
                    {
                      title: 'Bilingual Study Notes',
                      desc: 'Printed study sheets and easy explanations in both Hindi and English.',
                    },
                    {
                      title: 'Weekly CBT Practice',
                      desc: 'Timed online mock tests and practical assignments build real exam confidence.',
                    },
                    {
                      title: 'Verified Certification',
                      desc: 'Online Registration and Certificate verification available 24x7 via Student Zone.',
                    },
                  ].map((item) => (
                    <div
                      key={item.title}
                      className="bg-white rounded-2xl p-4 border border-[#cbe2f5] space-y-1.5"
                    >
                      <div className="flex items-center gap-2">
                        <CheckCircle2 className="w-4 h-4 text-[#0e79b8] shrink-0" />
                        <h3 className="font-display font-bold text-sm text-[#11284d]">{item.title}</h3>
                      </div>
                      <p className="text-xs text-slate-600 leading-relaxed text-justify">{item.desc}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="space-y-4">
                <div className="space-y-1">
                  <h2 className="font-display font-bold text-xl sm:text-2xl text-[#11284d]">
                    {richContent.comparisonTitle}
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-600">
                    {richContent.comparisonSubtitle}
                  </p>
                </div>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {richContent.comparisonCards.map((card) => (
                    <div
                      key={card.code}
                      className="bg-[#f3f8fd] rounded-2xl p-5 border border-[#cbe2f5] flex flex-col justify-between space-y-4"
                    >
                      <div className="space-y-2">
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-display font-bold text-base text-[#11284d]">
                            {card.code}
                          </span>
                          <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-white border border-[#cbe2f5] text-[#0e79b8]">
                            {card.duration}
                          </span>
                        </div>
                        <p className="text-xs font-semibold text-slate-700">
                          Eligibility: {card.eligibility}
                        </p>
                        <p className="text-xs text-slate-600 leading-relaxed text-justify">{card.focus}</p>
                      </div>
                      <Link
                        to={card.path}
                        className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0e79b8] hover:text-[#11284d]"
                      >
                        <span>View Full Course Details</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  ))}
                </div>
              </div>

              {/* Admission Process & Batch Shifts */}
              <div className="grid lg:grid-cols-12 gap-6 items-stretch">
                <div className="lg:col-span-7 h-full rounded-3xl bg-[#11284d] text-white p-6 sm:p-8 flex flex-col justify-between space-y-5">
                  <div className="space-y-3">
                    <span className="inline-block px-3 py-1 rounded-full bg-white/10 border border-[#c8a762]/40 text-[#c8a762] text-[11px] font-bold uppercase tracking-wider">
                      3-Step Admission Flow
                    </span>
                    <h3 className="font-display font-bold text-xl sm:text-2xl">
                      How to Enroll at SRL Computer Institute
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-200 leading-relaxed text-justify">
                      {richContent.admissionPolicy}
                    </p>
                  </div>
                  <div className="grid sm:grid-cols-3 gap-3 pt-1">
                    {[
                      { step: '01', title: 'Apply Online', desc: 'Select ADCA, PGDCA, or CCC in Apply Now.' },
                      { step: '02', title: 'Choose Batch', desc: 'Pick Morning, Forenoon, or Afternoon shift.' },
                      { step: '03', title: 'Start 1:1 Lab', desc: 'Receive your SRL Reg ID & workstation.' },
                    ].map((s) => (
                      <div key={s.step} className="p-3.5 rounded-2xl bg-white/5 border border-white/15 space-y-1">
                        <span className="font-mono text-xs font-bold text-[#c8a762]">Step {s.step}</span>
                        <div className="font-display font-bold text-sm text-white">{s.title}</div>
                        <p className="text-[11px] text-slate-300 leading-snug">{s.desc}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="lg:col-span-5 h-full rounded-3xl bg-[#f3f8fd] border border-[#cbe2f5] p-6 sm:p-8 flex flex-col justify-between space-y-4">
                  <div className="space-y-3">
                    <span className="inline-block px-3 py-1 rounded-full bg-white border border-[#cbe2f5] text-[#0e79b8] text-[11px] font-bold uppercase tracking-wider">
                      Documents &amp; Timings
                    </span>
                    <h3 className="font-display font-bold text-xl text-[#11284d]">
                      Admission Checklist
                    </h3>
                    <ul className="space-y-2.5 text-xs sm:text-sm text-slate-700">
                      <li className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-[#0e79b8] shrink-0 mt-0.5" />
                        <span>Copy of 10th, 12th, or Graduation marksheet</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-[#0e79b8] shrink-0 mt-0.5" />
                        <span>Aadhaar Card / valid photo identity proof</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-[#0e79b8] shrink-0 mt-0.5" />
                        <span>Two recent passport-size photographs</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-[#0e79b8] shrink-0 mt-0.5" />
                        <span>Campus Hours: Mon – Sat (7:30 AM – 7:00 PM)</span>
                      </li>
                    </ul>
                  </div>

                  <div className="pt-2 border-t border-[#cbe2f5] flex flex-wrap gap-2">
                    <Link
                      to="/student-zone/verify-registration"
                      className="px-3.5 py-2 rounded-xl bg-white border border-[#cbe2f5] text-xs font-semibold text-[#11284d] hover:bg-[#e6f2fb]"
                    >
                      Verify Registration
                    </Link>
                    <Link
                      to="/student-zone/verify-certificate"
                      className="px-3.5 py-2 rounded-xl bg-white border border-[#cbe2f5] text-xs font-semibold text-[#11284d] hover:bg-[#e6f2fb]"
                    >
                      Verify Certificate
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Counseling & Admission CTA */}
          <div className="mt-14 rounded-3xl bg-gradient-to-r from-[#f3f8fd] to-[#e6f2fb] border border-[#cbe2f5]/80 p-7 sm:p-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="max-w-xl">
              <h3 className="font-display text-xl sm:text-2xl font-bold text-[#11284d]">
                {activeStream ? activeStream.guidanceTitle : 'Unsure Which Program Fits Your Goal?'}
              </h3>
              <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                {activeStream
                  ? activeStream.guidanceText
                  : 'Our faculty counselors help you choose the right ADCA, PGDCA, or NIELIT CCC batch based on your qualification and career goals.'}
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <Link
                to="/admission"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#11284d] hover:bg-[#0e79b8] text-white text-sm font-semibold transition-colors"
              >
                <span>Start Admission</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white border border-[#cbe2f5] text-[#11284d] hover:bg-[#f3f8fd] text-sm font-semibold transition-colors"
              >
                <span>Free Counseling</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <CourseModal course={selectedCourse} onClose={() => setSelectedCourse(null)} />
    </div>
  );
}
