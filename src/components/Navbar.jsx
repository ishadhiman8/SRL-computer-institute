import { useState, useEffect, useRef } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import {
  Phone,
  Clock,
  ShieldCheck,
  Menu,
  X,
  LogIn,
  ArrowRight,
  ChevronDown,
  Award,
  Home,
  Info,
  BookOpen,
  Users,
  GraduationCap,
  HelpCircle,
  Image,
  UserPlus,
  MapPin,
  Mail,
  CheckCircle2,
  Send,
} from 'lucide-react';
import { INSTITUTE_INFO } from '../data/institute';

const ABOUT_ROUTES = ['/about', '/director-message', '/prospectus'];
const STUDENT_ROUTES = [
  '/admission',
  '/student-zone/verify-registration',
  '/student-zone/verify-certificate',
  '/student-zone/admit-card',
  '/student-zone/exam-enroll',
  '/student-zone/online-exam',
];

const NAV_ITEMS = [
  { label: 'Home', to: '/', icon: Home },
  {
    label: 'About Us',
    to: '/about',
    icon: Info,
    matchRoutes: ABOUT_ROUTES,
    children: [
      { label: 'About Institute', to: '/about' },
      { label: 'Director Message', to: '/director-message' },
      { label: 'Our Prospectus', to: '/prospectus' },
    ],
  },
  {
    label: 'Course We Provide',
    shortLabel: 'Courses',
    to: '/courses',
    icon: BookOpen,
    matchPrefix: '/courses',
    children: [
      { label: 'All Courses', to: '/courses' },
      { label: 'PGDCA', to: '/courses/diploma#pgdca' },
      { label: 'CCC', to: '/courses/nielit#ccc' },
      { label: 'ADCA', to: '/courses/diploma#adca' },
    ],
  },

  { label: 'Faculty', to: '/faculty', icon: Users },
  {
    label: 'Student Zone',
    to: '/admission',
    icon: GraduationCap,
    matchRoutes: STUDENT_ROUTES,
    children: [
      { label: 'Admission Enquiry', to: '/admission' },
      { label: 'Verify Registration', to: '/student-zone/verify-registration' },
      { label: 'Verify Certificate', to: '/student-zone/verify-certificate' },
      { label: 'Download Admit Card', to: '/student-zone/admit-card' },
      { label: 'Exam Enroll Form', to: '/student-zone/exam-enroll' },
      { label: 'Online Exam', to: '/student-zone/online-exam' },
    ],
  },
  { label: 'Campus Photo Gallery', shortLabel: 'Gallery', to: '/gallery', icon: Image },
  { label: 'FAQ', to: '/faq', icon: HelpCircle },
  { label: 'Contact Us', to: '/contact', icon: Phone },
];

