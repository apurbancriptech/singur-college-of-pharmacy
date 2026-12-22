import SEO from '../components/common/SEO';
import HeroSection from '../components/home/HeroSection';
import QuickLinks from '../components/home/QuickLinks';
import AboutSection from '../components/home/AboutSection';
import StatisticsSection from '../components/home/StatisticsSection';
import AccreditationSection from '../components/home/AccreditationSection';
import CoursesSection from '../components/home/CoursesSection';
import WhyChooseUs from '../components/home/WhyChooseUs';
import DepartmentsSection from '../components/home/DepartmentsSection';
import InfrastructureSection from '../components/home/InfrastructureSection';
import PrincipalMessage from '../components/home/PrincipalMessage';
import ChairmanMessage from '../components/home/ChairmanMessage';
import FacultySection from '../components/home/FacultySection';
import ResearchSection from '../components/home/ResearchSection';
import TrainingSection from '../components/home/TrainingSection';
import PlacementSection from '../components/home/PlacementSection';
import AdmissionSection from '../components/home/AdmissionSection';
import ScholarshipSection from '../components/home/ScholarshipSection';
import StudentLife from '../components/home/StudentLife';
import NewsSection from '../components/home/NewsSection';
import NoticeSection from '../components/home/NoticeSection';
import EventsSection from '../components/home/EventsSection';
import GallerySection from '../components/home/GallerySection';
import VideoGallerySection from '../components/home/VideoGallerySection';
import TestimonialsSection from '../components/home/TestimonialsSection';
import AlumniSection from '../components/home/AlumniSection';
import CommitteesSection from '../components/home/CommitteesSection';
import DisclosureSection from '../components/home/DisclosureSection';
import FAQSection from '../components/home/FAQSection';
import ContactSection from '../components/home/ContactSection';

export default function Home() {
  return (
    <>
      <SEO path="/" />
      <HeroSection />
      <QuickLinks />
      <AboutSection />
      <StatisticsSection />
      <AccreditationSection />
      <CoursesSection />
      <WhyChooseUs />
      {/* <DepartmentsSection /> */}
      <InfrastructureSection />
      {/* <PrincipalMessage /> */}
      {/* <ChairmanMessage /> */}
      {/* <FacultySection /> */}
      {/* <ResearchSection /> */}
      <TrainingSection />
      <PlacementSection />
      <AdmissionSection />
      <ScholarshipSection />
      <StudentLife />
      <NewsSection />
      <NoticeSection />
      <EventsSection />
      <GallerySection />
      <VideoGallerySection />
      <TestimonialsSection />
      {/* <AlumniSection /> */}
      {/* <CommitteesSection /> */}
      {/* <DisclosureSection /> */}
      <FAQSection />
      <ContactSection />
    </>
  );
}
