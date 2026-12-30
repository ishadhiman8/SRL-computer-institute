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
  '/courses': 'All 31 Courses — Diploma, NIELIT, Certificate & Coaching | SRL Computer Institute',
  '/courses/diploma': 'Diploma Courses | SRL Computer Institute',
  '/courses/adca': 'ADCA — Advance Diploma in Computer Application | SRL Computer Institute',
  '/courses/pgdca': 'PGDCA — Post Graduate Diploma in Computer Applications | SRL Computer Institute',
  '/courses/dca': 'DCA — Diploma in Computer Applications | SRL Computer Institute',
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
  '/courses/bca': 'Beginners Computer Application | SRL Computer Institute',
  '/courses/dit': 'DIT — Diploma in Information Technology | SRL Computer Institute',
  '/courses/dfa': 'DFA — Diploma in Financial Accounting | SRL Computer Institute',
  '/courses/ddp': 'DDP — Diploma in Desktop Publishing | SRL Computer Institute',
  '/courses/dwt': 'DWT — Diploma in Web Technology | SRL Computer Institute',
  '/courses/deca': 'DECA — Diploma in Application E-Commerce | SRL Computer Institute',
  '/courses/dita': 'DITA — Diploma in IT Applications | SRL Computer Institute',
  '/courses/mdca': 'MDCA — Master Diploma in Computer Accounting | SRL Computer Institute',
  '/courses/adit': 'ADIT — Advance Diploma in Information Technology | SRL Computer Institute',
  '/courses/adhn': 'ADHN — Advance Diploma in Hardware Networking | SRL Computer Institute',
  '/courses/dam': 'DAM — Diploma in Application Management | SRL Computer Institute',
  '/courses/mca-trainer': 'Master Trainer Computer Application | SRL Computer Institute',
  '/courses/addp': 'ADDP — Advance Diploma in Desktop Publishing | SRL Computer Institute',
  '/courses/adom': 'ADOM — Advance Diploma in Office Management | SRL Computer Institute',
  '/courses/doam': 'DOAM — Diploma in Office Application & Management | SRL Computer Institute',
  '/courses/english-speaking': 'English Speaking Course | SRL Computer Institute',
  '/courses/physics-coaching': 'Physics Coaching (Class 9–12) | SRL Computer Institute',
  '/courses/chemistry-coaching': 'Chemistry Coaching (Class 9–12) | SRL Computer Institute',
  '/courses/maths-coaching': 'Maths Coaching (Class 9–12) | SRL Computer Institute',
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
