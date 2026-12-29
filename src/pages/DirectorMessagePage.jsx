import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Phone, MapPin } from 'lucide-react';
import PageHeader from '../components/PageHeader';
import { INSTITUTE_INFO } from '../data/institute';

export default function DirectorMessagePage() {
  return (
    <div>
      <PageHeader
        badge="Director’s Desk"
        title="Message From Mr. Parmod Yadav"
        subtitle="Academic leadership focused on practical mastery and transparent career guidance."
        breadcrumb="Director Message"
      />

      <section className="py-10 sm:py-12 bg-white">
        <div className=" px-4 sm:px-6 lg:px-8">
          <div className="bg-[#f3f8fd] rounded-3xl p-6 sm:p-10 border border-[#cbe2f5] shadow-sm grid lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
            <div className="lg:col-span-5 flex flex-col items-center text-center justify-between space-y-4">
              <div className="w-full flex-1 min-h-[320px] sm:min-h-[420px] rounded-2xl overflow-hidden border-4 border-white shadow-md bg-white">
                <img
                  src="/images/faculty-director.jpg"
                  alt="Mr. Parmod Yadav — Director, SRL Computer Institute"
                  className="w-full h-full object-cover object-top"
                />
              </div>
              <div className="w-full rounded-2xl bg-white border border-[#cbe2f5] px-5 py-3.5 shadow-xs shrink-0">
                <h2 className="font-display font-bold text-xl text-[#11284d]">Mr. Parmod Yadav</h2>
                <p className="text-xs sm:text-sm font-semibold text-[#0e79b8] mt-0.5">
                  Director • SRL Computer Institute
                </p>
              </div>
            </div>

            <div className="lg:col-span-7 space-y-4 flex flex-col justify-between">
              <div className="space-y-4">
                <span className="inline-block px-3 py-1 rounded-full bg-white text-[#0e79b8] border border-[#cbe2f5] text-xs font-bold uppercase tracking-wide">
                  Words of Welcome
                </span>
                <h3 className="font-display text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#11284d] tracking-tight">
                  Building Skills For A Digital Future
                </h3>
                <p className="text-sm sm:text-base font-bold text-[#0e79b8]">
                  Dear Students,
                </p>
                <div className="space-y-3.5 text-sm sm:text-base text-slate-700 leading-relaxed">
                  <p>
                    It gives me immense pleasure to welcome you to{' '}
                    <strong>{INSTITUTE_INFO.name}</strong>, Karamaha-Dhani, Maharajaganj. In
                    today’s rapidly evolving digital world, strong computer literacy is no longer
                    optional—it is a core necessity for academic success and employment. Our
                    institute was established with a clear mission to provide quality, practical,
                    and career-oriented computer education across our region.
                  </p>
                  <p>
                    At {INSTITUTE_INFO.name}, we believe that real learning goes far beyond
                    textbooks and memorized theory. True competence comes from hands-on lab practice,
                    problem-solving, and applying software tools to real workplace tasks. Therefore,
                    our flagship courses—<strong>ADCA</strong>, <strong>PGDCA</strong>, and{' '}
                    <strong>NIELIT CCC</strong>—pair smart classroom teaching with daily 1:1
                    workstation drills in MS Office, Tally Prime GST, LibreOffice, and coding.
                  </p>
                  <p>
                    Our goal is not only to teach computer applications, but also to nurture
                    accuracy, workplace confidence, and professional discipline in every learner.
                    Whether you are a beginner taking your first step into computing or a graduate
                    preparing for technical assessments and office careers, our bilingual faculty
                    is committed to guiding you step by step.
                  </p>
                  <p>
                    Our dedicated instructors maintain an encouraging, structured learning
                    environment where students feel comfortable asking questions, practicing on
                    weekly CBT mock tests, and tracking their growth transparently through our
                    online Student Zone—covering registration verification, digital admit cards,
                    and QR-verifiable certificates.
                  </p>
                  <p>
                    As Director, I assure you that our commitment to honest mentorship, ISO
                    9001:2015 aligned academic quality, and student career readiness remains
                    unwavering. I warmly invite you to join us and build a confident digital future.
                  </p>
                </div>
              </div>

              <div className="space-y-4 pt-2">
                <div className="grid sm:grid-cols-2 gap-3 text-xs sm:text-sm text-[#11284d]">
                  <div className="flex items-center gap-2 p-3 rounded-xl bg-white border border-[#cbe2f5]">
                    <CheckCircle2 className="w-4 h-4 text-[#149bd7] shrink-0" />
                    <span>1:1 Practical Lab Allocation</span>
                  </div>
                  <div className="flex items-center gap-2 p-3 rounded-xl bg-white border border-[#cbe2f5]">
                    <CheckCircle2 className="w-4 h-4 text-[#149bd7] shrink-0" />
                    <span>QR-Verified Diplomas &amp; Marksheets</span>
                  </div>
                  <div className="flex items-center gap-2 p-3 rounded-xl bg-white border border-[#cbe2f5]">
                    <Phone className="w-4 h-4 text-[#0e79b8] shrink-0" />
                    <span>{INSTITUTE_INFO.phone}</span>
                  </div>
                  <div className="flex items-center gap-2 p-3 rounded-xl bg-white border border-[#cbe2f5]">
                    <MapPin className="w-4 h-4 text-[#0e79b8] shrink-0" />
                    <span>Karamaha-Dhani, Maharajaganj</span>
                  </div>
                </div>

                <div className="flex flex-wrap gap-3">
                  <Link
                    to="/admission"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#11284d] text-white text-xs sm:text-sm font-semibold hover:bg-[#0e79b8] transition-colors"
                  >
                    <span>Apply Online</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                  <Link
                    to="/faculty"
                    className="px-5 py-2.5 rounded-xl bg-white border border-[#cbe2f5] text-[#11284d] text-xs sm:text-sm font-semibold hover:bg-[#e6f2fb] transition-colors"
                  >
                    Meet Full Faculty
                  </Link>
                  <Link
                    to="/prospectus"
                    className="px-5 py-2.5 rounded-xl bg-white border border-[#cbe2f5] text-[#11284d] text-xs sm:text-sm font-semibold hover:bg-[#e6f2fb] transition-colors"
                  >
                    Read Prospectus
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Academic Philosophy & Leadership Commitments */}
      <section className="py-12 bg-[#f3f8fd] border-t border-[#cbe2f5]">
        <div className=" px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="space-y-2">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#e6f2fb] border border-[#cbe2f5] text-[#0e79b8] text-[11px] font-bold uppercase tracking-widest">
              Academic Commitment
            </span>
            <h2 className="font-display font-bold text-2xl sm:text-3xl text-[#11284d] xl:whitespace-nowrap">
              Core Principles Guiding Every Classroom
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 xl:whitespace-nowrap">
              Structured mentorship, disciplined lab practice, and career readiness for regional learners.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-5">
            {[
              {
                title: '1:1 Practical Lab Mentorship',
                body: 'Every learner works on an individual computer workstation with faculty supervision so concepts turn into real workplace skills.',
              },
              {
                title: 'CBT Exam & Career Readiness',
                body: 'Weekly objective tests, bilingual study notes, and practical project evaluations prepare students confidently for government and private exams.',
              },
              {
                title: 'Transparent Student Records',
                body: 'From online registration to digital admit cards and QR-verified diploma certificates, academic progress remains clear and verifiable.',
              },
            ].map((pillar) => (
              <div key={pillar.title} className="bg-white rounded-2xl p-6 border border-[#cbe2f5] shadow-xs space-y-2">
                <CheckCircle2 className="w-5 h-5 text-[#149bd7]" />
                <h3 className="font-display font-bold text-base text-[#11284d]">{pillar.title}</h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{pillar.body}</p>
              </div>
            ))}
          </div>

          <div className="rounded-3xl bg-[#11284d] text-white p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <h3 className="font-display font-bold text-lg">Need Academic &amp; Course Counseling?</h3>
              <p className="text-xs sm:text-sm text-slate-300">
                Visit {INSTITUTE_INFO.address} or reach the Director Desk at {INSTITUTE_INFO.email}.
              </p>
            </div>
            <Link
              to="/contact"
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-brand-gradient text-white text-xs sm:text-sm font-semibold shrink-0"
            >
              <span>Contact Counseling Desk</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
