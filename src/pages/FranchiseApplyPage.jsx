import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Building2, CheckCircle2, Monitor, Phone, ShieldCheck } from 'lucide-react';
import PageHeader from '../components/PageHeader';
import { INSTITUTE_INFO } from '../data/institute';

export default function FranchiseApplyPage() {
  const [form, setForm] = useState({
    applicantName: '',
    centerName: '',
    phone: '',
    email: '',
    location: '',
    computers: '',
    areaSqFt: '',
    message: '',
  });
  const [submittedRef, setSubmittedRef] = useState('');

  const handleChange = (field) => (e) => {
    setForm((prev) => ({ ...prev, [field]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const randomCode = Math.floor(1000 + Math.random() * 9000);
    setSubmittedRef(`SRL-FR-${randomCode}`);
  };

  return (
    <div>
      <PageHeader
        badge="Authorized Partner Program"
        title="Apply For Franchise"
        subtitle="Establish an authorized SRL Computer Institute training center in your city."
        breadcrumb="Apply For Franchise"
      />

      <section className="py-12 sm:py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-8 items-stretch">
          {/* Left Benefits & Center Readiness */}
          <div className="lg:col-span-5 h-full flex flex-col justify-between gap-5">
            <div className="rounded-3xl bg-[#f3f8fd] border border-[#cbe2f5] p-6 space-y-3.5">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white border border-[#cbe2f5] text-[#0e79b8] text-[11px] font-bold uppercase tracking-wider">
                Why Partner With SRL
              </span>
              <h2 className="font-display font-bold text-xl sm:text-2xl text-[#11284d]">
                Authorized Training Center Benefits
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Launch a career-focused computer education center backed by ISO 9001:2015
                academic systems, approved courseware, online student registration, and QR-verified
                diploma certification.
              </p>

              <ul className="space-y-2.5 text-xs sm:text-sm text-slate-700 pt-1">
                {[
                  'Full syllabus blueprints for ADCA, PGDCA, DCA, NIELIT & Tally GST',
                  '24x7 online registration lookup, admit cards & CBT mock portal',
                  'Verified diploma & marksheet issuance with online serial check',
                  'Academic guidance and faculty onboarding from Karamaha-Dhani HQ',
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#149bd7] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-3xl bg-[#11284d] text-white p-6 space-y-4">
              <h3 className="font-display font-bold text-base flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-[#c8a762]" />
                <span>Franchise Desk &amp; Readiness</span>
              </h3>
              <div className="grid grid-cols-2 gap-3 text-xs">
                <div className="p-3 rounded-xl bg-white/5 border border-white/10">
                  <Monitor className="w-4 h-4 text-[#149bd7] mb-1" />
                  <div className="font-bold">10+ PC Systems</div>
                  <div className="text-slate-300">Minimum lab terminals</div>
                </div>
                <div className="p-3 rounded-xl bg-white/5 border border-white/10">
                  <Building2 className="w-4 h-4 text-[#c8a762] mb-1" />
                  <div className="font-bold">400+ Sq. Ft.</div>
                  <div className="text-slate-300">Lab &amp; classroom hall</div>
                </div>
              </div>
              <p className="text-xs text-slate-300 flex items-center gap-2">
                <Phone className="w-4 h-4 text-[#c8a762] shrink-0" />
                <span>Partner Helpline: {INSTITUTE_INFO.phone}</span>
              </p>
              <div className="flex flex-wrap gap-2">
                <Link
                  to="/franchise/agreement"
                  className="px-4 py-2 rounded-xl bg-white/10 hover:bg-white/15 text-xs font-semibold"
                >
                  Read Franchise Agreement
                </Link>
                <Link
                  to="/our-centers"
                  className="px-4 py-2 rounded-xl bg-white/10 hover:bg-white/15 text-xs font-semibold"
                >
                  View Our Centers
                </Link>
              </div>
            </div>
          </div>

          {/* Right Application Form */}
          <div className="lg:col-span-7 h-full bg-white rounded-3xl border border-[#cbe2f5] shadow-sm p-6 sm:p-8 flex flex-col">
            {submittedRef ? (
              <div className="flex-1 flex flex-col items-center justify-center text-center py-10 space-y-4">
                <div className="w-14 h-14 mx-auto rounded-full bg-[#e6f2fb] text-[#0e79b8] flex items-center justify-center">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h3 className="font-display font-bold text-2xl text-[#11284d]">
                  Franchise Request Recorded
                </h3>
                <p className="text-sm text-slate-600 max-w-md mx-auto">
                  Thank you, <strong>{form.applicantName}</strong>. Reference ID:{' '}
                  <span className="font-mono font-bold text-[#0e79b8]">{submittedRef}</span>. Our
                  Head Office team will contact you at <strong>{form.phone}</strong>.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmittedRef('')}
                  className="px-5 py-2.5 rounded-xl bg-[#11284d] text-white text-xs sm:text-sm font-semibold cursor-pointer hover:bg-[#0e79b8]"
                >
                  Submit Another Enquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex-1 flex flex-col justify-between gap-5">
                <div className="space-y-4">
                  <div className="space-y-1 pb-2 border-b border-slate-100">
                    <h3 className="font-display font-bold text-xl text-[#11284d]">
                      Center Affiliation Application Form
                    </h3>
                    <p className="text-xs text-slate-500">
                      Share proposed center details for territory verification and onboarding.
                    </p>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-[#11284d] mb-1">
                        Applicant / Director Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={form.applicantName}
                        onChange={handleChange('applicantName')}
                        placeholder="Full name"
                        className="w-full px-3.5 py-2.5 rounded-xl bg-[#f3f8fd] border border-[#cbe2f5] text-sm text-[#11284d] focus:outline-none focus:border-[#0e79b8]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-[#11284d] mb-1">
                        Proposed Center Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={form.centerName}
                        onChange={handleChange('centerName')}
                        placeholder="e.g., SRL Study Center"
                        className="w-full px-3.5 py-2.5 rounded-xl bg-[#f3f8fd] border border-[#cbe2f5] text-sm text-[#11284d] focus:outline-none focus:border-[#0e79b8]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-[#11284d] mb-1">
                        Mobile Number *
                      </label>
                      <input
                        type="tel"
                        required
                        value={form.phone}
                        onChange={handleChange('phone')}
                        placeholder="+91 98XXXXXXXX"
                        className="w-full px-3.5 py-2.5 rounded-xl bg-[#f3f8fd] border border-[#cbe2f5] text-sm text-[#11284d] focus:outline-none focus:border-[#0e79b8]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-[#11284d] mb-1">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        required
                        value={form.email}
                        onChange={handleChange('email')}
                        placeholder="partner@domain.com"
                        className="w-full px-3.5 py-2.5 rounded-xl bg-[#f3f8fd] border border-[#cbe2f5] text-sm text-[#11284d] focus:outline-none focus:border-[#0e79b8]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-[#11284d] mb-1">
                        Town / District / State *
                      </label>
                      <input
                        type="text"
                        required
                        value={form.location}
                        onChange={handleChange('location')}
                        placeholder="District & State"
                        className="w-full px-3.5 py-2.5 rounded-xl bg-[#f3f8fd] border border-[#cbe2f5] text-sm text-[#11284d] focus:outline-none focus:border-[#0e79b8]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-[#11284d] mb-1">
                        Available Computers &amp; Space
                      </label>
                      <input
                        type="text"
                        value={form.computers}
                        onChange={handleChange('computers')}
                        placeholder="e.g., 15 PCs, 600 sq ft"
                        className="w-full px-3.5 py-2.5 rounded-xl bg-[#f3f8fd] border border-[#cbe2f5] text-sm text-[#11284d] focus:outline-none focus:border-[#0e79b8]"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#11284d] mb-1">
                      Notes or Background
                    </label>
                    <textarea
                      rows={5}
                      value={form.message}
                      onChange={handleChange('message')}
                      placeholder="Share teaching background or questions for our authorization desk..."
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#f3f8fd] border border-[#cbe2f5] text-sm text-[#11284d] focus:outline-none focus:border-[#0e79b8]"
                    />
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <span className="text-xs text-slate-500">
                    Territory verification &amp; charter details handled by Karamaha-Dhani HQ.
                  </span>
                  <button
                    type="submit"
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-brand-gradient text-white text-sm font-semibold shadow-sm hover:opacity-95 cursor-pointer shrink-0"
                  >
                    <span>Submit Franchise Application</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
