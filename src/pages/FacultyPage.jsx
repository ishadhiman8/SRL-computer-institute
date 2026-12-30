import { Link, useSearchParams } from 'react-router-dom';
import {
  ArrowRight,
  Award,
  BookOpen,
  CheckCircle2,
  Clock,
  GraduationCap,
  Laptop,
  Monitor,
} from 'lucide-react';
import { FACULTY_MEMBERS } from '../data/faculty';
import PageHeader from '../components/PageHeader';
import SectionHeading from '../components/SectionHeading';
import Reveal from '../components/Reveal';

const DEPARTMENT_FILTERS = {
  leadership: 'Leadership & Diploma Programs',
  programming: 'Programming & Web',
  accounting: 'Accounting & Office',
  hardware: 'Hardware & Infrastructure',
  design: 'Design & Placements',
};

const LEARNING_SPACES = [
  {
    title: '1:1 Dedicated Computer Lab Study',
    badge: 'Practical Wing',
    image: '/images/gallery-lab-focus.jpg',
    description:
      'Every student gets an individual desktop PC to practice ADCA, PGDCA, and CCC lab exercises under mentor supervision.',
  },
  {
    title: 'Daily Typing & Office Worksheets',
    badge: 'Skill Drills',
    image: '/images/gallery-lab-typing.jpg',
    description:
      'Structured Hindi-English typing sessions, LibreOffice formatting, and MS Excel practice guided at every workstation.',
  },
  {
    title: 'Whiteboard & Operating System Study',
    badge: 'Concept Class',
    image: '/images/gallery-lab-dos.jpg',
    description:
      'Clear step-by-step classroom demonstrations paired immediately with hands-on terminal and software practice.',
  },
  {
    title: 'Project Review & CBT Seminars',
    badge: 'Assessment',
    image: '/images/tech-seminar.jpg',
    description:
      'Weekly doubt-clearing clinics, practical project presentations, and online CBT mock test evaluations before final exams.',
  },
];

