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

const COURSES_PER_PAGE = 12;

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
        badge={activeStream ? activeStream.badge : 'Courses We Provide'}
        title={activeStream ? activeStream.title : 'ADCA, PGDCA, CCC & Skill Courses'}
        subtitle={
          activeStream
            ? activeStream.subtitle
            : 'Career diplomas, NIELIT CCC, Tally GST, Office Automation, Hardware & Bilingual Typing programs.'
        }
        breadcrumb={activeStream ? activeStream.breadcrumb : 'Courses'}
      />

      <section className="py-12 sm:py-16 bg-white">
        <div className=" px-4 sm:px-6 lg:px-8">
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

                      <div className="aspect-[16/9] max-w-2xl rounded-2xl overflow-hidden border border-[#cbe2f5] bg-white">
                        <img
                          src={course.image}
                          alt={`${course.title} practical lab program at SRL Computer Institute`}
                          className="w-full h-full object-cover"
                        />
                      </div>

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


          {/* Counseling & Admission CTA */}

        </div>
      </section>

      <CourseModal course={selectedCourse} onClose={() => setSelectedCourse(null)} />
    </div>
  );
}
