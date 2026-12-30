import { Link } from 'react-router-dom';
import { Award, CheckCircle2, Monitor, ShieldCheck, Wifi, ArrowRight } from 'lucide-react';
import PageHeader from '../components/PageHeader';
import SectionHeading from '../components/SectionHeading';
import { INSTITUTE_INFO } from '../data/institute';

export default function AccreditationsPage() {
  return (
    <div>
      <PageHeader
        badge="Affiliations & Centers"
        title="Our Centers"
        subtitle="Authorized study campus aligned with ISO 9001:2015, NIELIT, NITI Aayog, and MSME."
        breadcrumb="Our Centers"
      />

      <section className="py-14 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6 items-stretch">
            {INSTITUTE_INFO.accreditations.map((acc) => (
              <div
                key={acc.title}
                className="h-full min-w-0 p-3.5 sm:p-6 rounded-2xl bg-[#f3f8fd] border border-[#cbe2f5] shadow-xs"
              >
                <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-white text-[#0e79b8] border border-[#cbe2f5] flex items-center justify-center mb-3 sm:mb-4">
                  <ShieldCheck className="w-4 h-4 sm:w-5 sm:h-5" />
                </div>
                <div className="font-mono text-[10px] sm:text-[11px] font-semibold text-[#149bd7] uppercase mb-1 break-words">
                  {acc.code}
                </div>
                <h2 className="font-display font-bold text-xs sm:text-base text-[#11284d] leading-snug">
                  {acc.title}
                </h2>
                <p className="mt-1.5 sm:mt-2 text-[11px] sm:text-sm text-slate-600 leading-relaxed">
                  {acc.description}
                </p>
              </div>
            ))}
          </div>

          <div className="rounded-3xl bg-[#11284d] text-white p-7 sm:p-10 grid lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-6 space-y-4">
              <SectionHeading
                align="left"
                light
                compact
                badge="Authorized Campus"
                title="Karamaha-Dhani Study Center"
                subtitle="Equipped with 120+ workstations, smart classrooms, and dedicated CBT examination wings."
              />
              <p className="text-sm text-slate-300">
                Address: <strong className="text-white">{INSTITUTE_INFO.address}</strong>
              </p>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white text-[#11284d] text-xs sm:text-sm font-bold hover:bg-[#f3f8fd]"
              >
                <span>Visit Campus Desk</span>
                <ArrowRight className="w-4 h-4 text-[#0e79b8]" />
              </Link>
            </div>

            <div className="lg:col-span-6 grid grid-cols-2 gap-3 sm:gap-4">
              {[
                { icon: Monitor, title: '120+ Modern PCs', desc: '1:1 student workstation access' },
                { icon: Wifi, title: 'Fiber Leased Line', desc: 'Dual-ISP high-speed internet' },
                { icon: Award, title: 'CBT Mock Wing', desc: 'Exam simulator for NIELIT CCC & diplomas' },
                { icon: CheckCircle2, title: 'Power Backup', desc: 'Uninterrupted UPS & generator support' },
              ].map((infra) => {
                const Icon = infra.icon;
                return (
                  <div key={infra.title} className="min-w-0 p-3.5 sm:p-4 rounded-2xl bg-white/5 border border-[#b29556]/30">
                    <Icon className="w-4 h-4 sm:w-5 sm:h-5 text-[#c8a762] mb-2" />
                    <div className="font-semibold text-xs sm:text-sm text-white leading-snug">{infra.title}</div>
                    <div className="text-[11px] sm:text-xs text-slate-300 mt-1">{infra.desc}</div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
