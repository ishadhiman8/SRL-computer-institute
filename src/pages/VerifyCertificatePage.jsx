import { useState } from 'react';
import { CheckCircle2, Printer, ShieldCheck } from 'lucide-react';
import PageHeader from '../components/PageHeader';
import { INSTITUTE_INFO, VERIFIABLE_CERTIFICATES } from '../data/institute';

export default function VerifyCertificatePage() {
  const [certInput, setCertInput] = useState('');
  const [dob, setDob] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [result, setResult] = useState(null);
  const [searched, setSearched] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    const target = certInput.trim().toUpperCase();
    const cleanDob = dob.trim();

    if (!target) {
      setErrorMsg('Please enter Reg. No. / Roll No. / Certificate Number.');
      return;
    }
    if (!/^\d{2}\/\d{2}\/\d{4}$/.test(cleanDob)) {
      setErrorMsg('Please enter Date of Birth in dd/MM/yyyy format.');
      return;
    }

    setErrorMsg('');
    const found = VERIFIABLE_CERTIFICATES.find(
      (c) => c.certId.toUpperCase() === target || c.regNo.toUpperCase() === target
    );
    setResult(found || null);
    setSearched(true);
  };

  const fillSample = (certId) => {
    setCertInput(certId);
    setDob('15/08/2004');
    setErrorMsg('');
  };

  return (
    <div>
      <PageHeader
        badge="Credential Verification"
        title="Verify Student's Certificate"
        subtitle="Verify issued diplomas and marksheets online using Certificate or Roll Number."
        breadcrumb="Verify Certificate"
      />

      <section className="py-12 sm:py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          {/* Section Title */}
          <div className="space-y-2 border-b border-slate-200 pb-2">
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#11284d]">
              Verify Student&apos;s Certificate
            </h2>
            <div className="w-16 h-0.5 bg-[#0e79b8]" />
          </div>

          {/* Certificate Verification Card Form */}
          <form
            onSubmit={handleSubmit}
            className="rounded-xl border border-[#cbe2f5] bg-white shadow-sm overflow-hidden"
          >
            <div className="bg-[#0e79b8] px-5 py-3.5 text-white font-display font-bold text-sm sm:text-base flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-[#fde68a]" />
              <span>Verify Student&apos;s Certificate</span>
            </div>

            <div className="p-5 sm:p-7 space-y-5">
              <div>
                <label
                  htmlFor="cert-number-input"
                  className="block text-xs sm:text-sm font-semibold text-[#11284d] mb-2"
                >
                  Enter Reg. No. / Roll No. / Certificate Number{' '}
                  <span className="text-rose-500">*</span> :
                </label>
                <input
                  id="cert-number-input"
                  type="text"
                  required
                  value={certInput}
                  onChange={(e) => setCertInput(e.target.value)}
                  placeholder="Enter Reg. No. / Roll No. / Certificate Number"
                  className="w-full px-4 py-3 rounded-lg border border-[#cbe2f5] bg-white text-sm text-[#11284d] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#149bd7]/25 focus:border-[#0e79b8]"
                />
              </div>

              <div>
                <label
                  htmlFor="cert-dob-input"
                  className="block text-xs sm:text-sm font-semibold text-[#11284d] mb-2"
                >
                  Enter Date of Birth (dd/MM/yyyy) <span className="text-rose-500">*</span>
                </label>
                <input
                  id="cert-dob-input"
                  type="text"
                  required
                  maxLength={10}
                  value={dob}
                  onChange={(e) => setDob(e.target.value)}
                  placeholder="dd/MM/yyyy"
                  className="w-full px-4 py-3 rounded-lg border border-[#cbe2f5] bg-white text-sm text-[#11284d] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#149bd7]/25 focus:border-[#0e79b8]"
                />
              </div>

              {errorMsg && <p className="text-xs font-medium text-rose-600">{errorMsg}</p>}

              <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 pt-1">
                <span>Try sample ID:</span>
                {VERIFIABLE_CERTIFICATES.map((sample) => (
                  <button
                    key={sample.certId}
                    type="button"
                    onClick={() => fillSample(sample.certId)}
                    className="font-mono px-2.5 py-1 rounded-lg bg-[#f3f8fd] border border-[#cbe2f5] text-[#0e79b8] hover:bg-[#e6f2fb] cursor-pointer"
                  >
                    {sample.certId}
                  </button>
                ))}
              </div>
            </div>

            <div className="bg-[#f3f8fd] border-t border-[#cbe2f5] px-5 py-6 text-center">
              <button
                type="submit"
                className="px-9 py-2.5 rounded-lg border border-[#11284d]/30 bg-white hover:bg-[#11284d] text-[#11284d] hover:text-white text-sm font-semibold shadow-2xs transition-colors cursor-pointer"
              >
                Submit
              </button>
            </div>
          </form>

          {/* Verification Output */}
          {searched && (
            <div>
              {result ? (
                <div className="rounded-2xl bg-white border-2 border-emerald-200 shadow-md p-6 sm:p-7 space-y-5">
                  <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-100">
                    <div className="flex items-center gap-3">
                      <img
                        src="/images/srl-emblem.png"
                        alt="SRL Crest"
                        className="h-8 w-auto object-contain"
                      />
                      <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-50 text-emerald-700 text-xs font-bold">
                        <CheckCircle2 className="w-4 h-4" />
                        <span>{result.status}</span>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => window.print()}
                      className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-[#f3f8fd] border border-[#cbe2f5] text-[#11284d] text-xs font-semibold cursor-pointer"
                    >
                      <Printer className="w-3.5 h-3.5 text-[#0e79b8]" />
                      <span>Print Record</span>
                    </button>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4 text-sm">
                    <div>
                      <span className="text-xs text-slate-500 block">Candidate Name</span>
                      <span className="font-bold text-[#11284d] text-base">
                        {result.studentName}
                      </span>
                    </div>
                    <div>
                      <span className="text-xs text-slate-500 block">Father&apos;s Name</span>
                      <span className="font-semibold text-[#11284d]">{result.fatherName}</span>
                    </div>
                    <div>
                      <span className="text-xs text-slate-500 block">Certificate ID</span>
                      <span className="font-mono font-bold text-[#0e79b8]">{result.certId}</span>
                    </div>
                    <div>
                      <span className="text-xs text-slate-500 block">Registration / Roll No.</span>
                      <span className="font-mono font-semibold text-[#11284d]">{result.regNo}</span>
                    </div>
                    <div className="sm:col-span-2">
                      <span className="text-xs text-slate-500 block">Program Completed</span>
                      <span className="font-bold text-[#0e79b8]">{result.course}</span>
                    </div>
                    <div>
                      <span className="text-xs text-slate-500 block">Course Duration</span>
                      <span className="font-semibold text-[#11284d]">{result.duration}</span>
                    </div>
                    <div>
                      <span className="text-xs text-slate-500 block">Final Grade</span>
                      <span className="font-bold text-emerald-700">{result.grade}</span>
                    </div>
                  </div>
                  <p className="text-xs text-slate-500 pt-1">
                    Verified by {INSTITUTE_INFO.name} • {INSTITUTE_INFO.address}
                  </p>
                </div>
              ) : (
                <div className="rounded-2xl bg-rose-50 border border-rose-200 p-6 text-center">
                  <p className="font-display font-bold text-rose-800">
                    No Matching Certificate Record Found
                  </p>
                  <p className="text-xs sm:text-sm text-rose-700 mt-1">
                    Check your Reg. No. / Certificate Number or click one of the sample IDs above.
                  </p>
                </div>
              )}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
