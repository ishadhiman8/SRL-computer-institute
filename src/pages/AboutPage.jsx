import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Award,
  BookOpen,
  CheckCircle2,
  Compass,
  Eye,
  GraduationCap,
  Laptop,
  MapPin,
  ShieldCheck,
  Trophy,
  Users,
} from 'lucide-react';
import PageHeader from '../components/PageHeader';
import SectionHeading from '../components/SectionHeading';
import Reveal from '../components/Reveal';
import { INSTITUTE_INFO } from '../data/institute';

const WHY_CHOOSE_ITEMS = [
  {
    icon: Laptop,
    title: '1:1 Computer Lab Allotment',
    desc: 'Every learner works on a dedicated desktop workstation for daily typing, Tally Prime GST, and programming practice.',
  },
  {
    icon: Users,
    title: 'Experienced Bilingual Faculty',
    desc: 'Instructors explain core concepts in clear Hindi and English so beginners build lasting technical confidence.',
  },
  {
    icon: ShieldCheck,
    title: 'Verifiable Student Credentials',
    desc: 'Registration lookup, digital admit cards, and certificate verification stay accessible online via our Student Zone.',
  },
  {
    icon: BookOpen,
    title: 'Exam & Career Preparation',
    desc: 'Weekly CBT mock tests, printed lab notes, and interview clinics prepare learners for government and office roles.',
  },
];

const ACHIEVEMENT_METRICS = [
  {
    icon: Users,
    value: '12,400+',
    title: 'Students Trained',
    desc: 'Successfully trained learners from Karamaha-Dhani, Maharajaganj and nearby areas.',
  },
  {
    icon: GraduationCap,
    value: '31 Tracks',
    title: 'Career Courses',
    desc: 'Practical coaching across Diplomas, NIELIT CCC, Tally, Hardware, Web, Typing & Coaching.',
  },
  {
    icon: Laptop,
    value: '120+',
    title: 'Lab Workstations',
    desc: 'Dedicated 1:1 desktop systems for daily software, Tally Prime GST, and CBT practice.',
  },
  {
    icon: Trophy,
    value: '100%',
    title: 'Verified Diplomas',
    desc: 'Online verifiable certificates and transparent Student Zone academic records.',
  },
];

