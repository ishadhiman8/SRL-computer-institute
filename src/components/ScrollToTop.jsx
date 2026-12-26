import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

const ROUTE_TITLES = {
  '/': 'SRL Computer Institute — Skills • Technology • Education',
  '/about': 'About Us | SRL Computer Institute',
  '/director-message': 'Director Message | SRL Computer Institute',
  '/prospectus': 'Our Prospectus | SRL Computer Institute',
  '/sample-certificate': 'Marksheet & Certificate Sample | SRL Computer Institute',
  '/courses': 'ADCA, PGDCA & CCC Courses | SRL Computer Institute',
  '/courses/diploma': 'Diploma Courses (ADCA & PGDCA) | SRL Computer Institute',
  '/courses/adca': 'ADCA — Advance Diploma in Computer Application | SRL Computer Institute',
  '/courses/pgdca': 'PGDCA — Post Graduate Diploma in Computer Applications | SRL Computer Institute',
  '/courses/nielit': 'NIELIT CCC Course | SRL Computer Institute',
  '/courses/ccc': 'CCC — Course on Computer Concepts | SRL Computer Institute',
  '/faculty': 'Our Faculty | SRL Computer Institute',
  '/admission': 'Admission Enquiry | SRL Computer Institute',
  '/apply-for-job': 'Apply for Job | SRL Computer Institute',
  '/gallery': 'Campus Gallery | SRL Computer Institute',
  '/events': 'Events & News | SRL Computer Institute',
  '/student-login': 'Student Login | SRL Computer Institute',
  '/student-zone/verify-registration': 'Verify Registration | SRL Computer Institute',
  '/student-zone/verify-certificate': 'Verify Certificate | SRL Computer Institute',
  '/student-zone/admit-card': 'Download Admit Card | SRL Computer Institute',
  '/student-zone/exam-enroll': 'Exam Enroll Form | SRL Computer Institute',
  '/student-zone/online-exam': 'Online Exam (CBT) | SRL Computer Institute',
  '/faq': 'Frequently Asked Questions | SRL Computer Institute',
  '/contact': 'Contact Us | SRL Computer Institute',
};

export default function ScrollToTop() {
  const { pathname, search, hash } = useLocation();

  useEffect(() => {
    document.title = ROUTE_TITLES[pathname] || 'SRL Computer Institute';
    if (hash) {
      const target = document.getElementById(hash.slice(1));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        return;
      }
    }
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname, search, hash]);

  return null;
}
