import { Link } from 'react-router-dom';
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  ShieldCheck,
  ArrowUpRight,
} from 'lucide-react';
import { INSTITUTE_INFO } from '../data/institute';

export default function Footer() {
  return (
    <footer className="bg-[#11284d] text-slate-200 border-t-2 border-[#b29556]/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand Column with Official SRL Logo */}
          <div>
            <Link to="/" className="inline-flex items-center gap-3 mb-4">
              <div className="bg-white rounded-xl px-2.5 py-4 shadow-sm shrink-0">
                <img
                  src="/images/srl-emblem.png"
                  alt="SRL Computer Institute Logo"
                  className="h-9 w-auto object-contain"
                />
              </div>
              <div>
                <div className="font-display font-bold text-base text-white leading-tight">
                  COMPUTER INSTITUTE
                </div>
                <div className="text-[9.5px] text-[#c8a762] font-bold uppercase tracking-widest mt-0.5">
                  Skills • Technology • Education
                </div>
              </div>
            </Link>
            <p className="text-sm text-slate-300/90 leading-relaxed mb-5">
              Delivering practical IT education, government-aligned computer certifications, and industry-ready
              software training with 1:1 workstation labs.
            </p>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white/5 border border-[#b29556]/35 text-xs text-sky-100">
              <ShieldCheck className="w-4 h-4 text-[#c8a762] shrink-0" />
              <span>ISO 9001:2015 • {INSTITUTE_INFO.regCode}</span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-display font-semibold text-white text-base mb-4">Institute</h3>
            <ul className="space-y-3 text-sm">
              {[
                { label: 'Home', to: '/' },
                { label: 'About Us', to: '/about' },
                { label: 'Courses ', to: '/courses' },
                { label: 'Faculty ', to: '/faculty' },
                { label: 'Student Zone ', to: '/student zone' },
                { label: 'Gallery', to: '/gallery' },
                { label: 'FAQ', to: '/faq' },

              ].map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-slate-300 hover:text-[#149bd7] inline-flex items-center gap-1 transition-colors"
                  >
                    <span>{link.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Student Zone */}
          <div>
            <h3 className="font-display font-semibold text-white text-base mb-4">Student Zone</h3>
            <ul className="space-y-2.5 text-sm">
              {[
                { label: 'Online Admission Form', to: '/admission' },
                { label: 'Student Portal Login', to: '/student-login' },
                { label: 'Verify Registration', to: '/student-zone/verify-registration' },
                { label: 'Verify Certificate', to: '/student-zone/verify-certificate' },
                { label: 'Download Admit Card', to: '/student-zone/admit-card' },
                { label: 'Exam Enroll Form', to: '/student-zone/exam-enroll' },
                { label: 'Online Exam (CBT)', to: '/student-zone/online-exam' },
              ].map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-slate-300 hover:text-[#149bd7] inline-flex items-center gap-1 transition-colors group"
                  >
                    <span>{link.label}</span>
                    <ArrowUpRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 transition-opacity text-[#c8a762]" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-display font-semibold text-white text-base mb-4">Campus Contact</h3>
            <ul className="space-y-3 text-sm text-slate-300">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#c8a762] shrink-0 mt-0.5" />
                <span>{INSTITUTE_INFO.address}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Phone className="w-4 h-4 text-[#149bd7] shrink-0 mt-0.5" />
                <div className="space-y-1">
                  {INSTITUTE_INFO.phones.map((num) => (
                    <a
                      key={num}
                      href={`tel:${num.replace(/\s+/g, '')}`}
                      className="block hover:text-white"
                    >
                      {num}
                    </a>
                  ))}
                </div>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail className="w-4 h-4 text-[#149bd7] shrink-0 mt-0.5" />
                <div className="space-y-1 break-all">
                  <a href={`mailto:${INSTITUTE_INFO.email}`} className="block hover:text-white">
                    {INSTITUTE_INFO.email}
                  </a>
                  <a href={`mailto:${INSTITUTE_INFO.supportEmail}`} className="block hover:text-white">
                    {INSTITUTE_INFO.supportEmail}
                  </a>
                </div>
              </li>
              <li className="flex items-center gap-2.5">
                <Clock className="w-4 h-4 text-[#c8a762] shrink-0" />
                <span>{INSTITUTE_INFO.timings}</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="mt-10 pt-5 border-t border-[#b29556]/25 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs sm:text-sm text-slate-300 font-medium text-center sm:text-left">
          <p>© SRL Computer Institute. All rights reserved.</p>
          <p>
            Designed by{' '}
            <a
              href="https://erptechpro.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#c8a762] hover:text-[#149bd7] hover:underline font-extrabold transition-colors"
            >
              ERP TECH PRO
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
