import { Link } from 'react-router-dom';
import { CheckCircle2, Clock, FileText, Printer, ArrowRight } from 'lucide-react';
import PageHeader from '../components/PageHeader';
import { INSTITUTE_INFO } from '../data/institute';

const PROSPECTUS_RULES = [
  'Minimum 75% practical lab attendance is mandatory for final diploma certification.',
  'Every student receives a biometric lab card, printed module guide, and weekly CBT practice.',
  'Flexible daily lab batches run from 7:30 AM to 7:00 PM across morning, afternoon, and evening shifts.',
  'Monthly internal practicals and semester CBT exams prepare learners for govt. & private roles.',
  'Every enrolled learner works on an individual 1:1 desktop computer during lab hours.',
  'Issued diplomas and marksheets carry unique serial IDs verifiable online 24×7.',
];

const BATCH_TIMINGS = [
  'Morning Shift A: 07:30 AM – 09:30 AM',
  'Morning Shift B: 10:00 AM – 12:00 PM',
  'Afternoon Shift C: 02:00 PM – 04:00 PM',
  'Evening Shift D: 04:30 PM – 06:30 PM',
];

export default function ProspectusPage() {
  return (
    <div>
      <PageHeader
        badge="Institute Prospectus"
        title="Academic Guidelines & Batch Schedule"
        subtitle="Admission requirements, lab discipline rules, and examination policies for SRL learners."
        breadcrumb="Our Prospectus"
      />

      <section className="py-12 sm:py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-7 h-full bg-[#f3f8fd] rounded-3xl p-6 sm:p-8 border border-[#cbe2f5] flex flex-col justify-between gap-6">
            <div className="space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white text-[#0e79b8] border border-[#cbe2f5] text-xs font-bold uppercase">
                  <FileText className="w-3.5 h-3.5 text-[#149bd7]" />
                  Student Handbook
                </span>
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#11284d] hover:bg-[#0e79b8] text-white text-xs font-semibold cursor-pointer transition-colors print:hidden"
                >
                  <Printer className="w-3.5 h-3.5 text-[#c8a762]" />
                  <span>Print Prospectus</span>
                </button>
              </div>

              <div>
                <h2 className="font-display text-2xl font-bold text-[#11284d]">
                  Academic Regulations &amp; Training Policy
                </h2>
                <p className="text-xs sm:text-sm text-slate-600 mt-1.5">
                  Core discipline, lab allocation, and evaluation rules followed across ADCA, PGDCA, and NIELIT CCC batches.
                </p>
              </div>

              <ul className="space-y-3 text-sm sm:text-base text-slate-700">
                {PROSPECTUS_RULES.map((rule) => (
                  <li key={rule} className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#149bd7] shrink-0 mt-0.5" />
                    <span>{rule}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-4 border-t border-[#cbe2f5] flex flex-col xl:flex-row xl:items-center justify-between gap-3">
              <div className="flex items-center gap-2.5 sm:gap-3 w-full xl:w-auto">
                <Link
                  to="/courses"
                  className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-1.5 sm:gap-2 px-3.5 sm:px-5 py-2.5 rounded-xl bg-brand-gradient hover:opacity-95 text-white text-xs sm:text-sm font-bold transition-opacity whitespace-nowrap"
                >
                  <span>Explore Courses</span>
                  <ArrowRight className="w-4 h-4 shrink-0" />
                </Link>
                <Link
                  to="/admission"
                  className="flex-1 sm:flex-initial inline-flex items-center justify-center px-3.5 sm:px-5 py-2.5 rounded-xl bg-white border border-[#cbe2f5] text-[#11284d] text-xs sm:text-sm font-semibold hover:bg-[#e6f2fb] transition-colors whitespace-nowrap"
                >
                  Online Admission
                </Link>
              </div>
              <span className="text-xs font-medium text-slate-500 whitespace-nowrap">
                ISO 9001:2015 Certified Standards
              </span>
            </div>
          </div>

          <div className="lg:col-span-5 h-full flex flex-col justify-between gap-5">
            <div className="flex-1 bg-white rounded-3xl p-6 border border-[#cbe2f5] shadow-xs flex flex-col gap-4">
              <h3 className="font-display font-bold text-lg sm:text-xl text-[#11284d] flex items-center gap-2">
                <Clock className="w-5 h-5 text-[#0e79b8]" />
                Daily Lab Batch Timings
              </h3>
              <ul className="flex-1 flex flex-col gap-3">
                {BATCH_TIMINGS.map((slot) => (
                  <li
                    key={slot}
                    className="flex-1 flex items-center px-4 py-3.5 rounded-xl bg-[#f3f8fd] border border-[#cbe2f5] text-sm sm:text-base font-semibold text-[#11284d]"
                  >
                    {slot}
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-[#11284d] text-white rounded-3xl p-6 space-y-2.5">
              <h3 className="font-display font-bold text-base sm:text-lg">Required Documents</h3>
              <p className="text-sm text-slate-300 leading-relaxed">
                Submit copies of your latest marksheet, Aadhaar ID, and 2 passport photographs at{' '}
                {INSTITUTE_INFO.address}.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Program Streams & Assessment System */}
      <section className="py-10 bg-[#f3f8fd] border-t border-[#cbe2f5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="space-y-2">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#e6f2fb] border border-[#cbe2f5] text-[#0e79b8] text-[11px] font-bold uppercase tracking-widest">
              Academic Blueprint
            </span>
            <h2 className="font-display font-bold text-2xl sm:text-3xl text-[#11284d]">
              Program Streams &amp; Evaluation Pattern
            </h2>
            <p className="text-xs sm:text-sm text-slate-600">
              Approved training categories, eligibility tracks, and practical examination structure.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              {
                stream: 'ADCA Diploma',
                courses: 'Advance Diploma in Computer Application',
                eligibility: '12th / Intermediate',
                duration: '12 Months (1 Year)',
                eval: 'MS Office, Tally GST, Graphic Design, Web & Programming Basics',
              },
              {
                stream: 'PGDCA Diploma',
                courses: 'Post Graduate Diploma in Computer Apps',
                eligibility: 'Graduation (Any Stream)',
                duration: '12 Months (1 Year)',
                eval: 'Python & Java, DBMS & SQL, Web Dev, SE & IT Tools',
              },
              {
                stream: 'NIELIT CCC',
                courses: 'Course on Computer Concepts (MeitY)',
                eligibility: '10th / 10+2 / Open to All',
                duration: '3 Months / 80 Hours',
                eval: 'Quarterly Online CBT Exam + MS/LibreOffice Practicals',
              },
              {
                stream: 'Attendance & Exam Policy',
                courses: '75% Mandatory Lab Attendance',
                eligibility: 'Enrolled Regular Batches',
                duration: 'Mon – Sat Schedules',
                eval: 'Admit Card Issued After Internal Lab Clearance',
              },
            ].map((item) => (
              <div key={item.stream} className="bg-white rounded-2xl p-5 border border-[#cbe2f5] shadow-xs space-y-2">
                <span className="inline-block px-2.5 py-1 rounded-lg bg-[#e6f2fb] text-[#0e79b8] font-semibold text-[11px]">
                  {item.duration}
                </span>
                <h3 className="font-display font-bold text-base text-[#11284d]">{item.stream}</h3>
                <p className="text-xs font-semibold text-[#0e79b8]">{item.courses}</p>
                <p className="text-xs text-slate-600">
                  <strong className="text-[#11284d]">Eligibility:</strong> {item.eligibility}
                </p>
                <p className="text-xs text-slate-600 leading-relaxed">
                  <strong className="text-[#11284d]">Assessment:</strong> {item.eval}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
