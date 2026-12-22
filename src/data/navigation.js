export const mainNavigation = [
  {
    label: 'About Us',
    path: '/about',
    children: [
      { label: 'Institutional Overview', path: '/about', desc: 'History, campus & academic ethos' },
      { label: 'Vision & Mission', path: '/vision-mission', desc: 'Core values & strategic objectives' },
      { label: "Chairman's Message", path: '/chairman-message', desc: 'Leadership perspective & governance' },
      { label: "Principal's Message", path: '/principal-message', desc: 'Academic vision & student welcome' },
      { label: 'Institutional Committees', path: '/committees', desc: 'Statutory cells & IQAC' },
    ],
  },
  {
    label: 'Academics',
    path: '/courses',
    megaMenu: true,
    columns: [
      {
        heading: 'Academic Programs',
        links: [
          { label: 'Courses Offered', path: '/courses', desc: 'D.Pharm, B.Pharm & M.Pharm overview' },
          { label: 'Diploma in Pharmacy (D.Pharm)', path: '/courses/d-pharm', desc: '2-Year foundational program' },
          { label: 'Bachelor of Pharmacy (B.Pharm)', path: '/courses/b-pharm', desc: '4-Year undergraduate degree' },
          { label: 'Master of Pharmacy (M.Pharm)', path: '/courses/m-pharm', desc: '2-Year postgraduate specialization' },
        ],
      },
      {
        heading: 'Departments & Faculty',
        links: [
          { label: 'Academic Departments', path: '/departments', desc: '6 specialized pharmacy departments' },
          { label: 'Faculty Directory', path: '/faculty', desc: 'Experienced professors & researchers' },
          { label: 'Download Centre', path: '/downloads', desc: 'Academic calendar, syllabus & forms' },
          { label: 'Mandatory Disclosure', path: '/mandatory-disclosure', desc: 'Regulatory & PCI documents' },
        ],
      },
    ],
  },
  {
    label: 'Admissions',
    path: '/admission',
    children: [
      { label: 'Admission Process & Apply', path: '/admission', desc: 'Eligibility, dates & online enquiry' },
      { label: 'Fee Structure', path: '/fee-structure', desc: 'Transparent semester-wise fee details' },
      { label: 'Scholarships & Aid', path: '/scholarship', desc: 'Govt. & merit scholarship guidance' },
      { label: 'Admissions FAQ', path: '/faq', desc: 'Common questions answered' },
    ],
  },
  {
    label: 'Campus',
    path: '/infrastructure',
    children: [
      { label: 'Infrastructure & Labs', path: '/infrastructure', desc: 'Laboratories, library & classrooms' },
      { label: 'Student Life', path: '/student-life', desc: 'Clubs, sports, cultural & NSS' },
      { label: 'Photo Gallery', path: '/photo-gallery', desc: 'Campus, labs & events photography' },
      { label: 'Video Gallery', path: '/video-gallery', desc: 'Campus tour & student voices' },
    ],
  },
  {
    label: 'Research',
    path: '/research',
    children: [
      { label: 'Research & Development', path: '/research', desc: 'Projects, publications & innovation' },
      { label: 'Training & Internship', path: '/training-internship', desc: 'Hospital training & industrial visits' },
    ],
  },
  {
    label: 'Placement',
    path: '/placement',
    children: [
      { label: 'Placement Cell', path: '/placement', desc: 'Career guidance & industry exposure' },
      { label: 'Alumni Network', path: '/alumni', desc: 'Alumni stories, meet & registration' },
    ],
  },
  {
    label: 'Notices & Events',
    path: '/notices',
    children: [
      { label: 'Notice Board', path: '/notices', desc: 'Academic, exam & admission circulars' },
      { label: 'News & Events', path: '/news-events', desc: 'Seminars, workshops & announcements' },
    ],
  },
  { label: 'Blogs', path: '/blogs' },
  { label: 'Contact Us', path: '/contact' },
];

export const quickAccessLinks = [
  {
    id: 'qa-admission',
    title: 'Online Admission',
    subtitle: 'Apply for 2026–27',
    path: '/admission',
    icon: 'GraduationCap',
  },
  {
    id: 'qa-prospectus',
    title: 'Download Prospectus',
    subtitle: 'Programs & Campus Guide',
    path: '/downloads',
    icon: 'FileDown',
  },
  {
    id: 'qa-notices',
    title: 'Notice Board',
    subtitle: 'Latest Circulars & Orders',
    path: '/notices',
    icon: 'Bell',
  },
  {
    id: 'qa-calendar',
    title: 'Academic Calendar',
    subtitle: 'Semester Schedule',
    path: '/downloads',
    icon: 'CalendarDays',
  },
  {
    id: 'qa-portal',
    title: 'Student Portal',
    subtitle: 'Resources & Downloads',
    path: '/downloads',
    icon: 'UserCheck',
  },
  {
    id: 'qa-results',
    title: 'Examination Results',
    subtitle: 'University & Internal Notices',
    path: '/notices',
    icon: 'Award',
  },
];
