import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  Camera,
  ChevronLeft,
  ChevronRight,
  Clock,
  Expand,
  MapPin,
  Play,
  X,
} from 'lucide-react';
import { GALLERY_ITEMS } from '../data/community';
import PageHeader from '../components/PageHeader';

const CAMPUS_VIDEOS = [
  {
    id: 'vid-1',
    title: 'Inside SRL 120-Seat Practical Computer Lab',
    duration: '03:45',
    category: 'Campus Tour',
    thumbnail: '/images/hero-lab.jpg',
    highlights: [
      'Walkthrough of Wing A & Wing B workstations',
      'Live demonstration of 1:1 daily practical lab batches',
      'High-speed fiber & dual-boot Windows/Linux setup',
    ],
  },
  {
    id: 'vid-2',
    title: 'NIELIT CCC & O-Level CBT Mock Exam Lab Orientation',
    duration: '04:20',
    category: 'Exam Wing',
    thumbnail: '/images/campus-classroom.jpg',
    highlights: [
      'How Saturday 100-question CBT practice tests work',
      'Smart classroom projector walkthrough with faculty',
      'Tips from top-scoring NIELIT A-grade learners',
    ],
  },
  {
    id: 'vid-3',
    title: 'Student Web Hackathon & Annual Convocation Highlights',
    duration: '05:10',
    category: 'Events',
    thumbnail: '/images/convocation-event.jpg',
    highlights: [
      'React & Python capstone project presentations',
      'Annual diploma & merit scholarship awards on stage',
      'Alumni feedback from placed graduates',
    ],
  },
];

