import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Bell,
  BookOpen,
  ChevronLeft,
  ChevronRight,
  ClipboardEdit,
  FileCheck2,
  FileText,
  GraduationCap,
  Laptop,
  LogIn,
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
    description: 'Apply online for diploma, NIELIT & software batches.',
    to: '/admission',
    icon: GraduationCap,
    accent: 'bg-brand-gradient text-white',
    badge: 'Apply Online',
  },
  {
    title: 'Verify Registration',
    description: 'Check active student enrollment and batch details.',
    to: '/student-zone/verify-registration',
    icon: UserCheck,
    accent: 'bg-[#11284d] text-[#c8a762]',
    badge: 'Reg. Lookup',
  },
  {
    title: 'Verify Certificate',
    description: 'Instant online authenticity check for issued diplomas.',
    to: '/student-zone/verify-certificate',
    icon: ShieldCheck,
    accent: 'bg-[#e6f2fb] text-[#0e79b8]',
    badge: 'QR Seal',
  },
  {
    title: 'Download Admit Card',
    description: 'Fetch and print your semester examination hall ticket.',
    to: '/student-zone/admit-card',
    icon: FileCheck2,
    accent: 'bg-[#e6f2fb] text-[#149bd7]',
    badge: 'Exam Slip',
  },
  {
    title: 'Exam Enroll Form',
    description: 'Submit semester exam and practical slot preferences.',
    to: '/student-zone/exam-enroll',
    icon: ClipboardEdit,
    accent: 'bg-[#e6f2fb] text-[#0e79b8]',
    badge: 'Exam Form',
  },
  {
    title: 'Online Exam (CBT)',
    description: 'Practice timed NIELIT CCC, ADCA & PGDCA mock tests.',
    to: '/student-zone/online-exam',
    icon: Laptop,
    accent: 'bg-[#e6f2fb] text-[#149bd7]',
    badge: 'Mock CBT',
  },
  {
    title: 'Student Login',
    description: 'View attendance, marksheets, and study notes.',
    to: '/student-login',
    icon: LogIn,
    accent: 'bg-[#11284d] text-white',
    badge: '24×7 Portal',
  },
  {
    title: 'Digital Prospectus',
    description: 'View rules, timings, and sample certificates.',
    to: '/prospectus',
    icon: FileText,
    accent: 'bg-[#f3f8fd] text-[#11284d] border border-[#cbe2f5]',
    badge: 'Course Guide',
  },
];

