import { useState } from 'react';
import {
  CheckCircle2,
  Clock,
  Mail,
  MapPin,
  Navigation,
  Phone,
  Send,
} from 'lucide-react';
import PageHeader from '../components/PageHeader';
import Reveal from '../components/Reveal';
import { INSTITUTE_INFO } from '../data/institute';

const INITIAL_CONTACT = {
  name: '',
  phone: '',
  email: '',
  subject: 'New Course Enquiry',
  message: '',
};

export default function ContactPage() {
  const [form, setForm] = useState(INITIAL_CONTACT);
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    const nextErrors = {};
    if (!form.name.trim()) nextErrors.name = 'Please enter your name.';
    if (!/^[6-9]\d{9}$/.test(form.phone.replace(/\s+/g, ''))) {
      nextErrors.phone = 'Enter a valid 10-digit mobile number.';
    }
    if (!form.message.trim()) nextErrors.message = 'Please enter your enquiry message.';
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;
    setSent(true);
  };

  return (
    <div>
      <PageHeader
        badge="Get In Touch"
        title="Contact & Campus Counseling Desk"
        subtitle="Visit our Karamaha-Dhani campus, call our helpline, or send an online enquiry below."
        breadcrumb="Contact Us"
      />

      <section className="relative py-12 sm:py-16 overflow-hidden bg-gradient-to-br from-[#11284d]/18 via-[#f3f8fd] to-[#0e79b8]/18">
        {/* Dark Navy/Cerulean Corner Accents with Light Center */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-28 -left-28 w-80 h-80 rounded-full bg-[#11284d]/22 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -right-24 w-80 h-80 rounded-full bg-[#0e79b8]/20 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-28 -left-24 w-80 h-80 rounded-full bg-[#0e79b8]/20 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-28 -right-28 w-96 h-96 rounded-full bg-[#11284d]/22 blur-3xl"
        />

        <div className="relative z-10  px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5 items-stretch">
            <Reveal delay={0} className="h-full min-w-0">
              <div className="group relative overflow-hidden h-full p-3.5 sm:p-6 rounded-2xl bg-white/95 border border-[#cbe2f5] shadow-xs hover:-translate-y-1.5 hover:shadow-xl hover:shadow-[#11284d]/10 hover:border-[#0e79b8] transition-all duration-300 space-y-1.5 sm:space-y-2">
                <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-[#e6f2fb] text-[#0e79b8] border border-[#cbe2f5] flex items-center justify-center group-hover:bg-[#d6ecfc] group-hover:text-[#11284d] group-hover:border-[#149bd7] group-hover:scale-110 transition-all duration-300">
                  <Phone className="w-4 h-4 sm:w-5 sm:h-5" />
                </div>
                <h2 className="font-display font-bold text-[#11284d] text-sm sm:text-base">Call Us</h2>
                <div className="space-y-1 text-[11px] sm:text-sm font-semibold text-[#0e79b8]">
                  {INSTITUTE_INFO.phones.map((num) => (
                    <a
                      key={num}
                      href={`tel:${num.replace(/\s+/g, '')}`}
                      className="block hover:text-[#11284d] transition-colors"
                    >
                      {num}
                    </a>
                  ))}
                </div>
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-1 bg-gradient-to-r from-[#11284d] via-[#0e79b8] to-[#149bd7] scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-300"
                />
              </div>
            </Reveal>

            <Reveal delay={90} className="h-full min-w-0">
              <div className="group relative overflow-hidden h-full p-3.5 sm:p-6 rounded-2xl bg-white/95 border border-[#cbe2f5] shadow-xs hover:-translate-y-1.5 hover:shadow-xl hover:shadow-[#11284d]/10 hover:border-[#0e79b8] transition-all duration-300 space-y-1.5 sm:space-y-2">
                <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-[#e6f2fb] text-[#0e79b8] border border-[#cbe2f5] flex items-center justify-center group-hover:bg-[#d6ecfc] group-hover:text-[#11284d] group-hover:border-[#149bd7] group-hover:scale-110 transition-all duration-300">
                  <Mail className="w-4 h-4 sm:w-5 sm:h-5" />
                </div>
                <h2 className="font-display font-bold text-[#11284d] text-sm sm:text-base">Email Us</h2>
                <div className="space-y-1 text-[11px] sm:text-sm font-semibold text-[#0e79b8] break-all">
                  <a href={`mailto:${INSTITUTE_INFO.email}`} className="block hover:text-[#11284d] transition-colors">
                    {INSTITUTE_INFO.email}
                  </a>
                  <a href={`mailto:${INSTITUTE_INFO.supportEmail}`} className="block hover:text-[#11284d] transition-colors">
                    {INSTITUTE_INFO.supportEmail}
                  </a>
                </div>
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-1 bg-gradient-to-r from-[#11284d] via-[#0e79b8] to-[#149bd7] scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-300"
                />
              </div>
            </Reveal>

            <Reveal delay={180} className="h-full min-w-0">
              <div className="group relative overflow-hidden h-full p-3.5 sm:p-6 rounded-2xl bg-white/95 border border-[#cbe2f5] shadow-xs hover:-translate-y-1.5 hover:shadow-xl hover:shadow-[#11284d]/10 hover:border-[#0e79b8] transition-all duration-300 space-y-1.5 sm:space-y-2">
                <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-[#e6f2fb] text-[#0e79b8] border border-[#cbe2f5] flex items-center justify-center group-hover:bg-[#d6ecfc] group-hover:text-[#11284d] group-hover:border-[#149bd7] group-hover:scale-110 transition-all duration-300">
                  <Clock className="w-4 h-4 sm:w-5 sm:h-5" />
                </div>
                <h2 className="font-display font-bold text-[#11284d] text-sm sm:text-base leading-snug">
                  Visiting &amp; Lab Hours
                </h2>
                <p className="text-[11px] sm:text-sm font-semibold text-[#0e79b8]">{INSTITUTE_INFO.timings}</p>
                <p className="text-[10px] sm:text-xs text-slate-600">Sunday: Special CBT Exams Only</p>
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-1 bg-gradient-to-r from-[#11284d] via-[#0e79b8] to-[#149bd7] scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-300"
                />
              </div>
            </Reveal>

            <Reveal delay={270} className="h-full min-w-0">
              <div className="group relative overflow-hidden h-full p-3.5 sm:p-6 rounded-2xl bg-white/95 border border-[#cbe2f5] shadow-xs hover:-translate-y-1.5 hover:shadow-xl hover:shadow-[#11284d]/10 hover:border-[#0e79b8] transition-all duration-300 space-y-1.5 sm:space-y-2">
                <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-[#e6f2fb] text-[#0e79b8] border border-[#cbe2f5] flex items-center justify-center group-hover:bg-[#d6ecfc] group-hover:text-[#11284d] group-hover:border-[#149bd7] group-hover:scale-110 transition-all duration-300">
                  <MapPin className="w-4 h-4 sm:w-5 sm:h-5" />
                </div>
                <h2 className="font-display font-bold text-[#11284d] text-sm sm:text-base">Office Address</h2>
                <p className="text-[11px] sm:text-sm font-semibold text-[#0e79b8] break-words leading-snug">
                  KARAMAHA-DHANI, MAHARAJAGANJ
                </p>
                <p className="text-[10px] sm:text-xs text-slate-600">Uttar Pradesh - 273161</p>
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-1 bg-gradient-to-r from-[#11284d] via-[#0e79b8] to-[#149bd7] scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-300"
                />
              </div>
            </Reveal>
          </div>

          <div className="grid lg:grid-cols-12 gap-8 items-stretch">
            <div className="lg:col-span-7 h-full relative overflow-hidden bg-gradient-to-br from-[#dceaf7] via-white to-[#dceaf7] rounded-3xl border border-[#cbe2f5] shadow-sm p-6 sm:p-8 flex flex-col">
              {/* Subtle Corner Depth inside Enquiry Card */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-20 -left-20 w-52 h-52 rounded-full bg-[#11284d]/12 blur-2xl"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-20 -right-20 w-52 h-52 rounded-full bg-[#0e79b8]/12 blur-2xl"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-20 -left-20 w-52 h-52 rounded-full bg-[#0e79b8]/12 blur-2xl"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-20 -right-20 w-52 h-52 rounded-full bg-[#11284d]/12 blur-2xl"
              />

              <div className="relative z-10 flex-1 flex flex-col">
                {sent ? (
                  <div className="py-10 text-center space-y-4 animate-fade-up">
                    <div className="w-14 h-14 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center mx-auto">
                      <CheckCircle2 className="w-8 h-8" />
                    </div>
                    <h3 className="font-display text-2xl font-bold text-[#11284d]">
                      Thank You, {form.name}!
                    </h3>
                    <p className="text-sm text-slate-600 max-w-md mx-auto">
                      Your enquiry regarding <strong>{form.subject}</strong> has been received. Our
                      academic counselor will reach out to <strong>{form.phone}</strong> shortly.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setForm(INITIAL_CONTACT);
                        setSent(false);
                      }}
                      className="px-5 py-2.5 rounded-xl bg-[#11284d] text-white text-xs font-bold hover:bg-[#0e79b8] cursor-pointer"
                    >
                      Send Another Enquiry
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate className="flex-1 flex flex-col justify-between space-y-5">
                    <div>
                      <h2 className="font-display text-2xl font-bold text-[#11284d]">
                        Send an Online Enquiry
                      </h2>
                      <p className="text-sm text-slate-600 mt-1">
                        Have questions about courses, syllabus, or batch availability? Write to us.
                      </p>
                    </div>

                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-semibold text-[#11284d] mb-1.5">
                          Your Name *
                        </label>
                        <input
                          type="text"
                          value={form.name}
                          onChange={(e) => setForm({ ...form, name: e.target.value })}
                          placeholder="Full name"
                          className="w-full px-4 py-2.5 rounded-xl border border-[#cbe2f5] bg-white text-sm focus:outline-none focus:ring-2 focus:ring-[#149bd7]/25 focus:border-[#0e79b8]"
                        />
                        {errors.name && <p className="mt-1 text-xs text-red-600">{errors.name}</p>}
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-[#11284d] mb-1.5">
                          Mobile Number *
                        </label>
                        <input
                          type="tel"
                          value={form.phone}
                          onChange={(e) => setForm({ ...form, phone: e.target.value })}
                          placeholder="10-digit mobile"
                          className="w-full px-4 py-2.5 rounded-xl border border-[#cbe2f5] bg-white text-sm focus:outline-none focus:ring-2 focus:ring-[#149bd7]/25 focus:border-[#0e79b8]"
                        />
                        {errors.phone && <p className="mt-1 text-xs text-red-600">{errors.phone}</p>}
                      </div>
                    </div>

                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-semibold text-[#11284d] mb-1.5">
                          Email (Optional)
                        </label>
                        <input
                          type="email"
                          value={form.email}
                          onChange={(e) => setForm({ ...form, email: e.target.value })}
                          placeholder="you@example.com"
                          className="w-full px-4 py-2.5 rounded-xl border border-[#cbe2f5] bg-white text-sm focus:outline-none focus:ring-2 focus:ring-[#149bd7]/25 focus:border-[#0e79b8]"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-[#11284d] mb-1.5">
                          Enquiry Subject
                        </label>
                        <select
                          value={form.subject}
                          onChange={(e) => setForm({ ...form, subject: e.target.value })}
                          className="w-full px-4 py-2.5 rounded-xl border border-[#cbe2f5] text-sm bg-white focus:outline-none focus:ring-2 focus:ring-[#149bd7]/25 focus:border-[#0e79b8]"
                        >
                          <option>New Course Enquiry</option>
                          <option>Book a Free Demo Lab Class</option>
                          <option>Admission &amp; Batch Query</option>
                          <option>Certificate Verification Help</option>
                          <option>Placement & Employer Tie-Up</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-[#11284d] mb-1.5">
                        Message *
                      </label>
                      <textarea
                        rows={4}
                        value={form.message}
                        onChange={(e) => setForm({ ...form, message: e.target.value })}
                        placeholder="Tell us which course or batch timing you are interested in..."
                        className="w-full px-4 py-2.5 rounded-xl border border-[#cbe2f5] bg-white text-sm focus:outline-none focus:ring-2 focus:ring-[#149bd7]/25 focus:border-[#0e79b8]"
                      />
                      {errors.message && <p className="mt-1 text-xs text-red-600">{errors.message}</p>}
                    </div>

                    <button
                      type="submit"
                      className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-brand-gradient hover:opacity-95 text-white text-sm font-bold shadow-sm transition-all cursor-pointer"
                    >
                      <Send className="w-4 h-4 text-white" />
                      <span>Send Message</span>
                    </button>
                  </form>
                )}
              </div>
            </div>

            <div className="lg:col-span-5 h-full rounded-3xl bg-[#11284d] text-white overflow-hidden shadow-lg flex flex-col">
              <div className="relative h-56 shrink-0 overflow-hidden">
                <img
                  src="/images/hero-lab.jpg"
                  alt="SRL Computer Institute Campus Wing"
                  className="w-full h-full object-cover opacity-85"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#11284d] via-[#11284d]/30 to-transparent" />
                <div className="absolute bottom-4 left-6 right-6">
                  <span className="px-2.5 py-1 rounded-lg bg-brand-gradient text-xs font-bold">
                    Main Campus
                  </span>
                  <h3 className="font-display text-xl font-bold mt-2">
                    Visit Karamaha-Dhani Campus
                  </h3>
                </div>
              </div>

              <div className="p-4 sm:p-6 flex-1 flex flex-col justify-between gap-5">
                <p className="text-sm text-slate-200/90 leading-relaxed">
                  Located at Karamaha-Dhani, Maharajaganj, UP - 273161 — easily accessible for
                  students across Maharajaganj and nearby areas.
                </p>

                <div className="space-y-3 text-xs sm:text-sm bg-white/5 border border-[#b29556]/30 rounded-2xl p-2">
                  <div className="flex justify-between">
                    <span className="text-sky-200">Director</span>
                    <span className="font-semibold">Mr. Parmod Yadav</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sky-200">Office PIN</span>
                    <span className="font-semibold">UP - 273161</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sky-200">Admissions Email</span>
                    <span className="font-semibold">admission@srlmic.com</span>
                  </div>
                </div>

                <a
                  href="https://maps.google.com/?q=Karamaha+Dhani+Maharajganj+UP+273161"
                  target="_blank"
                  rel="noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 py-3 rounded-xl bg-white text-[#11284d] hover:bg-[#f3f8fd] text-sm font-bold transition-colors"
                >
                  <Navigation className="w-4 h-4 text-[#0e79b8]" />
                  <span>Open Directions in Google Maps</span>
                </a>
              </div>
            </div>
          </div>

          {/* Interactive Campus Location Map */}
          <div className="rounded-3xl border border-[#cbe2f5] bg-[#f3f8fd] overflow-hidden shadow-sm">
            <div className="px-6 py-5 border-b border-[#cbe2f5] flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white">
              <div>
                <h2 className="font-display text-xl font-bold text-[#11284d]">
                  Campus Location Map
                </h2>
                <p className="text-xs sm:text-sm text-slate-600 mt-0.5">
                  Karamaha-Dhani, Maharajaganj, Uttar Pradesh - 273161
                </p>
              </div>
              <a
                href="https://maps.google.com/?q=Karamaha+Dhani+Maharajganj+UP+273161"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#11284d] hover:bg-[#0e79b8] text-white text-xs font-bold transition-colors shrink-0"
              >
                <Navigation className="w-3.5 h-3.5 text-[#c8a762]" />
                <span>Get Directions</span>
              </a>
            </div>
            <div className="w-full h-[340px] sm:h-[420px] bg-[#e6f2fb]">
              <iframe
                title="SRL Computer Institute Location Map — Karamaha-Dhani, Maharajaganj"
                src="https://maps.google.com/maps?q=Karamaha%20Dhani%20Maharajganj%20Uttar%20Pradesh%20273161&t=&z=13&ie=UTF8&iwloc=&output=embed"
                className="w-full h-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
