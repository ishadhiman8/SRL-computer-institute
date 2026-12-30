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
      <div className="px-4 sm:px-6 lg:px-8 pt-12 pb-8">
        <div className="grid grid-cols-2 lg:grid-cols-12 gap-6 sm:gap-8 lg:gap-10 items-stretch">
          {/* Brand Column with Official SRL Logo */}
          <div className="col-span-2 lg:col-span-4 h-full flex flex-col justify-between gap-5">
            <div className="space-y-4">
              <Link to="/" className="inline-flex items-center gap-3">
                <div className="bg-white rounded-xl px-2.5 py-2 shadow-sm shrink-0">
                  <img
                    src="/images/srl-emblem.png"
                    alt="SRL Computer Institute Logo"
                    className="h-9 w-auto object-contain"
                  />
                </div>
                <div className="min-w-0">
                  <div className="font-display font-extrabold text-sm sm:text-base text-white leading-tight whitespace-nowrap">
                    SRL COMPUTER INSTITUTE
                  </div>
                  <div className="text-[9.5px] text-[#c8a762] font-bold uppercase tracking-[0.14em] mt-0.5 whitespace-nowrap">
                    Skills • Technology • Education
                  </div>
                </div>
              </Link>
              <p className="text-sm text-slate-300/90 leading-relaxed max-w-sm text-justify">
                Delivering practical IT education, government-aligned computer certifications, and industry-ready
                software training with 1:1 workstation labs across ADCA, PGDCA, and NIELIT CCC programs.
              </p>
            </div>

            <div className="space-y-2.5">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white/5 border border-[#b29556]/35 text-xs text-sky-100">
                <ShieldCheck className="w-4 h-4 text-[#c8a762] shrink-0" />
                <span>ISO 9001:2015 • {INSTITUTE_INFO.regCode}</span>
              </div>
              <p className="text-xs text-slate-400">
                NITI Aayog ID: <span className="text-slate-200 font-mono">{INSTITUTE_INFO.nitiId}</span> • MSME:{' '}
                <span className="text-slate-200 font-mono">{INSTITUTE_INFO.msmeReg}</span>
              </p>
            </div>
          </div>

          {/* Institute Links */}
          <div className="col-span-1 lg:col-span-2 h-full flex flex-col min-w-0">
            <h3 className="font-display font-semibold text-white text-sm sm:text-base mb-3 sm:mb-4">
              Institute
            </h3>
            <ul className="flex-1 flex flex-col justify-between gap-2 sm:gap-2.5 text-xs sm:text-sm">
              {[
                { label: 'Home', to: '/' },
                { label: 'About Us', to: '/about' },
                { label: 'Courses', to: '/courses' },
                { label: 'Faculty', to: '/faculty' },
                { label: 'Gallery', to: '/gallery' },
                { label: 'FAQ', to: '/faq' },
                { label: 'Contact Us', to: '/contact' },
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

          {/* Admission & Student Portal */}
          <div className="col-span-1 lg:col-span-3 h-full flex flex-col min-w-0">
            <h3 className="font-display font-semibold text-white text-sm sm:text-base mb-3 sm:mb-4">
              Admission &amp; Portal
            </h3>
            <ul className="flex-1 flex flex-col justify-between gap-2 sm:gap-2.5 text-xs sm:text-sm">
              {[
                { label: 'Admission Enquiry', to: '/admission' },
                { label: 'Verify Registration', to: '/student-zone/verify-registration' },
                { label: 'Verify Certificate', to: '/student-zone/verify-certificate' },
                { label: 'Download Admit Card', to: '/student-zone/admit-card' },
                { label: 'Exam Enroll Form', to: '/student-zone/exam-enroll' },
                { label: 'Online Exam (CBT)', to: '/student-zone/online-exam' },
                { label: 'Student Login', to: '/student-login' },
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
          <div className="col-span-2 lg:col-span-3 h-full flex flex-col min-w-0">
            <h3 className="font-display font-semibold text-white text-base mb-4">Campus Contact</h3>
            <ul className="flex-1 flex flex-col justify-between gap-3 text-sm text-slate-300">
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

        {/* Bottom Copyright (clear of bottom-right floating action buttons) */}
        <div className="mt-10 pt-5 pr-14 sm:pr-16 2xl:pr-0 border-t border-[#b29556]/25 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs sm:text-sm text-slate-300 font-medium text-center sm:text-left">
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
