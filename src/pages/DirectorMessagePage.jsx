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

      <section className="py-10 bg-white">
        <div className="w-full mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-[#f3f8fd] rounded-3xl p-6 sm:p-10 border border-[#cbe2f5] shadow-sm grid lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-4 flex flex-col items-center text-center space-y-3">
              <img
                src="/images/faculty-director.jpg"
                alt="Mr. Parmod Yadav — Director"
                className="w-56 h-64 rounded-2xl object-cover object-top border-4 border-white shadow-md"
              />
              <div>
                <h2 className="font-display font-bold text-xl text-[#11284d]">Mr. Parmod Yadav</h2>
                <p className="text-xs sm:text-sm font-semibold text-[#0e79b8]">
                  Director • SRL Computer Institute
                </p>
              </div>
            </div>

            <div className="lg:col-span-8 space-y-4">
              <span className="inline-block px-3 py-1 rounded-full bg-white text-[#0e79b8] border border-[#cbe2f5] text-xs font-bold uppercase">
                Words of Welcome
              </span>
              <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#11284d]">
                “Technology rewards daily hands-on practice.”
              </h3>
              <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
                Welcome to SRL Computer Institute, Karamaha-Dhani, Maharajaganj. Our goal is to ensure
                every student—from school learners to graduates—gains practical mastery over office
                automation, GST accounting, NIELIT certifications, and modern programming.
              </p>
              <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
                Instead of rote theory, every learner works on an individual workstation with bilingual
                explanations, weekly CBT mock exams, and verified digital credentials.
              </p>

              <div className="grid sm:grid-cols-2 gap-3 pt-2 text-xs sm:text-sm text-[#11284d]">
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
                  <MapPin className="w-4 h-4 text-[#b29556] shrink-0" />
                  <span>Karamaha-Dhani, Maharajaganj</span>
                </div>
              </div>

              <div className="pt-3 flex flex-wrap gap-3">
                <Link
                  to="/admission"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#11284d] text-white text-xs sm:text-sm font-semibold hover:bg-[#0e79b8]"
                >
                  <span>Apply Online</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/faculty"
                  className="px-5 py-2.5 rounded-xl bg-white border border-[#cbe2f5] text-[#11284d] text-xs sm:text-sm font-semibold hover:bg-[#e6f2fb]"
                >
                  Meet Full Faculty
                </Link>
                <Link
                  to="/prospectus"
                  className="px-5 py-2.5 rounded-xl bg-white border border-[#cbe2f5] text-[#11284d] text-xs sm:text-sm font-semibold hover:bg-[#e6f2fb]"
                >
                  Read Prospectus
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Academic Philosophy & Leadership Commitments */}
      <section className="py-12 bg-[#f3f8fd] border-t border-[#cbe2f5]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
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
