import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Award,
  Briefcase,
  CheckCircle2,
  Clock,
  FileCheck2,
  Layers,
  Monitor,
  ShieldCheck,
} from 'lucide-react';
import PageHeader from '../components/PageHeader';
import { COURSES, COURSE_STREAM_PAGES } from '../data/courses';
import { COURSE_DETAIL_PAGES } from '../data/courseDetails';
import { INSTITUTE_INFO } from '../data/institute';

export default function NielitCoursesPage() {
  const nielitCourses = COURSES.filter((c) => c.category === 'NIELIT Courses');

  return (
    <div>
      <PageHeader
        badge="MeitY Govt. Recognized Wing"
        title="NIELIT Courses"
        subtitle="National digital literacy and Level-4 IT foundation courses for government careers."
        breadcrumb="NIELIT Courses"
      />

      <section className="py-10 sm:py-14 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          {/* Course Stream Switcher */}
          <div className="bg-[#f3f8fd] border border-[#cbe2f5] rounded-2xl p-4 sm:p-5 flex flex-wrap items-center gap-2">
            <Link
              to="/courses"
              className="px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold bg-white text-slate-700 border border-[#cbe2f5] hover:border-[#149bd7] transition-all"
            >
              All Programs
            </Link>
            {COURSE_STREAM_PAGES.map((stream) => (
              <Link
                key={stream.slug}
                to={stream.path}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
                  stream.slug === 'nielit'
                    ? 'bg-brand-gradient text-white shadow-sm'
                    : 'bg-white text-slate-700 border border-[#cbe2f5] hover:border-[#149bd7]'
                }`}
              >
                {stream.label}
              </Link>
            ))}
            <span className="ml-auto font-mono text-xs font-semibold text-[#0e79b8]">
              Center Code: {INSTITUTE_INFO.nielitCode}
            </span>
          </div>

          {/* CCC Course Showcase + Overview */}
          <div className="grid lg:grid-cols-12 gap-8 items-center bg-[#f3f8fd] border border-[#cbe2f5] rounded-3xl p-5 sm:p-7">
            <div className="lg:col-span-6">
              <div className="rounded-2xl overflow-hidden border border-[#cbe2f5] bg-white shadow-md">
                <img
                  src="/images/ccc-course.jpg"
                  alt="CCC Course on Computer Concepts — NIELIT Recognized IT Literacy Program"
                  className="w-full h-auto object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-6 space-y-4">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white border border-[#cbe2f5] text-[#0e79b8] text-[11px] font-bold uppercase tracking-wider">
                NIELIT Syllabus Based IT Literacy Program
              </span>
              <h2 className="font-display font-bold text-xl sm:text-2xl text-[#11284d]">
                Learn &amp; Get Certified — NIELIT CCC Course
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Ideal for UPSSSC, SSC, State Govt., and private office careers, CCC builds
                practical skills across Computer Fundamentals &amp; OS (Windows/Linux), Word
                Processing, Spreadsheets &amp; Presentations, Internet, E-Governance, Cyber Security,
                and Future Skills (AI Overview).
              </p>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                At SRL Computer Institute in Karamaha-Dhani, every learner receives hands-on
                practical training, weekly mock exams, bilingual study material, and exam guidance
                for <span className="font-mono font-semibold text-[#0e79b8]">student.nielit.gov.in</span>.
              </p>

              <div className="grid sm:grid-cols-2 gap-3 pt-1">
                <div className="p-3.5 rounded-2xl bg-white border border-[#cbe2f5]">
                  <div className="flex items-center gap-1.5 text-xs font-bold text-[#0e79b8]">
                    <Clock className="w-4 h-4" />
                    <span>Duration &amp; Training</span>
                  </div>
                  <p className="text-xs font-semibold text-[#11284d] mt-1">
                    80 Hours (3 Months)
                  </p>
                  <p className="text-xs font-semibold text-[#11284d]">
                    Hands-on Practical + Mock Exams
                  </p>
                </div>
                <div className="p-3.5 rounded-2xl bg-white border border-[#cbe2f5]">
                  <div className="flex items-center gap-1.5 text-xs font-bold text-[#b29556]">
                    <Award className="w-4 h-4" />
                    <span>Eligibility</span>
                  </div>
                  <p className="text-xs font-semibold text-[#11284d] mt-1">
                    Anyone (10th / 12th / Students)
                  </p>
                  <p className="text-xs font-semibold text-[#11284d]">
                    Government Job Seekers
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2.5 pt-1">
                <a
                  href="#ccc"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#11284d] text-white text-xs font-semibold hover:bg-[#0e79b8] transition-colors"
                >
                  <span>CCC Full Syllabus</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>
                <Link
                  to="/courses"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white border border-[#cbe2f5] text-[#11284d] text-xs font-semibold hover:bg-[#e6f2fb] transition-colors"
                >
                  <span>View ADCA &amp; PGDCA</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </div>

          {/* Highlights Strip */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { icon: Monitor, title: '100% Practical Lab', desc: '1:1 PC allotment for LibreOffice, MS Office & web.' },
              { icon: FileCheck2, title: 'Online (Quarterly)', desc: 'Focused 80-hour prep for quarterly CBT exam cycles.' },
              { icon: ShieldCheck, title: 'Free Mock Tests', desc: 'Weekly online CBT mock tests with Hindi/English notes.' },
              { icon: Award, title: 'Certified Faculty', desc: 'Guided student.nielit.gov.in exam registration support.' },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="p-4 rounded-2xl bg-[#f3f8fd] border border-[#cbe2f5] space-y-1">
                  <div className="flex items-center gap-1.5 text-xs font-bold text-[#0e79b8]">
                    <Icon className="w-4 h-4" />
                    <span>{item.title}</span>
                  </div>
                  <p className="text-xs text-slate-600">{item.desc}</p>
                </div>
              );
            })}
          </div>

          {/* Complete Detailed Information for Both Courses */}
          <div className="space-y-1.5">
            <h2 className="font-display font-bold text-2xl text-[#11284d] xl:whitespace-nowrap">
              Detailed Syllabus: NIELIT CCC
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 xl:whitespace-nowrap">
              Official MeitY NIELIT CCC units, LibreOffice practice, digital finance, and govt jobs.
            </p>
          </div>

          <div className="space-y-8">
            {nielitCourses.map((course) => {
              const detail = COURSE_DETAIL_PAGES[course.id];
              if (!detail) return null;
              return (
                <article
                  key={course.id}
                  id={course.id}
                  className="scroll-mt-28 rounded-3xl bg-[#f3f8fd] border border-[#cbe2f5] p-6 sm:p-8 space-y-5"
                >
                  <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-4 border-b border-[#cbe2f5]">
                    <div className="space-y-1.5">
                      <div className="flex flex-wrap items-center gap-2.5 text-xs">
                        <span className="font-mono font-bold px-2.5 py-0.5 rounded bg-[#11284d] text-white">
                          {course.code}
                        </span>
                        <span className="font-semibold text-[#0e79b8]">{course.duration}</span>
                        <span className="font-semibold text-slate-600">{course.eligibility}</span>
                        <span className="font-semibold text-[#b29556]">{course.mode}</span>
                      </div>
                      <h3 className="font-display font-bold text-xl sm:text-2xl text-[#11284d]">
                        {course.title}
                      </h3>
                    </div>
                    <Link
                      to={`/admission?course=${course.id}`}
                      className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-brand-gradient text-white text-xs sm:text-sm font-semibold shrink-0 hover:opacity-95"
                    >
                      <span>Apply for {detail.breadcrumb}</span>
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>

                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {detail.overviewParagraphs[0]}
                  </p>

                  <div className="grid md:grid-cols-2 gap-4">
                    {detail.modules.map((mod) => (
                      <div
                        key={mod.name}
                        className="bg-white rounded-2xl p-5 border border-[#cbe2f5] space-y-2"
                      >
                        <div className="flex items-center justify-between gap-2 text-[11px] font-bold uppercase tracking-wider text-[#0e79b8]">
                          <span className="inline-flex items-center gap-1">
                            <Layers className="w-3.5 h-3.5" />
                            {mod.tag}
                          </span>
                          <span className="text-[#11284d]">{mod.focus}</span>
                        </div>
                        <h4 className="font-display font-bold text-sm sm:text-base text-[#11284d]">
                          {mod.name}
                        </h4>
                        <p className="text-xs text-slate-600 leading-relaxed">{mod.description}</p>
                        <p className="text-[11px] font-medium text-[#11284d] flex items-start gap-1.5 pt-0.5">
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#149bd7] shrink-0 mt-0.5" />
                          <span>{mod.topics[0]}</span>
                        </p>
                      </div>
                    ))}
                  </div>

                  <div className="flex flex-wrap items-center gap-2 pt-1 text-xs">
                    <span className="inline-flex items-center gap-1 font-bold text-[#11284d] mr-1">
                      <Briefcase className="w-3.5 h-3.5 text-[#0e79b8]" />
                      Govt. &amp; Career Roles:
                    </span>
                    {course.outcomes.map((role) => (
                      <span
                        key={role}
                        className="px-3 py-1 rounded-full bg-white border border-[#cbe2f5] text-[#11284d] font-semibold"
                      >
                        {role}
                      </span>
                    ))}
                  </div>
                </article>
              );
            })}
          </div>

          {/* Portal, Documents & Admission CTA */}
          <div className="grid lg:grid-cols-12 gap-6 items-stretch">
            <div className="lg:col-span-7 rounded-3xl bg-white border border-[#cbe2f5] p-6 sm:p-7 space-y-2.5">
              <h3 className="font-display font-bold text-lg text-[#11284d]">
                Official Portal Guidance &amp; Admission Documents
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Students receive complete guidance for official{' '}
                <span className="font-mono font-semibold text-[#0e79b8]">student.nielit.gov.in</span>{' '}
                registrations, quarterly CCC online exam schedules, and weekly 100-question mock tests.
                Carry your latest marksheet, Aadhaar ID, and two passport photos to{' '}
                {INSTITUTE_INFO.address} ({INSTITUTE_INFO.timings}).
              </p>
            </div>

            <div className="lg:col-span-5 rounded-3xl bg-[#11284d] text-white p-6 sm:p-7 flex flex-col justify-between space-y-4">
              <div className="space-y-1.5">
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#c8a762]">
                  New Batches Starting Soon
                </span>
                <h3 className="font-display font-bold text-xl">Register Today for NIELIT CCC</h3>
                <p className="text-xs sm:text-sm text-slate-300">
                  100% practical training with certified faculty for CCC government exam aspirants.
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <Link
                  to="/admission"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-brand-gradient text-white text-xs sm:text-sm font-semibold"
                >
                  <span>Start Admission</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/contact"
                  className="px-5 py-2.5 rounded-xl bg-white/10 hover:bg-white/15 text-white text-xs sm:text-sm font-semibold"
                >
                  Free Counseling
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
