import { Link } from 'react-router-dom';
import { ShieldCheck, CheckCircle2, ArrowRight } from 'lucide-react';
import PageHeader from '../components/PageHeader';

export default function SampleCertificatePage() {
  return (
    <div>
      <PageHeader
        badge="Credential Authenticity"
        title="Sample Marksheet & Certificate"
        subtitle="Preview the official SRL diploma format with QR-backed serial verification."
        breadcrumb="Sample Certificate"
      />

      <section className="py-14 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 bg-white rounded-3xl p-6 sm:p-8 border-2 border-[#cbe2f5] shadow-lg">
            <div className="border-2 border-dashed border-[#0e79b8]/45 rounded-2xl p-5 sm:p-7 bg-gradient-to-br from-white via-[#f3f8fd] to-white space-y-5">
              <div className="flex items-center justify-between gap-3 border-b border-[#cbe2f5] pb-4">
                <div className="flex items-center gap-3">
                  <img
                    src="/images/srl-emblem.png"
                    alt="SRL Crest"
                    className="h-9 w-auto object-contain bg-white rounded-lg px-2 py-1 border border-[#cbe2f5]"
                  />
                  <div>
                    <div className="font-display font-extrabold text-sm sm:text-base text-[#11284d]">
                      SRL COMPUTER INSTITUTE
                    </div>
                    <div className="text-[10px] font-bold uppercase tracking-wider text-[#b29556]">
                      Skills • Technology • Education
                    </div>
                  </div>
                </div>
                <span className="font-mono text-[11px] px-2.5 py-1 rounded bg-[#11284d] text-[#c8a762]">
                  SAMPLE-SEAL
                </span>
              </div>

              <div className="grid grid-cols-2 gap-4 text-xs sm:text-sm">
                <div>
                  <span className="text-slate-400 block text-xs">Candidate Name</span>
                  <span className="font-bold text-[#11284d]">Aarav Mishra</span>
                </div>
                <div>
                  <span className="text-slate-400 block text-xs">Certificate ID</span>
                  <span className="font-mono font-bold text-[#0e79b8]">SRL-ADCA-1042</span>
                </div>
                <div className="col-span-2">
                  <span className="text-slate-400 block text-xs">Awarded Program</span>
                  <span className="font-bold text-[#11284d]">
                    Advance Diploma in Computer Application (ADCA) — 12 Months
                  </span>
                </div>
                <div>
                  <span className="text-slate-400 block text-xs">Final Grade</span>
                  <span className="font-bold text-emerald-700">A+ (Distinction)</span>
                </div>
                <div>
                  <span className="text-slate-400 block text-xs">Verification Status</span>
                  <span className="font-semibold text-[#11284d]">QR &amp; Online Active</span>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 space-y-5">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#e6f2fb] text-[#0e79b8] text-xs font-bold uppercase">
              <ShieldCheck className="w-4 h-4 text-[#149bd7]" />
              Employer Verification
            </div>
            <h2 className="font-display text-2xl font-bold text-[#11284d]">
              Tamper-Proof Digital Lookup
            </h2>
            <ul className="space-y-2.5 text-sm text-slate-600">
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#149bd7] shrink-0 mt-0.5" />
                <span>Unique Certificate ID printed on every diploma and marksheet.</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#149bd7] shrink-0 mt-0.5" />
                <span>Instant verification for employers via our Student Zone portal.</span>
              </li>
            </ul>
            <Link
              to="/student-zone/verify-certificate"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-brand-gradient text-white text-sm font-bold shadow-sm"
            >
              <span>Verify Sample ID Live</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
