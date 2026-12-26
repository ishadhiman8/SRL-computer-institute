import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Calendar, Clock, MapPin, ArrowRight, Bell, X, CheckCircle2 } from 'lucide-react';
import { EVENTS_NEWS } from '../data/community';
import PageHeader from '../components/PageHeader';

const EVENT_CATEGORIES = [
  'All',
  'Admissions & Notices',
  'Upcoming Workshops',
  'Seminars',
  'Student Achievements',
];

export default function EventsPage() {
  const [category, setCategory] = useState('All');
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [registeredIds, setRegisteredIds] = useState([]);

  const featured = EVENTS_NEWS.find((e) => e.featured) || EVENTS_NEWS[0];
  const filtered =
    category === 'All' ? EVENTS_NEWS : EVENTS_NEWS.filter((e) => e.category === category);

  const toggleRegister = (id) => {
    setRegisteredIds((prev) => (prev.includes(id) ? prev : [...prev, id]));
  };

  return (
    <div>
      <PageHeader
        badge="Notice Board & Events"
        title="Institute News, Workshops & Notices"
        subtitle="Stay updated with batch schedules, coding hackathons, GST seminars, and exam circulars."
        breadcrumb="Events & News"
      />

      <section className="py-12 sm:py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="rounded-3xl bg-gradient-to-br from-[#11284d] via-[#183768] to-[#0e79b8] text-white overflow-hidden shadow-xl grid lg:grid-cols-12">
            <div className="lg:col-span-5 h-64 lg:h-auto relative">
              <img
                src={featured.image}
                alt={featured.title}
                className="w-full h-full object-cover"
              />
              <span className="absolute top-4 left-4 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-gradient text-white text-xs font-bold">
                <Bell className="w-3.5 h-3.5" />
                Featured Notice
              </span>
            </div>
            <div className="lg:col-span-7 p-6 sm:p-10 flex flex-col justify-center space-y-4">
              <div className="flex flex-wrap items-center gap-4 text-xs text-sky-200 font-medium">
                <span className="inline-flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5 text-[#c8a762]" />
                  {featured.schedule}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-[#c8a762]" />
                  {featured.time}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-[#c8a762]" />
                  {featured.location}
                </span>
              </div>
              <h2 className="font-display text-2xl sm:text-3xl font-bold leading-snug">
                {featured.title}
              </h2>
              <p className="text-sm sm:text-base text-slate-200/90 leading-relaxed">
                {featured.summary}
              </p>
              <div className="pt-2 flex flex-wrap gap-3">
                <Link
                  to="/admission"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white text-[#11284d] text-sm font-bold hover:bg-[#f3f8fd] transition-colors"
                >
                  <span>Apply Online</span>
                  <ArrowRight className="w-4 h-4 text-[#0e79b8]" />
                </Link>
                <button
                  type="button"
                  onClick={() => setSelectedEvent(featured)}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white text-sm font-semibold border border-white/20 transition-colors cursor-pointer"
                >
                  <span>Read Full Circular</span>
                </button>
              </div>
            </div>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((evt) => {
              const isRegistered = registeredIds.includes(evt.id);
              return (
                <article
                  key={evt.id}
                  className="bg-white rounded-2xl border border-[#cbe2f5] overflow-hidden shadow-xs hover:shadow-lg transition-all flex flex-col"
                >
                  <div className="relative h-48 bg-[#f3f8fd] overflow-hidden">
                    <img
                      src={evt.image}
                      alt={evt.title}
                      className="w-full h-full object-cover"
                      loading="lazy"
                    />
                    <span className="absolute top-3 left-3 px-2.5 py-1 rounded-lg bg-white/95 text-[#11284d] text-[11px] font-bold">
                      {evt.category}
                    </span>
                  </div>
                  <div className="p-6 flex flex-col flex-1">
                    <div className="flex flex-wrap items-center gap-3 text-xs text-[#0e79b8] font-semibold mb-2">
                      <span className="inline-flex items-center gap-1">
                        <Calendar className="w-3.5 h-3.5 text-[#149bd7]" />
                        {evt.schedule}
                      </span>
                      <span className="text-slate-300">•</span>
                      <span className="text-slate-500 font-medium">{evt.location}</span>
                    </div>
                    <h3 className="font-display font-bold text-lg text-[#11284d] leading-snug">
                      {evt.title}
                    </h3>
                    <p className="mt-2.5 text-sm text-slate-600 leading-relaxed flex-1">
                      {evt.summary}
                    </p>
                    <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between gap-2">
                      <button
                        type="button"
                        onClick={() => setSelectedEvent(evt)}
                        className="text-xs font-bold text-[#11284d] hover:text-[#0e79b8] cursor-pointer"
                      >
                        Details & Circular →
                      </button>
                      <button
                        type="button"
                        onClick={() => toggleRegister(evt.id)}
                        className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${isRegistered
                          ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                          : 'bg-[#f3f8fd] text-[#0e79b8] hover:bg-[#e6f2fb]'
                          }`}
                      >
                        {isRegistered ? 'Seat Noted ✓' : 'RSVP / Interest'}
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {selectedEvent && (
        <div
          className="fixed inset-0 z-50 bg-[#0a1933]/65 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setSelectedEvent(null)}
        >
          <div
            className="bg-white rounded-3xl max-w-xl w-full overflow-hidden shadow-2xl border border-[#cbe2f5] animate-fade-up"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative h-48 bg-[#f3f8fd]">
              <img
                src={selectedEvent.image}
                alt={selectedEvent.title}
                className="w-full h-full object-cover"
              />
              <button
                type="button"
                onClick={() => setSelectedEvent(null)}
                aria-label="Close notice modal"
                className="absolute top-3 right-3 p-2 rounded-full bg-white/95 text-[#11284d] shadow-md cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="p-6 sm:p-8 space-y-4">
              <span className="inline-block px-3 py-1 rounded-full bg-[#e6f2fb] text-[#0e79b8] text-xs font-semibold">
                {selectedEvent.category}
              </span>
              <h3 className="font-display text-xl font-bold text-[#11284d]">
                {selectedEvent.title}
              </h3>
              <div className="flex flex-wrap gap-4 text-xs text-slate-500">
                <span className="inline-flex items-center gap-1">
                  <Calendar className="w-3.5 h-3.5 text-[#149bd7]" />
                  {selectedEvent.schedule}
                </span>
                <span className="inline-flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5 text-[#0e79b8]" />
                  {selectedEvent.time}
                </span>
                <span className="inline-flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-[#149bd7]" />
                  {selectedEvent.location}
                </span>
              </div>
              <p className="text-sm text-slate-600 leading-relaxed">{selectedEvent.summary}</p>
              <div className="p-4 rounded-2xl bg-[#f3f8fd] border border-[#cbe2f5] text-sm text-[#11284d]">
                <strong className="block text-xs uppercase tracking-wider text-[#0e79b8] mb-1">
                  Important Instructions
                </strong>
                {selectedEvent.details}
              </div>
              <div className="pt-2 flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => toggleRegister(selectedEvent.id)}
                  className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-brand-gradient hover:opacity-95 text-white text-sm font-semibold cursor-pointer"
                >
                  <CheckCircle2 className="w-4 h-4" />
                  <span>
                    {registeredIds.includes(selectedEvent.id) ? 'Interest Recorded' : 'Register Interest'}
                  </span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