export default function Navbar() {
  const [openKey, setOpenKey] = useState(null);
  const [mobileExpandedSection, setMobileExpandedSection] = useState(null);
  const [activeDesktopMenu, setActiveDesktopMenu] = useState(null);
  const [infoDrawerOpen, setInfoDrawerOpen] = useState(false);
  const [drawerForm, setDrawerForm] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  });
  const [drawerSent, setDrawerSent] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const headerRef = useRef(null);
  const location = useLocation();
  const currentKey = `${location.pathname}${location.search}${location.hash}`;
  const mobileOpen = openKey === currentKey;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onClickOutside = (e) => {
      if (headerRef.current && !headerRef.current.contains(e.target)) {
        setActiveDesktopMenu(null);
      }
    };
    const onEscape = (e) => {
      if (e.key === 'Escape') {
        setActiveDesktopMenu(null);
        setInfoDrawerOpen(false);
        setOpenKey(null);
      }
    };
    document.addEventListener('mousedown', onClickOutside);
    window.addEventListener('keydown', onEscape);
    return () => {
      document.removeEventListener('mousedown', onClickOutside);
      window.removeEventListener('keydown', onEscape);
    };
  }, []);

  const isNavItemActive = (item) => {
    if (item.matchRoutes) return item.matchRoutes.includes(location.pathname);
    if (item.matchPrefix) return location.pathname.startsWith(item.matchPrefix);
    if (item.to === '/') return location.pathname === '/';
    return location.pathname === item.to;
  };

  const handleDrawerSubmit = (e) => {
    e.preventDefault();
    setDrawerSent(true);
  };

  return (
    <header ref={headerRef} className="sticky top-0 z-50 w-full">
      {/* Top Institutional Utility Bar */}
      <div className="bg-[#0a1933] text-slate-100 text-xs border-b border-[#b29556]/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-8 flex items-center justify-between gap-4">
          <div className="flex items-center gap-4 sm:gap-5 truncate">
            <a
              href={`tel:${INSTITUTE_INFO.phone.replace(/\s+/g, '')}`}
              className="inline-flex items-center gap-1.5 hover:text-white transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-[#c8a762] shrink-0" />
              <span>{INSTITUTE_INFO.phone}</span>
            </a>
            <span className="hidden lg:inline-flex items-center gap-1.5 text-slate-300">
              <Award className="w-3.5 h-3.5 text-[#149bd7] shrink-0" />
              <span>ISO 9001:2015 • NIELIT &amp; NITI Aayog Aligned</span>
            </span>
            <span className="hidden md:inline-flex lg:hidden items-center gap-1.5 text-slate-300">
              <Clock className="w-3.5 h-3.5 text-[#149bd7] shrink-0" />
              {INSTITUTE_INFO.timings}
            </span>
          </div>

          <div className="flex items-center gap-3 sm:gap-4 shrink-0">
            <Link
              to="/student-zone/verify-registration"
              className="hidden md:inline-flex items-center gap-1 text-sky-200 hover:text-white transition-colors"
            >
              <span>Verify Registration</span>
            </Link>
            <span className="hidden md:inline text-white/25">|</span>
            <Link
              to="/student-zone/verify-certificate"
              className="inline-flex items-center gap-1.5 text-sky-200 hover:text-white font-medium transition-colors"
            >
              <ShieldCheck className="w-3.5 h-3.5 text-[#c8a762]" />
              <span className="hidden sm:inline">Verify Certificate</span>
              <span className="sm:hidden">Verify ID</span>
            </Link>
            <span className="hidden sm:inline text-white/25">|</span>
            <Link
              to="/student-zone/admit-card"
              className="hidden sm:inline-flex items-center gap-1 text-white font-semibold hover:text-[#c8a762] transition-colors"
            >
              <span>Admit Card</span>
              <ArrowRight className="w-3 h-3" />
            </Link>
          </div>
        </div>
      </div>

      {/* Main Brand Identity Bar */}
      <div className="bg-white border-b border-[#cbe2f5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-[70px] flex items-center justify-between gap-4">
          <Link to="/" className="flex items-center gap-2.5 sm:gap-3 min-w-0 group">
            <img
              src="/images/srl-emblem.png"
              alt="SRL Computer Institute Logo"
              className="h-9 sm:h-11 w-auto object-contain group-hover:scale-105 transition-transform shrink-0"
            />
            <div className="leading-tight min-w-0">
              <div className="font-display font-extrabold text-sm sm:text-lg text-[#11284d] tracking-tight truncate">
                SRL COMPUTER INSTITUTE
              </div>
              <div className="text-[8.5px] sm:text-[10px] font-bold uppercase tracking-[0.14em] text-[#b29556] truncate">
                Skills • Technology • Education
              </div>
            </div>
          </Link>

          {/* Desktop Quick Campus Info + Action Buttons */}
          <div className="hidden lg:flex items-center gap-3 xl:gap-4 shrink-0">
            <div className="hidden xl:flex items-center gap-2 text-xs text-slate-600 mr-1">
              <MapPin className="w-4 h-4 text-[#0e79b8] shrink-0" />
              <span>{INSTITUTE_INFO.address}</span>
            </div>
            <Link
              to="/admission"
              onClick={() => setActiveDesktopMenu(null)}
              title="Apply Now for Course Admission"
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#f3f8fd] hover:bg-[#e6f2fb] text-[#11284d] border border-[#cbe2f5] text-xs font-semibold shadow-xs transition-colors whitespace-nowrap shrink-0"
            >
              <UserPlus className="w-3.5 h-3.5 text-[#0e79b8]" />
              <span>Apply Now</span>
            </Link>
            <Link
              to="/student-login"
              onClick={() => setActiveDesktopMenu(null)}
              title="Open Student Login Page"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-brand-gradient hover:opacity-95 text-white text-xs font-semibold shadow-xs transition-opacity whitespace-nowrap shrink-0"
            >
              <LogIn className="w-3.5 h-3.5" />
              <span>Student Portal</span>
            </Link>
          </div>

          {/* Mobile Controls */}
          <div className="flex lg:hidden items-center gap-1.5 sm:gap-2 shrink-0">
            <Link
              to="/admission"
              onClick={() => setOpenKey(null)}
              title="Apply Now for Course Admission"
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 sm:py-2 rounded-lg bg-[#f3f8fd] hover:bg-[#e6f2fb] text-[#11284d] border border-[#cbe2f5] text-xs font-semibold whitespace-nowrap"
            >
              <UserPlus className="w-3.5 h-3.5 text-[#0e79b8]" />
              <span>Apply Now</span>
            </Link>
            <Link
              to="/student-login"
              onClick={() => setOpenKey(null)}
              title="Open Student Login Page"
              className="inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 sm:py-2 rounded-lg bg-brand-gradient hover:opacity-95 text-white text-[11px] sm:text-xs font-semibold shadow-xs whitespace-nowrap"
            >
              <LogIn className="w-3.5 h-3.5" />
              <span className="sm:hidden">Login</span>
              <span className="hidden sm:inline">Student Portal</span>
            </Link>
            <button
              type="button"
              onClick={() => {
                setMobileExpandedSection(null);
                setOpenKey((prev) => (prev === currentKey ? null : currentKey));
              }}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              className="p-2 rounded-lg border border-[#cbe2f5] bg-[#f3f8fd] text-[#11284d] hover:bg-[#e6f2fb] transition-colors cursor-pointer"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Desktop Horizontal Navigation Bar */}
      <div
        className={`hidden lg:block bg-[#11284d] transition-shadow duration-300 ${scrolled ? 'shadow-lg shadow-[#0a1933]/25' : ''
          }`}
      >
        <nav
          aria-label="Main Navigation"
          className="max-w-7xl mx-auto px-2 sm:px-4 lg:px-4 xl:px-6 py-1.5 flex items-center justify-center gap-0.5 xl:gap-1"
        >
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const active = isNavItemActive(item);

            if (!item.children) {
              return (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === '/'}
                  onClick={() => setActiveDesktopMenu(null)}
                  className={`inline-flex items-center gap-1 xl:gap-1.5 px-1.5 xl:px-3 py-2 rounded-xl text-[11px] xl:text-[13px] font-semibold whitespace-nowrap transition-all duration-200 ${active
                      ? 'bg-[#0e79b8] text-[#fde68a] shadow-xs'
                      : 'text-white hover:bg-[#0e79b8] hover:text-[#fde68a]'
                    }`}
                >
                  {Icon && (
                    <Icon
                      className={`w-3.5 h-3.5 shrink-0 ${active ? 'text-[#fde68a]' : 'text-[#c8a762]'
                        }`}
                    />
                  )}
                  <span>
                    {item.shortLabel ? (
                      <>
                        <span className="xl:hidden">{item.shortLabel}</span>
                        <span className="hidden xl:inline">{item.label}</span>
                      </>
                    ) : (
                      item.label
                    )}
                  </span>
                </NavLink>
              );
            }

            const isOpen = activeDesktopMenu === item.label;
            const alignRight = item.label === 'Gallery' || item.label === 'Student Zone';

            return (
              <div
                key={item.label}
                className="relative flex"
                onMouseEnter={() => setActiveDesktopMenu(item.label)}
                onMouseLeave={() => setActiveDesktopMenu(null)}
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setActiveDesktopMenu(isOpen ? null : item.label)}
                  className={`inline-flex items-center gap-1 xl:gap-1.5 px-1.5 xl:px-3 py-2 rounded-xl text-[11px] xl:text-[13px] font-semibold whitespace-nowrap transition-all duration-200 cursor-pointer ${active || isOpen
                      ? 'bg-[#0e79b8] text-[#fde68a] shadow-xs'
                      : 'text-white hover:bg-[#0e79b8] hover:text-[#fde68a]'
                    }`}
                >
                  {Icon && (
                    <Icon
                      className={`w-3.5 h-3.5 shrink-0 ${active || isOpen ? 'text-[#fde68a]' : 'text-[#c8a762]'
                        }`}
                    />
                  )}
                  <span>
                    {item.shortLabel ? (
                      <>
                        <span className="xl:hidden">{item.shortLabel}</span>
                        <span className="hidden xl:inline">{item.label}</span>
                      </>
                    ) : (
                      item.label
                    )}
                  </span>
                  <ChevronDown
                    className={`w-3.5 h-3.5 shrink-0 transition-transform ${isOpen ? 'rotate-180 text-[#fde68a]' : 'text-sky-200'
                      }`}
                  />
                </button>

                {isOpen && (
                  <div className={`absolute ${alignRight ? 'right-0' : 'left-0'} top-full pt-1.5 z-50 w-64`}>
                    <div className="bg-white rounded-2xl border border-[#cbe2f5] shadow-xl shadow-[#11284d]/15 p-2 space-y-0.5">
                      {item.children.map((sub) => (
                        <Link
                          key={sub.to}
                          to={sub.to}
                          onClick={() => setActiveDesktopMenu(null)}
                          className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-medium transition-colors ${`${location.pathname}${location.search}` === sub.to
                              ? 'bg-[#e6f2fb] text-[#0e79b8] font-semibold'
                              : 'text-slate-700 hover:bg-[#f3f8fd] hover:text-[#0e79b8]'
                            }`}
                        >
                          <ArrowRight className="w-3 h-3 text-[#0e79b8] shrink-0" />
                          <span>{sub.label}</span>
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            );
          })}

          <button
            type="button"
            onClick={() => {
              setActiveDesktopMenu(null);
              setInfoDrawerOpen(true);
            }}
            aria-label="Open institute contact and enquiry drawer"
            aria-expanded={infoDrawerOpen}
            className="ml-1 p-2 rounded-xl text-white hover:bg-[#0e79b8] hover:text-[#fde68a] transition-all duration-200 cursor-pointer shrink-0"
          >
            <Menu className="w-5 h-5" />
          </button>
        </nav>
      </div>

      {/* Centered Welcome Strip */}
      <div className="hidden lg:block bg-[#f3f8fd] border-b border-[#cbe2f5]">
        <div className="max-w-7xl mx-auto px-4 py-1 text-center text-xs font-bold tracking-wide text-[#11284d]">
          Welcome to <span className="text-[#0e79b8]">SRL Computer Institute</span>
          <span className="mx-2 text-[#b29556]">•</span>
          <span className="font-semibold text-slate-600">Skills • Technology • Education</span>
        </div>
      </div>

      {/* Right-Side Mobile Navigation Drawer (Sections with Expandable Dropdowns) */}
      {mobileOpen && (
        <div
          className="lg:hidden fixed inset-0 z-50 flex justify-end bg-[#0a1933]/55 backdrop-blur-[1px]"
          onClick={() => setOpenKey(null)}
        >
          <aside
            aria-label="Mobile Navigation"
            className="w-80 max-w-[86vw] bg-white h-full overflow-y-auto shadow-2xl border-l border-[#cbe2f5] flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-4 py-3.5 bg-[#11284d] text-white flex items-center justify-between gap-3">
              <div className="flex items-center gap-2.5 min-w-0">
                <img
                  src="/images/srl-emblem.png"
                  alt="SRL Computer Institute"
                  className="h-8 w-auto bg-white rounded-lg px-1.5 py-0.5 object-contain shrink-0"
                />
                <div className="leading-tight truncate">
                  <div className="font-display font-bold text-xs tracking-wide truncate">
                    SRL COMPUTER INSTITUTE
                  </div>
                  <div className="text-[9px] text-[#c8a762] font-semibold uppercase tracking-wider">
                    Navigation Menu
                  </div>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setOpenKey(null)}
                aria-label="Close mobile menu"
                className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white cursor-pointer shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <nav className="flex-1 px-3 py-4 space-y-1.5">
              {NAV_ITEMS.map((item) => {
                const Icon = item.icon;
                const active = isNavItemActive(item);

                if (!item.children) {
                  return (
                    <NavLink
                      key={item.to}
                      to={item.to}
                      end={item.to === '/'}
                      onClick={() => setOpenKey(null)}
                      className={`flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl text-sm font-semibold transition-colors ${active
                          ? 'bg-[#e6f2fb] text-[#0e79b8]'
                          : 'text-[#11284d] hover:bg-[#f3f8fd]'
                        }`}
                    >
                      {Icon && <Icon className="w-4 h-4 text-[#0e79b8] shrink-0" />}
                      <span>{item.label}</span>
                    </NavLink>
                  );
                }

                const isExpanded = mobileExpandedSection === item.label;

                return (
                  <div key={item.label} className="rounded-xl overflow-hidden">
                    <button
                      type="button"
                      aria-expanded={isExpanded}
                      onClick={() =>
                        setMobileExpandedSection((prev) =>
                          prev === item.label ? null : item.label
                        )
                      }
                      className={`w-full flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-xl text-sm font-semibold transition-colors cursor-pointer ${active || isExpanded
                          ? 'bg-[#e6f2fb] text-[#0e79b8]'
                          : 'text-[#11284d] hover:bg-[#f3f8fd]'
                        }`}
                    >
                      <span className="inline-flex items-center gap-2.5">
                        {Icon && <Icon className="w-4 h-4 text-[#0e79b8] shrink-0" />}
                        <span>{item.label}</span>
                      </span>
                      <ChevronDown
                        className={`w-4 h-4 text-slate-500 transition-transform duration-200 ${isExpanded ? 'rotate-180 text-[#0e79b8]' : ''
                          }`}
                      />
                    </button>

                    {isExpanded && (
                      <div className="mt-1 ml-4 pl-3 border-l-2 border-[#cbe2f5] space-y-1 pb-1">
                        {item.children.map((sub) => (
                          <Link
                            key={sub.to}
                            to={sub.to}
                            onClick={() => setOpenKey(null)}
                            className={`flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-medium transition-colors ${`${location.pathname}${location.search}` === sub.to
                                ? 'bg-[#e6f2fb] text-[#0e79b8] font-semibold'
                                : 'text-slate-700 hover:bg-[#f3f8fd] hover:text-[#0e79b8]'
                              }`}
                          >
                            <ArrowRight className="w-3 h-3 text-[#0e79b8] shrink-0" />
                            <span>{sub.label}</span>
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}
            </nav>

            <div className="p-4 border-t border-[#cbe2f5] bg-[#f3f8fd] space-y-2.5">
              <Link
                to="/admission"
                onClick={() => setOpenKey(null)}
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-white hover:bg-[#e6f2fb] text-[#11284d] border border-[#cbe2f5] text-xs font-semibold shadow-xs transition-colors"
              >
                <UserPlus className="w-3.5 h-3.5 text-[#0e79b8]" />
                <span>Apply Now (Admission)</span>
              </Link>
              <Link
                to="/student-login"
                onClick={() => setOpenKey(null)}
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#11284d] hover:bg-[#0e79b8] text-white text-xs font-semibold shadow-xs transition-colors"
              >
                <LogIn className="w-3.5 h-3.5 text-[#c8a762]" />
                <span>Student Portal Login</span>
              </Link>
              <button
                type="button"
                onClick={() => {
                  setOpenKey(null);
                  setInfoDrawerOpen(true);
                }}
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-brand-gradient text-white text-xs font-semibold shadow-xs cursor-pointer"
              >
                <Mail className="w-3.5 h-3.5" />
                <span>Contact Info &amp; Quick Enquiry</span>
              </button>
            </div>
          </aside>
        </div>
      )}

      {/* Right-Side Institute Info & Quick Enquiry Drawer */}
      {infoDrawerOpen && (
        <div
          className="fixed inset-0 z-50 flex justify-end bg-[#0a1933]/55 backdrop-blur-[1px]"
          onClick={() => setInfoDrawerOpen(false)}
        >
          <aside
            aria-label="Contact Information and Quick Enquiry"
            className="relative w-full max-w-sm bg-white h-full overflow-y-auto shadow-2xl border-l border-[#cbe2f5] p-6 space-y-6 animate-fade-up"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setInfoDrawerOpen(false)}
              aria-label="Close drawer"
              className="absolute top-4 right-4 p-2 rounded-full bg-[#f3f8fd] hover:bg-[#e6f2fb] text-[#11284d] border border-[#cbe2f5] cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            {/* Centered Official SRL Logo */}
            <div className="pt-2 flex justify-center">
              <img
                src="/images/srl-logo.jpg"
                alt="SRL Computer Institute"
                className="h-28 w-auto object-contain rounded-xl"
              />
            </div>

            {/* Contact Information */}
            <div className="space-y-3">
              <h3 className="font-display font-bold text-lg text-[#11284d]">
                Contact Information
              </h3>
              <ul className="space-y-2.5 text-xs sm:text-sm text-slate-600">
                <li className="flex items-start gap-2.5">
                  <Phone className="w-4 h-4 text-[#0e79b8] shrink-0 mt-0.5" />
                  <span>{INSTITUTE_INFO.phones.slice(0, 2).join(' , ')}</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Mail className="w-4 h-4 text-[#0e79b8] shrink-0 mt-0.5" />
                  <span>{INSTITUTE_INFO.email}</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-[#b29556] shrink-0 mt-0.5" />
                  <span>{INSTITUTE_INFO.address}</span>
                </li>
              </ul>


            </div>

            {/* Ready to Get Started Quick Enquiry Form */}
            <div className="pt-2 border-t border-slate-100 space-y-3">
              <h3 className="font-display font-bold text-lg text-[#11284d]">
                Ready to Get Started?
              </h3>

              {drawerSent ? (
                <div className="p-5 rounded-2xl bg-[#f3f8fd] border border-[#cbe2f5] text-center space-y-3">
                  <CheckCircle2 className="w-8 h-8 text-[#0e79b8] mx-auto" />
                  <p className="text-sm font-bold text-[#11284d]">Message Received!</p>
                  <p className="text-xs text-slate-600">
                    Thank you, <strong>{drawerForm.name}</strong>. Our counselors will call you at{' '}
                    <strong>{drawerForm.phone}</strong>.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setDrawerSent(false);
                      setDrawerForm({ name: '', email: '', phone: '', subject: '', message: '' });
                    }}
                    className="px-4 py-2 rounded-xl bg-[#11284d] text-white text-xs font-semibold cursor-pointer"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleDrawerSubmit} className="space-y-3 text-xs">
                  <div>
                    <label className="block font-semibold text-[#11284d] mb-1">
                      Your Full Name : <span className="text-rose-500">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      value={drawerForm.name}
                      onChange={(e) => setDrawerForm((p) => ({ ...p, name: e.target.value }))}
                      placeholder="Enter Full Name"
                      className="w-full px-3 py-2.5 rounded-lg border border-[#cbe2f5] bg-[#f3f8fd]/50 text-[#11284d] focus:outline-none focus:border-[#0e79b8]"
                    />
                  </div>
                  <div>
                    <label className="block font-semibold text-[#11284d] mb-1">
                      Your Email Id :
                    </label>
                    <input
                      type="email"
                      value={drawerForm.email}
                      onChange={(e) => setDrawerForm((p) => ({ ...p, email: e.target.value }))}
                      placeholder="Enter Email ID"
                      className="w-full px-3 py-2.5 rounded-lg border border-[#cbe2f5] bg-[#f3f8fd]/50 text-[#11284d] focus:outline-none focus:border-[#0e79b8]"
                    />
                  </div>
                  <div>
                    <label className="block font-semibold text-[#11284d] mb-1">
                      Your Mobile Number : <span className="text-rose-500">*</span>
                    </label>
                    <input
                      type="tel"
                      required
                      value={drawerForm.phone}
                      onChange={(e) => setDrawerForm((p) => ({ ...p, phone: e.target.value }))}
                      placeholder="Enter Mobile Number"
                      className="w-full px-3 py-2.5 rounded-lg border border-[#cbe2f5] bg-[#f3f8fd]/50 text-[#11284d] focus:outline-none focus:border-[#0e79b8]"
                    />
                  </div>
                  <div>
                    <label className="block font-semibold text-[#11284d] mb-1">
                      Subject : <span className="text-rose-500">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      value={drawerForm.subject}
                      onChange={(e) => setDrawerForm((p) => ({ ...p, subject: e.target.value }))}
                      placeholder="Enter Subject"
                      className="w-full px-3 py-2.5 rounded-lg border border-[#cbe2f5] bg-[#f3f8fd]/50 text-[#11284d] focus:outline-none focus:border-[#0e79b8]"
                    />
                  </div>
                  <div>
                    <label className="block font-semibold text-[#11284d] mb-1">
                      Your message : <span className="text-rose-500">*</span>
                    </label>
                    <textarea
                      rows={3}
                      required
                      value={drawerForm.message}
                      onChange={(e) => setDrawerForm((p) => ({ ...p, message: e.target.value }))}
                      placeholder="Enter Message"
                      className="w-full px-3 py-2.5 rounded-lg border border-[#cbe2f5] bg-[#f3f8fd]/50 text-[#11284d] focus:outline-none focus:border-[#0e79b8]"
                    />
                  </div>
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-brand-gradient hover:opacity-95 text-white text-xs font-semibold shadow-xs cursor-pointer"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>Send message</span>
                  </button>
                </form>
              )}
            </div>
          </aside>
        </div>
      )}
    </header>
  );
}
