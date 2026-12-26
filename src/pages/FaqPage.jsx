import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronDown, HelpCircle, ArrowRight } from 'lucide-react';
import { FAQ_ITEMS } from '../data/community';
import PageHeader from '../components/PageHeader';

const VISIBLE_FAQS = FAQ_ITEMS.slice(0, 12);

export default function FaqPage() {
  const [openId, setOpenId] = useState(VISIBLE_FAQS[0]?.id || null);

  return (
    <div>
      <PageHeader
        badge="Help Center"
        title="Frequently Asked Questions"
        subtitle="Clear answers on admissions, ADCA, PGDCA, NIELIT CCC, exams, and labs."
        breadcrumb="FAQ"
      />

      <section className="py-12 sm:py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="space-y-3">
            {VISIBLE_FAQS.map((faq, idx) => {
              const isOpen = openId === faq.id;
              return (
                <div
                  key={faq.id}
                  className={`rounded-2xl border transition-all ${
                    isOpen
                      ? 'border-[#149bd7] bg-[#f3f8fd]/75 shadow-sm'
                      : 'border-[#cbe2f5] bg-white hover:border-[#149bd7]/60'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setOpenId(isOpen ? null : faq.id)}
                    aria-expanded={isOpen}
                    className="w-full px-5 sm:px-6 py-5 text-left flex items-center justify-between gap-4 cursor-pointer"
                  >
                    <div className="flex items-start gap-3.5">
                      <span className="mt-0.5 px-2.5 py-1 rounded-lg bg-[#e6f2fb] text-[#0e79b8] font-mono text-xs font-bold shrink-0">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <div>
                        <span className="text-[11px] font-bold uppercase tracking-wider text-[#0e79b8] block mb-1">
                          {faq.category}
                        </span>
                        <span className="font-display font-bold text-base text-[#11284d]">
                          {faq.question}
                        </span>
                      </div>
                    </div>
                    <ChevronDown
                      className={`w-5 h-5 text-[#149bd7] shrink-0 transition-transform duration-300 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>

                  {isOpen && (
                    <div className="px-5 sm:px-6 pb-5 text-sm text-slate-600 leading-relaxed border-t border-[#cbe2f5] pt-3">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <div className="rounded-3xl bg-[#11284d] text-white p-7 sm:p-9 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div className="flex items-start gap-4">
              <div className="w-11 h-11 rounded-xl bg-white/10 text-[#c8a762] flex items-center justify-center shrink-0">
                <HelpCircle className="w-5 h-5" />
              </div>
              <div>
                <h2 className="font-display text-lg font-bold">
                  Still Have a Specific Question?
                </h2>
                <p className="text-sm text-slate-300 mt-1">
                  Speak directly with our admissions desk or submit an online enquiry.
                </p>
              </div>
            </div>
            <Link
              to="/contact"
              className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-white text-[#11284d] text-sm font-bold hover:bg-[#f3f8fd] shrink-0"
            >
              <span>Contact Us</span>
              <ArrowRight className="w-4 h-4 text-[#0e79b8]" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
