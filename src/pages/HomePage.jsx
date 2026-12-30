import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Award,
  Bell,
  BookOpen,
  Building2,
  ChevronLeft,
  ChevronRight,
  ClipboardEdit,
  FileCheck2,
  FileText,
  GraduationCap,
  Laptop,
  LogIn,
  Quote,
  ShieldCheck,
  UserCheck,
} from 'lucide-react';
import { COURSES } from '../data/courses';
import { INSTITUTE_INFO } from '../data/institute';
import { GALLERY_ITEMS, TESTIMONIALS } from '../data/community';
import SectionHeading from '../components/SectionHeading';
import CourseCard from '../components/CourseCard';
import CourseModal from '../components/CourseModal';
import Reveal from '../components/Reveal';

const STUDENT_ZONE_SERVICES = [
  {
    title: 'Admission Enquiry',
    description: 'Apply online for ADCA, PGDCA & NIELIT CCC batches.',
    to: '/admission',
    icon: GraduationCap,
    accent: 'bg-brand-gradient text-white',
    cardTheme: 'from-[#f3f8fd] via-white to-[#e6f2fb] border-[#cbe2f5] hover:border-[#0e79b8] hover:shadow-[#0e79b8]/12',
    topBar: 'from-[#11284d] via-[#0e79b8] to-[#149bd7]',
    badgeTheme: 'bg-[#e6f2fb] text-[#0e79b8] border-[#cbe2f5]',
    badge: 'Apply Online',
  },
  {
    title: 'Verify Registration',
    description: 'Check active student enrollment and batch details.',
    to: '/student-zone/verify-registration',
    icon: UserCheck,
    accent: 'bg-[#11284d] text-[#c8a762]',
    cardTheme: 'from-white via-[#f3f8fd] to-[#e6f2fb] border-[#cbe2f5] hover:border-[#11284d] hover:shadow-[#11284d]/12',
    topBar: 'from-[#11284d] to-[#149bd7]',
    badgeTheme: 'bg-[#f3f8fd] text-[#11284d] border-[#cbe2f5]',
    badge: 'Reg. Lookup',
  },
  {
    title: 'Verify Certificate',
    description: 'Instant online authenticity check for issued diplomas.',
    to: '/student-zone/verify-certificate',
    icon: ShieldCheck,
    accent: 'bg-[#0e79b8] text-white',
    cardTheme: 'from-[#e6f2fb] via-white to-[#f3f8fd] border-[#cbe2f5] hover:border-[#149bd7] hover:shadow-[#149bd7]/15',
    topBar: 'from-[#0e79b8] to-[#149bd7]',
    badgeTheme: 'bg-[#e6f2fb] text-[#0e79b8] border-[#cbe2f5]',
    badge: 'QR Seal',
  },
  {
    title: 'Download Admit Card',
    description: 'Fetch and print your semester examination hall ticket.',
    to: '/student-zone/admit-card',
    icon: FileCheck2,
    accent: 'bg-[#149bd7] text-white',
    cardTheme: 'from-[#f3f8fd] via-white to-[#e6f2fb] border-[#cbe2f5] hover:border-[#0e79b8] hover:shadow-[#0e79b8]/12',
    topBar: 'from-[#149bd7] to-[#0e79b8]',
    badgeTheme: 'bg-[#f3f8fd] text-[#0e79b8] border-[#cbe2f5]',
    badge: 'Exam Slip',
  },
  {
    title: 'Exam Enroll Form',
    description: 'Submit semester exam and practical slot preferences.',
    to: '/student-zone/exam-enroll',
    icon: ClipboardEdit,
    accent: 'bg-[#e6f2fb] text-[#0e79b8] border border-[#cbe2f5]',
    cardTheme: 'from-white via-[#f3f8fd] to-[#e6f2fb] border-[#cbe2f5] hover:border-[#0e79b8] hover:shadow-[#0e79b8]/12',
    topBar: 'from-[#0e79b8] to-[#11284d]',
    badgeTheme: 'bg-[#e6f2fb] text-[#11284d] border-[#cbe2f5]',
    badge: 'Exam Form',
  },
  {
    title: 'Online Exam (CBT)',
    description: 'Practice timed NIELIT CCC, ADCA & PGDCA mock tests.',
    to: '/student-zone/online-exam',
    icon: Laptop,
    accent: 'bg-brand-gradient text-white',
    cardTheme: 'from-[#e6f2fb] via-white to-[#f3f8fd] border-[#cbe2f5] hover:border-[#149bd7] hover:shadow-[#149bd7]/15',
    topBar: 'from-[#0e79b8] to-[#149bd7]',
    badgeTheme: 'bg-[#e6f2fb] text-[#0e79b8] border-[#cbe2f5]',
    badge: 'Mock CBT',
  },
  {
    title: 'Student Login',
    description: 'View attendance, marksheets, and study notes.',
    to: '/student-login',
    icon: LogIn,
    accent: 'bg-[#11284d] text-white',
    cardTheme: 'from-[#f3f8fd] via-white to-[#e6f2fb] border-[#cbe2f5] hover:border-[#11284d] hover:shadow-[#11284d]/12',
    topBar: 'from-[#11284d] to-[#0e79b8]',
    badgeTheme: 'bg-[#f3f8fd] text-[#11284d] border-[#cbe2f5]',
    badge: '24×7 Portal',
  },
  {
    title: 'Digital Prospectus',
    description: 'View rules, timings, and sample certificates.',
    to: '/prospectus',
    icon: FileText,
    accent: 'bg-[#e6f2fb] text-[#11284d] border border-[#cbe2f5]',
    cardTheme: 'from-white via-[#f3f8fd] to-[#e6f2fb] border-[#cbe2f5] hover:border-[#149bd7] hover:shadow-[#149bd7]/15',
    topBar: 'from-[#149bd7] to-[#11284d]',
    badgeTheme: 'bg-[#e6f2fb] text-[#0e79b8] border-[#cbe2f5]',
    badge: 'Course Guide',
  },
];

