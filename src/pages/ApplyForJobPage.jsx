import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Briefcase, CheckCircle2, Mail, MapPin, Phone } from 'lucide-react';
import PageHeader from '../components/PageHeader';
import { INSTITUTE_INFO } from '../data/institute';

const OPEN_ROLES = [
  {
    title: 'Computer Faculty (ADCA / PGDCA / Python)',
    type: 'Full-Time • Campus Wing',
    requirement: 'BCA / MCA / PGDCA / NIELIT "O" or "A" Level with strong lab teaching skills.',
  },
  {
    title: 'Tally Prime & GST Accounting Trainer',
    type: 'Full-Time • Accounts Lab',
    requirement: 'B.Com / M.Com with hands-on Tally Prime, GST filing, and Marg ERP experience.',
  },
  {
    title: 'CBT Lab Coordinator & Office Executive',
    type: 'Full-Time • Admin & CBT Wing',
    requirement: 'ADCA / Graduate with bilingual typing proficiency and student coordination skills.',
  },
];

export default function ApplyForJobPage() {
  const [form, setForm] = useState({
    fullName: '',
    phone: '',
    email: '',
    role: OPEN_ROLES[0].title,
    qualification: '',
    experience: '',
    city: '',
    notes: '',
  });
  const [submittedCode, setSubmittedCode] = useState('');

  const updateField = (key) => (e) => {
    setForm((prev) => ({ ...prev, [key]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const refNo = Math.floor(1000 + Math.random() * 9000);
    setSubmittedCode(`SRL-JOB-${refNo}`);
  };

  return (
    <div>
      <PageHeader
        badge="Careers & Placements"
        title="Apply for Job"
        subtitle="Explore faculty, lab trainer, and administrative career openings at SRL Campus."
        breadcrumb="Apply for Job"
      />

      <section className="py-10 sm:py-14 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-8 items-stretch">
          {/* Open Institute Roles & Contact */}
          <div className="lg:col-span-5 h-full flex flex-col justify-between gap-5">
            <div className="rounded-3xl bg-[#f3f8fd] border border-[#cbe2f5] p-6 space-y-4">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white border border-[#cbe2f5] text-[#0e79b8] text-[11px] font-bold uppercase tracking-wider">
                Current Openings
              </span>
              <h2 className="font-display font-bold text-xl text-[#11284d]">
                Work With Our Academic Team
              </h2>
              <div className="space-y-3">
                {OPEN_ROLES.map((job) => (
                  <div
                    key={job.title}
                    className="p-4 rounded-2xl bg-white border border-[#cbe2f5] space-y-1"
                  >
                    <div className="text-[11px] font-bold uppercase tracking-wider text-[#0e79b8]">
                      {job.type}
                    </div>
                    <h3 className="font-display font-bold text-sm text-[#11284d]">{job.title}</h3>
                    <p className="text-xs text-slate-600 leading-relaxed">{job.requirement}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-3xl bg-[#11284d] text-white p-6 space-y-3 text-xs sm:text-sm">
              <h3 className="font-display font-bold text-base flex items-center gap-2">
                <Briefcase className="w-5 h-5 text-[#c8a762]" />
                <span>HR &amp; Placement Desk</span>
              </h3>
              <p className="text-slate-300 flex items-center gap-2">
                <Phone className="w-4 h-4 text-[#c8a762] shrink-0" />
                <span>{INSTITUTE_INFO.phone}</span>
              </p>
              <p className="text-slate-300 flex items-center gap-2">
                <Mail className="w-4 h-4 text-[#149bd7] shrink-0" />
                <span>{INSTITUTE_INFO.email}</span>
              </p>
              <p className="text-slate-300 flex items-start gap-2">
                <MapPin className="w-4 h-4 text-[#c8a762] shrink-0 mt-0.5" />
                <span>{INSTITUTE_INFO.address}</span>
              </p>
              <div className="pt-2">
                <Link
                  to="/faculty"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-sky-200 hover:text-white"
                >
                  <span>Meet Current Faculty</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </div>

          {/* Job Application Form */}
          <div className="lg:col-span-7 h-full bg-white rounded-3xl border border-[#cbe2f5] shadow-sm p-6 sm:p-8 flex flex-col">
            {submittedCode ? (
              <div className="flex-1 flex flex-col items-center justify-center text-center py-10 space-y-4">
                <div className="w-14 h-14 mx-auto rounded-full bg-[#e6f2fb] text-[#0e79b8] flex items-center justify-center">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h3 className="font-display font-bold text-2xl text-[#11284d]">
                  Application Submitted
                </h3>
                <p className="text-sm text-slate-600 max-w-md mx-auto">
                  Thank you, <strong>{form.fullName}</strong>. Application ID:{' '}
                  <span className="font-mono font-bold text-[#0e79b8]">{submittedCode}</span> for{' '}
                  <strong>{form.role}</strong>. We will contact you at <strong>{form.phone}</strong>.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmittedCode('')}
                  className="px-5 py-2.5 rounded-xl bg-[#11284d] text-white text-xs sm:text-sm font-semibold cursor-pointer hover:bg-[#0e79b8]"
                >
                  Submit Another Application
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex-1 flex flex-col justify-between gap-5">
                <div className="space-y-4">
                  <div className="space-y-1 pb-2 border-b border-slate-100">
                    <h3 className="font-display font-bold text-xl text-[#11284d]">
                      Online Job Application Form
                    </h3>
                    <p className="text-xs text-slate-500">
                      Apply for teaching, lab coordination, or administrative roles at SRL Institute.
                    </p>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-[#11284d] mb-1">
                        Candidate Full Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={form.fullName}
                        onChange={updateField('fullName')}
                        placeholder="Full name"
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
                        onChange={updateField('phone')}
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
                        onChange={updateField('email')}
                        placeholder="candidate@domain.com"
                        className="w-full px-3.5 py-2.5 rounded-xl bg-[#f3f8fd] border border-[#cbe2f5] text-sm text-[#11284d] focus:outline-none focus:border-[#0e79b8]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-[#11284d] mb-1">
                        Applied Position *
                      </label>
                      <select
                        value={form.role}
                        onChange={updateField('role')}
                        className="w-full px-3.5 py-2.5 rounded-xl bg-[#f3f8fd] border border-[#cbe2f5] text-sm text-[#11284d] focus:outline-none focus:border-[#0e79b8]"
                      >
                        {OPEN_ROLES.map((r) => (
                          <option key={r.title} value={r.title}>
                            {r.title}
                          </option>
                        ))}
                        <option value="Placement Cell / Graduate Referral">
                          Placement Cell / Graduate Referral
                        </option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-[#11284d] mb-1">
                        Highest Qualification *
                      </label>
                      <input
                        type="text"
                        required
                        value={form.qualification}
                        onChange={updateField('qualification')}
                        placeholder="e.g., BCA, MCA, PGDCA"
                        className="w-full px-3.5 py-2.5 rounded-xl bg-[#f3f8fd] border border-[#cbe2f5] text-sm text-[#11284d] focus:outline-none focus:border-[#0e79b8]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-[#11284d] mb-1">
                        Experience &amp; Location
                      </label>
                      <input
                        type="text"
                        value={form.experience}
                        onChange={updateField('experience')}
                        placeholder="e.g., 2 Years Teaching, Maharajaganj"
                        className="w-full px-3.5 py-2.5 rounded-xl bg-[#f3f8fd] border border-[#cbe2f5] text-sm text-[#11284d] focus:outline-none focus:border-[#0e79b8]"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#11284d] mb-1">
                      Key Skills &amp; Teaching Summary
                    </label>
                    <textarea
                      rows={5}
                      value={form.notes}
                      onChange={updateField('notes')}
                      placeholder="Mention computer skills (Tally, Python, Web, MS Office, LibreOffice)..."
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#f3f8fd] border border-[#cbe2f5] text-sm text-[#11284d] focus:outline-none focus:border-[#0e79b8]"
                    />
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <span className="text-xs text-slate-500">
                    Shortlisted applicants are invited for an on-campus lab demo at Karamaha-Dhani.
                  </span>
                  <button
                    type="submit"
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-brand-gradient text-white text-sm font-semibold shadow-sm hover:opacity-95 cursor-pointer shrink-0"
                  >
                    <span>Submit Job Application</span>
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
