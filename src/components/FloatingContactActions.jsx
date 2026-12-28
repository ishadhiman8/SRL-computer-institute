import { Phone } from 'lucide-react';
import { INSTITUTE_INFO } from '../data/institute';

export default function FloatingContactActions() {
  const cleanPhone = INSTITUTE_INFO.phone.replace(/\s+/g, '');
  const whatsappDigits = cleanPhone.replace(/^\+/, '');
  const whatsappUrl = `https://wa.me/${whatsappDigits}?text=${encodeURIComponent(
    'Hello SRL Computer Institute, I would like information about ADCA, PGDCA, or CCC admissions.'
  )}`;

  return (
    <div
      aria-label="Quick Contact Buttons"
      className="fixed bottom-5 right-3 sm:bottom-6 sm:right-5 z-40 flex flex-col items-end gap-3 print:hidden"
    >
      {/* Animated WhatsApp Action */}
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        title="Chat on WhatsApp"
        className="group relative flex items-center justify-center w-12 h-12 sm:w-13 sm:h-13 rounded-full bg-gradient-to-br from-[#25d366] to-[#128c7e] text-white shadow-lg shadow-emerald-900/25 border-2 border-white hover:scale-110 transition-transform animate-float-slow"
      >
        <span className="absolute inset-0 rounded-full bg-[#25d366]/45 animate-pulse-ring pointer-events-none" />
        <svg
          viewBox="0 0 32 32"
          fill="currentColor"
          aria-hidden="true"
          className="relative w-6 h-6 sm:w-7 sm:h-7"
        >
          <path d="M16.04 3.2c-7.07 0-12.82 5.75-12.82 12.82 0 2.26.6 4.47 1.72 6.42L3.1 29l6.74-1.77a12.77 12.77 0 0 0 6.2 1.6h.01c7.06 0 12.81-5.75 12.81-12.81 0-3.42-1.33-6.64-3.75-9.06A12.73 12.73 0 0 0 16.04 3.2Zm0 23.46h-.01a10.6 10.6 0 0 1-5.41-1.48l-.39-.23-4 1.05 1.07-3.9-.25-.4a10.58 10.58 0 0 1-1.63-5.68c0-5.86 4.77-10.63 10.63-10.63 2.84 0 5.5 1.11 7.51 3.12a10.56 10.56 0 0 1 3.11 7.51c0 5.86-4.77 10.64-10.63 10.64Zm5.83-7.97c-.32-.16-1.89-.93-2.18-1.04-.29-.11-.5-.16-.72.16-.21.32-.82 1.04-1.01 1.25-.18.21-.37.24-.69.08-.32-.16-1.35-.5-2.57-1.59-.95-.85-1.59-1.9-1.78-2.22-.19-.32-.02-.49.14-.65.14-.14.32-.37.48-.56.16-.19.21-.32.32-.53.11-.21.05-.4-.03-.56-.08-.16-.72-1.73-.98-2.37-.26-.62-.52-.54-.72-.55h-.61c-.21 0-.56.08-.85.4-.29.32-1.12 1.09-1.12 2.66 0 1.57 1.15 3.09 1.31 3.31.16.21 2.26 3.45 5.47 4.84.76.33 1.36.53 1.82.67.77.24 1.46.21 2.01.13.61-.09 1.89-.77 2.16-1.52.27-.75.27-1.39.19-1.52-.08-.13-.29-.21-.61-.37Z" />
        </svg>
        <span className="hidden md:block pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity absolute right-full mr-3 px-3 py-1.5 rounded-lg bg-[#11284d] text-white text-xs font-semibold whitespace-nowrap shadow-md border border-[#b29556]/40">
          WhatsApp Us
        </span>
      </a>

      {/* Animated Direct Call Action */}
      <a
        href={`tel:${cleanPhone}`}
        aria-label={`Call ${INSTITUTE_INFO.phone}`}
        title={`Call ${INSTITUTE_INFO.phone}`}
        className="group relative flex items-center justify-center w-12 h-12 sm:w-13 sm:h-13 rounded-full bg-gradient-to-br from-[#149bd7] to-[#11284d] text-white shadow-lg shadow-[#11284d]/30 border-2 border-white hover:scale-110 transition-transform"
      >
        <span className="absolute inset-0 rounded-full bg-[#149bd7]/45 animate-pulse-ring pointer-events-none" />
        <Phone className="relative w-5 h-5 sm:w-6 sm:h-6 animate-phone-ring" />
        <span className="hidden md:block pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity absolute right-full mr-3 px-3 py-1.5 rounded-lg bg-[#11284d] text-white text-xs font-semibold whitespace-nowrap shadow-md border border-[#b29556]/40">
          Call {INSTITUTE_INFO.phone}
        </span>
      </a>
    </div>
  );
}
