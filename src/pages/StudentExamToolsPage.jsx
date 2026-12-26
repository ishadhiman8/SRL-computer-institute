import { useState } from 'react';
import {
  Award,
  CalendarCheck,
  CheckCircle2,
  ClipboardEdit,
  FileCheck2,
  Laptop,
  Printer,
} from 'lucide-react';
import PageHeader from '../components/PageHeader';
import { COURSES } from '../data/courses';
import { DEMO_STUDENT_PROFILE } from '../data/institute';

const CBT_QUESTIONS = [
  {
    q: 'Which shortcut key opens the Task Manager directly in Windows 11?',
    options: ['Ctrl + Alt + T', 'Ctrl + Shift + Esc', 'Alt + F4', 'Win + R'],
    answer: 1,
  },
  {
    q: 'In Tally Prime, which function key is used to record a Sales voucher?',
    options: ['F5 (Payment)', 'F6 (Receipt)', 'F8 (Sales)', 'F9 (Purchase)'],
    answer: 2,
  },
  {
    q: 'Which HTML5 semantic tag defines the main navigation links of a webpage?',
    options: ['<section>', '<nav>', '<aside>', '<header>'],
    answer: 1,
  },
  {
    q: 'What is the maximum file size limit per attachment in standard UPI / DigiLocker e-KYC verification?',
    options: ['Standard PDF/JPEG under portal limit', '1 GB RAW Video', 'EXE Executable', 'BAT Script'],
    answer: 0,
  },
  {
    q: 'In LibreOffice Calc / MS Excel, which formula finds the average of cells A1 through A10?',
    options: ['=SUM(A1:A10)', '=AVG(A1-A10)', '=AVERAGE(A1:A10)', '=MEAN(A1:A10)'],
    answer: 2,
  },
];

const EXAM_SECTIONS = {
  admit: {
    id: 'admit',
    label: 'Download Admit Card',
    to: '/student-zone/admit-card',
    icon: FileCheck2,
    badge: 'Examination Cell',
    title: 'Download Admit Card',
    subtitle: 'Fetch and print your official SRL Computer Institute examination hall ticket.',
  },
  'exam-enroll': {
    id: 'exam-enroll',
    label: 'Exam Enroll Form',
    to: '/student-zone/exam-enroll',
    icon: ClipboardEdit,
    badge: 'Exam Registration',
    title: 'Exam Enroll Form',
    subtitle: 'Submit semester examination details and preferred practical lab shift slots.',
  },
  cbt: {
    id: 'cbt',
    label: 'Online Exam',
    to: '/student-zone/online-exam',
    icon: Laptop,
    badge: 'CBT Mock Lab',
    title: 'Online Exam (CBT)',
    subtitle: 'Practice timed online multiple-choice mock exams for CCC, ADCA & PGDCA.',
  },
};