export default function GalleryPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const viewParam =
    searchParams.get('view') === 'videos' || searchParams.get('tab') === 'videos'
      ? 'videos'
      : 'photos';

  const [lightboxIndex, setLightboxIndex] = useState(null);
  const [activeVideo, setActiveVideo] = useState(null);

  const filtered = GALLERY_ITEMS;

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setLightboxIndex(null);
      if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) => (prev === 0 ? filtered.length - 1 : prev - 1));
      }
      if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) => (prev === filtered.length - 1 ? 0 : prev + 1));
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxIndex, filtered.length]);

  const activePhoto = lightboxIndex !== null ? filtered[lightboxIndex] : null;

  return (
    <div>
      <PageHeader
        badge="Campus Life"
        title="Campus Gallery"
        subtitle="Explore our smart classrooms, 120+ PC labs, hardware workshops, and convocation moments."
        breadcrumb="Gallery"
      />

      <section className="py-12 sm:py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          {/* Photo vs Video Gallery Mode Switch (rciup.in inspired) */}
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#cbe2f5] pb-5">
            <div className="inline-flex p-1 rounded-2xl bg-[#f3f8fd] border border-[#cbe2f5]">
              <button
                type="button"
                onClick={() => setSearchParams({})}
                className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold cursor-pointer transition-all ${viewParam === 'photos'
                  ? 'bg-[#11284d] text-white shadow-xs'
                  : 'text-slate-600 hover:text-[#11284d]'
                  }`}
              >
                <Camera className="w-4 h-4" />
                <span>Photo Gallery</span>
              </button>

            </div>


          </div>

          {viewParam === 'photos' ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filtered.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setLightboxIndex(idx)}
                  className="group text-left bg-white rounded-2xl border border-[#cbe2f5] overflow-hidden shadow-xs hover:shadow-xl hover:shadow-[#11284d]/5 transition-all cursor-pointer flex flex-col"
                >
                  <div
                    className={`relative h-60 w-full overflow-hidden ${
                      item.contain ? 'bg-white' : 'bg-[#f3f8fd]'
                    }`}
                  >
                    <img
                      src={item.image}
                      alt={item.title}
                      className={`w-full h-full ${
                        item.contain
                          ? 'object-contain p-4'
                          : 'object-cover object-[50%_20%] group-hover:scale-105'
                      } transition-transform duration-500`}
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-[#11284d]/0 group-hover:bg-[#11284d]/35 transition-colors flex items-center justify-center">
                      <span className="opacity-0 group-hover:opacity-100 transition-opacity p-3 rounded-full bg-white text-[#11284d] shadow-lg">
                        <Expand className="w-5 h-5" />
                      </span>
                    </div>
                    <span className="absolute top-3 left-3 px-2.5 py-1 rounded-lg bg-white/95 text-[#11284d] text-[11px] font-bold">
                      {item.category}
                    </span>
                  </div>

                  <div className="p-5 flex-1">
                    <div className="inline-flex items-center gap-1 text-xs font-medium text-[#0e79b8] mb-1">
                      <MapPin className="w-3.5 h-3.5 text-[#149bd7]" />
                      <span>{item.location}</span>
                    </div>
                    <h2 className="font-display font-bold text-base text-[#11284d] group-hover:text-[#0e79b8] transition-colors">
                      {item.title}
                    </h2>
                    <p className="mt-1.5 text-xs sm:text-sm text-slate-600 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          ) : (
            <div className="grid md:grid-cols-3 gap-6">
              {CAMPUS_VIDEOS.map((vid) => (
                <div
                  key={vid.id}
                  className="bg-white rounded-2xl border border-[#cbe2f5] overflow-hidden shadow-xs hover:shadow-xl transition-all flex flex-col"
                >
                  <button
                    type="button"
                    onClick={() => setActiveVideo(vid)}
                    className="relative h-52 w-full overflow-hidden bg-[#11284d] group cursor-pointer"
                  >
                    <img
                      src={vid.thumbnail}
                      alt={vid.title}
                      className="w-full h-full object-cover opacity-85 group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-[#11284d]/35 flex items-center justify-center">
                      <span className="w-14 h-14 rounded-full bg-white text-[#0e79b8] flex items-center justify-center shadow-xl group-hover:scale-110 transition-transform">
                        <Play className="w-6 h-6 fill-current ml-0.5" />
                      </span>
                    </div>
                    <span className="absolute bottom-3 right-3 px-2.5 py-1 rounded-lg bg-[#11284d]/90 text-white font-mono text-[11px] inline-flex items-center gap-1">
                      <Clock className="w-3 h-3 text-[#c8a762]" />
                      {vid.duration}
                    </span>
                  </button>
                  <div className="p-5 space-y-3 flex-1">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-[#0e79b8]">
                      {vid.category}
                    </span>
                    <h2 className="font-display font-bold text-base text-[#11284d]">{vid.title}</h2>
                    <ul className="space-y-1.5 text-xs text-slate-600">
                      {vid.highlights.map((h) => (
                        <li key={h}>• {h}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Photo Lightbox */}
      {activePhoto && (
        <div
          className="fixed inset-0 z-50 bg-[#0a1933]/90 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setLightboxIndex(null)}
        >
          <div
            className="relative max-w-4xl w-full bg-white rounded-3xl overflow-hidden shadow-2xl animate-fade-up"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setLightboxIndex(null)}
              aria-label="Close lightbox"
              className="absolute top-4 right-4 z-10 p-2.5 rounded-full bg-white/95 hover:bg-white text-[#11284d] shadow-md cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="relative bg-slate-950 flex items-center justify-center max-h-[68vh] overflow-hidden">
              <img
                src={activePhoto.image}
                alt={activePhoto.title}
                className="w-full max-h-[68vh] object-contain"
              />
              {filtered.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxIndex((prev) => (prev === 0 ? filtered.length - 1 : prev - 1))
                    }
                    aria-label="Previous image"
                    className="absolute left-3 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-white/90 hover:bg-white text-[#11284d] shadow-md cursor-pointer"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxIndex((prev) => (prev === filtered.length - 1 ? 0 : prev + 1))
                    }
                    aria-label="Next image"
                    className="absolute right-3 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-white/90 hover:bg-white text-[#11284d] shadow-md cursor-pointer"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </>
              )}
            </div>

            <div className="p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white">
              <div>
                <div className="text-xs font-bold text-[#0e79b8] uppercase tracking-wider">
                  {activePhoto.category} • {activePhoto.location}
                </div>
                <h3 className="font-display text-lg font-bold text-[#11284d] mt-0.5">
                  {activePhoto.title}
                </h3>
                <p className="text-sm text-slate-600 mt-1">{activePhoto.description}</p>
              </div>
              <div className="text-xs font-mono text-slate-400 shrink-0">
                {lightboxIndex + 1} / {filtered.length}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Video Tour Preview Modal */}
      {activeVideo && (
        <div
          className="fixed inset-0 z-50 bg-[#0a1933]/85 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setActiveVideo(null)}
        >
          <div
            className="bg-white rounded-3xl max-w-2xl w-full overflow-hidden shadow-2xl animate-fade-up"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative h-64 sm:h-72 bg-[#11284d]">
              <img
                src={activeVideo.thumbnail}
                alt={activeVideo.title}
                className="w-full h-full object-cover opacity-80"
              />
              <button
                type="button"
                onClick={() => setActiveVideo(null)}
                aria-label="Close video preview"
                className="absolute top-3 right-3 p-2 rounded-full bg-white text-[#11284d] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
              <div className="absolute bottom-4 left-6 right-6 text-white">
                <span className="px-2.5 py-1 rounded bg-brand-gradient text-xs font-bold">
                  {activeVideo.category} • {activeVideo.duration}
                </span>
                <h3 className="font-display text-xl font-bold mt-2">{activeVideo.title}</h3>
              </div>
            </div>
            <div className="p-6 space-y-3">
              <div className="text-xs font-bold uppercase tracking-wider text-[#0e79b8]">
                Campus Tour Highlights
              </div>
              <ul className="space-y-2 text-sm text-slate-700">
                {activeVideo.highlights.map((h) => (
                  <li key={h}>• {h}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
