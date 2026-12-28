import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ClipboardEdit,
  Eye,
  EyeOff,
  FileCheck2,
  KeyRound,
  Laptop,
  Lock,
  LogIn,
  LogOut,
  Phone,
  ShieldCheck,
  UserCheck,
  UserPlus,
} from 'lucide-react';
import PageHeader from '../components/PageHeader';
import {
  DEMO_STUDENT_PROFILE,
  INSTITUTE_INFO,
  VERIFIABLE_REGISTRATIONS,
} from '../data/institute';

const PORTAL_STORAGE_KEY = 'srl_student_credentials_v1';

const PORTAL_BENEFITS = [
  'View batch timings, lab workstation wing & attendance record',
  'Track internal module marks and practical lab progress',
  'Direct shortcut to Admit Card, Exam Enrollment & CBT Mock Lab',
  'Generate or reset your Student Portal password anytime',
];

function readStoredCredentials() {
  try {
    const raw = window.localStorage.getItem(PORTAL_STORAGE_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

function saveStoredCredential(regNo, record) {
  try {
    const current = readStoredCredentials();
    current[regNo] = record;
    window.localStorage.setItem(PORTAL_STORAGE_KEY, JSON.stringify(current));
  } catch {
    // Storage unavailable in restricted browser mode; keep in-memory state only
  }
}

export default function StudentLoginPage() {
  const [authMode, setAuthMode] = useState('login'); // 'login' | 'generate'
  const [regInput, setRegInput] = useState('');
  const [passInput, setPassInput] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loginError, setLoginError] = useState('');
  const [loggedInStudent, setLoggedInStudent] = useState(null);

  // Generate / Activate Student Portal Login form state
  const [genForm, setGenForm] = useState({
    regNo: '',
    dob: '',
    newPassword: '',
    confirmPassword: '',
  });
  const [genError, setGenError] = useState('');
  const [generatedSuccess, setGeneratedSuccess] = useState(null);

  const buildStudentProfile = (cleanReg, customStudent = null) => {
    const matchedReg = VERIFIABLE_REGISTRATIONS.find(
      (item) => item.regNo.toUpperCase() === cleanReg
    );

    if (matchedReg) {
      return {
        ...DEMO_STUDENT_PROFILE,
        regNo: matchedReg.regNo,
        name: matchedReg.studentName,
        course: matchedReg.course,
        batch: matchedReg.batch,
        status: matchedReg.status,
      };
    }

    return {
      ...DEMO_STUDENT_PROFILE,
      regNo: cleanReg,
      name: customStudent?.studentName || 'SRL Enrolled Student',
      course: customStudent?.course || DEMO_STUDENT_PROFILE.course,
      batch: DEMO_STUDENT_PROFILE.batch,
      status: 'Active Portal Account',
    };
  };

  const handleLogin = (e) => {
    e.preventDefault();
    const cleanReg = regInput.trim().toUpperCase();
    const cleanPass = passInput.trim();

    if (!cleanReg || !cleanPass) {
      setLoginError('Please enter your Enrollment ID and Portal Password (or click Demo Login).');
      return;
    }

    const stored = readStoredCredentials();
    const savedAccount = stored[cleanReg];
    if (savedAccount && savedAccount.password && cleanPass !== savedAccount.password) {
      setLoginError('Incorrect Portal Password for this Enrollment ID. Please try again or reset below.');
      return;
    }

    setLoginError('');
    setLoggedInStudent(buildStudentProfile(cleanReg, savedAccount));
  };

  const handleDemoLogin = (presetReg = DEMO_STUDENT_PROFILE.regNo) => {
    setAuthMode('login');
    setRegInput(presetReg);
    setPassInput('srl@portal');
    setLoginError('');
    setLoggedInStudent(buildStudentProfile(presetReg.toUpperCase()));
  };

  const fillCredentialInputs = (presetReg) => {
    if (authMode === 'generate') {
      setGenForm((prev) => ({ ...prev, regNo: presetReg, dob: prev.dob || '15/08/2004' }));
      setGenError('');
      return;
    }
    setRegInput(presetReg);
    setPassInput('srl@portal');
    setLoginError('');
  };

  const handleGenerateLogin = (e) => {
    e.preventDefault();
    const cleanReg = genForm.regNo.trim().toUpperCase();
    const cleanDob = genForm.dob.trim();

    if (!cleanReg) {
      setGenError('Please enter your Institute Registration / Roll Number.');
      return;
    }
    if (!/^\d{2}\/\d{2}\/\d{4}$/.test(cleanDob)) {
      setGenError('Please enter Date of Birth in dd/MM/yyyy format.');
      return;
    }
    if (genForm.newPassword.length < 6) {
      setGenError('Please set a Portal Password of at least 6 characters.');
      return;
    }
    if (genForm.newPassword !== genForm.confirmPassword) {
      setGenError('Password and Confirm Password do not match.');
      return;
    }

    const verifiedStudent = VERIFIABLE_REGISTRATIONS.find(
      (item) => item.regNo.toUpperCase() === cleanReg
    );

    const accountRecord = {
      regNo: cleanReg,
      dob: cleanDob,
      password: genForm.newPassword,
      studentName: verifiedStudent ? verifiedStudent.studentName : `Student (${cleanReg})`,
      course: verifiedStudent ? verifiedStudent.course : DEMO_STUDENT_PROFILE.course,
    };

    saveStoredCredential(cleanReg, accountRecord);
    setGenError('');
    setGeneratedSuccess(accountRecord);
    setRegInput(cleanReg);
    setPassInput(genForm.newPassword);
  };

  return (
    <div>
      <PageHeader
        badge="Student Portal"
        title="Student Portal Login"
        subtitle="Sign in with your SRL Enrollment ID or generate your student login credentials."
        breadcrumb="Student Login"
      />

      <section className="py-12 sm:py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          {loggedInStudent ? (
            /* AUTHENTICATED STUDENT PORTAL DASHBOARD */
            <div className="space-y-6 animate-fade-up">
              <div className="rounded-3xl bg-gradient-to-r from-[#11284d] via-[#0e79b8] to-[#149bd7] text-white p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-lg">
                <div className="flex items-center gap-4">
                  <div className="bg-white rounded-xl px-2.5 py-1.5 shrink-0 hidden sm:block shadow-sm">
                    <img
                      src="/images/srl-emblem.png"
                      alt="SRL Emblem"
                      className="h-9 w-auto object-contain"
                    />
                  </div>
                  <div>
                    <div className="text-xs font-mono text-sky-100 uppercase tracking-wider">
                      Enrollment ID: {loggedInStudent.regNo}
                    </div>
                    <h2 className="font-display text-2xl font-bold mt-1">
                      Welcome, {loggedInStudent.name}
                    </h2>
                    <p className="text-sm text-sky-50 mt-1">
                      {loggedInStudent.course} • {loggedInStudent.batch}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setLoggedInStudent(null)}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/15 hover:bg-white/25 text-white text-xs font-semibold border border-white/20 cursor-pointer self-start"
                >
                  <LogOut className="w-4 h-4" />
                  <span>Sign Out</span>
                </button>
              </div>

              <div className="grid sm:grid-cols-3 gap-5">
                <div className="p-5 rounded-2xl bg-[#f3f8fd] border border-[#cbe2f5]">
                  <div className="text-xs text-slate-500">Lab Attendance</div>
                  <div className="font-display text-2xl font-extrabold text-[#11284d] mt-1">
                    {loggedInStudent.attendance}
                  </div>
                  <div className="text-xs text-emerald-700 font-semibold mt-1">
                    Eligible for Final Exam
                  </div>
                </div>
                <div className="p-5 rounded-2xl bg-[#f3f8fd] border border-[#cbe2f5]">
                  <div className="text-xs text-slate-500">Allotted Lab</div>
                  <div className="font-display text-lg font-bold text-[#11284d] mt-1">
                    {loggedInStudent.labWing}
                  </div>
                  <div className="text-xs text-[#0e79b8] font-medium mt-1">
                    {loggedInStudent.semester}
                  </div>
                </div>
                <div className="p-5 rounded-2xl bg-[#f3f8fd] border border-[#cbe2f5]">
                  <div className="text-xs text-slate-500">Faculty Mentor</div>
                  <div className="font-display text-lg font-bold text-[#11284d] mt-1">
                    {loggedInStudent.mentor}
                  </div>
                  <div className="text-xs text-slate-600 mt-1">Lab Doubt Slot: 12:00 PM</div>
                </div>
              </div>

              {/* Quick Portal Actions */}
              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {[
                  {
                    title: 'Download Admit Card',
                    to: '/student-zone/admit-card',
                    icon: FileCheck2,
                  },
                  {
                    title: 'Exam Enroll Form',
                    to: '/student-zone/exam-enroll',
                    icon: ClipboardEdit,
                  },
                  {
                    title: 'Online CBT Practice',
                    to: '/student-zone/online-exam',
                    icon: Laptop,
                  },
                  {
                    title: 'Verify Certificate',
                    to: '/student-zone/verify-certificate',
                    icon: ShieldCheck,
                  },
                ].map((action) => {
                  const Icon = action.icon;
                  return (
                    <Link
                      key={action.to}
                      to={action.to}
                      className="flex items-center justify-between gap-3 p-4 rounded-2xl bg-white border border-[#cbe2f5] hover:border-[#0e79b8] hover:bg-[#f3f8fd] transition-colors group"
                    >
                      <span className="inline-flex items-center gap-2.5 text-sm font-semibold text-[#11284d]">
                        <Icon className="w-4 h-4 text-[#0e79b8]" />
                        <span>{action.title}</span>
                      </span>
                      <ArrowRight className="w-4 h-4 text-[#0e79b8] group-hover:translate-x-0.5 transition-transform" />
                    </Link>
                  );
                })}
              </div>

              <div className="rounded-3xl bg-white border border-[#cbe2f5] overflow-hidden shadow-xs">
                <div className="p-5 sm:p-6 border-b border-[#cbe2f5] flex items-center justify-between">
                  <h3 className="font-display font-bold text-[#11284d] text-lg flex items-center gap-2">
                    <BookOpen className="w-5 h-5 text-[#0e79b8]" />
                    <span>Semester Module Grades &amp; Progress</span>
                  </h3>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-sm">
                    <thead className="bg-[#f3f8fd] text-xs uppercase text-slate-500">
                      <tr>
                        <th className="px-6 py-3.5">Module Name</th>
                        <th className="px-6 py-3.5">Internal Marks</th>
                        <th className="px-6 py-3.5">Grade</th>
                        <th className="px-6 py-3.5">Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {loggedInStudent.modules.map((m) => (
                        <tr key={m.name} className="hover:bg-[#f3f8fd]/60">
                          <td className="px-6 py-4 font-medium text-[#11284d]">{m.name}</td>
                          <td className="px-6 py-4 font-mono text-xs">{m.marks}</td>
                          <td className="px-6 py-4 font-bold text-[#0e79b8]">{m.grade}</td>
                          <td className="px-6 py-4">
                            <span
                              className={`px-2.5 py-1 rounded-full text-xs font-semibold ${
                                m.status === 'Completed'
                                  ? 'bg-emerald-50 text-emerald-700'
                                  : 'bg-[#e6f2fb] text-[#0e79b8]'
                              }`}
                            >
                              {m.status}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          ) : (
            /* EQUAL-HEIGHT TWO-COLUMN STUDENT LOGIN & CREDENTIAL GENERATOR */
            <div className="grid lg:grid-cols-12 gap-8 items-stretch">
              {/* Left Column: Portal Features + Sample IDs + Helpdesk */}
              <div className="lg:col-span-5 h-full flex flex-col justify-between gap-5">
                <div className="rounded-2xl bg-[#f3f8fd] border border-[#cbe2f5] p-6 space-y-5 flex-1 flex flex-col justify-between">
                  <div className="space-y-4">
                    <div className="flex items-center gap-3">
                      <img
                        src="/images/srl-emblem.png"
                        alt="SRL Emblem"
                        className="h-10 w-auto object-contain bg-white rounded-xl px-2 py-1 border border-[#cbe2f5]"
                      />
                      <div>
                        <span className="text-[11px] font-bold uppercase tracking-wider text-[#0e79b8]">
                          SRL Student Zone
                        </span>
                        <h2 className="font-display font-bold text-lg text-[#11284d]">
                          Digital Portal Access
                        </h2>
                      </div>
                    </div>

                    <ul className="space-y-3 text-sm text-slate-700">
                      {PORTAL_BENEFITS.map((point) => (
                        <li key={point} className="flex items-start gap-2.5">
                          <CheckCircle2 className="w-4 h-4 text-[#0e79b8] shrink-0 mt-0.5" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-4 border-t border-[#cbe2f5] space-y-2.5">
                    <p className="text-xs font-semibold text-[#11284d]">
                      Quick Sample Enrollment IDs (Auto-Fill):
                    </p>
                    <div className="grid grid-cols-3 gap-1.5 sm:gap-2">
                      {VERIFIABLE_REGISTRATIONS.map((student) => (
                        <button
                          key={student.regNo}
                          type="button"
                          onClick={() => fillCredentialInputs(student.regNo)}
                          className="font-mono px-1.5 sm:px-2 py-1.5 rounded-lg bg-white border border-[#cbe2f5] text-[10.5px] sm:text-[11px] text-[#0e79b8] hover:bg-[#e6f2fb] cursor-pointer whitespace-nowrap truncate text-center"
                        >
                          {student.regNo} • {student.studentName.split(' ')[0]}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="rounded-2xl bg-[#11284d] text-white p-6 space-y-3.5">
                  <div className="flex items-center gap-2 text-sm font-bold text-[#c8a762]">
                    <UserCheck className="w-4 h-4" />
                    <span>Need Help With Portal Login?</span>
                  </div>
                  <p className="text-xs text-slate-200 leading-relaxed">
                    New admissions can switch to <strong>Generate Login</strong> to create a portal
                    password using their Registration No. and Date of Birth.
                  </p>
                  <div className="flex items-center gap-2 text-xs text-sky-100">
                    <Phone className="w-3.5 h-3.5 text-[#c8a762]" />
                    <span>Student Desk: {INSTITUTE_INFO.phone}</span>
                  </div>
                  <div className="flex flex-wrap gap-2.5 pt-1">
                    <Link
                      to="/student-zone/verify-registration"
                      className="px-3.5 py-2 rounded-lg bg-white/10 hover:bg-white/20 text-white text-xs font-semibold"
                    >
                      Verify Registration
                    </Link>
                    <Link
                      to="/admission"
                      className="px-3.5 py-2 rounded-lg bg-white/10 hover:bg-white/20 text-white text-xs font-semibold"
                    >
                      Admission Enquiry
                    </Link>
                  </div>
                </div>
              </div>

              {/* Right Column: Login & Generate Login Card */}
              <div className="lg:col-span-7 h-full rounded-2xl bg-white border border-[#cbe2f5] shadow-lg shadow-[#11284d]/5 overflow-hidden flex flex-col">
                <div className="bg-[#0e79b8] px-5 sm:px-6 py-4 text-white flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5 font-display font-bold text-base">
                    {authMode === 'login' ? (
                      <LogIn className="w-4 h-4 text-[#fde68a]" />
                    ) : (
                      <UserPlus className="w-4 h-4 text-[#fde68a]" />
                    )}
                    <span>
                      {authMode === 'login'
                        ? 'Student Login Portal'
                        : 'Generate Student Portal Login'}
                    </span>
                  </div>

                  <div className="inline-flex rounded-xl bg-[#0a1933]/35 p-1 text-xs font-semibold">
                    <button
                      type="button"
                      onClick={() => {
                        setAuthMode('login');
                        setGenError('');
                      }}
                      className={`px-3 py-1.5 rounded-lg transition-colors cursor-pointer ${
                        authMode === 'login'
                          ? 'bg-white text-[#11284d]'
                          : 'text-sky-100 hover:text-white'
                      }`}
                    >
                      Student Sign In
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setAuthMode('generate');
                        setLoginError('');
                        setGeneratedSuccess(null);
                      }}
                      className={`px-3 py-1.5 rounded-lg transition-colors cursor-pointer ${
                        authMode === 'generate'
                          ? 'bg-white text-[#11284d]'
                          : 'text-sky-100 hover:text-white'
                      }`}
                    >
                      Generate Login
                    </button>
                  </div>
                </div>

                {authMode === 'login' ? (
                  <form
                    onSubmit={handleLogin}
                    className="p-6 sm:p-8 flex-1 flex flex-col justify-between gap-6"
                  >
                    <div className="space-y-5">
                      <div>
                        <h3 className="font-display text-xl font-bold text-[#11284d]">
                          Sign In to Your Student Account
                        </h3>
                        <p className="text-xs sm:text-sm text-slate-600 mt-1">
                          Enter your SRL Enrollment ID and Portal Password to open your dashboard.
                        </p>
                      </div>

                      <div>
                        <label
                          htmlFor="student-reg-input"
                          className="block text-xs sm:text-sm font-semibold text-[#11284d] mb-1.5"
                        >
                          Enrollment / Registration ID <span className="text-rose-500">*</span>
                        </label>
                        <input
                          id="student-reg-input"
                          type="text"
                          value={regInput}
                          onChange={(e) => setRegInput(e.target.value)}
                          placeholder="e.g., SRL0418"
                          className="w-full px-4 py-3 rounded-xl border border-[#cbe2f5] text-sm text-[#11284d] focus:outline-none focus:ring-2 focus:ring-[#149bd7]/25 focus:border-[#0e79b8]"
                        />
                      </div>

                      <div>
                        <div className="flex items-center justify-between mb-1.5">
                          <label
                            htmlFor="student-pass-input"
                            className="block text-xs sm:text-sm font-semibold text-[#11284d]"
                          >
                            Portal Password <span className="text-rose-500">*</span>
                          </label>
                          <button
                            type="button"
                            onClick={() => setAuthMode('generate')}
                            className="text-xs font-semibold text-[#0e79b8] hover:underline cursor-pointer"
                          >
                            First-time / Forgot password?
                          </button>
                        </div>
                        <div className="relative">
                          <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                          <input
                            id="student-pass-input"
                            type={showPassword ? 'text' : 'password'}
                            value={passInput}
                            onChange={(e) => setPassInput(e.target.value)}
                            placeholder="Enter Portal Password"
                            className="w-full pl-10 pr-11 py-3 rounded-xl border border-[#cbe2f5] text-sm text-[#11284d] focus:outline-none focus:ring-2 focus:ring-[#149bd7]/25 focus:border-[#0e79b8]"
                          />
                          <button
                            type="button"
                            onClick={() => setShowPassword((prev) => !prev)}
                            aria-label={showPassword ? 'Hide password' : 'Show password'}
                            className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-[#11284d] cursor-pointer"
                          >
                            {showPassword ? (
                              <EyeOff className="w-4 h-4" />
                            ) : (
                              <Eye className="w-4 h-4" />
                            )}
                          </button>
                        </div>
                      </div>

                      {loginError && (
                        <p className="text-xs font-medium text-rose-600">{loginError}</p>
                      )}
                    </div>

                    <div className="space-y-3 pt-2 border-t border-slate-100">
                      <button
                        type="submit"
                        className="w-full py-3.5 rounded-xl bg-brand-gradient hover:opacity-95 text-white font-semibold text-sm shadow-sm transition-opacity cursor-pointer"
                      >
                        Sign In to Student Dashboard
                      </button>

                      <button
                        type="button"
                        onClick={() => handleDemoLogin(DEMO_STUDENT_PROFILE.regNo)}
                        className="w-full py-2.5 rounded-xl bg-[#f3f8fd] hover:bg-[#e6f2fb] text-[#0e79b8] border border-[#cbe2f5] text-xs font-bold transition-colors cursor-pointer"
                      >
                        Instant Demo Login (SRL0418 — Neha Verma)
                      </button>
                    </div>
                  </form>
                ) : generatedSuccess ? (
                  <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between gap-6 animate-fade-up">
                    <div className="space-y-4">
                      <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
                        <CheckCircle2 className="w-7 h-7" />
                      </div>
                      <h3 className="font-display text-xl font-bold text-[#11284d]">
                        Student Portal Login Generated!
                      </h3>
                      <p className="text-sm text-slate-600">
                        Your student login credentials have been created and pre-filled for sign in.
                      </p>

                      <div className="rounded-2xl bg-[#f3f8fd] border border-[#cbe2f5] p-5 grid sm:grid-cols-2 gap-3 text-sm">
                        <div>
                          <span className="text-xs text-slate-500 block">Enrollment ID</span>
                          <span className="font-mono font-bold text-[#11284d]">
                            {generatedSuccess.regNo}
                          </span>
                        </div>
                        <div>
                          <span className="text-xs text-slate-500 block">Student Name</span>
                          <span className="font-bold text-[#11284d]">
                            {generatedSuccess.studentName}
                          </span>
                        </div>
                        <div className="sm:col-span-2">
                          <span className="text-xs text-slate-500 block">Course Program</span>
                          <span className="font-semibold text-[#0e79b8]">
                            {generatedSuccess.course}
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-3 pt-2 border-t border-slate-100">
                      <button
                        type="button"
                        onClick={() => {
                          setAuthMode('login');
                          setLoggedInStudent(
                            buildStudentProfile(generatedSuccess.regNo, generatedSuccess)
                          );
                        }}
                        className="flex-1 py-3 rounded-xl bg-brand-gradient text-white text-sm font-semibold cursor-pointer"
                      >
                        Open Student Dashboard Now
                      </button>
                      <button
                        type="button"
                        onClick={() => setAuthMode('login')}
                        className="px-5 py-3 rounded-xl border border-[#cbe2f5] text-[#11284d] text-xs font-bold hover:bg-[#f3f8fd] cursor-pointer"
                      >
                        Go to Sign In Form
                      </button>
                    </div>
                  </div>
                ) : (
                  <form
                    onSubmit={handleGenerateLogin}
                    className="p-6 sm:p-8 flex-1 flex flex-col justify-between gap-5"
                  >
                    <div className="space-y-4">
                      <div>
                        <h3 className="font-display text-xl font-bold text-[#11284d]">
                          Activate / Generate Student Login
                        </h3>
                        <p className="text-xs sm:text-sm text-slate-600 mt-1">
                          Enrolled learners can generate or reset their Student Portal password here.
                        </p>
                      </div>

                      <div className="grid sm:grid-cols-2 gap-4">
                        <div>
                          <label
                            htmlFor="gen-reg-input"
                            className="block text-xs font-semibold text-[#11284d] mb-1.5"
                          >
                            Registration / Roll No. <span className="text-rose-500">*</span>
                          </label>
                          <input
                            id="gen-reg-input"
                            type="text"
                            value={genForm.regNo}
                            onChange={(e) => setGenForm({ ...genForm, regNo: e.target.value })}
                            placeholder="e.g., SRL0418"
                            className="w-full px-4 py-2.5 rounded-xl border border-[#cbe2f5] text-sm"
                          />
                        </div>
                        <div>
                          <label
                            htmlFor="gen-dob-input"
                            className="block text-xs font-semibold text-[#11284d] mb-1.5"
                          >
                            Date of Birth (dd/MM/yyyy) <span className="text-rose-500">*</span>
                          </label>
                          <input
                            id="gen-dob-input"
                            type="text"
                            value={genForm.dob}
                            onChange={(e) => setGenForm({ ...genForm, dob: e.target.value })}
                            placeholder="dd/MM/yyyy"
                            className="w-full px-4 py-2.5 rounded-xl border border-[#cbe2f5] text-sm"
                          />
                        </div>
                        <div>
                          <label
                            htmlFor="gen-pass-input"
                            className="block text-xs font-semibold text-[#11284d] mb-1.5"
                          >
                            Create Portal Password <span className="text-rose-500">*</span>
                          </label>
                          <input
                            id="gen-pass-input"
                            type="password"
                            value={genForm.newPassword}
                            onChange={(e) =>
                              setGenForm({ ...genForm, newPassword: e.target.value })
                            }
                            placeholder="Minimum 6 characters"
                            className="w-full px-4 py-2.5 rounded-xl border border-[#cbe2f5] text-sm"
                          />
                        </div>
                        <div>
                          <label
                            htmlFor="gen-confirm-input"
                            className="block text-xs font-semibold text-[#11284d] mb-1.5"
                          >
                            Confirm Password <span className="text-rose-500">*</span>
                          </label>
                          <input
                            id="gen-confirm-input"
                            type="password"
                            value={genForm.confirmPassword}
                            onChange={(e) =>
                              setGenForm({ ...genForm, confirmPassword: e.target.value })
                            }
                            placeholder="Re-enter password"
                            className="w-full px-4 py-2.5 rounded-xl border border-[#cbe2f5] text-sm"
                          />
                        </div>
                      </div>

                      {genError && <p className="text-xs font-medium text-rose-600">{genError}</p>}
                    </div>

                    <div className="space-y-3 pt-2 border-t border-slate-100">
                      <button
                        type="submit"
                        className="w-full inline-flex items-center justify-center gap-2 py-3.5 rounded-xl bg-[#11284d] hover:bg-[#0e79b8] text-white font-semibold text-sm transition-colors cursor-pointer"
                      >
                        <KeyRound className="w-4 h-4 text-[#c8a762]" />
                        <span>Generate Portal Login</span>
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
