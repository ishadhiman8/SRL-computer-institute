import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, FileText, Printer, ShieldCheck } from 'lucide-react';
import PageHeader from '../components/PageHeader';
import { INSTITUTE_INFO } from '../data/institute';

const AGREEMENT_CLAUSES = [
  {
    code: 'Clause 01',
    title: 'Center Infrastructure & Lab Standards',
    points: [
      'Maintain a clean practical computer lab with working desktop workstations, power backup, and broadband access.',
      'Provide a separate projector-enabled theory classroom with proper seating, ventilation, and study charts.',
    ],
  },
  {
    code: 'Clause 02',
    title: 'Qualified Faculty & Attendance Discipline',
    points: [
      'Appoint qualified computer trainers fluent in Office Automation, Tally Prime GST, NIELIT CCC syllabus, and coding basics.',
      'Track daily practical attendance so every learner receives dedicated 1:1 lab hours before final assessment.',
    ],
  },
  {
    code: 'Clause 03',
    title: 'Student Registration & Examination Integrity',
    points: [
      'Register admitted learners promptly on the official SRL portal so student verification remains active online.',
      'Conduct internal CBT practice tests, practical project evaluations, and final assessments transparently.',
    ],
  },
  {
    code: 'Clause 04',
    title: 'Brand Identity & Certificate Authenticity',
    points: [
      'Use official SRL Computer Institute signage, syllabus materials, and student forms strictly within authorized premises.',
      'All diplomas and marksheets are centrally issued and verifiable via the official Student Zone portal.',
    ],
  },
];

export default function FranchiseAgreementPage() {
  return (
    <div>
      <PageHeader
        badge="Partner Charter & Terms"
        title="Franchise Agreement"
        subtitle="Operating guidelines, lab quality standards, and certification governance rules."
        breadcrumb="Franchise Agreement"
      />

      <section className="py-12 sm:py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-[#f3f8fd] border border-[#cbe2f5] rounded-2xl p-5 sm:p-6">
            <div className="flex items-start gap-3">
              <FileText className="w-6 h-6 text-[#0e79b8] shrink-0 mt-0.5" />
              <div>
                <h2 className="font-display font-bold text-lg text-[#11284d]">
                  Authorized Training Partner Charter
                </h2>
                <p className="text-xs sm:text-sm text-slate-600">
                  Standard affiliation framework governed by {INSTITUTE_INFO.name},{' '}
                  {INSTITUTE_INFO.address}.
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#11284d] hover:bg-[#0e79b8] text-white text-xs font-semibold shrink-0 cursor-pointer print:hidden"
            >
              <Printer className="w-4 h-4" />
              <span>Print Charter</span>
            </button>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {AGREEMENT_CLAUSES.map((clause) => (
              <div
                key={clause.code}
                className="rounded-3xl bg-[#f3f8fd] border border-[#cbe2f5] p-6 space-y-3"
              >
                <span className="inline-block px-2.5 py-1 rounded-lg bg-white border border-[#cbe2f5] text-[#0e79b8] font-mono text-[11px] font-bold">
                  {clause.code}
                </span>
                <h3 className="font-display font-bold text-lg text-[#11284d]">{clause.title}</h3>
                <ul className="space-y-2 text-xs sm:text-sm text-slate-600">
                  {clause.points.map((pt) => (
                    <li key={pt} className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#149bd7] shrink-0 mt-0.5" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="grid lg:grid-cols-12 gap-6 items-stretch">
            <div className="lg:col-span-7 rounded-3xl bg-white border border-[#cbe2f5] p-6 sm:p-7 space-y-3">
              <h3 className="font-display font-bold text-lg text-[#11284d] flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-[#0e79b8]" />
                <span>Affiliation Governance &amp; Support</span>
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Authorized centers receive faculty orientation, digital admission workflows, sample marksheet formats, and ongoing guidance from Karamaha-Dhani Head Office ({INSTITUTE_INFO.phone}).
              </p>
            </div>
            <div className="lg:col-span-5 rounded-3xl bg-[#11284d] text-white p-6 sm:p-7 flex flex-col justify-between gap-4">
              <div>
                <h3 className="font-display font-bold text-lg text-white">Ready to Partner With SRL?</h3>
                <p className="text-xs sm:text-sm text-slate-300 mt-1">
                  Submit your center application online for head-office review.
                </p>
              </div>
              <div className="flex items-center gap-2 sm:gap-2.5 w-full">
                <Link
                  to="/franchise/apply"
                  className="flex-1 inline-flex items-center justify-center gap-1.5 px-2.5 sm:px-4 py-2.5 rounded-xl bg-brand-gradient text-white text-[11px] sm:text-xs font-semibold whitespace-nowrap"
                >
                  <span>Apply For Franchise</span>
                  <ArrowRight className="w-3.5 h-3.5 shrink-0" />
                </Link>
                <Link
                  to="/our-centers"
                  className="flex-1 inline-flex items-center justify-center px-2.5 sm:px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/15 text-white text-[11px] sm:text-xs font-semibold whitespace-nowrap"
                >
                  View Our Centers
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
