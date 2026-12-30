import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { noticesData as fallbackNotices } from '../data/notices';
import { newsData as fallbackNews } from '../data/news';
import {
  eventsData as fallbackEvents,
  photoGalleryData as fallbackPhotos,
  videoGalleryData as fallbackVideos,
} from '../data/events';
import { blogsData as fallbackBlogs } from '../data/blogs';
import { facultyData as fallbackFaculty } from '../data/faculty';
import { facilitiesData as fallbackFacilities, studentLifeItems as fallbackStudentLife } from '../data/facilities';
import {
  downloadsData as fallbackDownloads,
  mandatoryDisclosures as fallbackDisclosures,
  alumniProfiles as fallbackAlumni,
} from '../data/testimonials';

const DataContext = createContext(null);

const defaultFacultyDepts = [
  { id: 1, name: 'Pharmaceutics' },
  { id: 2, name: 'Pharmaceutical Chemistry' },
  { id: 3, name: 'Pharmacology' },
  { id: 4, name: 'Pharmacognosy' },
  { id: 5, name: 'Pharmaceutical Analysis' },
  { id: 6, name: 'Pharmacy Practice' },
];

const defaultFacilityCats = [
  { id: 1, name: 'Academic' },
  { id: 2, name: 'Research' },
  { id: 3, name: 'Campus' },
];

export function DataProvider({ children }) {
  const [notices, setNotices] = useState(fallbackNotices);
  const [news, setNews] = useState(fallbackNews);
  const [events, setEvents] = useState(fallbackEvents);
  const [blogs, setBlogs] = useState(fallbackBlogs);
  const [faculty, setFaculty] = useState(fallbackFaculty);
  const [facultyDepartments, setFacultyDepartments] = useState(defaultFacultyDepts);
  const [photos, setPhotos] = useState(fallbackPhotos);
  const [videos, setVideos] = useState(fallbackVideos);
  const [downloads, setDownloads] = useState(fallbackDownloads);
  const [disclosures, setDisclosures] = useState(fallbackDisclosures);
  const [facilities, setFacilities] = useState(fallbackFacilities);
  const [facilityCategories, setFacilityCategories] = useState(defaultFacilityCats);
  const [studentLife, setStudentLife] = useState(fallbackStudentLife);
  const [alumni, setAlumni] = useState(fallbackAlumni);
  const [seo, setSeo] = useState({
    pages: [],
    schemas: [],
    settings: {
      gaId: '',
      gtmId: '',
      metaPixelId: '',
      customHeadCode: '',
      customBodyCode: '',
    },
  });
  const [dbConnected, setDbConnected] = useState(false);
  const [loading, setLoading] = useState(true);

  const refreshData = useCallback(async () => {
    try {
      const res = await fetch('/api/public/all');
      if (!res.ok) throw new Error('API unavailable');
      const data = await res.json();
      if (Array.isArray(data.notices)) setNotices(data.notices);
      if (Array.isArray(data.news)) setNews(data.news);
      if (Array.isArray(data.events)) setEvents(data.events);
      if (Array.isArray(data.blogs)) setBlogs(data.blogs);
      if (Array.isArray(data.faculty)) setFaculty(data.faculty);
      if (Array.isArray(data.facultyDepartments)) setFacultyDepartments(data.facultyDepartments);
      if (Array.isArray(data.photos)) setPhotos(data.photos);
      if (Array.isArray(data.videos)) setVideos(data.videos);
      if (Array.isArray(data.downloads)) setDownloads(data.downloads);
      if (Array.isArray(data.disclosures)) setDisclosures(data.disclosures);
      if (Array.isArray(data.facilities)) setFacilities(data.facilities);
      if (Array.isArray(data.facilityCategories)) setFacilityCategories(data.facilityCategories);
      if (Array.isArray(data.studentLife)) setStudentLife(data.studentLife);
      if (Array.isArray(data.alumni)) setAlumni(data.alumni);
      if (data.seo && typeof data.seo === 'object') setSeo(data.seo);
      setDbConnected(true);
    } catch {
      // Fallback to local static data when backend/MySQL is offline
      setDbConnected(false);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    refreshData();

    const handleStorage = (e) => {
      if (e.key === 'sips_data_updated') {
        refreshData();
      }
    };
    const handleFocus = () => {
      refreshData();
    };

    window.addEventListener('storage', handleStorage);
    window.addEventListener('focus', handleFocus);
    return () => {
      window.removeEventListener('storage', handleStorage);
      window.removeEventListener('focus', handleFocus);
    };
  }, [refreshData]);

  return (
    <DataContext.Provider
      value={{
        notices,
        news,
        events,
        blogs,
        faculty,
        facultyDepartments,
        photos,
        videos,
        downloads,
        disclosures,
        facilities,
        facilityCategories,
        studentLife,
        alumni,
        seo,
        dbConnected,
        loading,
        refreshData,
      }}
    >
      {children}
    </DataContext.Provider>
  );
}

export function useSiteData() {
  const ctx = useContext(DataContext);
  if (!ctx) {
    return {
      notices: fallbackNotices,
      news: fallbackNews,
      events: fallbackEvents,
      blogs: fallbackBlogs,
      faculty: fallbackFaculty,
      facultyDepartments: defaultFacultyDepts,
      photos: fallbackPhotos,
      videos: fallbackVideos,
      downloads: fallbackDownloads,
      disclosures: fallbackDisclosures,
      facilities: fallbackFacilities,
      facilityCategories: defaultFacilityCats,
      studentLife: fallbackStudentLife,
      alumni: fallbackAlumni,
      seo: { pages: [], schemas: [], settings: {} },
      dbConnected: false,
      loading: false,
      refreshData: async () => {},
    };
  }
  return ctx;
}
