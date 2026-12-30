import { Suspense, lazy } from 'react';
import { Routes, Route } from 'react-router-dom';
import MainLayout from './layouts/MainLayout';
import Loading from './components/common/Loading';
import ProtectedRoute from './components/admin/ProtectedRoute';
import TrackingScripts from './components/common/TrackingScripts';

const AdminLogin = lazy(() => import('./pages/admin/AdminLogin'));
const AdminDashboard = lazy(() => import('./pages/admin/AdminDashboard'));

const Home = lazy(() => import('./pages/Home'));
const About = lazy(() => import('./pages/About'));
const VisionMission = lazy(() => import('./pages/VisionMission'));
const ChairmanMessagePage = lazy(() => import('./pages/ChairmanMessagePage'));
const PrincipalMessagePage = lazy(() => import('./pages/PrincipalMessagePage'));
const Courses = lazy(() => import('./pages/Courses'));
const CourseDetails = lazy(() => import('./pages/CourseDetails'));
const Departments = lazy(() => import('./pages/Departments'));
const Faculty = lazy(() => import('./pages/Faculty'));
const Infrastructure = lazy(() => import('./pages/Infrastructure'));
const Research = lazy(() => import('./pages/Research'));
const TrainingInternship = lazy(() => import('./pages/TrainingInternship'));
const Placement = lazy(() => import('./pages/Placement'));
const Admission = lazy(() => import('./pages/Admission'));
const FeeStructure = lazy(() => import('./pages/FeeStructure'));
const Scholarship = lazy(() => import('./pages/Scholarship'));
const StudentLifePage = lazy(() => import('./pages/StudentLifePage'));
const NewsEvents = lazy(() => import('./pages/NewsEvents'));
const NoticeBoard = lazy(() => import('./pages/NoticeBoard'));
const NoticeDetails = lazy(() => import('./pages/NoticeDetails'));
const Blogs = lazy(() => import('./pages/Blogs'));
const BlogDetails = lazy(() => import('./pages/BlogDetails'));
const PhotoGallery = lazy(() => import('./pages/PhotoGallery'));
const VideoGallery = lazy(() => import('./pages/VideoGallery'));
const Alumni = lazy(() => import('./pages/Alumni'));
const Committees = lazy(() => import('./pages/Committees'));
const MandatoryDisclosure = lazy(() => import('./pages/MandatoryDisclosure'));
const DownloadCentre = lazy(() => import('./pages/DownloadCentre'));
const FAQ = lazy(() => import('./pages/FAQ'));
const Contact = lazy(() => import('./pages/Contact'));
const PrivacyPolicy = lazy(() => import('./pages/PrivacyPolicy'));
const TermsConditions = lazy(() => import('./pages/TermsConditions'));
const NotFound = lazy(() => import('./pages/NotFound'));

export default function App() {
  return (
    <Suspense fallback={<Loading />}>
      <TrackingScripts />
      <Routes>
        <Route path="/admin/login" element={<AdminLogin />} />
        <Route
          path="/admin"
          element={
            <ProtectedRoute>
              <AdminDashboard />
            </ProtectedRoute>
          }
        />
        <Route element={<MainLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/vision-mission" element={<VisionMission />} />
          <Route path="/chairman-message" element={<ChairmanMessagePage />} />
          <Route path="/principal-message" element={<PrincipalMessagePage />} />
          <Route path="/courses" element={<Courses />} />
          <Route path="/courses/:slug" element={<CourseDetails />} />
          <Route path="/departments" element={<Departments />} />
          <Route path="/faculty" element={<Faculty />} />
          <Route path="/infrastructure" element={<Infrastructure />} />
          <Route path="/research" element={<Research />} />
          <Route path="/training-internship" element={<TrainingInternship />} />
          <Route path="/placement" element={<Placement />} />
          <Route path="/admission" element={<Admission />} />
          <Route path="/fee-structure" element={<FeeStructure />} />
          <Route path="/scholarship" element={<Scholarship />} />
          <Route path="/student-life" element={<StudentLifePage />} />
          <Route path="/news-events" element={<NewsEvents />} />
          <Route path="/notices" element={<NoticeBoard />} />
          <Route path="/notices/:id" element={<NoticeDetails />} />
          <Route path="/blogs" element={<Blogs />} />
          <Route path="/blogs/:slug" element={<BlogDetails />} />
          <Route path="/photo-gallery" element={<PhotoGallery />} />
          <Route path="/video-gallery" element={<VideoGallery />} />
          <Route path="/alumni" element={<Alumni />} />
          <Route path="/committees" element={<Committees />} />
          <Route path="/mandatory-disclosure" element={<MandatoryDisclosure />} />
          <Route path="/downloads" element={<DownloadCentre />} />
          <Route path="/faq" element={<FAQ />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/privacy-policy" element={<PrivacyPolicy />} />
          <Route path="/terms-and-conditions" element={<TermsConditions />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </Suspense>
  );
}
