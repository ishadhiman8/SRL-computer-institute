import { Link } from 'react-router-dom';
import { Compass, Eye, ArrowRight } from 'lucide-react';
import PageHeader from '../components/PageHeader';
import SectionHeading from '../components/SectionHeading';
import Reveal from '../components/Reveal';
import { INSTITUTE_INFO } from '../data/institute';

export default function AboutPage() {
  return (
    <div>
      <PageHeader
        badge="About SRL Computer Institute"
        title="Practical IT Education & Career Readiness"
        subtitle="An ISO 9001:2015 certified computer institute in Karamaha-Dhani, Maharajaganj."
        breadcrumb="About Us"
      />

      {/* Story & Official Seal */}
      <section className="py-14 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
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
                      Every verified certificate and student ID carries our official crest.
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
                <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                  From NIELIT CCC and O-Level exam prep to ADCA, PGDCA, Tally Prime GST, and Full Stack
                  coding, our curriculum combines theory with real workplace practice.
                </p>

                <div className="grid sm:grid-cols-2 gap-4 pt-1">
                  <div className="p-4 rounded-2xl bg-[#f3f8fd] border border-[#cbe2f5]">
                    <div className="w-9 h-9 rounded-lg bg-brand-gradient text-white flex items-center justify-center mb-2.5">
                      <Compass className="w-4 h-4" />
                    </div>
                    <h3 className="font-display font-bold text-[#11284d] text-base">Our Mission</h3>
                    <p className="mt-1 text-xs sm:text-sm text-slate-600">
                      Deliver practical, verifiable computer education that makes every learner job-ready.
                    </p>
                  </div>
                  <div className="p-4 rounded-2xl bg-[#f3f8fd] border border-[#cbe2f5]">
                    <div className="w-9 h-9 rounded-lg bg-[#11284d] text-[#c8a762] flex items-center justify-center mb-2.5">
                      <Eye className="w-4 h-4" />
                    </div>
                    <h3 className="font-display font-bold text-[#11284d] text-base">Our Vision</h3>
                    <p className="mt-1 text-xs sm:text-sm text-slate-600">
                      Be the region’s trusted digital skill center pairing discipline with modern tech.
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2.5 pt-2">
                  <Link
                    to="/director-message"
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#11284d] text-white text-xs font-semibold hover:bg-[#0e79b8] transition-colors"
                  >
                    <span>Director Message</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                  <Link
                    to="/prospectus"
                    className="px-4 py-2.5 rounded-xl bg-[#f3f8fd] border border-[#cbe2f5] text-[#11284d] text-xs font-semibold hover:bg-[#e6f2fb]"
                  >
                    Our Prospectus
                  </Link>
                  <Link
                    to="/courses"
                    className="px-4 py-2.5 rounded-xl bg-[#f3f8fd] border border-[#cbe2f5] text-[#11284d] text-xs font-semibold hover:bg-[#e6f2fb]"
                  >
                    Explore Courses
                  </Link>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* Accreditations & Campus Infrastructure */}
      <section className="py-14 bg-[#f3f8fd] border-t border-[#cbe2f5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <SectionHeading
            align="left"
            badge="Standards & Infrastructure"
            title="Accreditations & Campus Facilities"
            subtitle="Quality-assured academic governance paired with dedicated practical computer wings."
          />

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {INSTITUTE_INFO.accreditations.map((item) => (
              <div key={item.title} className="bg-white rounded-2xl p-5 border border-[#cbe2f5] shadow-xs space-y-2">
                <span className="inline-block px-2.5 py-1 rounded-lg bg-[#e6f2fb] text-[#0e79b8] font-mono font-bold text-[11px]">
                  {item.code}
                </span>
                <h3 className="font-display font-bold text-sm sm:text-base text-[#11284d]">{item.title}</h3>
                <p className="text-xs text-slate-600 leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              { title: '120+ PC Lab Workstations', text: 'Individual 1:1 system allotment during every scheduled lab session.' },
              { title: 'Smart Theory Classrooms', text: 'Projector-enabled lecture rooms for clear coding and concept demos.' },
              { title: 'Dedicated CBT Exam Wing', text: 'Mock online testing terminals for NIELIT CCC, O-Level, and diploma exams.' },
              { title: 'Career & Placement Cell', text: 'Resume clinics, GST accounting drills, and local employer interview drives.' },
            ].map((facility) => (
              <div key={facility.title} className="rounded-2xl p-5 bg-white border border-[#cbe2f5] space-y-1.5">
                <h3 className="font-display font-bold text-sm text-[#11284d]">{facility.title}</h3>
                <p className="text-xs text-slate-600 leading-relaxed">{facility.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Growth Milestones */}
      <section className="py-14 bg-[#11284d] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            align="left"
            light
            badge="Journey"
            title="Institute Growth Phases"
            subtitle="Continuous modernization across classrooms, CBT exam wings, and software labs."
          />
          <div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {INSTITUTE_INFO.milestones.map((m) => (
              <div key={m.phase} className="p-5 rounded-2xl bg-white/5 border border-[#b29556]/30 space-y-2">
                <span className="inline-block px-2.5 py-1 rounded-lg bg-brand-gradient text-white font-mono font-bold text-xs">
                  Phase {m.phase}
                </span>
                <h3 className="font-display font-bold text-base text-white">{m.title}</h3>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">{m.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
