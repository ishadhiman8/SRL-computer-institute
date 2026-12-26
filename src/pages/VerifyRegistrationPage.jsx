import { useState } from 'react';
import { CheckCircle2, HelpCircle, Phone, ShieldCheck, UserCheck } from 'lucide-react';
import PageHeader from '../components/PageHeader';
import { INSTITUTE_INFO, VERIFIABLE_REGISTRATIONS } from '../data/institute';

export default function VerifyRegistrationPage() {
  const [regNo, setRegNo] = useState('');
  const [dob, setDob] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [result, setResult] = useState(null);
  const [searched, setSearched] = useState(false);
  const [showRecover, setShowRecover] = useState(false);
  const [recoverQuery, setRecoverQuery] = useState('');
  const [recoverMatch, setRecoverMatch] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    const cleanReg = regNo.trim().toUpperCase();
    const cleanDob = dob.trim();

    if (!cleanReg) {
      setErrorMsg('Please enter your Registration / Roll Number.');
      return;
    }
    if (!/^\d{2}\/\d{2}\/\d{4}$/.test(cleanDob)) {
      setErrorMsg('Please enter Date of Birth in dd/MM/yyyy format.');
      return;
    }

    setErrorMsg('');
    const found = VERIFIABLE_REGISTRATIONS.find((item) => item.regNo.toUpperCase() === cleanReg);
    setResult(found || null);
    setSearched(true);
  };

  const fillSample = (sampleReg) => {
    setRegNo(sampleReg);
    setDob('15/08/2004');
    setErrorMsg('');
  };

  const handleRecoverSearch = (e) => {
    e.preventDefault();
    const q = recoverQuery.trim().toLowerCase();
    if (!q) return;
    const match = VERIFIABLE_REGISTRATIONS.find((item) =>
      item.studentName.toLowerCase().includes(q)
    );
    setRecoverMatch(match || 'none');
  };

  return (
    <div>
      <PageHeader
        badge="Registration Verification"
        title="Verify Student's Registration"
        subtitle="Confirm active institute admission, allotted lab batch, and study center status."
        breadcrumb="Verify Registration"
      />

      <section className="py-12 sm:py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          {/* Section Title matching reference form layout */}
          <div className="space-y-2 border-b border-slate-200 pb-2">
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#11284d]">
              Verify Student&apos;s Registration
            </h2>
            <div className="w-16 h-0.5 bg-[#0e79b8]" />
          </div>

          {/* Verify Registration Card Form */}
          <form
            onSubmit={handleSubmit}
            className="rounded-xl border border-[#cbe2f5] bg-white shadow-sm overflow-hidden"
          >
            <div className="bg-[#0e79b8] px-5 py-3.5 text-white font-display font-bold text-sm sm:text-base flex items-center gap-2">
              <UserCheck className="w-4 h-4 text-[#fde68a]" />
              <span>Verify Student&apos;s Registration</span>
            </div>

            <div className="p-5 sm:p-7 space-y-5">
              <div>
                <label
                  htmlFor="reg-roll-input"
                  className="block text-xs sm:text-sm font-semibold text-[#11284d] mb-2"
                >
                  Enter Registration / Roll Number <span className="text-rose-500">*</span> :
                </label>
                <input
                  id="reg-roll-input"
                  type="text"
                  required
                  value={regNo}
                  onChange={(e) => setRegNo(e.target.value)}
                  placeholder="Enter Registration Number"
                  className="w-full px-4 py-3 rounded-lg border border-[#cbe2f5] bg-white text-sm text-[#11284d] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#149bd7]/25 focus:border-[#0e79b8]"
                />
              </div>

              <div>
                <label
                  htmlFor="reg-dob-input"
                  className="block text-xs sm:text-sm font-semibold text-[#11284d] mb-2"
                >
                  Enter Date of Birth (dd/MM/yyyy) <span className="text-rose-500">*</span>
                </label>
                <input
                  id="reg-dob-input"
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
                {VERIFIABLE_REGISTRATIONS.map((sample) => (
                  <button
                    key={sample.regNo}
                    type="button"
                    onClick={() => fillSample(sample.regNo)}
                    className="font-mono px-2.5 py-1 rounded-lg bg-[#f3f8fd] border border-[#cbe2f5] text-[#0e79b8] hover:bg-[#e6f2fb] cursor-pointer"
                  >
                    {sample.regNo}
                  </button>
                ))}
              </div>
            </div>

            <div className="bg-[#f3f8fd] border-t border-[#cbe2f5] px-5 py-6 text-center space-y-3">
              <button
                type="submit"
                className="px-9 py-2.5 rounded-lg border border-[#11284d]/30 bg-white hover:bg-[#11284d] text-[#11284d] hover:text-white text-sm font-semibold shadow-2xs transition-colors cursor-pointer"
              >
                Submit
              </button>

              <p className="text-xs sm:text-sm text-[#0e79b8] font-medium">
                Forget Registration / Roll No.{' '}
                <button
                  type="button"
                  onClick={() => setShowRecover((prev) => !prev)}
                  className="text-rose-600 hover:underline font-semibold cursor-pointer"
                >
                  Click here
                </button>
              </p>
            </div>
          </form>

          {/* Forget Registration Helper Panel */}
          {showRecover && (
            <div className="rounded-2xl bg-[#f3f8fd] border border-[#cbe2f5] p-5 sm:p-6 space-y-4">
              <div className="flex items-start gap-2.5">
                <HelpCircle className="w-5 h-5 text-[#0e79b8] shrink-0 mt-0.5" />
                <div>
                  <h3 className="font-display font-bold text-base text-[#11284d]">
                    Recover Registration / Roll Number
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600">
                    Search by registered student name or call our Examination Desk at{' '}
                    <span className="font-semibold text-[#11284d]">{INSTITUTE_INFO.phone}</span>.
                  </p>
                </div>
              </div>
              <form onSubmit={handleRecoverSearch} className="flex flex-col sm:flex-row gap-3">
                <input
                  type="text"
                  value={recoverQuery}
                  onChange={(e) => setRecoverQuery(e.target.value)}
                  placeholder="Enter full or first name (e.g., Neha Verma)"
                  className="flex-1 px-3.5 py-2.5 rounded-lg bg-white border border-[#cbe2f5] text-sm text-[#11284d] focus:outline-none focus:border-[#0e79b8]"
                />
                <button
                  type="submit"
                  className="px-5 py-2.5 rounded-lg bg-[#11284d] hover:bg-[#0e79b8] text-white text-xs sm:text-sm font-semibold cursor-pointer"
                >
                  Find Registration ID
                </button>
              </form>
              {recoverMatch && recoverMatch !== 'none' && (
                <div className="p-4 rounded-xl bg-white border border-[#cbe2f5] flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm">
                  <span>
                    Found: <strong className="text-[#11284d]">{recoverMatch.studentName}</strong> —
                    Reg No:{' '}
                    <strong className="font-mono text-[#0e79b8]">{recoverMatch.regNo}</strong>
                  </span>
                  <button
                    type="button"
                    onClick={() => fillSample(recoverMatch.regNo)}
                    className="px-3 py-1 rounded-lg bg-[#e6f2fb] text-[#0e79b8] font-semibold cursor-pointer"
                  >
                    Fill in Form
                  </button>
                </div>
              )}
              {recoverMatch === 'none' && (
                <p className="text-xs text-rose-600 flex items-center gap-1.5">
                  <Phone className="w-3.5 h-3.5" />
                  <span>
                    No online sample matched. Contact campus desk at {INSTITUTE_INFO.phone}.
                  </span>
                </p>
              )}
            </div>
          )}

          {/* Verification Output */}
          {searched && (
            <div>
              {result ? (
                <div className="rounded-2xl bg-white border-2 border-[#cbe2f5] shadow-md p-6 sm:p-7 space-y-5">
                  <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-100">
                    <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-50 text-emerald-700 text-xs font-bold">
                      <CheckCircle2 className="w-4 h-4" />
                      <span>{result.status}</span>
                    </div>
                    <span className="font-mono text-xs font-semibold text-[#11284d]">
                      Reg No: {result.regNo} • DOB: {dob}
                    </span>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4 text-sm">
                    <div>
                      <span className="text-xs text-slate-500 block">Student Name</span>
                      <span className="font-bold text-[#11284d] text-base">
                        {result.studentName}
                      </span>
                    </div>
                    <div>
                      <span className="text-xs text-slate-500 block">Father&apos;s Name</span>
                      <span className="font-semibold text-[#11284d]">{result.fatherName}</span>
                    </div>
                    <div className="sm:col-span-2">
                      <span className="text-xs text-slate-500 block">Enrolled Course</span>
                      <span className="font-bold text-[#0e79b8]">{result.course}</span>
                    </div>
                    <div>
                      <span className="text-xs text-slate-500 block">Training Mode</span>
                      <span className="font-semibold text-[#11284d]">{result.mode}</span>
                    </div>
                    <div>
                      <span className="text-xs text-slate-500 block">Batch &amp; Study Center</span>
                      <span className="font-semibold text-[#11284d]">{result.batch}</span>
                    </div>
                    <div className="sm:col-span-2 flex items-center gap-2 text-xs text-slate-600 pt-1">
                      <ShieldCheck className="w-4 h-4 text-[#0e79b8] shrink-0" />
                      <span>Center: {result.center}</span>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="rounded-2xl bg-rose-50 border border-rose-200 p-6 text-center">
                  <p className="font-display font-bold text-rose-800">
                    Registration Number Not Found
                  </p>
                  <p className="text-xs sm:text-sm text-rose-700 mt-1">
                    Check your Registration / Roll Number or click a sample ID above to preview.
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