export default function FacultyPage() {
  const [searchParams] = useSearchParams();
  const deptParam = searchParams.get('dept');
  const activeDepartment = deptParam ? DEPARTMENT_FILTERS[deptParam] : null;

  const visibleFaculty = activeDepartment
    ? FACULTY_MEMBERS.filter((m) => m.department === activeDepartment)
    : FACULTY_MEMBERS;

  return (
    <div>
      <PageHeader
        badge="Academic Mentors & Labs"
        title="Faculty & Practical Lab Mentorship"
        subtitle="Dedicated trainers combining structured study notes with 1:1 computer lab learning."
        breadcrumb="Faculty"
      />

      {/* Faculty & Lab Training Teams */}
      <section className="py-8 sm:py-10 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="rounded-3xl bg-[#f3f8fd] border border-[#cbe2f5] p-6 sm:p-8 grid lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-8 space-y-2.5">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white border border-[#cbe2f5] text-[#0e79b8] text-[11px] font-bold uppercase tracking-wider">
                Supervised Lab &amp; Study Model
              </span>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#11284d]">
                Learn Theory, Practice Daily, Master Skills
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed">
                Led by Director <strong>Mr. Parmod Yadav</strong>, our faculty divides every study
                batch between smart classroom explanations and supervised practical labs so beginners
                gain confidence across <strong>ADCA</strong>, <strong>PGDCA</strong>, and{' '}
                <strong>NIELIT CCC</strong>.
              </p>
            </div>
            <div className="lg:col-span-4 grid grid-cols-2 gap-3 text-center">
              <div className="p-4 rounded-2xl bg-white border border-[#cbe2f5]">
                <Monitor className="w-5 h-5 text-[#0e79b8] mx-auto mb-1" />
                <div className="font-display font-bold text-lg text-[#11284d]">1:1 Lab</div>
                <div className="text-[11px] text-slate-500">Individual System</div>
              </div>
              <div className="p-4 rounded-2xl bg-white border border-[#cbe2f5]">
                <BookOpen className="w-5 h-5 text-[#b29556] mx-auto mb-1" />
                <div className="font-display font-bold text-lg text-[#11284d]">Bilingual</div>
                <div className="text-[11px] text-slate-500">Hindi &amp; English</div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {visibleFaculty.map((member, idx) => (
              <Reveal key={member.id} delay={idx * 60}>
                <article className="h-full bg-white rounded-2xl border border-[#cbe2f5] overflow-hidden shadow-xs hover:shadow-xl hover:shadow-[#11284d]/5 transition-all flex flex-col">
                  <div className="relative aspect-[16/10] bg-[#f3f8fd] overflow-hidden">
                    <img
                      src={member.image}
                      alt={`${member.department} Lab`}
                      className="w-full h-full object-cover object-[50%_20%]"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#11284d]/80 via-[#11284d]/15 to-transparent" />
                    <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between gap-2 text-white">
                      <span className="px-2.5 py-1 rounded-lg bg-brand-gradient text-[11px] font-bold shrink-0">
                        {member.experience} Exp.
                      </span>
                      <span className="text-[11px] font-medium bg-white/20 backdrop-blur-sm px-2.5 py-1 rounded-lg truncate">
                        {member.department}
                      </span>
                    </div>
                  </div>

                  <div className="p-6 flex flex-col flex-1">
                    <h2 className="font-display text-xl font-bold text-[#11284d]">{member.name}</h2>
                    <p className="text-sm font-semibold text-[#0e79b8] mt-0.5">{member.role}</p>

                    <div className="mt-3 flex items-start gap-2 text-xs text-slate-600">
                      <GraduationCap className="w-4 h-4 text-[#149bd7] shrink-0 mt-0.5" />
                      <span>{member.qualification}</span>
                    </div>

                    <p className="mt-3 text-sm text-slate-600 leading-relaxed flex-1">{member.bio}</p>

                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {member.specialization.map((tag) => (
                        <span
                          key={tag}
                          className="px-2.5 py-1 rounded-lg bg-[#f3f8fd] border border-[#cbe2f5] text-[11px] font-semibold text-[#11284d]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    <div className="mt-5 pt-4 border-t border-slate-100 flex items-center gap-2 text-xs text-slate-500">
                      <Clock className="w-3.5 h-3.5 text-[#0e79b8] shrink-0" />
                      <span>Mentoring: {member.officeHours}</span>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Lab, Study & Practical Learning Spaces */}
      <section className="py-12 sm:py-16 bg-[#f3f8fd] border-t border-[#cbe2f5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <SectionHeading
            badge="Lab & Study Learning"
            title="Inside Our Practical Labs & Classrooms"
            subtitle="Dedicated desktop systems, guided notes, and supportive exam practice."
          />

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6 items-stretch">
            {LEARNING_SPACES.map((space) => (
              <div
                key={space.title}
                className="h-full min-w-0 bg-white rounded-2xl border border-[#cbe2f5] overflow-hidden shadow-xs flex flex-col"
              >
                <div className="relative aspect-[16/10] bg-[#e6f2fb] overflow-hidden">
                  <img
                    src={space.image}
                    alt={space.title}
                    className="w-full h-full object-cover object-[50%_20%]"
                    loading="lazy"
                  />
                  <span className="absolute top-2 left-2 sm:top-3 sm:left-3 px-2 sm:px-2.5 py-0.5 sm:py-1 rounded-md sm:rounded-lg bg-[#11284d]/90 text-[#c8a762] text-[10px] sm:text-[11px] font-bold">
                    {space.badge}
                  </span>
                </div>
                <div className="p-3 sm:p-5 flex-1 flex flex-col">
                  <h3 className="font-display font-bold text-xs sm:text-base text-[#11284d] leading-snug">
                    {space.title}
                  </h3>
                  <p className="mt-1.5 sm:mt-2 text-[11px] sm:text-sm text-slate-600 leading-relaxed flex-1">
                    {space.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Faculty Pedagogy & Student Guidance */}
      <section className="py-14 bg-white border-t border-[#cbe2f5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            badge="Pedagogy"
            title="How Our Faculty Guides Every Student"
            subtitle="Structured theory with supervised 1:1 lab practice for ADCA, PGDCA, and CCC batches."
          />

          <div className="mt-10 grid md:grid-cols-3 gap-6">
            {[
              {
                icon: Award,
                title: 'Small-Batch Lab Attention',
                desc: 'Trainers check every worksheet, Tally voucher, and formatting task directly at your computer desk.',
              },
              {
                icon: CheckCircle2,
                title: 'Printed Notes & Bilingual Clarity',
                desc: 'Topics explained in simple Hindi and English alongside easy revision notes for daily study.',
              },
              {
                icon: Laptop,
                title: 'Weekly CBT & Practical Tests',
                desc: 'Regular online mock exams and practical assessments prepare students for final certifications.',
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="bg-[#f3f8fd] rounded-2xl p-6 border border-[#cbe2f5] shadow-xs"
                >
                  <div className="w-10 h-10 rounded-xl bg-white text-[#0e79b8] border border-[#cbe2f5] flex items-center justify-center mb-4">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="font-display font-bold text-[#11284d] text-base">{item.title}</h3>
                  <p className="mt-2 text-sm text-slate-600 leading-relaxed">{item.desc}</p>
                </div>
              );
            })}
          </div>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <Link
              to="/admission"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#11284d] hover:bg-[#0e79b8] text-white text-sm font-semibold transition-colors"
            >
              <span>Apply Now for Admission</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              to="/courses"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#f3f8fd] border border-[#cbe2f5] hover:bg-[#e6f2fb] text-[#11284d] text-sm font-semibold transition-colors"
            >
              <span>Explore ADCA, PGDCA &amp; CCC</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
