import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

const ROUTE_TITLES = {
  '/': 'SRL Computer Institute — Skills • Technology • Education',
  '/about': 'About Us | SRL Computer Institute',
  '/director-message': 'Director Message | SRL Computer Institute',
  '/prospectus': 'Our Prospectus | SRL Computer Institute',
  '/sample-certificate': 'Marksheet & Certificate Sample | SRL Computer Institute',
  '/our-centers': 'Our Centers | SRL Computer Institute',
  '/accreditations': 'Our Centers & Accreditations | SRL Computer Institute',
  '/franchise/apply': 'Apply For Franchise | SRL Computer Institute',
  '/franchise/agreement': 'Franchise Agreement | SRL Computer Institute',
  '/courses': 'Courses — ADCA, PGDCA, CCC, Tally, Hardware, Office MS IT & Typing | SRL Computer Institute',
  '/courses/diploma': 'Diploma Courses (ADCA, PGDCA, DHM & Office – MS IT) | SRL Computer Institute',
  '/courses/adca': 'ADCA — Advance Diploma in Computer Application | SRL Computer Institute',
  '/courses/pgdca': 'PGDCA — Post Graduate Diploma in Computer Applications | SRL Computer Institute',
  '/courses/dhm': 'Hardware Maintenance — Diploma in Hardware Maintenance | SRL Computer Institute',
  '/courses/office-ms-it': 'Office – MS IT — Diploma in Office – MS IT | SRL Computer Institute',
  '/courses/nielit': 'NIELIT CCC Course | SRL Computer Institute',
  '/courses/ccc': 'CCC — Course on Computer Concepts | SRL Computer Institute',
  '/courses/typing': 'Typing — Hindi & English Typing Course | SRL Computer Institute',
  '/courses/computer-basics': 'Computer Basics Course | SRL Computer Institute',
  '/courses/coa': 'COA — Certificate in Office Automation | SRL Computer Institute',
  '/courses/cet-english-typing': 'CET — Certificate in English Typing | SRL Computer Institute',
  '/courses/tally': 'Certificate in Tally | SRL Computer Institute',
  '/courses/cht-hindi-typing': 'CHT — Certificate in Hindi Typing | SRL Computer Institute',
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