/**
 * Stepped auto-advancing carousel state with seamless wrap-around reset.
 */
function useSteppedCarousel(total, intervalMs = 3000) {
  const [index, setIndex] = useState(0);
  const [isTransition, setIsTransition] = useState(true);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused || total <= 1) return undefined;
    const timer = setInterval(() => {
      setIsTransition(true);
      setIndex((prev) => (prev >= total ? 1 : prev + 1));
    }, intervalMs);
    return () => clearInterval(timer);
  }, [isPaused, total, intervalMs]);

  useEffect(() => {
    if (index !== total) return undefined;
    const resetTimer = setTimeout(() => {
      setIsTransition(false);
      setIndex(0);
    }, 720);
    return () => clearTimeout(resetTimer);
  }, [index, total]);

  useEffect(() => {
    if (isTransition) return undefined;
    let frame2 = 0;
    const frame1 = requestAnimationFrame(() => {
      frame2 = requestAnimationFrame(() => setIsTransition(true));
    });
    return () => {
      cancelAnimationFrame(frame1);
      cancelAnimationFrame(frame2);
    };
  }, [isTransition]);

  const next = () => {
    setIsTransition(true);
    setIndex((prev) => (prev >= total ? 1 : prev + 1));
  };

  const prev = () => {
    setIsTransition(true);
    setIndex((prevVal) => (prevVal <= 0 ? total - 1 : prevVal - 1));
  };

  const goTo = (target) => {
    setIsTransition(true);
    setIndex(target);
  };

  return {
    index,
    activeIndex: total > 0 ? index % total : 0,
    isTransition,
    setIsPaused,
    next,
    prev,
    goTo,
  };
}