export default function HomePage() {
  const [selectedCourse, setSelectedCourse] = useState(null);
  const [activeTestimonial, setActiveTestimonial] = useState(0);

  const visibleCourses = COURSES.filter((c) => c.featured).slice(0, 3);

  const previewGallery = GALLERY_ITEMS.slice(0, 3);

  return (
    <div>
      {/* Latest News Marquee Ticker (rciup.in inspired) */}
      <div className="bg-[#e6f2fb] border-b border-[#cbe2f5]/80 text-xs sm:text-sm overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center h-10 gap-3">
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-brand-gradient text-white text-[11px] font-bold uppercase tracking-wider shrink-0">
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

        <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-10">
            <div className="max-w-5xl space-y-5 sm:space-y-6 animate-fade-up">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/12 backdrop-blur-md border border-[#c8a762]/45 text-xs font-semibold text-sky-100">
                <span className="w-2 h-2 rounded-full bg-[#c8a762] animate-pulse" />
                <span>Admissions Open • New Batches Starting Soon</span>
              </div>

              <h1 className="font-display text-2xl sm:text-4xl lg:text-[2.45rem] xl:text-[3.2rem] font-extrabold text-white tracking-tight leading-[1.12] xl:whitespace-nowrap">
                Career-Ready{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#4fc3f7] via-[#7dd3fc] to-[#e2c275]">
                  Computer &amp; IT
                </span>{' '}
                Education
              </h1>

              <p className="text-sm sm:text-base xl:text-lg text-slate-100/90 leading-relaxed max-w-4xl 2xl:whitespace-nowrap">
                1-Year ADCA &amp; PGDCA diplomas and NIELIT CCC digital literacy with 100% practical training.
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
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-9">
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
      <section className="py-10 bg-gradient-to-b from-[#f3f8fd] to-white border-b border-[#cbe2f5]/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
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

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {STUDENT_ZONE_SERVICES.map((item, idx) => {
              const Icon = item.icon;
              return (
                <Reveal key={item.title} delay={idx * 45}>
                  <Link
                    to={item.to}
                    className="group h-full bg-white rounded-2xl p-5 border border-[#cbe2f5] shadow-xs hover:shadow-lg hover:shadow-[#11284d]/5 hover:border-[#149bd7] transition-all duration-300 flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between mb-3.5">
                        <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${item.accent}`}>
                          <Icon className="w-5 h-5" />
                        </div>
                        <span className="text-[11px] font-semibold px-2.5 py-1 rounded-full bg-[#f3f8fd] text-[#0e79b8] border border-[#cbe2f5]">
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
                    <div className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-[#0e79b8] group-hover:translate-x-1 transition-transform">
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
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
            {/* Left Side — Same height as right */}
            <div className="h-full flex flex-col justify-between space-y-6 rounded-3xl bg-white border border-[#cbe2f5] p-6 sm:p-8 shadow-sm">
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

              <div className="grid sm:grid-cols-2 gap-3.5 pt-2">
                {INSTITUTE_INFO.accreditations.map((acc) => (
                  <div
                    key={acc.title}
                    className="p-4 rounded-2xl bg-[#f3f8fd] border border-[#cbe2f5] flex items-start gap-3"
                  >
                    <ShieldCheck className="w-5 h-5 text-[#149bd7] shrink-0 mt-0.5" />
                    <div>
                      <div className="font-display font-bold text-sm text-[#11284d]">{acc.title}</div>
                      <div className="font-mono text-[11px] text-[#0e79b8] font-semibold">
                        {acc.code}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Side — Centered Director Image with Title & Paragraph Below */}
            <div className="h-full bg-[#f3f8fd] rounded-3xl p-6 sm:p-8 border border-[#cbe2f5] shadow-sm flex flex-col items-center justify-between text-center space-y-5">
              <div className="w-full flex flex-col items-center space-y-4">
                <img
                  src="/images/faculty-director.jpg"
                  alt="Mr. Parmod Yadav — Director"
                  className="w-36 h-40 sm:w-40 sm:h-44 rounded-2xl object-cover object-top border-4 border-white shadow-md mx-auto"
                />

                <div className="space-y-1">
                  <span className="inline-block text-[11px] font-bold uppercase tracking-wider text-[#0e79b8]">
                    Director’s Desk
                  </span>
                  <h3 className="font-display font-bold text-xl sm:text-2xl text-[#11284d]">
                    Mr. Parmod Yadav
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600">
                    Director • SRL Computer Institute
                  </p>
                </div>

                <p className="text-sm sm:text-base text-slate-700 leading-relaxed italic max-w-md bg-white/85 rounded-2xl p-4 sm:p-5 border border-[#cbe2f5]/80">
                  “Our mission is simple: ensure every student—whether from a rural town or city—gains
                  practical mastery over computers, verified credentials, and career confidence.”
                </p>
              </div>

              <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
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

      {/* Course We Provide — Interactive 5-Stream Filter (rciup.in inspired) */}
      <section className="py-10 sm:py-16 bg-[#f3f8fd] border-y border-[#cbe2f5]/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <SectionHeading
              badge="Courses We Provide"
              title="Diploma, NIELIT & Software Programs"
              subtitle="Open any program card to view full semester modules, eligibility, and career roles."
            />
          </Reveal>



          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7 items-stretch">
            {visibleCourses.map((course) => (
              <CourseCard key={course.id} course={course} onInspect={setSelectedCourse} />
            ))}
          </div>

          <div className="mt-12 text-center">
            <Link
              to="/courses"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-white hover:bg-[#e6f2fb] text-[#11284d] border border-[#cbe2f5] font-semibold text-sm transition-colors shadow-xs"
            >
              <span>View All {COURSES.length} Programs & Detailed Syllabi</span>
              <ArrowRight className="w-4 h-4 text-[#0e79b8]" />
            </Link>
          </div>
        </div>
      </section>

      {/* Photo & Video Gallery Preview (rciup.in inspired) */}
      <section className="py-9 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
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

      {/* Testimonials */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            badge="Student Voices"
            title="Trusted by Thousands of Graduates"
            subtitle="Alumni stories from SRL Computer Institute."
          />

          <div className="mt-12 max-w-4xl mx-auto">
            <div className="bg-[#f3f8fd] rounded-3xl p-7 sm:p-10 border border-[#cbe2f5] shadow-lg shadow-[#11284d]/5 relative">
              <blockquote className="text-lg sm:text-xl font-medium text-[#11284d] leading-relaxed">
                “{TESTIMONIALS[activeTestimonial].quote}”
              </blockquote>

              <div className="mt-7 pt-6 border-t border-[#cbe2f5]/60 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <div className="font-display font-bold text-[#11284d]">
                    {TESTIMONIALS[activeTestimonial].name}
                  </div>
                  <div className="text-xs sm:text-sm text-[#0e79b8] font-medium">
                    {TESTIMONIALS[activeTestimonial].course}
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      setActiveTestimonial((prev) => (prev === 0 ? TESTIMONIALS.length - 1 : prev - 1))
                    }
                    aria-label="Previous testimonial"
                    className="p-2.5 rounded-xl border border-[#cbe2f5] bg-white hover:bg-[#e6f2fb] text-[#11284d] transition-colors cursor-pointer"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setActiveTestimonial((prev) => (prev === TESTIMONIALS.length - 1 ? 0 : prev + 1))
                    }
                    aria-label="Next testimonial"
                    className="p-2.5 rounded-xl border border-[#cbe2f5] bg-white hover:bg-[#e6f2fb] text-[#11284d] transition-colors cursor-pointer"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>

            <div className="mt-5 flex justify-center gap-2">
              {TESTIMONIALS.map((t, i) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setActiveTestimonial(i)}
                  aria-label={`View testimonial from ${t.name}`}
                  className={`h-2 rounded-full transition-all cursor-pointer ${i === activeTestimonial ? 'w-8 bg-brand-gradient' : 'w-2 bg-[#cbe2f5] hover:bg-[#9fd0f0]'
                    }`}
                />
              ))}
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
              <h2 className="font-display text-xl sm:text-2xl xl:text-3xl font-bold leading-tight 2xl:whitespace-nowrap">
                Reserve Your Seat for the Upcoming Session Today
              </h2>
              <p className="mt-2.5 text-sm sm:text-base text-sky-50/90 2xl:whitespace-nowrap">
                Complete your online admission in 2 minutes or speak with our academic counselors.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-3 w-full lg:w-auto shrink-0">
              <Link
                to="/admission"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-white text-[#11284d] hover:bg-[#f3f8fd] font-bold text-sm shadow-md transition-colors"
              >
                <span>Apply Online Now</span>
                <ArrowRight className="w-4 h-4 text-[#0e79b8]" />
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-white/10 hover:bg-white/20 text-white border border-white/25 font-semibold text-sm transition-colors"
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
