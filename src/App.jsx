import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout';
import ScrollToTop from './components/ScrollToTop';
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import DirectorMessagePage from './pages/DirectorMessagePage';
import ProspectusPage from './pages/ProspectusPage';
import SampleCertificatePage from './pages/SampleCertificatePage';
import AccreditationsPage from './pages/AccreditationsPage';
import FranchiseApplyPage from './pages/FranchiseApplyPage';
import FranchiseAgreementPage from './pages/FranchiseAgreementPage';
import CoursesPage from './pages/CoursesPage';
import NielitCoursesPage from './pages/NielitCoursesPage';
import CourseDetailPage from './pages/CourseDetailPage';
import FacultyPage from './pages/FacultyPage';
import AdmissionPage from './pages/AdmissionPage';
import ApplyForJobPage from './pages/ApplyForJobPage';
import GalleryPage from './pages/GalleryPage';
import EventsPage from './pages/EventsPage';
import StudentLoginPage from './pages/StudentLoginPage';
import StudentExamToolsPage from './pages/StudentExamToolsPage';
import VerifyRegistrationPage from './pages/VerifyRegistrationPage';
import VerifyCertificatePage from './pages/VerifyCertificatePage';
import FaqPage from './pages/FaqPage';
import ContactPage from './pages/ContactPage';

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<HomePage />} />
          <Route path="about" element={<AboutPage />} />
          <Route path="director-message" element={<DirectorMessagePage />} />
          <Route path="prospectus" element={<ProspectusPage />} />
          <Route path="sample-certificate" element={<SampleCertificatePage />} />
          <Route path="our-centers" element={<AccreditationsPage />} />
          <Route path="accreditations" element={<AccreditationsPage />} />
          <Route path="franchise/apply" element={<FranchiseApplyPage />} />
          <Route path="franchise/agreement" element={<FranchiseAgreementPage />} />
          <Route path="courses" element={<CoursesPage key="all" />} />
          <Route path="courses/diploma" element={<CoursesPage key="diploma" streamSlug="diploma" />} />
          <Route path="courses/nielit" element={<NielitCoursesPage />} />
          <Route path="courses/certificate" element={<CoursesPage key="certificate" streamSlug="certificate" />} />
          <Route path="courses/software" element={<Navigate to="/courses" replace />} />
          <Route path="courses/university" element={<Navigate to="/courses" replace />} />
          <Route path="courses/:courseId" element={<CourseDetailPage />} />
          <Route path="faculty" element={<FacultyPage />} />
          <Route path="admission" element={<AdmissionPage />} />
          <Route path="apply-for-job" element={<ApplyForJobPage />} />
          <Route path="gallery" element={<GalleryPage />} />
          <Route path="events" element={<EventsPage />} />
          <Route path="student-login" element={<StudentLoginPage />} />
          <Route path="student-zone/verify-registration" element={<VerifyRegistrationPage />} />
          <Route path="student-zone/verify-certificate" element={<VerifyCertificatePage />} />
          <Route path="student-zone/admit-card" element={<StudentExamToolsPage key="admit" section="admit" />} />
          <Route path="student-zone/exam-enroll" element={<StudentExamToolsPage key="exam-enroll" section="exam-enroll" />} />
          <Route path="student-zone/online-exam" element={<StudentExamToolsPage key="cbt" section="cbt" />} />
          <Route path="faq" element={<FaqPage />} />
          <Route path="contact" element={<ContactPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