export default function StudentExamToolsPage({ section = 'admit' }) {
  const activeMeta = EXAM_SECTIONS[section] || EXAM_SECTIONS.admit;
  const activeTab = activeMeta.id;

  // Admit Card state
  const [admitInput, setAdmitInput] = useState('SRL0418');
  const [admitLoaded, setAdmitLoaded] = useState(true);

  // Exam Enroll Form state
  const [examForm, setExamForm] = useState({
    regNo: '',
    studentName: '',
    courseId: 'adca',
    semester: 'Semester II / Final Exam',
    examMode: 'Offline CBT Lab + Practical',
    slot: 'Morning Shift (10:00 AM)',
  });
  const [examSubmitted, setExamSubmitted] = useState(null);
  const [examError, setExamError] = useState('');

  // Online CBT Exam state
  const [quizAnswers, setQuizAnswers] = useState({});
  const [quizSubmitted, setQuizSubmitted] = useState(false);

  const handleExamEnroll = (e) => {
    e.preventDefault();
    if (!examForm.regNo.trim() || !examForm.studentName.trim()) {
      setExamError('Please enter both Registration Number and Candidate Name.');
      return;
    }
    setExamError('');
    const courseObj = COURSES.find((c) => c.id === examForm.courseId) || COURSES[0];
    setExamSubmitted({
      ...examForm,
      courseTitle: courseObj.title,
      enrollSlipNo: `EXM-SRL-${Math.floor(1000 + Math.random() * 9000)}`,
    });
  };

  const quizScore = CBT_QUESTIONS.reduce(
    (acc, item, idx) => (quizAnswers[idx] === item.answer ? acc + 1 : acc),
    0
  );

  return (
    <div>
      <PageHeader
        badge={activeMeta.badge}
        title={activeMeta.title}
        subtitle={activeMeta.subtitle}
        breadcrumb={activeMeta.label}
      />

      <section className="py-12 sm:py-16 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          {/* 1. DOWNLOAD ADMIT CARD */}
          {activeTab === 'admit' && (
            <div className="max-w-2xl mx-auto bg-white rounded-3xl border border-[#cbe2f5] shadow-sm overflow-hidden animate-fade-up">
              <div className="bg-[#11284d] text-white p-5 sm:p-6 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="bg-white rounded-xl px-2.5 py-1.5 shrink-0">
                    <img
                      src="/images/srl-emblem.png"
                      alt="SRL Emblem"
                      className="h-8 w-auto object-contain"
                    />
                  </div>
                  <div>
                    <div className="text-[11px] uppercase tracking-wider text-[#c8a762] font-semibold">
                      Examination Cell
                    </div>
                    <h2 className="font-display text-lg font-bold">Download Semester Admit Card</h2>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-white text-[#11284d] text-xs font-bold cursor-pointer"
                >
                  <Printer className="w-3.5 h-3.5 text-[#0e79b8]" />
                  <span>Print Admit Card</span>
                </button>
              </div>

              <div className="p-6 space-y-5">
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={admitInput}
                    onChange={(e) => setAdmitInput(e.target.value)}
                    placeholder="Enter Reg No (e.g. SRL0418)"
                    className="flex-1 px-3.5 py-2.5 rounded-xl border border-[#cbe2f5] text-sm"
                  />
                  <button
                    type="button"
                    onClick={() => setAdmitLoaded(true)}
                    className="px-5 py-2.5 rounded-xl bg-brand-gradient text-white text-xs font-semibold cursor-pointer"
                  >
                    Fetch Card
                  </button>
                </div>

                {admitLoaded && (
                  <div className="rounded-2xl bg-[#f3f8fd] border border-[#cbe2f5] p-5 sm:p-6 space-y-4 text-sm">
                    <div className="flex items-center justify-between border-b border-[#cbe2f5]/70 pb-3">
                      <span className="font-display font-bold text-[#11284d]">
                        SRL COMPUTER INSTITUTE — HALL TICKET
                      </span>
                      <span className="font-mono text-xs px-2.5 py-0.5 rounded bg-brand-gradient text-white">
                        {DEMO_STUDENT_PROFILE.admitCardNo}
                      </span>
                    </div>
                    <div className="grid grid-cols-2 gap-4 text-xs sm:text-sm">
                      <div>
                        <span className="text-slate-500 block text-xs">Candidate Name</span>
                        <span className="font-bold text-[#11284d]">{DEMO_STUDENT_PROFILE.name}</span>
                      </div>
                      <div>
                        <span className="text-slate-500 block text-xs">Roll / Reg No</span>
                        <span className="font-mono font-semibold text-[#11284d]">
                          {admitInput || DEMO_STUDENT_PROFILE.regNo}
                        </span>
                      </div>
                      <div className="col-span-2">
                        <span className="text-slate-500 block text-xs">Program</span>
                        <span className="font-semibold text-[#0e79b8]">
                          {DEMO_STUDENT_PROFILE.course}
                        </span>
                      </div>
                      <div>
                        <span className="text-slate-500 block text-xs">Exam Center</span>
                        <span className="font-semibold text-[#11284d]">
                          {DEMO_STUDENT_PROFILE.examCenter}
                        </span>
                      </div>
                      <div>
                        <span className="text-slate-500 block text-xs">Exam Shift</span>
                        <span className="font-semibold text-[#11284d]">
                          {DEMO_STUDENT_PROFILE.examShift}
                        </span>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* 2. EXAM ENROLL FORM */}
          {activeTab === 'exam-enroll' && (
            <div className="max-w-2xl mx-auto bg-white rounded-3xl border border-[#cbe2f5] shadow-sm p-6 sm:p-8 animate-fade-up">
              {examSubmitted ? (
                <div className="space-y-5 text-center py-4">
                  <div className="w-14 h-14 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h2 className="font-display text-2xl font-bold text-[#11284d]">
                    Exam Enrollment Submitted!
                  </h2>
                  <p className="text-sm text-slate-600">
                    Enrollment Reference:{' '}
                    <strong className="font-mono text-[#0e79b8]">{examSubmitted.enrollSlipNo}</strong>
                  </p>
                  <div className="text-left p-5 rounded-2xl bg-[#f3f8fd] border border-[#cbe2f5] text-sm grid sm:grid-cols-2 gap-3">
                    <div>
                      <span className="text-xs text-slate-500 block">Candidate</span>
                      <span className="font-bold text-[#11284d]">{examSubmitted.studentName}</span>
                    </div>
                    <div>
                      <span className="text-xs text-slate-500 block">Registration No</span>
                      <span className="font-mono font-semibold text-[#11284d]">
                        {examSubmitted.regNo}
                      </span>
                    </div>
                    <div className="sm:col-span-2">
                      <span className="text-xs text-slate-500 block">Course &amp; Exam</span>
                      <span className="font-semibold text-[#0e79b8]">
                        {examSubmitted.courseTitle} — {examSubmitted.semester}
                      </span>
                    </div>
                    <div>
                      <span className="text-xs text-slate-500 block">Mode</span>
                      <span className="font-semibold text-[#11284d]">{examSubmitted.examMode}</span>
                    </div>
                    <div>
                      <span className="text-xs text-slate-500 block">Preferred Shift</span>
                      <span className="font-semibold text-[#11284d]">{examSubmitted.slot}</span>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setExamSubmitted(null)}
                    className="px-5 py-2.5 rounded-xl bg-[#11284d] text-white text-xs font-bold cursor-pointer"
                  >
                    Submit Another Exam Form
                  </button>
                </div>
              ) : (
                <form onSubmit={handleExamEnroll} className="space-y-5">
                  <div className="flex items-center gap-3 pb-3 border-b border-[#cbe2f5]">
                    <div className="w-10 h-10 rounded-xl bg-[#e6f2fb] text-[#0e79b8] flex items-center justify-center">
                      <ClipboardEdit className="w-5 h-5" />
                    </div>
                    <div>
                      <h2 className="font-display text-xl font-bold text-[#11284d]">
                        Semester &amp; CBT Exam Enroll Form
                      </h2>
                      <p className="text-xs text-slate-500">
                        Register for upcoming practical + theory examination slots.
                      </p>
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-[#11284d] mb-1.5">
                        Student Registration No. *
                      </label>
                      <input
                        type="text"
                        value={examForm.regNo}
                        onChange={(e) => setExamForm({ ...examForm, regNo: e.target.value })}
                        placeholder="e.g., SRL0418"
                        className="w-full px-4 py-2.5 rounded-xl border border-[#cbe2f5] text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-[#11284d] mb-1.5">
                        Candidate Full Name *
                      </label>
                      <input
                        type="text"
                        value={examForm.studentName}
                        onChange={(e) => setExamForm({ ...examForm, studentName: e.target.value })}
                        placeholder="e.g., Neha Verma"
                        className="w-full px-4 py-2.5 rounded-xl border border-[#cbe2f5] text-sm"
                      />
                    </div>
                    <div className="sm:col-span-2">
                      <label className="block text-xs font-semibold text-[#11284d] mb-1.5">
                        Course Name
                      </label>
                      <select
                        value={examForm.courseId}
                        onChange={(e) => setExamForm({ ...examForm, courseId: e.target.value })}
                        className="w-full px-4 py-2.5 rounded-xl border border-[#cbe2f5] text-sm bg-white"
                      >
                        {COURSES.map((c) => (
                          <option key={c.id} value={c.id}>
                            {c.title}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-[#11284d] mb-1.5">
                        Examination Type
                      </label>
                      <select
                        value={examForm.semester}
                        onChange={(e) => setExamForm({ ...examForm, semester: e.target.value })}
                        className="w-full px-4 py-2.5 rounded-xl border border-[#cbe2f5] text-sm bg-white"
                      >
                        <option>Semester I Assessment</option>
                        <option>Semester II / Final Exam</option>
                        <option>NIELIT CCC Mock + Practical</option>
                        <option>Re-Appear / Improvement Exam</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-[#11284d] mb-1.5">
                        Preferred Shift
                      </label>
                      <select
                        value={examForm.slot}
                        onChange={(e) => setExamForm({ ...examForm, slot: e.target.value })}
                        className="w-full px-4 py-2.5 rounded-xl border border-[#cbe2f5] text-sm bg-white"
                      >
                        <option>Morning Shift (10:00 AM)</option>
                        <option>Afternoon Shift (02:00 PM)</option>
                      </select>
                    </div>
                  </div>

                  {examError && <p className="text-xs text-red-600">{examError}</p>}

                  <button
                    type="submit"
                    className="w-full py-3 rounded-xl bg-brand-gradient text-white font-bold text-sm cursor-pointer"
                  >
                    Submit Exam Enrollment
                  </button>
                </form>
              )}
            </div>
          )}

          {/* 3. ONLINE EXAM (CBT) SIMULATOR */}
          {activeTab === 'cbt' && (
            <div className="max-w-3xl mx-auto bg-white rounded-3xl border border-[#cbe2f5] shadow-sm p-6 sm:p-8 space-y-6 animate-fade-up">
              <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#cbe2f5]">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[#e6f2fb] text-[#0e79b8] flex items-center justify-center">
                    <CalendarCheck className="w-5 h-5" />
                  </div>
                  <div>
                    <h2 className="font-display font-bold text-[#11284d] text-lg">
                      SRL Online CBT Mock Examination
                    </h2>
                    <p className="text-xs text-slate-500">
                      5-Question Practice Set (CCC, Tally, Windows, HTML &amp; Excel)
                    </p>
                  </div>
                </div>
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#f3f8fd] border border-[#cbe2f5] text-xs font-semibold text-[#11284d]">
                  <Award className="w-4 h-4 text-[#149bd7]" />
                  <span>
                    Answered: {Object.keys(quizAnswers).length} / {CBT_QUESTIONS.length}
                  </span>
                </div>
              </div>

              <div className="space-y-5">
                {CBT_QUESTIONS.map((item, qIdx) => (
                  <div
                    key={qIdx}
                    className="p-4 sm:p-5 rounded-2xl bg-[#f3f8fd] border border-[#cbe2f5]"
                  >
                    <p className="text-sm font-semibold text-[#11284d] mb-3">
                      {qIdx + 1}. {item.q}
                    </p>
                    <div className="grid sm:grid-cols-2 gap-2.5">
                      {item.options.map((opt, oIdx) => {
                        const selected = quizAnswers[qIdx] === oIdx;
                        const isCorrect = quizSubmitted && oIdx === item.answer;
                        const isWrong = quizSubmitted && selected && oIdx !== item.answer;
                        return (
                          <button
                            key={opt}
                            type="button"
                            disabled={quizSubmitted}
                            onClick={() =>
                              setQuizAnswers((prev) => ({ ...prev, [qIdx]: oIdx }))
                            }
                            className={`text-left px-3.5 py-2.5 rounded-xl text-xs sm:text-sm font-medium border transition-colors cursor-pointer ${
                              isCorrect
                                ? 'bg-emerald-50 border-emerald-400 text-emerald-800 font-bold'
                                : isWrong
                                  ? 'bg-red-50 border-red-300 text-red-700'
                                  : selected
                                    ? 'bg-[#0e79b8] border-[#0e79b8] text-white'
                                    : 'bg-white border-[#cbe2f5] text-slate-700 hover:bg-[#e6f2fb]'
                            }`}
                          >
                            {opt}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                {quizSubmitted ? (
                  <>
                    <div className="text-base font-bold text-[#11284d]">
                      Final CBT Score: {quizScore} / {CBT_QUESTIONS.length} (
                      {Math.round((quizScore / CBT_QUESTIONS.length) * 100)}%)
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        setQuizAnswers({});
                        setQuizSubmitted(false);
                      }}
                      className="px-5 py-2.5 rounded-xl border border-[#cbe2f5] text-xs sm:text-sm font-semibold text-[#11284d] hover:bg-[#f3f8fd] cursor-pointer"
                    >
                      Retake CBT Practice Exam
                    </button>
                  </>
                ) : (
                  <button
                    type="button"
                    onClick={() => setQuizSubmitted(true)}
                    className="w-full py-3.5 rounded-xl bg-brand-gradient hover:opacity-95 text-white text-sm font-bold cursor-pointer"
                  >
                    Submit CBT Examination
                  </button>
                )}
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
