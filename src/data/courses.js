export const coursesData = [
  {
    id: 'd-pharm',
    slug: 'd-pharm',
    code: 'D.Pharm',
    name: 'Diploma in Pharmacy',
    shortName: 'D.Pharm',
    level: 'Diploma',
    duration: '2 Years (Annual Pattern + 500 Hours Hospital Training)',
    intake: '60 Seats (Sample Placeholder)',
    eligibility: '10+2 with Physics, Chemistry & Biology/Mathematics from a recognized board.',
    affiliationNote: 'Approved as per PCI norms (Sample Placeholder — Verify with Official Approval Letter)',
    image:
      'https://images.unsplash.com/photo-1587854692152-cbe660dbde88?auto=format&fit=crop&w=1000&q=80',
    alt: 'Pharmacy diploma students learning dispensing and compounding',
    shortDescription:
      'A foundational two-year diploma program equipping students with practical skills in dispensing, community pharmacy, hospital drug management, and basic pharmaceutics.',
    overview:
      'The Diploma in Pharmacy (D.Pharm) is designed to build competent pharmacy technicians and registered community/hospital pharmacists. The curriculum follows the Education Regulations of the Pharmacy Council of India (PCI), combining classroom instruction, laboratory practicals, and mandatory 500-hour hospital training.',
    highlights: [
      'PCI-aligned ER-2020 syllabus structure',
      'Mandatory 500 hours of practical hospital training',
      'Strong focus on dispensing, pharmacotherapeutics, and drug store management',
      'Direct pathway to B.Pharm Lateral Entry (2nd Year)',
    ],
    curriculum: [
      {
        year: 'First Year',
        subjects: [
          'Pharmaceutics',
          'Pharmaceutical Chemistry',
          'Pharmacognosy',
          'Human Anatomy & Physiology',
          'Social Pharmacy',
        ],
      },
      {
        year: 'Second Year',
        subjects: [
          'Pharmacology',
          'Community Pharmacy & Management',
          'Biochemistry & Clinical Pathology',
          'Pharmacotherapeutics',
          'Hospital & Clinical Pharmacy',
          'Pharmacy Law & Ethics',
        ],
      },
    ],
    careers: [
      'Registered Community Pharmacist',
      'Hospital & Clinical Pharmacy Technician',
      'Pharmaceutical Sales & Marketing Executive',
      'Medical Store / Wholesale Drug Entrepreneur',
      'Lateral Entry to B.Pharm (2nd Year)',
    ],
    feeSummary: '₹65,000 / Year (Sample Placeholder)',
  },
  {
    id: 'b-pharm',
    slug: 'b-pharm',
    code: 'B.Pharm',
    name: 'Bachelor of Pharmacy',
    shortName: 'B.Pharm',
    level: 'Undergraduate',
    duration: '4 Years (8 Semesters)',
    intake: '100 Seats (Sample Placeholder)',
    eligibility:
      '10+2 with Physics, Chemistry & Biology/Mathematics (min. 45% aggregate, 40% for reserved categories) and valid WBJEE / JEE Main rank as per state norms.',
    affiliationNote: 'Affiliated University & PCI Framework (Sample Placeholder — Verify Officially)',
    image:
      'https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?auto=format&fit=crop&w=1000&q=80',
    alt: 'Bachelor of Pharmacy students conducting analytical chemistry experiments',
    shortDescription:
      'A comprehensive four-year undergraduate degree covering drug formulation, medicinal chemistry, pharmacology, quality assurance, and industrial pharmacy.',
    overview:
      'The Bachelor of Pharmacy (B.Pharm) is our flagship eight-semester undergraduate degree program. It prepares graduates for core roles in pharmaceutical manufacturing, R&D, quality control, regulatory affairs, clinical research, and drug regulatory agencies, as well as competitive exams like GPAT and NIPER.',
    highlights: [
      '8-semester Choice Based Credit System (CBCS) curriculum',
      'Dedicated GPAT & NIPER preparatory mentorship',
      'Mandatory industrial training & final-year research project',
      'Hands-on training on HPLC, UV-Vis Spectrophotometer & Tablet Compression',
    ],
    curriculum: [
      {
        year: 'Semesters I & II',
        subjects: [
          'Human Anatomy & Physiology I & II',
          'Pharmaceutical Analysis I',
          'Pharmaceutics I',
          'Pharmaceutical Inorganic & Organic Chemistry',
          'Biochemistry & Pathophysiology',
        ],
      },
      {
        year: 'Semesters III & IV',
        subjects: [
          'Pharmaceutical Organic Chemistry II & III',
          'Physical Pharmaceutics I & II',
          'Pharmaceutical Microbiology',
          'Medicinal Chemistry I',
          'Pharmacology I & Pharmacognosy I',
        ],
      },
      {
        year: 'Semesters V & VI',
        subjects: [
          'Medicinal Chemistry II & III',
          'Industrial Pharmacy I',
          'Pharmacology II & III',
          'Herbal Drug Technology',
          'Biopharmaceutics & Pharmacokinetics',
          'Pharmaceutical Quality Assurance',
        ],
      },
      {
        year: 'Semesters VII & VIII',
        subjects: [
          'Instrumental Methods of Analysis',
          'Industrial Pharmacy II',
          'Pharmacy Practice & Novel Drug Delivery Systems',
          'Biostatistics & Research Methodology',
          'Practice School & Final Year Research Project',
        ],
      },
    ],
    careers: [
      'Formulation & R&D Scientist',
      'Quality Control (QC) & Quality Assurance (QA) Analyst',
      'Regulatory Affairs & Pharmacovigilance Associate',
      'Hospital & Clinical Pharmacist',
      'Drug Inspector / Government Analyst (via Competitive Exams)',
      'Higher Studies: M.Pharm / MBA (Pharma Management) / MS',
    ],
    feeSummary: '₹95,000 / Year (Sample Placeholder)',
  },
  {
    id: 'm-pharm',
    slug: 'm-pharm',
    code: 'M.Pharm',
    name: 'Master of Pharmacy (Pharmaceutics)',
    shortName: 'M.Pharm',
    level: 'Postgraduate',
    duration: '2 Years (4 Semesters)',
    intake: '15 Seats (Sample Placeholder)',
    eligibility:
      'B.Pharm degree from a PCI-approved institution with minimum 55% marks (50% for reserved categories). GPAT qualified candidates preferred.',
    affiliationNote: 'Postgraduate Specialization Framework (Sample Placeholder — Verify Officially)',
    image:
      'https://images.unsplash.com/photo-1581093588401-fbb62a02f120?auto=format&fit=crop&w=1000&q=80',
    alt: 'Postgraduate pharmacy researcher analyzing formulation stability',
    shortDescription:
      'A research-intensive two-year postgraduate program specializing in advanced drug delivery systems, formulation development, and pharmaceutical regulatory science.',
    overview:
      'The Master of Pharmacy (M.Pharm) in Pharmaceutics is tailored for graduates aiming at specialized careers in formulation R&D, novel drug delivery systems (NDDS), academic teaching, and doctoral research. The second year is dedicated to an original research thesis and peer-reviewed publication.',
    highlights: [
      'Dedicated postgraduate formulation & characterization laboratory',
      'One-year full-time research dissertation under Ph.D. guides',
      'Support for conference presentations and journal publications',
      'Industry-aligned training in QbD (Quality by Design) and stability testing',
    ],
    curriculum: [
      {
        year: 'Semester I & II',
        subjects: [
          'Modern Pharmaceutical Analytical Techniques',
          'Drug Delivery Systems',
          'Modern Pharmaceutics',
          'Regulatory Affairs & Intellectual Property Rights',
          'Molecular Pharmaceutics (Nano Technology & Targeted DDS)',
          'Advanced Biopharmaceutics & Pharmacokinetics',
        ],
      },
      {
        year: 'Semester III & IV',
        subjects: [
          'Research Methodology & Biostatistics',
          'Journal Club & Research Colloquium',
          'Original Research Dissertation & Thesis Defense',
        ],
      },
    ],
    careers: [
      'Senior Formulation & R&D Scientist',
      'Assistant Professor in Pharmacy Institutions',
      'Regulatory Affairs & IPR Specialist',
      'Clinical Research & Bioavailability/Bioequivalence (BA/BE) Lead',
      'Doctoral Research (Ph.D.) in India & Abroad',
    ],
    feeSummary: '₹1,15,000 / Year (Sample Placeholder)',
  },
];