export default function HomePage() {
  const [selectedCourse, setSelectedCourse] = useState(null);

  const totalCourses = COURSES.length;
  const extendedCourses = [...COURSES, ...COURSES.slice(0, 4)];
  const courseSlider = useSteppedCarousel(totalCourses, 2500);

  const totalTestimonials = TESTIMONIALS.length;
  const extendedTestimonials = [...TESTIMONIALS, ...TESTIMONIALS.slice(0, 3)];
  const testimonialSlider = useSteppedCarousel(totalTestimonials, 3000);

  const previewGallery = GALLERY_ITEMS.slice(0, 3);

  return (
    <div>
      {/* Latest News Marquee Ticker (rciup.in inspired) */}
      <div className="bg-[#e6f2fb] border-b border-[#cbe2f5]/80 text-xs sm:text-sm overflow-hidden">
        <div className=" px-2 sm:px-4 lg:px-6 flex items-center h-10 gap-3">
          <span className="inline-flex items-center gap-1.5 px-2 py-1 rounded-md bg-brand-gradient text-white text-[11px] font-bold uppercase tracking-wider shrink-0">
            <Bell className="w-3 h-3" />
            Latest News
          </span>
          <div className="overflow-hidden flex-1">
            <div className="animate-marquee items-center gap-10">
              {[...INSTITUTE_INFO.tickerNotices, ...INSTITUTE_INFO.tickerNotices].map((notice, i) => (
                <Link
                  key={i}
                  to={notice.to}
                  className="inline-flex items-center gap-2 text-[#11284d] hover:text-[#0e79b8] font-medium whitespace-nowrap transition-colors"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-[#149bd7]" />
                  <span>{notice.text}</span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Full-Screen Single-Image Hero Section */}
      <section className="relative w-full min-h-[500px] sm:min-h-[560px] lg:min-h-[calc(100vh-116px)] flex items-center overflow-hidden bg-[#11284d]">
        {/* Full-bleed background photograph */}
        <img
          src="/images/hero-lab.jpg"
          alt="Students learning practical computing and software development at SRL Computer Institute"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        {/* Crisp gradient scrim for readable text & soft-navy / cyan brand tint */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#11284d]/92 via-[#11284d]/72 to-[#11284d]/25" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#11284d]/65 via-transparent to-transparent" />

        <div className="relative z-10 w-full px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-10">
            <div className="max-w-4xl space-y-5 sm:space-y-6 animate-fade-up">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/12 backdrop-blur-md border border-[#c8a762]/45 text-xs font-semibold text-sky-100">
                <span className="w-2 h-2 rounded-full bg-[#c8a762] animate-pulse" />
                <span>Admissions Open • New Batches Starting Soon</span>
              </div>

              <h1 className="font-display text-2xl sm:text-4xl lg:text-[2.6rem] xl:text-[3.1rem] font-extrabold text-white tracking-tight leading-[1.12]">
                Career-Ready{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#4fc3f7] via-[#7dd3fc] to-[#e2c275]">
                  Computer &amp; IT
                </span>{' '}
                Education
              </h1>

              <p className="text-sm sm:text-base xl:text-lg text-slate-100/90 leading-relaxed max-w-3xl">
                Job-ready Diplomas (ADCA, PGDCA, DHM, Office – MS IT), NIELIT CCC, Tally GST &amp; Typing with 1:1 lab training.
              </p>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-2">
                <Link
                  to="/courses"
                  className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-brand-gradient hover:opacity-95 text-white font-bold text-sm sm:text-base shadow-lg shadow-[#11284d]/30 transition-all hover:-translate-y-0.5"
                >
                  <BookOpen className="w-4 h-4" />
                  <span>Explore Courses</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/admission"
                  className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-white hover:bg-[#f3f8fd] text-[#11284d] font-bold text-sm sm:text-base shadow-md transition-all"
                >
                  <GraduationCap className="w-4 h-4 text-[#0e79b8]" />
                  <span>Admission Enquiry</span>
                </Link>
                <Link
                  to="/student-zone/verify-certificate"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-white/10 hover:bg-white/20 backdrop-blur-md text-white border border-white/25 font-semibold text-sm transition-all"
                >
                  <ShieldCheck className="w-4 h-4 text-[#c8a762]" />
                  <span>Verify ID</span>
                </Link>
              </div>
            </div>

            {/* Official SRL Crest Badge */}

          </div>
        </div>
      </section>

      {/* Stats Strip */}
      <section className="bg-[#11284d] text-white border-y border-[#b29556]/30">
        <div className=" px-4 sm:px-6 lg:px-8 py-9">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
            {INSTITUTE_INFO.stats.map((stat) => (
              <div key={stat.label} className="border-l-2 border-[#c8a762]/70 pl-4">
                <div className="font-display text-2xl sm:text-3xl font-extrabold text-white">
                  {stat.value}
                </div>
                <div className="text-sm font-semibold text-[#c8a762] mt-0.5">{stat.label}</div>
                <div className="text-xs text-slate-300/85 mt-1">{stat.detail}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Complete 8-Tile Student Zone Launchpad (rciup.in inspired) */}
      <section className="py-12 bg-gradient-to-b from-[#f3f8fd] to-white border-b border-[#cbe2f5]/80">
        <div className=" px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
              <div className="min-w-0 flex-1">
                <SectionHeading
                  align="left"
                  badge="Student Zone Portal"
                  title="Online Services, Verification & Exam Desk"
                  subtitle="Admissions, registration lookup, certificate verification, admit cards, and CBT exams."
                />
              </div>
              <Link
                to="/student-zone/verify-registration"
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#0e79b8] hover:text-[#11284d] shrink-0"
              >
                <span>Open Full Student Zone</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </Reveal>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5">
            {STUDENT_ZONE_SERVICES.map((item, idx) => {
              const Icon = item.icon;
              return (
                <Reveal key={item.title} delay={idx * 45}>
                  <Link
                    to={item.to}
                    className={`group relative overflow-hidden h-full bg-gradient-to-br ${item.cardTheme} rounded-2xl p-5 border shadow-xs hover:-translate-y-1.5 hover:shadow-xl transition-all duration-300 ease-out flex flex-col justify-between`}
                  >
                    <span
                      className={`absolute top-0 left-0 h-1 w-0 group-hover:w-full bg-gradient-to-r ${item.topBar} transition-all duration-300`}
                    />
                    <div>
                      <div className="flex items-center justify-between mb-3.5">
                        <div
                          className={`w-10 h-10 rounded-xl flex items-center justify-center shadow-xs group-hover:scale-110 group-hover:rotate-3 transition-transform duration-300 ${item.accent}`}
                        >
                          <Icon className="w-5 h-5" />
                        </div>
                        <span
                          className={`text-[11px] font-semibold px-2.5 py-1 rounded-full border transition-colors group-hover:bg-white ${item.badgeTheme}`}
                        >
                          {item.badge}
                        </span>
                      </div>
                      <h3 className="font-display font-bold text-base text-[#11284d] group-hover:text-[#0e79b8] transition-colors">
                        {item.title}
                      </h3>
                      <p className="mt-1.5 text-xs sm:text-sm text-slate-600 leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                    <div className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-[#0e79b8] group-hover:translate-x-1.5 transition-transform duration-300">
                      <span>Open Service</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </div>
                  </Link>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Welcome, Director Message & Affiliations (rciup.in inspired) */}
      <section className="py-10 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-7 gap-8 items-stretch">
            {/* Left Side (4/7 of 7xl) — One-column affiliations grid */}
            <div className="lg:col-span-4 h-full flex flex-col justify-between space-y-6 rounded-3xl bg-white border border-[#cbe2f5] p-6 sm:p-8 shadow-sm">
              <div className="space-y-4">
                <SectionHeading
                  align="left"
                  compact
                  badge="Welcome to SRL Computer Institute"
                  title="Recognized Computer Education Hub"
                  subtitle="Committed to empowering students with government-aligned digital literacy, computerized GST accounting, and modern software skills."
                />
                <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                  With structured coaching for <strong>NIELIT CCC</strong> and one-year career diplomas{' '}
                  <strong>ADCA &amp; PGDCA</strong>, our curriculum pairs smart classroom lectures with daily supervised lab assignments.
                </p>
              </div>

              <div className="grid grid-cols-2 lg:grid-cols-1 gap-2.5 sm:gap-3 pt-2">
                {INSTITUTE_INFO.accreditations.map((acc) => (
                  <div
                    key={acc.title}
                    className="min-w-0 p-2.5 sm:p-4 rounded-2xl bg-[#f3f8fd] border border-[#cbe2f5] flex items-start gap-2 sm:gap-3"
                  >
                    <ShieldCheck className="w-4 h-4 sm:w-5 sm:h-5 text-[#149bd7] shrink-0 mt-0.5" />
                    <div className="min-w-0">
                      <div className="font-display font-bold text-xs sm:text-sm text-[#11284d] leading-snug">
                        {acc.title}
                      </div>
                      <div className="font-mono text-[10px] sm:text-[11px] text-[#0e79b8] font-semibold break-words mt-0.5">
                        {acc.code}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Side (3/7 of 7xl) — Larger Director image scaling to match left column */}
            <div className="lg:col-span-3 h-full bg-[#f3f8fd] rounded-3xl p-3 sm:p-4 border border-[#cbe2f5] shadow-sm flex flex-col items-center justify-between text-center gap-5">
              <div className="w-full max-w-[260px] sm:max-w-[280px] flex-1 min-h-[240px] sm:min-h-[280px] lg:min-h-[300px] rounded-2xl overflow-hidden border-4 border-white shadow-md bg-white mx-auto">
                <img
                  src="/images/faculty-director.jpg"
                  alt="Mr. Parmod Yadav — Director"
                  className="w-full h-full object-cover object-top"
                />
              </div>

              <div className="space-y-3 w-full flex flex-col items-center">
                <div className="space-y-0.5">
                  <span className="inline-block text-[11px] font-bold uppercase tracking-wider text-[#0e79b8]">
                    Director’s Desk
                  </span>
                  <h3 className="font-display font-bold text-xl text-[#11284d]">
                    Mr. Parmod Yadav
                  </h3>
                  <p className="text-xs text-slate-600">
                    Director • SRL Computer Institute
                  </p>
                </div>

                <p className="text-xs sm:text-sm text-slate-700 leading-relaxed italic bg-white/85 rounded-2xl p-3.5 sm:p-4 border border-[#cbe2f5]/80">
                  “Our mission is simple: ensure every student—whether from a rural town or city—gains
                  practical mastery over computers, verified credentials, and career confidence.”
                </p>

                <Link
                  to="/director-message"
                  className="px-5 py-2.5 rounded-xl bg-[#11284d] text-white text-xs sm:text-sm font-semibold hover:bg-[#0e79b8] transition-colors"
                >
                  Read Full Message
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Courses We Provide — Auto-Sliding Compact Course Bar */}
      <section
        className="py-10 sm:py-14 bg-[#f3f8fd] border-y border-[#cbe2f5]/80 overflow-hidden"
        onMouseEnter={() => courseSlider.setIsPaused(true)}
        onMouseLeave={() => courseSlider.setIsPaused(false)}
      >
        <div className=" px-4 sm:px-6 lg:px-8">
          <Reveal>
            <SectionHeading
              badge="Courses We Provide"
              title="Diploma, NIELIT, Tally & Skill Courses"
              subtitle="Explore all our career-focused courses with auto-slide preview, or open any card for full syllabus details."
            />
          </Reveal>

          <div className="mt-8 overflow-hidden py-2 -mx-1 px-1">
            <div
              className={`course-slider-track items-stretch ${
                courseSlider.isTransition
                  ? 'transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]'
                  : 'transition-none'
              }`}
              style={{ '--slide-step': courseSlider.index }}
            >
              {extendedCourses.map((course, idx) => (
                <div key={`${course.id}-${idx}`} className="course-slide-card">
                  <CourseCard course={course} compact />
                </div>
              ))}
            </div>
          </div>

          <div className="mt-5 flex flex-wrap items-center justify-center gap-2.5 sm:gap-4">
            <button
              type="button"
              onClick={courseSlider.prev}
              aria-label="Previous course"
              className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-white border border-[#cbe2f5] text-[#11284d] hover:bg-[#0e79b8] hover:text-white hover:border-[#0e79b8] shadow-xs flex items-center justify-center transition-all cursor-pointer shrink-0"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>

            <div className="flex flex-wrap items-center justify-center gap-1 sm:gap-1.5 max-w-[230px] sm:max-w-md lg:max-w-none">
              {COURSES.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => courseSlider.goTo(idx)}
                  aria-label={`View course ${idx + 1}: ${item.shortName || item.title}`}
                  className={`h-1.5 sm:h-2 rounded-full transition-all duration-300 cursor-pointer ${
                    courseSlider.activeIndex === idx
                      ? 'w-5 sm:w-6 bg-[#0e79b8]'
                      : 'w-1.5 sm:w-2 bg-[#cbe2f5] hover:bg-[#149bd7]'
                  }`}
                />
              ))}
            </div>

            <button
              type="button"
              onClick={courseSlider.next}
              aria-label="Next course"
              className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-white border border-[#cbe2f5] text-[#11284d] hover:bg-[#0e79b8] hover:text-white hover:border-[#0e79b8] shadow-xs flex items-center justify-center transition-all cursor-pointer shrink-0"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          <div className="mt-7 text-center">
            <Link
              to="/courses"
              className="inline-flex items-center gap-2 px-7 py-3 rounded-xl bg-white hover:bg-[#e6f2fb] text-[#11284d] border border-[#cbe2f5] font-semibold text-sm transition-colors shadow-xs"
            >
              <span>View All {COURSES.length} Programs & Detailed Syllabi</span>
              <ArrowRight className="w-4 h-4 text-[#0e79b8]" />
            </Link>
          </div>
        </div>
      </section>

      {/* Photo & Video Gallery Preview (rciup.in inspired) */}
      <section className="py-9 bg-white">
        <div className=" px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div className="min-w-0 flex-1">
              <SectionHeading
                align="left"
                badge="Campus Gallery"
                title="Labs, Classrooms & Convocation Moments"
                subtitle="Take a look inside our smart lecture halls, hardware workshops, and student events."
              />
            </div>
            <div className="flex items-center gap-3 shrink-0">

              <Link
                to="/gallery"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0e79b8] hover:text-[#11284d]"
              >
                <span>Full Gallery</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {previewGallery.map((item) => (
              <Link
                key={item.id}
                to="/gallery"
                className="group rounded-2xl overflow-hidden border border-[#cbe2f5] bg-white shadow-xs hover:shadow-lg transition-all"
              >
                <div className="h-52 overflow-hidden relative bg-[#f3f8fd]">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                  <span className="absolute top-3 left-3 px-2.5 py-1 rounded-lg bg-white/95 text-[#11284d] text-[11px] font-bold">
                    {item.category}
                  </span>
                </div>
                <div className="p-5">
                  <div className="text-xs font-semibold text-[#0e79b8] mb-1">{item.location}</div>
                  <h3 className="font-display font-bold text-[#11284d] text-base group-hover:text-[#0e79b8] transition-colors">
                    {item.title}
                  </h3>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Stepped Auto-Sliding Testimonials with Card Hover Color Animation */}
      <section
        className="relative py-12 sm:py-14 bg-gradient-to-b from-white via-[#f3f8fd] to-white border-t border-[#cbe2f5]/70 overflow-hidden"
        onMouseEnter={() => testimonialSlider.setIsPaused(true)}
        onMouseLeave={() => testimonialSlider.setIsPaused(false)}
      >
        <div className="relative z-10  px-4 sm:px-6 lg:px-8">
          <div className="text-center  space-y-2.5 mb-8">
            <span className="inline-flex items-center px-3.5 py-1 rounded-full bg-white text-[#0e79b8] border border-[#cbe2f5] text-xs font-semibold tracking-wide uppercase shadow-xs">
              Testimonials
            </span>
            <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#11284d] tracking-tight">
              What Our Students <span className="text-[#0e79b8]">Say About Us</span>
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-3xl mx-auto">
              Hear from students who enhanced their computer skills through practical 1:1 lab
              training in ADCA, PGDCA, and NIELIT CCC at SRL Computer Institute, Karamaha-Dhani.
            </p>
          </div>

          <div className="overflow-hidden py-2 -mx-1 px-1">
            <div
              className={`testimonial-slider-track items-stretch ${testimonialSlider.isTransition
                ? 'transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]'
                : 'transition-none'
                }`}
              style={{ '--slide-step': testimonialSlider.index }}
            >
              {extendedTestimonials.map((t, index) => {
                const isLeadCard = index % totalTestimonials === testimonialSlider.activeIndex;
                return (
                  <article
                    key={`${t.id}-${index}`}
                    className={`group testimonial-slide-card relative overflow-hidden rounded-2xl bg-white border p-5 transition-all duration-500 flex flex-col justify-between hover:-translate-y-1.5 hover:border-[#0e79b8] hover:shadow-xl hover:shadow-[#11284d]/15 ${isLeadCard
                      ? 'border-[#0e79b8]/60 shadow-lg shadow-[#0e79b8]/10'
                      : 'border-[#cbe2f5] shadow-md shadow-[#11284d]/5'
                      }`}
                  >
                    {/* Smooth Royal Navy -> Cerulean Hover Background */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-br from-[#11284d] via-[#123363] to-[#0e79b8] opacity-0 group-hover:opacity-100 transition-opacity duration-500 ease-out"
                    />

                    <div className="relative z-10 space-y-3">
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className={`w-8 h-8 rounded-lg flex items-center justify-center transition-colors duration-300 ${isLeadCard
                            ? 'bg-brand-gradient text-white shadow-xs group-hover:bg-none group-hover:bg-white/15 group-hover:text-white'
                            : 'bg-[#e6f2fb] text-[#0e79b8] group-hover:bg-white/15 group-hover:text-white'
                            }`}
                        >
                          <Quote className="w-3.5 h-3.5" />
                        </span>

                      </div>
                      <p className="text-sm text-slate-600 leading-relaxed text-left transition-colors duration-300 group-hover:text-sky-50/95">
                        “{t.quote}”
                      </p>
                    </div>

                    <div className="relative z-10 mt-4">
                      <div className="font-display font-bold text-sm sm:text-base text-[#11284d] transition-colors duration-300 group-hover:text-white">
                        {t.name}
                      </div>
                      <div className="text-xs font-semibold text-[#0e79b8] mt-0.5 transition-colors duration-300 group-hover:text-[#7dd3fc]">
                        {t.course}
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-3 sm:gap-4">
            <button
              type="button"
              onClick={testimonialSlider.prev}
              aria-label="Previous testimonial"
              className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-white border border-[#cbe2f5] text-[#11284d] hover:bg-[#0e79b8] hover:text-white hover:border-[#0e79b8] shadow-xs flex items-center justify-center transition-all"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>

            <div className="flex items-center gap-1.5 sm:gap-2">
              {TESTIMONIALS.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => testimonialSlider.goTo(idx)}
                  aria-label={`View testimonial ${idx + 1}`}
                  className={`h-2 rounded-full transition-all duration-300 ${testimonialSlider.activeIndex === idx
                    ? 'w-7 bg-[#0e79b8]'
                    : 'w-2 bg-[#cbe2f5] hover:bg-[#149bd7]'
                    }`}
                />
              ))}
            </div>

            <button
              type="button"
              onClick={testimonialSlider.next}
              aria-label="Next testimonial"
              className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-white border border-[#cbe2f5] text-[#11284d] hover:bg-[#0e79b8] hover:text-white hover:border-[#0e79b8] shadow-xs flex items-center justify-center transition-all"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* 5 Simple Steps Section */}
      <section className="py-4 sm:py-8 lg:py-10 bg-[#f3f8fd] border-t border-b border-[#cbe2f5]/70">
        <div className=" px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto">
            <h2 className="font-display font-extrabold text-2xl sm:text-3xl lg:text-4xl text-[#11284d] tracking-tight leading-tight">
              Start Your Learning Journey
              <span className="block text-[#0e79b8] mt-1">In 5 Simple Steps</span>
            </h2>
            <p className="mt-4 text-sm sm:text-base text-slate-600 leading-relaxed">
              Joining SRL Computer Institute at Karamaha-Dhani, Maharajaganj is simple and transparent.
              Follow these five steps to enroll in Diploma, NIELIT CCC, or Certificate batches and build practical
              career-ready computer skills.
            </p>
          </div>

          <div className="relative mt-12 sm:mt-14">
            <div
              className="hidden lg:block absolute top-14 left-10 right-10 h-0.5 bg-[#cbe2f5]"
              aria-hidden="true"
            />
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6 sm:gap-5 xl:gap-6 items-stretch">
              {[
                {
                  number: '1',
                  title: 'Visit Our Institute',
                  desc: 'Visit SRL Computer Institute at Karamaha-Dhani, Maharajaganj and meet our counselors.',
                  icon: Building2,
                },
                {
                  number: '2',
                  title: 'Choose Your Course',
                  desc: 'Select from ADCA, PGDCA, or NIELIT CCC aligned with your study and career goals.',
                  icon: BookOpen,
                },
                {
                  number: '3',
                  title: 'Complete Registration',
                  desc: 'Submit your admission enquiry form and confirm your preferred batch enrollment.',
                  icon: FileCheck2,
                },
                {
                  number: '4',
                  title: 'Start Learning',
                  desc: 'Attend smart classroom sessions and practice daily on dedicated 1:1 lab systems.',
                  icon: Laptop,
                },
                {
                  number: '5',
                  title: 'Get Certified',
                  desc: 'Clear your final assessment and earn an online verifiable diploma or certificate.',
                  icon: Award,
                },
              ].map((step) => {
                const StepIcon = step.icon;
                return (
                  <div
                    key={step.number}
                    className="group relative h-full bg-white rounded-2xl border border-[#cbe2f5] pt-10 pb-7 px-5 text-center shadow-sm hover:shadow-md hover:border-[#0e79b8] hover:-translate-y-1 transition-all duration-300 flex flex-col items-center"
                  >
                    <span className="absolute -top-4 left-1/2 -translate-x-1/2 w-8 h-8 rounded-full bg-[#11284d] group-hover:bg-[#0e79b8] text-white font-display font-bold text-sm flex items-center justify-center shadow-sm ring-4 ring-[#f3f8fd] transition-colors duration-300">
                      {step.number}
                    </span>

                    <div className="w-14 h-14 rounded-2xl bg-brand-gradient text-white flex items-center justify-center shadow-sm mb-5">
                      <StepIcon className="w-6 h-6" />
                    </div>

                    <h3 className="font-display font-bold text-base sm:text-lg text-[#11284d] leading-snug">
                      {step.title}
                    </h3>

                    <p className="mt-3 text-sm text-slate-600 leading-relaxed flex-1">
                      {step.desc}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Bottom CTA Banner */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl bg-gradient-to-r from-[#11284d] via-[#0e79b8] to-[#149bd7] p-8 sm:p-12 text-white shadow-xl flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
            <div className="max-w-3xl">
              <span className="inline-block px-3 py-1 rounded-full bg-white/15 text-sky-100 text-xs font-semibold uppercase tracking-wider mb-3">
                Ready to Start Learning?
              </span>
              <h2 className="font-display text-xl sm:text-2xl xl:text-3xl font-bold leading-tight">
                Reserve Your Seat for the Upcoming Session Today
              </h2>
              <p className="mt-2.5 text-sm sm:text-base text-sky-50/90">
                Complete your online admission in 2 minutes or speak with our academic counselors.
              </p>
            </div>
            <div className="flex flex-row items-center gap-2.5 sm:gap-3 w-full lg:w-auto shrink-0">
              <Link
                to="/admission"
                className="flex-1 lg:flex-initial inline-flex items-center justify-center gap-1.5 sm:gap-2 px-3.5 sm:px-6 py-3 sm:py-3.5 rounded-xl bg-white text-[#11284d] hover:bg-[#f3f8fd] font-bold text-xs sm:text-sm shadow-md transition-colors whitespace-nowrap"
              >
                <span>Apply Online Now</span>
                <ArrowRight className="w-4 h-4 text-[#0e79b8] shrink-0" />
              </Link>
              <Link
                to="/contact"
                className="flex-1 lg:flex-initial inline-flex items-center justify-center gap-1.5 sm:gap-2 px-3.5 sm:px-6 py-3 sm:py-3.5 rounded-xl bg-white/10 hover:bg-white/20 text-white border border-white/25 font-semibold text-xs sm:text-sm transition-colors whitespace-nowrap"
              >
                <span>Talk to Counselor</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <CourseModal course={selectedCourse} onClose={() => setSelectedCourse(null)} />
    </div>
  );
}
