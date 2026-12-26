import { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { CheckCircle2, Printer, RefreshCw, ShieldCheck } from 'lucide-react';
import { COURSE_STREAM_PAGES, COURSES } from '../data/courses';
import { INSTITUTE_INFO } from '../data/institute';
import PageHeader from '../components/PageHeader';

const STATES = ['Uttar Pradesh', 'Bihar', 'Delhi', 'Madhya Pradesh', 'Uttarakhand', 'Other'];
const DISTRICTS = [
  'Maharajganj',
  'Gorakhpur',
  'Sant Kabir Nagar',
  'Kushinagar',
  'Siddharthnagar',
  'Deoria',
  'Basti',
  'Other District',
];
const BRANCHES = [
  `Main Campus — ${INSTITUTE_INFO.address}`,
  'Online Admissions & Counseling Desk',
];
const LEAD_SOURCES = [
  'Institute Website',
  'Social Media (YouTube / Instagram / Facebook)',
  'Friends & Alumni Reference',
  'Campus Banner / Prospectus',
  'Direct Campus Visit',
];

function generateSecurityCode() {
  return String(Math.floor(100000 + Math.random() * 900000));
}

export default function AdmissionPage() {
  const [searchParams] = useSearchParams();
  const initialCourseParam = searchParams.get('course');
  const preselectedCourse = COURSES.find((c) => c.id === initialCourseParam) || null;

  const [securityCode, setSecurityCode] = useState(() => generateSecurityCode());
  const [form, setForm] = useState({
    fullName: '',
    mobile: '',
    state: preselectedCourse ? 'Uttar Pradesh' : '',
    district: preselectedCourse ? 'Maharajganj' : '',
    branch: preselectedCourse ? BRANCHES[0] : '',
    courseType: preselectedCourse ? preselectedCourse.category : '',
    courseId: preselectedCourse ? preselectedCourse.id : '',
    leadSource: '',
    enteredCode: '',
  });
  const [errors, setErrors] = useState({});
  const [submittedEnquiry, setSubmittedEnquiry] = useState(null);

  const availableCourses = useMemo(() => {
    if (!form.courseType) return COURSES;
    return COURSES.filter((c) => c.category === form.courseType);
  }, [form.courseType]);

  const updateField = (field, value) => {
    setForm((prev) => {
      if (field === 'courseType') {
        const nextCourses = value ? COURSES.filter((c) => c.category === value) : COURSES;
        const keepCourse = nextCourses.some((c) => c.id === prev.courseId);
        return {
          ...prev,
          courseType: value,
          courseId: keepCourse ? prev.courseId : '',
        };
      }
      return { ...prev, [field]: value };
    });
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: '' }));
    }
  };

  const refreshCode = () => {
    setSecurityCode(generateSecurityCode());
    setForm((prev) => ({ ...prev, enteredCode: '' }));
  };

  const validate = () => {
    const next = {};
    if (!form.fullName.trim() || form.fullName.trim().length < 3) {
      next.fullName = 'Please enter your full name.';
    }
    if (!/^[6-9]\d{9}$/.test(form.mobile.replace(/\s+/g, ''))) {
      next.mobile = 'Enter a valid 10-digit mobile number.';
    }
    if (!form.state) next.state = 'Please select a state.';
    if (!form.district) next.district = 'Please select a district.';
    if (!form.branch) next.branch = 'Please select branch / center.';
    if (!form.courseType) next.courseType = 'Please select course type.';
    if (!form.courseId) next.courseId = 'Please select a course.';
    if (!form.leadSource) next.leadSource = 'Please select lead source.';
    if (form.enteredCode.trim() !== securityCode) {
      next.enteredCode = 'Security code does not match. Please try again.';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    const courseObj = COURSES.find((c) => c.id === form.courseId) || COURSES[0];
    setSubmittedEnquiry({
      refId: `SRL-ENQ-${Math.floor(1000 + Math.random() * 9000)}`,
      ...form,
      courseTitle: courseObj.title,
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const inputClass =
    'w-full px-3.5 py-2.5 rounded-lg border border-[#cbe2f5] bg-white text-sm text-[#11284d] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#149bd7]/25 focus:border-[#0e79b8]';

  return (
    <div>
      <PageHeader
        badge="Apply Now • Online Admission"
        title="Apply Now — Student Admission"
        subtitle="Apply online for ADCA, PGDCA, or NIELIT CCC practical computer courses."
        breadcrumb="Apply Now"
      />

      <section className="py-12 sm:py-16 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          {submittedEnquiry ? (
            <div className="max-w-3xl mx-auto rounded-2xl border-2 border-[#cbe2f5] bg-white shadow-md overflow-hidden animate-fade-up">
              <div className="bg-[#0e79b8] px-6 py-5 text-white flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <CheckCircle2 className="w-7 h-7 text-[#fde68a] shrink-0" />
                  <div>
                    <div className="text-xs font-semibold uppercase tracking-wider text-sky-100">
                      Enquiry Recorded Successfully
                    </div>
                    <h2 className="font-display text-xl font-bold">
                      Reference No: {submittedEnquiry.refId}
                    </h2>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-white text-[#11284d] text-xs font-bold cursor-pointer self-start"
                >
                  <Printer className="w-3.5 h-3.5 text-[#0e79b8]" />
                  <span>Print Slip</span>
                </button>
              </div>

              <div className="p-6 space-y-5 text-sm">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <span className="text-xs text-slate-500 block">Full Name</span>
                    <span className="font-bold text-[#11284d]">{submittedEnquiry.fullName}</span>
                  </div>
                  <div>
                    <span className="text-xs text-slate-500 block">Mobile Number</span>
                    <span className="font-semibold text-[#11284d]">{submittedEnquiry.mobile}</span>
                  </div>
                  <div>
                    <span className="text-xs text-slate-500 block">Location</span>
                    <span className="font-semibold text-[#11284d]">
                      {submittedEnquiry.district}, {submittedEnquiry.state}
                    </span>
                  </div>
                  <div>
                    <span className="text-xs text-slate-500 block">Center Name</span>
                    <span className="font-semibold text-[#11284d]">{submittedEnquiry.branch}</span>
                  </div>
                  <div className="sm:col-span-2">
                    <span className="text-xs text-slate-500 block">Course Selected</span>
                    <span className="font-bold text-[#0e79b8]">
                      {submittedEnquiry.courseTitle} ({submittedEnquiry.courseType})
                    </span>
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-[#f3f8fd] border border-[#cbe2f5] text-xs text-slate-600 flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-[#0e79b8] shrink-0" />
                  <span>
                    Our academic desk ({INSTITUTE_INFO.phone}) will contact you shortly for seat confirmation.
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    setSubmittedEnquiry(null);
                    refreshCode();
                  }}
                  className="px-5 py-2.5 rounded-lg bg-[#11284d] text-white text-xs font-semibold cursor-pointer hover:bg-[#0e79b8]"
                >
                  Submit Another Enquiry
                </button>
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              {/* Online Enquiry Heading */}
              <div className="space-y-2 border-b border-slate-200 pb-2">
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#11284d]">
                  Online Enquiry
                </h2>
                <div className="w-16 h-0.5 bg-[#0e79b8]" />
              </div>

              {/* Details Form Card */}
              <form
                onSubmit={handleSubmit}
                noValidate
                className="rounded-xl border border-[#cbe2f5] bg-white shadow-sm overflow-hidden"
              >
                <div className="bg-[#0e79b8] px-5 py-3.5 text-white font-display font-bold text-sm sm:text-base">
                  Details
                </div>

                <div className="p-5 sm:p-7 space-y-5">
                  {/* Row 1: Full Name, Mobile Number, State */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                    <div>
                      <label className="block text-xs sm:text-sm font-semibold text-[#11284d] mb-1.5">
                        Full Name : <span className="text-rose-500">*</span>
                      </label>
                      <input
                        type="text"
                        value={form.fullName}
                        onChange={(e) => updateField('fullName', e.target.value)}
                        placeholder="Enter Full Name"
                        className={inputClass}
                      />
                      {errors.fullName && <p className="text-xs text-rose-600 mt-1">{errors.fullName}</p>}
                    </div>

                    <div>
                      <label className="block text-xs sm:text-sm font-semibold text-[#11284d] mb-1.5">
                        Mobile Number : <span className="text-rose-500">*</span>
                      </label>
                      <input
                        type="tel"
                        value={form.mobile}
                        onChange={(e) => updateField('mobile', e.target.value)}
                        placeholder="Enter Mobile Number"
                        className={inputClass}
                      />
                      {errors.mobile && <p className="text-xs text-rose-600 mt-1">{errors.mobile}</p>}
                    </div>

                    <div>
                      <label className="block text-xs sm:text-sm font-semibold text-[#11284d] mb-1.5">
                        State : <span className="text-rose-500">*</span>
                      </label>
                      <select
                        value={form.state}
                        onChange={(e) => updateField('state', e.target.value)}
                        className={inputClass}
                      >
                        <option value="">Select</option>
                        {STATES.map((st) => (
                          <option key={st} value={st}>
                            {st}
                          </option>
                        ))}
                      </select>
                      {errors.state && <p className="text-xs text-rose-600 mt-1">{errors.state}</p>}
                    </div>
                  </div>

                  {/* Row 2: District (1/3) + Branch / Center Name (2/3) */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                    <div>
                      <label className="block text-xs sm:text-sm font-semibold text-[#11284d] mb-1.5">
                        District : <span className="text-rose-500">*</span>
                      </label>
                      <select
                        value={form.district}
                        onChange={(e) => updateField('district', e.target.value)}
                        className={inputClass}
                      >
                        <option value="">Select</option>
                        {DISTRICTS.map((dist) => (
                          <option key={dist} value={dist}>
                            {dist}
                          </option>
                        ))}
                      </select>
                      {errors.district && <p className="text-xs text-rose-600 mt-1">{errors.district}</p>}
                    </div>

                    <div className="md:col-span-2">
                      <label className="block text-xs sm:text-sm font-semibold text-[#11284d] mb-1.5">
                        Branch / Center Name : <span className="text-rose-500">*</span>
                      </label>
                      <select
                        value={form.branch}
                        onChange={(e) => updateField('branch', e.target.value)}
                        className={inputClass}
                      >
                        <option value="">Select</option>
                        {BRANCHES.map((b) => (
                          <option key={b} value={b}>
                            {b}
                          </option>
                        ))}
                      </select>
                      {errors.branch && <p className="text-xs text-rose-600 mt-1">{errors.branch}</p>}
                    </div>
                  </div>

                  {/* Row 3: Course Type (1/3) + Course (2/3) */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                    <div>
                      <label className="block text-xs sm:text-sm font-semibold text-[#11284d] mb-1.5">
                        Course Type : <span className="text-rose-500">*</span>
                      </label>
                      <select
                        value={form.courseType}
                        onChange={(e) => updateField('courseType', e.target.value)}
                        className={inputClass}
                      >
                        <option value="">Select</option>
                        {COURSE_STREAM_PAGES.map((s) => (
                          <option key={s.category} value={s.category}>
                            {s.category}
                          </option>
                        ))}
                      </select>
                      {errors.courseType && <p className="text-xs text-rose-600 mt-1">{errors.courseType}</p>}
                    </div>

                    <div className="md:col-span-2">
                      <label className="block text-xs sm:text-sm font-semibold text-[#11284d] mb-1.5">
                        Course : <span className="text-rose-500">*</span>
                      </label>
                      <select
                        value={form.courseId}
                        onChange={(e) => updateField('courseId', e.target.value)}
                        className={inputClass}
                      >
                        <option value="">Select</option>
                        {availableCourses.map((c) => (
                          <option key={c.id} value={c.id}>
                            {c.title} ({c.duration})
                          </option>
                        ))}
                      </select>
                      {errors.courseId && <p className="text-xs text-rose-600 mt-1">{errors.courseId}</p>}
                    </div>
                  </div>

                  {/* Row 4: Lead Source, Security Code, Enter Sec. Code */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                    <div>
                      <label className="block text-xs sm:text-sm font-semibold text-[#11284d] mb-1.5">
                        Lead Source <span className="text-rose-500">*</span>
                      </label>
                      <select
                        value={form.leadSource}
                        onChange={(e) => updateField('leadSource', e.target.value)}
                        className={inputClass}
                      >
                        <option value="">Select</option>
                        {LEAD_SOURCES.map((src) => (
                          <option key={src} value={src}>
                            {src}
                          </option>
                        ))}
                      </select>
                      {errors.leadSource && <p className="text-xs text-rose-600 mt-1">{errors.leadSource}</p>}
                    </div>

                    <div>
                      <label className="block text-xs sm:text-sm font-semibold text-[#11284d] mb-1.5">
                        Security Code
                      </label>
                      <div className="flex items-center justify-between px-3.5 py-2.5 rounded-lg bg-slate-100 border border-slate-200 font-mono text-sm font-bold tracking-widest text-[#11284d]">
                        <span>{securityCode}</span>
                        <button
                          type="button"
                          onClick={refreshCode}
                          aria-label="Refresh security code"
                          className="text-[#0e79b8] hover:text-[#11284d] cursor-pointer"
                        >
                          <RefreshCw className="w-4 h-4" />
                        </button>
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs sm:text-sm font-semibold text-[#11284d] mb-1.5">
                        Enter Sec. Code <span className="text-rose-500">*</span>
                      </label>
                      <input
                        type="text"
                        maxLength={6}
                        value={form.enteredCode}
                        onChange={(e) => updateField('enteredCode', e.target.value)}
                        placeholder="Enter Security Code"
                        className={inputClass}
                      />
                      {errors.enteredCode && (
                        <p className="text-xs text-rose-600 mt-1">{errors.enteredCode}</p>
                      )}
                    </div>
                  </div>
                </div>

                {/* Submit Bar */}
                <div className="bg-[#f3f8fd] border-t border-[#cbe2f5] px-5 py-5 text-center">
                  <button
                    type="submit"
                    className="px-9 py-2.5 rounded-lg bg-emerald-700 hover:bg-emerald-800 text-white text-sm font-semibold shadow-xs transition-colors cursor-pointer"
                  >
                    Submit
                  </button>
                </div>
              </form>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