export default function AboutPage() {
  return (
    <div>
      <PageHeader
        badge="About SRL Computer Institute"
        title="Practical IT Education & Career Readiness"
        subtitle="An ISO 9001:2015 certified computer institute in Karamaha-Dhani, Maharajaganj."
        breadcrumb="About Us"
      />

      {/* Institute Story, Official Seal & Leadership Overview */}
      <section className="py-12 sm:py-14 bg-white">
        <div className=" px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6 space-y-5">
              <Reveal>
                <div className="rounded-3xl overflow-hidden border-4 border-[#f3f8fd] shadow-xl">
                  <img
                    src="/images/campus-classroom.jpg"
                    alt="Smart Classroom at SRL Computer Institute"
                    className="w-full h-[290px] sm:h-[340px] object-cover"
                  />
                </div>
                <div className="mt-4 p-5 rounded-2xl bg-[#f3f8fd] border border-[#cbe2f5] flex items-center gap-4">
                  <img
                    src="/images/srl-logo.jpg"
                    alt="SRL Computer Institute Official Crest"
                    className="w-20 h-20 rounded-2xl object-contain bg-white p-1.5 border border-[#cbe2f5] shrink-0"
                  />
                  <div>
                    <div className="text-xs font-bold uppercase tracking-wider text-[#0e79b8]">
                      Official Institute Crest
                    </div>
                    <h3 className="font-display font-bold text-[#11284d] text-base mt-0.5">
                      Skills • Technology • Education
                    </h3>
                    <p className="text-xs text-slate-600 mt-1">
                      NITI Aayog ID {INSTITUTE_INFO.nitiId} • MSME {INSTITUTE_INFO.msmeReg}
                    </p>
                  </div>
                </div>
              </Reveal>
            </div>

            <div className="lg:col-span-6 space-y-5">
              <Reveal delay={80}>
                <SectionHeading
                  align="left"
                  badge="Our Heritage"
                  title="Student-First Computer Education"
                  subtitle="Dedicated 1:1 computer lab hours, structured notes, and patient faculty guidance."
                />
                <div className="mt-4 space-y-4 text-sm sm:text-base text-slate-600 leading-relaxed text-justify">
                  <p>
                    <strong>{INSTITUTE_INFO.name}</strong>, located at{' '}
                    <strong>{INSTITUTE_INFO.address}</strong> and guided by Director{' '}
                    <strong>Mr. Parmod Yadav</strong>, empowers students across Maharajaganj with
                    accessible, job-oriented computer skills.
                  </p>
                  <p>
                    Through focused training in <strong>ADCA</strong>, <strong>PGDCA</strong>, and{' '}
                    <strong>NIELIT CCC</strong>, we pair projector-led theory with daily Tally Prime
                    GST, MS Office, web programming, and CBT mock exam sessions.
                  </p>
                  <p>
                    Every batch follows structured practical sheets on 1:1 desktop systems with
                    bilingual Hindi and English mentoring, transparent online assessment records, and
                    dedicated career guidance for government and private sector roles.
                  </p>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* Dedicated Mission & Vision Section */}
      <section className="py-12 sm:py-14 bg-[#f3f8fd] border-t border-[#cbe2f5]">
        <div className=" px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-6 lg:gap-8 items-stretch">
            <div className="h-full p-6 sm:p-8 rounded-2xl bg-white border border-[#cbe2f5] shadow-sm space-y-4">
              <div className="flex items-center gap-3.5">
                <div className="w-11 h-11 rounded-xl bg-brand-gradient text-white flex items-center justify-center shrink-0 shadow-xs">
                  <Compass className="w-5 h-5" />
                </div>
                <h3 className="font-display font-bold text-[#11284d] text-lg sm:text-xl">
                  Our Mission
                </h3>
              </div>
              <div className="space-y-3 text-sm sm:text-base text-slate-600 leading-relaxed text-justify">
                <p>
                  To deliver practical, ISO 9001:2015 aligned computer education that equips every
                  learner with real workplace skills and verifiable credentials.
                </p>
                <p>
                  By combining 1:1 workstation practice, printed study material, and continuous CBT
                  mock assessments, we ensure beginners build lasting technical confidence.
                </p>
              </div>
            </div>

            <div className="h-full p-6 sm:p-8 rounded-2xl bg-white border border-[#cbe2f5] shadow-sm space-y-4">
              <div className="flex items-center gap-3.5">
                <div className="w-11 h-11 rounded-xl bg-[#11284d] text-[#38bdf8] flex items-center justify-center shrink-0 shadow-xs">
                  <Eye className="w-5 h-5" />
                </div>
                <h3 className="font-display font-bold text-[#11284d] text-lg sm:text-xl">
                  Our Vision
                </h3>
              </div>
              <div className="space-y-3 text-sm sm:text-base text-slate-600 leading-relaxed text-justify">
                <p>
                  To serve as Maharajaganj’s most trusted digital skill center by pairing academic
                  discipline with modern software, accounting, and coding education.
                </p>
                <p>
                  We strive to bridge rural and urban digital opportunity so students step directly
                  into government exams, accounting careers, and IT roles with confidence.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Institute Highlights Strip */}
      <section className="bg-[#11284d] text-white border-y border-[#b29556]/30">
        <div className=" px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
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

      {/* Why Students Choose SRL */}
      <section className="py-14 bg-white border-b border-[#cbe2f5]">
        <div className=" px-4 sm:px-6 lg:px-8 space-y-8">
          <SectionHeading
            align="center"
            badge="Core Strengths"
            title="Why Students Trust SRL Computer Institute"
            subtitle="Structured teaching, individual computer systems, and honest academic guidance."
          />

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5 items-stretch">
            {WHY_CHOOSE_ITEMS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="p-3.5 sm:p-5 rounded-2xl bg-[#f3f8fd] border border-[#cbe2f5] space-y-2"
                >
                  <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-white text-[#0e79b8] border border-[#cbe2f5] flex items-center justify-center">
                    <Icon className="w-4 h-4 sm:w-5 sm:h-5" />
                  </div>
                  <h3 className="font-display font-bold text-sm sm:text-base text-[#11284d] leading-snug">
                    {item.title}
                  </h3>
                  <p className="text-[11px] sm:text-sm text-slate-600 leading-relaxed text-justify">
                    {item.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Our Achievements Section */}
      <section className="py-16 bg-gradient-to-b from-white via-[#f3f8fd]/55 to-white border-b border-[#cbe2f5]">
        <div className=" px-4 sm:px-6 lg:px-8">
          <div className="text-center  space-y-3 mb-12">
            <span className="inline-flex items-center px-3.5 py-1 rounded-full bg-[#e6f2fb] text-[#0e79b8] border border-[#cbe2f5] text-xs font-semibold tracking-wide">
              Our Achievements
            </span>
            <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#11284d] tracking-tight">
              Milestones That Reflect{' '}
              <span className="text-[#0e79b8]">Our Commitment</span>
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed text-justify">
              Through practical 1:1 computer lab sessions and structured faculty mentoring,{' '}
              {INSTITUTE_INFO.name} helps learners build confident technical skills and career
              readiness. Our commitment to quality computer education, online verifiable
              certifications, and focused coaching across ADCA, PGDCA, and NIELIT CCC empowers
              students from Karamaha-Dhani, Maharajaganj and nearby regions to succeed in government
              roles, accounting, and modern IT careers.
            </p>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6 items-stretch">
            {ACHIEVEMENT_METRICS.map((item) => {
              const MetricIcon = item.icon;
              return (
                <div
                  key={item.title}
                  className="h-full rounded-2xl bg-white border border-[#cbe2f5] p-4 sm:p-6 text-center shadow-md shadow-[#11284d]/5 hover:shadow-xl hover:border-[#0e79b8] hover:-translate-y-1 transition-all duration-300 flex flex-col items-center"
                >
                  <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-2xl bg-brand-gradient text-white flex items-center justify-center shadow-sm mb-3 sm:mb-5">
                    <MetricIcon className="w-4 h-4 sm:w-5 sm:h-5" />
                  </div>
                  <div className="font-display text-xl sm:text-3xl font-extrabold text-[#0e79b8] tracking-tight">
                    {item.value}
                  </div>
                  <h3 className="mt-1 font-display font-bold text-[13px] sm:text-lg text-[#11284d] leading-snug whitespace-nowrap">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-[11px] sm:text-sm text-slate-600 leading-relaxed text-justify">
                    {item.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Accreditations & Campus Infrastructure */}
      <section className="py-14 bg-[#f3f8fd]">
        <div className=" px-4 sm:px-6 lg:px-8 space-y-10">
          <SectionHeading
            align="center"
            badge="Standards & Infrastructure"
            title="Accreditations & Campus Facilities"
            subtitle="Quality-assured academic governance paired with dedicated practical computer wings."
          />

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5 items-stretch">
            {INSTITUTE_INFO.accreditations.map((item) => (
              <div
                key={item.title}
                className="bg-white rounded-2xl p-3.5 sm:p-5 border border-[#cbe2f5] shadow-xs space-y-2"
              >
                <span className="inline-block px-2 py-0.5 sm:px-2.5 sm:py-1 rounded-lg bg-[#e6f2fb] text-[#0e79b8] font-mono font-bold text-[10px] sm:text-[11px] break-words">
                  {item.code}
                </span>
                <h3 className="font-display font-bold text-xs sm:text-base text-[#11284d] leading-snug">
                  {item.title}
                </h3>
                <p className="text-[11px] sm:text-xs text-slate-600 leading-relaxed text-justify">
                  {item.description}
                </p>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5 items-stretch">
            {[
              {
                title: '120+ PC Lab Workstations',
                text: 'Individual 1:1 system allotment during every scheduled lab session.',
              },
              {
                title: 'Smart Theory Classrooms',
                text: 'Projector-enabled lecture rooms for clear coding and concept demos.',
              },
              {
                title: 'Dedicated CBT Exam Wing',
                text: 'Mock online testing terminals for NIELIT CCC, ADCA, and PGDCA exams.',
              },
              {
                title: 'Career & Placement Cell',
                text: 'Resume clinics, GST accounting drills, and employer interview readiness.',
              },
            ].map((facility) => (
              <div
                key={facility.title}
                className="rounded-2xl p-3.5 sm:p-5 bg-white border border-[#cbe2f5] space-y-1.5"
              >
                <div className="flex items-start gap-1.5 sm:gap-2 text-[#0e79b8]">
                  <CheckCircle2 className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0 mt-0.5" />
                  <h3 className="font-display font-bold text-xs sm:text-sm text-[#11284d] leading-snug">
                    {facility.title}
                  </h3>
                </div>
                <p className="text-[11px] sm:text-xs text-slate-600 leading-relaxed text-justify">
                  {facility.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Growth Milestones & Campus Visit Bar */}
      <section className="py-10 bg-[#11284d] text-white">
        <div className=" px-4 sm:px-6 lg:px-8 space-y-8">
          <SectionHeading
            align="center"
            light
            badge="Journey"
            title="Institute Growth Phases"
            subtitle="Continuous modernization across classrooms, CBT exam wings, and software labs."
          />

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5 items-stretch">
            {INSTITUTE_INFO.milestones.map((m) => (
              <div
                key={m.phase}
                className="p-3.5 sm:p-5 rounded-2xl bg-white/5 border border-[#b29556]/30 space-y-2"
              >
                <span className="inline-block px-2 py-0.5 sm:px-2.5 sm:py-1 rounded-lg bg-brand-gradient text-white font-mono font-bold text-[10px] sm:text-xs">
                  Phase {m.phase}
                </span>
                <h3 className="font-display font-bold text-xs sm:text-base text-white leading-snug">
                  {m.title}
                </h3>
                <p className="text-[11px] sm:text-sm text-slate-300 leading-relaxed text-justify">
                  {m.description}
                </p>
              </div>
            ))}
          </div>

          <div className="rounded-2xl bg-white/5 border border-white/15 p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-3 text-xs sm:text-sm text-slate-200">
              <Award className="w-5 h-5 text-[#c8a762] shrink-0" />
              <span>
                <MapPin className="w-3.5 h-3.5 inline mr-1 text-[#149bd7]" />
                <strong>{INSTITUTE_INFO.address}</strong> • {INSTITUTE_INFO.timings}
              </span>
            </div>
            <Link
              to="/admission"
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-white text-[#11284d] text-xs font-bold hover:bg-[#f3f8fd] shrink-0"
            >
              <span>Apply Now</span>
              <ArrowRight className="w-3.5 h-3.5 text-[#0e79b8]" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
