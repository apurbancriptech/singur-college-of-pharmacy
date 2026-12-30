-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Host: 127.0.0.1:3306
-- Generation Time: Dec 30, 2026 at 01:16 PM
-- Server version: 9.1.0
-- PHP Version: 8.3.14

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `singur_pharmacy`
--

-- --------------------------------------------------------

--
-- Table structure for table `admin_users`
--

DROP TABLE IF EXISTS `admin_users`;
CREATE TABLE IF NOT EXISTS `admin_users` (
  `id` int NOT NULL AUTO_INCREMENT,
  `name` varchar(120) COLLATE utf8mb4_unicode_ci NOT NULL,
  `email` varchar(160) COLLATE utf8mb4_unicode_ci NOT NULL,
  `password_hash` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `role` varchar(50) COLLATE utf8mb4_unicode_ci DEFAULT 'Super Admin',
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `email` (`email`)
) ENGINE=MyISAM AUTO_INCREMENT=2 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `admin_users`
--

INSERT INTO `admin_users` (`id`, `name`, `email`, `password_hash`, `role`, `created_at`) VALUES
(1, 'SIPS Administrator', 'admin@singurpharmacy.edu.in', '$2b$10$4aKBfyml/lvvzF6Hkih4BeB49ynyk8ozL55RINvRKxcGM1tD.dtc2', 'Super Admin', '2026-12-22 11:44:25');

-- --------------------------------------------------------

--
-- Table structure for table `admissions`
--

DROP TABLE IF EXISTS `admissions`;
CREATE TABLE IF NOT EXISTS `admissions` (
  `id` int NOT NULL AUTO_INCREMENT,
  `full_name` varchar(160) COLLATE utf8mb4_unicode_ci NOT NULL,
  `dob` date DEFAULT NULL,
  `gender` varchar(30) COLLATE utf8mb4_unicode_ci DEFAULT '',
  `category` varchar(40) COLLATE utf8mb4_unicode_ci DEFAULT '',
  `father_name` varchar(160) COLLATE utf8mb4_unicode_ci DEFAULT '',
  `mother_name` varchar(160) COLLATE utf8mb4_unicode_ci DEFAULT '',
  `email` varchar(160) COLLATE utf8mb4_unicode_ci NOT NULL,
  `phone` varchar(40) COLLATE utf8mb4_unicode_ci NOT NULL,
  `guardian_phone` varchar(40) COLLATE utf8mb4_unicode_ci DEFAULT '',
  `pin_code` varchar(20) COLLATE utf8mb4_unicode_ci DEFAULT '',
  `address` text COLLATE utf8mb4_unicode_ci,
  `city` varchar(120) COLLATE utf8mb4_unicode_ci NOT NULL,
  `state` varchar(120) COLLATE utf8mb4_unicode_ci DEFAULT 'West Bengal',
  `program` varchar(60) COLLATE utf8mb4_unicode_ci NOT NULL,
  `admission_mode` varchar(120) COLLATE utf8mb4_unicode_ci DEFAULT '',
  `tenth_percentage` varchar(30) COLLATE utf8mb4_unicode_ci DEFAULT '',
  `board` varchar(80) COLLATE utf8mb4_unicode_ci DEFAULT '',
  `stream` varchar(40) COLLATE utf8mb4_unicode_ci DEFAULT '',
  `percentage` varchar(30) COLLATE utf8mb4_unicode_ci NOT NULL,
  `passing_year` varchar(20) COLLATE utf8mb4_unicode_ci DEFAULT '',
  `entrance_rank` varchar(120) COLLATE utf8mb4_unicode_ci DEFAULT '',
  `hostel_required` varchar(60) COLLATE utf8mb4_unicode_ci DEFAULT 'No',
  `transport_required` varchar(20) COLLATE utf8mb4_unicode_ci DEFAULT 'No',
  `remarks` text COLLATE utf8mb4_unicode_ci,
  `status` enum('Pending','Reviewed','Approved','Rejected') COLLATE utf8mb4_unicode_ci DEFAULT 'Pending',
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  `declaration_accepted` tinyint(1) DEFAULT '1',
  PRIMARY KEY (`id`)
) ENGINE=MyISAM AUTO_INCREMENT=2 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `admissions`
--

INSERT INTO `admissions` (`id`, `full_name`, `dob`, `gender`, `category`, `father_name`, `mother_name`, `email`, `phone`, `guardian_phone`, `pin_code`, `address`, `city`, `state`, `program`, `admission_mode`, `tenth_percentage`, `board`, `stream`, `percentage`, `passing_year`, `entrance_rank`, `hostel_required`, `transport_required`, `remarks`, `status`, `created_at`, `declaration_accepted`) VALUES
(1, 'apurba khanra', '2026-12-30', 'Male', 'General', 'sadvrbv', '', 'apurbakhanra09@gmail.com', '+918240200599', '', '712234', 'Vill- nawpara, post- kanaipur, Konnagar', 'HOOGHLY', 'West Bengal', 'D.Pharm', 'GPAT / PG Admission', '96', 'CBSE', 'PCB', '96', '2000', '', 'No', 'No', '', 'Pending', '2026-12-30 08:15:52', 1);

-- --------------------------------------------------------

--
-- Table structure for table `alumni_profiles`
--

DROP TABLE IF EXISTS `alumni_profiles`;
CREATE TABLE IF NOT EXISTS `alumni_profiles` (
  `id` varchar(64) COLLATE utf8mb4_unicode_ci NOT NULL,
  `name` varchar(160) COLLATE utf8mb4_unicode_ci NOT NULL,
  `batch` varchar(80) COLLATE utf8mb4_unicode_ci NOT NULL,
  `role` varchar(160) COLLATE utf8mb4_unicode_ci DEFAULT '',
  `organization` varchar(200) COLLATE utf8mb4_unicode_ci DEFAULT '',
  `story` text COLLATE utf8mb4_unicode_ci,
  `image` varchar(500) COLLATE utf8mb4_unicode_ci DEFAULT '',
  `email` varchar(160) COLLATE utf8mb4_unicode_ci DEFAULT '',
  `status` enum('Featured','Approved','Pending') COLLATE utf8mb4_unicode_ci DEFAULT 'Featured',
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`)
) ENGINE=MyISAM DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `alumni_profiles`
--

INSERT INTO `alumni_profiles` (`id`, `name`, `batch`, `role`, `organization`, `story`, `image`, `email`, `status`, `created_at`) VALUES
('al-1', 'Aniruddha Dutta', 'B.Pharm (Sample Alumni)', 'Quality Assurance Officer', 'Pharmaceutical Manufacturing Sector', 'Credits SIPS instrumentation training for a smooth transition into cGMP documentation and QA audits.', 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=400&q=80', '', 'Featured', '2026-12-24 10:25:46'),
('al-2', 'Poulomi Sarkar', 'B.Pharm (Sample Alumni)', 'Pharmacovigilance Associate', 'Clinical Research Organization', 'Active participant in Pharmacy Practice seminars who pursued drug safety and clinical data management.', 'https://images.unsplash.com/photo-1594744803329-e58b31de8bf5?auto=format&fit=crop&w=400&q=80', '', 'Featured', '2026-12-24 10:25:46'),
('al-3', 'Souvik Kundu', 'D.Pharm (Sample Alumni)', 'Hospital Pharmacist', 'Multi-Specialty Healthcare', 'Completed 500-hour hospital training with distinction and now manages inpatient pharmacy operations.', 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=400&q=80', '', 'Featured', '2026-12-24 10:25:46');

-- --------------------------------------------------------

--
-- Table structure for table `blogs`
--

DROP TABLE IF EXISTS `blogs`;
CREATE TABLE IF NOT EXISTS `blogs` (
  `id` varchar(64) COLLATE utf8mb4_unicode_ci NOT NULL,
  `slug` varchar(200) COLLATE utf8mb4_unicode_ci NOT NULL,
  `title` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `category` varchar(80) COLLATE utf8mb4_unicode_ci NOT NULL,
  `published_at` date NOT NULL,
  `read_time` varchar(40) COLLATE utf8mb4_unicode_ci DEFAULT '5 min read',
  `featured` tinyint(1) DEFAULT '0',
  `author_name` varchar(140) COLLATE utf8mb4_unicode_ci NOT NULL,
  `author_role` varchar(160) COLLATE utf8mb4_unicode_ci NOT NULL,
  `author_avatar` varchar(500) COLLATE utf8mb4_unicode_ci NOT NULL,
  `image` varchar(500) COLLATE utf8mb4_unicode_ci NOT NULL,
  `alt` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT '',
  `excerpt` text COLLATE utf8mb4_unicode_ci NOT NULL,
  `tags_json` json NOT NULL,
  `key_takeaways_json` json NOT NULL,
  `sections_json` json NOT NULL,
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `slug` (`slug`)
) ENGINE=MyISAM DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `blogs`
--

INSERT INTO `blogs` (`id`, `slug`, `title`, `category`, `published_at`, `read_time`, `featured`, `author_name`, `author_role`, `author_avatar`, `image`, `alt`, `excerpt`, `tags_json`, `key_takeaways_json`, `sections_json`, `created_at`) VALUES
('blog-1', 'future-of-novel-drug-delivery-systems-india', 'The Future of Novel Drug Delivery Systems (NDDS) in Indian Pharmaceutics', 'Pharmaceutical Research', '2026-12-05', '6 min read', 1, 'Apurba Khanra', 'Principal & Professor of Pharmaceutics', '/uploads/e273eaea-d1bb-449e-95d3-08035529a6f8-1798028857016.jpg', '/uploads/vbt93ur-nmc-has-retained-an-important-ac-1798028344867.webp', 'The Future of Novel Drug Delivery Systems (NDDS) in Indian Pharmaceutics', 'How lipid nanoparticles, mucoadhesive matrices, and Quality by Design (QbD) are transforming targeted therapeutics and creating new R&D opportunities for pharmacy graduates.', '[\"NDDS\", \"Pharmaceutics\", \"QbD\", \"Formulation R&D\"]', '[\"Targeted drug delivery minimizes systemic side effects while improving bioavailability.\", \"Regulatory agencies increasingly expect Quality by Design (QbD) documentation in formulation dossiers.\", \"B.Pharm and M.Pharm graduates with hands-on characterization skills are in high demand across formulation R&D.\"]', '[{\"heading\": \"Beyond Conventional Dosage Forms\", \"paragraphs\": [\"For decades, conventional tablets and capsules formed the backbone of oral pharmacotherapy. While cost-effective, they often suffer from fluctuations in plasma drug concentration, poor solubility of BCS Class II/IV molecules, and frequent dosing schedules that reduce patient adherence.\", \"Novel Drug Delivery Systems (NDDS) address these challenges by engineering carriers—such as liposomes, solid lipid nanoparticles, transdermal patches, and gastroretentive matrices—that release active pharmaceutical ingredients (APIs) at a predetermined rate and target site.\"], \"includeInToc\": true}, {\"quote\": \"A skilled formulation scientist today combines deep physical pharmaceutics knowledge with statistical experimental design and analytical precision.\", \"heading\": \"Quality by Design (QbD) in Formulation Development\", \"paragraphs\": [\"Modern pharmaceutical R&D relies on ICH Q8 Quality by Design principles. Instead of testing quality into a finished batch, formulators define a Quality Target Product Profile (QTPP), identify Critical Material Attributes (CMAs), and optimize Critical Process Parameters (CPPs) using Design of Experiments (DoE).\"], \"includeInToc\": true}, {\"heading\": \"Preparing Pharmacy Students for Formulation R&D\", \"paragraphs\": [\"At Singur Institute of Pharmaceutical Sciences, undergraduate and postgraduate learners gain early exposure to dissolution profiling, particle characterization, and stability chamber protocols—bridging academic theory with industrial cGMP expectations.\"], \"includeInToc\": true}, {\"heading\": \"Demo Section\", \"paragraphs\": [\"Demo Section, Demo Section, Demo Section,\", \"Demo Section, Demo Section,Demo Section,,Demo Section,Demo Section,Demo Section,Demo Section,Demo Section,Demo Section,Demo Section,Demo Section,\", \"Demo Section,Demo Section\"], \"includeInToc\": true}]', '2026-12-22 11:44:25'),
('blog-2', 'gpat-2027-preparation-roadmap-for-bpharm-students', 'A Practical 6-Month GPAT Preparation Roadmap for B.Pharm Students', 'Exam Prep', '2026-12-11', '5 min read', 0, 'Ms. Ananya Roychowdhury', 'Assistant Professor & GPAT Mentor', 'https://images.unsplash.com/photo-1594744803329-e58b31de8bf5?auto=format&fit=crop&w=300&q=80', 'https://images.unsplash.com/photo-1521587760476-6c12a4b040da?auto=format&fit=crop&w=1000&q=80', 'Pharmacy student studying reference textbooks in central library', 'Subject-wise weightage, high-yield topics in Pharmacology and Pharmaceutics, and weekly CBT mock test strategies to crack GPAT and NIPER-JEE.', '[\"GPAT\", \"NIPER\", \"B.Pharm\", \"Study Strategy\"]', '[\"Prioritize Pharmacology, Pharmaceutics, Pharmaceutical Chemistry, and Pharmacognosy—together they form over 80% of the paper.\", \"Build concise mechanism-of-action and SAR tables for rapid last-month revision.\", \"Analyze every mock test to eliminate negative marking.\"]', '[{\"heading\": \"Understanding Subject Weightage\", \"paragraphs\": [\"The Graduate Pharmacy Aptitude Test (GPAT) tests conceptual clarity rather than rote memorization. Pharmaceutics and Pharmacology consistently carry the highest question share, followed closely by Organic & Medicinal Chemistry and Pharmacognosy.\", \"Students in their third and final year of B.Pharm should align semester coursework with standard reference books rather than waiting until graduation.\"]}, {\"heading\": \"Active Recall & Mock Test Discipline\", \"paragraphs\": [\"Taking a full-length 3-hour CBT mock test every weekend trains time management and helps identify weak sub-topics early. Maintaining an error log for missed questions prevents repeating conceptual mistakes.\"]}]', '2026-12-22 11:44:25'),
('blog-3', 'careers-in-pharmacovigilance-and-regulatory-affairs', 'Careers in Pharmacovigilance & Regulatory Affairs: A Guide for Graduates', 'Career & Guidance', '2026-12-05', '5 min read', 0, 'Mr. Sayan Mukherjee', 'Assistant Professor, Pharmacy Practice', 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=300&q=80', 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=1000&q=80', 'Clinical pharmacy and pharmacovigilance discussion', 'Explore fast-growing non-manufacturing career pathways in drug safety, Individual Case Safety Reports (ICSR), eCTD submissions, and clinical research.', '[\"Pharmacovigilance\", \"Regulatory Affairs\", \"Careers\", \"Clinical\"]', '[\"India is a major global hub for pharmacovigilance and clinical data management.\", \"Strong pharmacology fundamentals and medical terminology (MedDRA) give pharmacy graduates a clear edge.\", \"Regulatory affairs professionals bridge R&D teams with CDSCO, USFDA, and EMA.\"]', '[{\"heading\": \"Why Drug Safety Matters Globally\", \"paragraphs\": [\"Even after a medicine receives marketing approval, continuous post-marketing surveillance is essential to detect rare adverse drug reactions (ADRs) across diverse patient populations. Pharmacovigilance teams collect, assess, and report Individual Case Safety Reports (ICSRs) to regulatory authorities.\"]}, {\"heading\": \"Skills That Help Freshers Stand Out\", \"paragraphs\": [\"Familiarity with ICH E2B guidelines, causality assessment scales (Naranjo, WHO-UMC), and clear scientific writing significantly boosts employability for B.Pharm and M.Pharm graduates.\"]}]', '2026-12-22 11:44:25'),
('blog-4', 'analytical-method-validation-ich-q2-r1-basics', 'Mastering HPLC & Analytical Method Validation Under ICH Guidelines', 'Pharmaceutical Research', '2026-11-26', '6 min read', 0, 'Dr. Arnab Bhattacharya', 'Associate Professor & HOD, Pharmaceutical Analysis', 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=300&q=80', 'https://images.unsplash.com/photo-1581093588401-fbb62a02f120?auto=format&fit=crop&w=1000&q=80', 'HPLC analytical instrumentation laboratory', 'A clear walkthrough of specificity, linearity, accuracy, precision, LOD, LOQ, and robustness—essential concepts for every Quality Control analyst.', '[\"HPLC\", \"Quality Control\", \"ICH Q2\", \"Analysis\"]', '[\"Analytical method validation proves that an assay is suitable for its intended purpose.\", \"System suitability parameters (theoretical plates, tailing factor, %RSD) must pass before sample analysis.\", \"Hands-on UV-Vis and HPLC practice prepares students directly for QC interviews.\"]', '[{\"heading\": \"Core Validation Parameters Explained\", \"paragraphs\": [\"Every pharmaceutical quality control laboratory relies on validated chromatographic and spectroscopic methods to verify potency and impurity limits. Under ICH Q2 guidelines, analysts evaluate specificity, linearity across the target range, accuracy (% recovery), repeatability/intermediate precision, and robustness.\"]}]', '2026-12-22 11:44:25'),
('blog-5', 'role-of-hospital-pharmacist-in-patient-safety', 'The Evolving Role of Hospital Pharmacists in Patient Safety & Rational Therapy', 'Clinical Pharmacy', '2026-11-18', '4 min read', 0, 'Dr. Soumyadeep Ghosh', 'Associate Professor & HOD, Pharmacology', 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=300&q=80', 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=1000&q=80', 'Hospital pharmacy and clinical care environment', 'From prescription auditing and drug-interaction screening to antimicrobial stewardship, discover how hospital pharmacists improve clinical outcomes.', '[\"Hospital Pharmacy\", \"D.Pharm\", \"Patient Safety\", \"Clinical\"]', '[\"Pharmacists act as the final clinical safeguard against medication errors and drug-drug interactions.\", \"Structured 500-hour hospital training builds real-world dispensing and ward-inventory competence.\"]', '[{\"heading\": \"From Dispensing Counter to Clinical Care\", \"paragraphs\": [\"Modern hospital pharmacy extends far beyond inventory management. Pharmacists collaborate with physicians and nurses to verify pediatric/renal dosing, counsel chronic-disease patients on inhaler or insulin techniques, and monitor antimicrobial resistance patterns.\"]}]', '2026-12-22 11:44:25');

-- --------------------------------------------------------

--
-- Table structure for table `contacts`
--

DROP TABLE IF EXISTS `contacts`;
CREATE TABLE IF NOT EXISTS `contacts` (
  `id` int NOT NULL AUTO_INCREMENT,
  `name` varchar(160) COLLATE utf8mb4_unicode_ci NOT NULL,
  `email` varchar(160) COLLATE utf8mb4_unicode_ci NOT NULL,
  `phone` varchar(40) COLLATE utf8mb4_unicode_ci NOT NULL,
  `course` varchar(80) COLLATE utf8mb4_unicode_ci NOT NULL,
  `message` text COLLATE utf8mb4_unicode_ci NOT NULL,
  `status` enum('New','In Progress','Resolved') COLLATE utf8mb4_unicode_ci DEFAULT 'New',
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`)
) ENGINE=MyISAM AUTO_INCREMENT=2 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `contacts`
--

INSERT INTO `contacts` (`id`, `name`, `email`, `phone`, `course`, `message`, `status`, `created_at`) VALUES
(1, 'apurba khanra', 'apurbakhanra09@gmail.com', '08240200599', 'D.Pharm', 'Demo', 'New', '2026-12-30 08:14:32');

-- --------------------------------------------------------

--
-- Table structure for table `downloads`
--

DROP TABLE IF EXISTS `downloads`;
CREATE TABLE IF NOT EXISTS `downloads` (
  `id` varchar(64) COLLATE utf8mb4_unicode_ci NOT NULL,
  `title` varchar(220) COLLATE utf8mb4_unicode_ci NOT NULL,
  `category` varchar(80) COLLATE utf8mb4_unicode_ci NOT NULL,
  `size_label` varchar(60) COLLATE utf8mb4_unicode_ci DEFAULT 'PDF',
  `file_url` varchar(500) COLLATE utf8mb4_unicode_ci DEFAULT '',
  `description` text COLLATE utf8mb4_unicode_ci,
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`)
) ENGINE=MyISAM DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `downloads`
--

INSERT INTO `downloads` (`id`, `title`, `category`, `size_label`, `file_url`, `description`, `created_at`) VALUES
('dl-1', 'SIPS Institutional Prospectus 2026–27', 'Admissions', '18 KB', '/uploads/sample-pdf-1798031202995.pdf', '', '2026-12-23 13:04:39'),
('dl-2', 'Admission Enquiry & Application Form', 'Admissions', '480 KB (Sample)', '', '', '2026-12-23 13:04:39'),
('dl-3', 'Academic Calendar 2026–27', 'Academics', '59 KB', '/uploads/vbt93ur-nmc-has-retained-an-important-ac-1798031233467.webp', '', '2026-12-23 13:04:39'),
('dl-4', 'B.Pharm & D.Pharm PCI Syllabus Reference', 'Academics', '1.8 MB (Sample)', '', '', '2026-12-23 13:04:39'),
('dl-5', 'Anti-Ragging Affidavit Format', 'Student Forms', '310 KB (Sample)', '', '', '2026-12-23 13:04:39'),
('dl-6', 'Training & Placement Brochure', 'Placement', '1.5 MB (Sample)', '', '', '2026-12-23 13:04:39');

-- --------------------------------------------------------

--
-- Table structure for table `facilities`
--

DROP TABLE IF EXISTS `facilities`;
CREATE TABLE IF NOT EXISTS `facilities` (
  `id` varchar(64) COLLATE utf8mb4_unicode_ci NOT NULL,
  `title` varchar(200) COLLATE utf8mb4_unicode_ci NOT NULL,
  `category` varchar(80) COLLATE utf8mb4_unicode_ci NOT NULL,
  `description` text COLLATE utf8mb4_unicode_ci NOT NULL,
  `image` varchar(500) COLLATE utf8mb4_unicode_ci NOT NULL,
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`)
) ENGINE=MyISAM DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `facilities`
--

INSERT INTO `facilities` (`id`, `title`, `category`, `description`, `image`, `created_at`) VALUES
('pharma-labs', 'Pharmaceutical Laboratories', 'Academic', 'Spacious, ventilated laboratories equipped with rotary tablet compression machines, dissolution apparatus, friability testers, and laminar airflow units.', 'https://images.unsplash.com/photo-1582719471384-894fbb16e074?auto=format&fit=crop&w=900&q=80', '2026-12-23 13:14:07'),
('research-lab', 'Central Instrumentation & Research Lab', 'Research', 'Dedicated analytical facility housing UV-Vis Spectrophotometer, HPLC system, FTIR, stability chambers, and precision analytical balances.', 'https://images.unsplash.com/photo-1581093588401-fbb62a02f120?auto=format&fit=crop&w=900&q=80', '2026-12-23 13:14:07'),
('computer-lab', 'Computer & Cheminformatics Lab', 'Academic', 'High-speed networked workstations with pharmacology simulation software, statistical tools, and molecular modeling applications.', 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=900&q=80', '2026-12-23 13:14:07'),
('central-library', 'Central & Digital Library', 'Academic', 'Over 6,500+ reference textbooks, Indian & British Pharmacopoeias, print journals, and DELNET/e-journal access with quiet reading zones.', 'https://images.unsplash.com/photo-1521587760476-6c12a4b040da?auto=format&fit=crop&w=900&q=80', '2026-12-23 13:14:07'),
('smart-classrooms', 'Smart Lecture Classrooms', 'Academic', 'Ergonomic amphitheater-style classrooms fitted with interactive smart boards, projectors, and acoustic clarity.', '/uploads/vbt93ur-nmc-has-retained-an-important-ac-1798031678338.webp', '2026-12-23 13:14:07'),
('auditorium', 'Auditorium & Seminar Hall', 'Campus', 'Air-conditioned seminar hall and auditorium hosting national conferences, GPAT workshops, guest lectures, and cultural programs.', 'https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=900&q=80', '2026-12-23 13:14:07'),
('hostel', 'Separate Hostel Facilities', 'Campus', 'Safe, supervised residential accommodation for boys and girls with hygienic dining, Wi-Fi, study rooms, and 24/7 security.', 'https://images.unsplash.com/photo-1555854877-bab0e564b8d5?auto=format&fit=crop&w=900&q=80', '2026-12-23 13:14:07'),
('cafeteria', 'Hygienic Cafeteria', 'Campus', 'Clean, student-friendly dining space serving nutritious meals, snacks, and beverages throughout college hours.', 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=900&q=80', '2026-12-23 13:14:07'),
('sports', 'Sports & Recreation Grounds', 'Campus', 'Dedicated outdoor playground for cricket, football, badminton, and indoor facilities for table tennis and chess.', 'https://images.unsplash.com/photo-1526232761682-d26e03ac148e?auto=format&fit=crop&w=900&q=80', '2026-12-23 13:14:07'),
('transport', 'College Transportation', 'Campus', 'Dedicated bus routes connecting Singur campus with nearby railway stations, Serampore, Chinsurah, and Howrah corridors.', 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=900&q=80', '2026-12-23 13:14:07');

-- --------------------------------------------------------

--
-- Table structure for table `facility_categories`
--

DROP TABLE IF EXISTS `facility_categories`;
CREATE TABLE IF NOT EXISTS `facility_categories` (
  `id` int NOT NULL AUTO_INCREMENT,
  `name` varchar(80) COLLATE utf8mb4_unicode_ci NOT NULL,
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `name` (`name`)
) ENGINE=MyISAM AUTO_INCREMENT=5 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `facility_categories`
--

INSERT INTO `facility_categories` (`id`, `name`, `created_at`) VALUES
(1, 'Academic', '2026-12-23 13:20:19'),
(2, 'Research', '2026-12-23 13:20:19'),
(3, 'Campus', '2026-12-23 13:20:19'),
(4, 'Canteen', '2026-12-23 13:20:38');

-- --------------------------------------------------------

--
-- Table structure for table `faculty`
--

DROP TABLE IF EXISTS `faculty`;
CREATE TABLE IF NOT EXISTS `faculty` (
  `id` varchar(64) COLLATE utf8mb4_unicode_ci NOT NULL,
  `name` varchar(160) COLLATE utf8mb4_unicode_ci NOT NULL,
  `designation` varchar(160) COLLATE utf8mb4_unicode_ci NOT NULL,
  `department` varchar(120) COLLATE utf8mb4_unicode_ci NOT NULL,
  `qualification` varchar(160) COLLATE utf8mb4_unicode_ci NOT NULL,
  `experience` varchar(80) COLLATE utf8mb4_unicode_ci NOT NULL,
  `publications` varchar(120) COLLATE utf8mb4_unicode_ci DEFAULT '',
  `specialization` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `email` varchar(160) COLLATE utf8mb4_unicode_ci NOT NULL,
  `image` varchar(500) COLLATE utf8mb4_unicode_ci NOT NULL,
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`)
) ENGINE=MyISAM DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `faculty`
--

INSERT INTO `faculty` (`id`, `name`, `designation`, `department`, `qualification`, `experience`, `publications`, `specialization`, `email`, `image`, `created_at`) VALUES
('fac-1', 'Prof. (Dr.) Anirban Chatterjee', 'Principal & Professor', 'Pharmaceutics', 'M.Pharm, Ph.D.', '18+ Years (Sample)', '34 Peer-Reviewed Papers (Sample)', 'Targeted & Sustained Drug Delivery Systems', 'principal@singurpharmacy.edu.in', 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=600&q=80', '2026-12-22 11:44:25'),
('fac-2', 'Dr. Moumita Sen', 'Professor & HOD', 'Pharmaceutical Chemistry', 'M.Pharm, Ph.D.', '14 Years (Sample)', '26 Peer-Reviewed Papers (Sample)', 'Heterocyclic Synthesis & CADD', 'moumita.sen@singurpharmacy.edu.in', 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=600&q=80', '2026-12-22 11:44:25'),
('fac-3', 'Dr. Soumyadeep Ghosh', 'Associate Professor & HOD', 'Pharmacology', 'M.Pharm, Ph.D.', '11 Years (Sample)', '19 Peer-Reviewed Papers (Sample)', 'Neuropharmacology & Metabolic Disorders', 'soumyadeep.ghosh@singurpharmacy.edu.in', 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=600&q=80', '2026-12-22 11:44:25'),
('fac-4', 'Prof. Rituparna Das', 'Associate Professor & HOD', 'Pharmacognosy', 'M.Pharm (Ph.D. Pursuing)', '10 Years (Sample)', '15 Peer-Reviewed Papers (Sample)', 'Phytochemical Standardization & Herbal Formulations', 'rituparna.das@singurpharmacy.edu.in', 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=600&q=80', '2026-12-22 11:44:25'),
('fac-5', 'Dr. Arnab Bhattacharya', 'Associate Professor & HOD', 'Pharmaceutical Analysis', 'M.Pharm, Ph.D.', '9 Years (Sample)', '21 Peer-Reviewed Papers (Sample)', 'RP-HPLC Method Development & Impurity Profiling', 'arnab.b@singurpharmacy.edu.in', 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=600&q=80', '2026-12-22 11:44:25'),
('fac-6', 'Mr. Sayan Mukherjee', 'Assistant Professor & Coordinator', 'Pharmacy Practice', 'M.Pharm (Pharmacy Practice)', '6 Years (Sample)', '8 Peer-Reviewed Papers (Sample)', 'Pharmacovigilance & Clinical Drug Monitoring', 'sayan.m@singurpharmacy.edu.in', 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=600&q=80', '2026-12-22 11:44:25'),
('fac-7', 'Ms. Ananya Roychowdhury', 'Assistant Professor', 'Pharmaceutics', 'M.Pharm (Pharmaceutics), GPAT Qualified', '5 Years (Sample)', '7 Peer-Reviewed Papers (Sample)', 'Liposomal & Transdermal Drug Delivery', 'ananya.rc@singurpharmacy.edu.in', 'https://images.unsplash.com/photo-1594744803329-e58b31de8bf5?auto=format&fit=crop&w=600&q=80', '2026-12-22 11:44:25'),
('fac-8', 'Mr. Apurba Khanra', 'Assistant Professor', 'Pharmaceutical Chemistry', 'M.Pharm (Pharmaceutical Chemistry)', '4 Years (Sample)', '6 Peer-Reviewed Papers (Sample)', 'Molecular Docking & Analytical Chemistry', 'subhankar.paul@singurpharmacy.edu.in', '/uploads/whatsapp-image-2026-10-07-at-12-11-22-1798029244995.jpeg', '2026-12-22 11:44:25');

-- --------------------------------------------------------

--
-- Table structure for table `faculty_departments`
--

DROP TABLE IF EXISTS `faculty_departments`;
CREATE TABLE IF NOT EXISTS `faculty_departments` (
  `id` int NOT NULL AUTO_INCREMENT,
  `name` varchar(120) COLLATE utf8mb4_unicode_ci NOT NULL,
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `name` (`name`)
) ENGINE=MyISAM AUTO_INCREMENT=10 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `faculty_departments`
--

INSERT INTO `faculty_departments` (`id`, `name`, `created_at`) VALUES
(1, 'Pharmaceutics', '2026-12-23 12:50:40'),
(2, 'Pharmaceutical Chemistry', '2026-12-23 12:50:40'),
(3, 'Pharmacology', '2026-12-23 12:50:40'),
(4, 'Pharmacognosy', '2026-12-23 12:50:40'),
(5, 'Pharmaceutical Analysis', '2026-12-23 12:50:40');

-- --------------------------------------------------------

--
-- Table structure for table `mandatory_disclosures`
--

DROP TABLE IF EXISTS `mandatory_disclosures`;
CREATE TABLE IF NOT EXISTS `mandatory_disclosures` (
  `id` varchar(64) COLLATE utf8mb4_unicode_ci NOT NULL,
  `title` varchar(220) COLLATE utf8mb4_unicode_ci NOT NULL,
  `category` varchar(80) COLLATE utf8mb4_unicode_ci NOT NULL,
  `session_label` varchar(80) COLLATE utf8mb4_unicode_ci DEFAULT '2026–27',
  `status_text` varchar(160) COLLATE utf8mb4_unicode_ci DEFAULT 'Document Attached',
  `document_url` varchar(500) COLLATE utf8mb4_unicode_ci DEFAULT '',
  `description` text COLLATE utf8mb4_unicode_ci,
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`)
) ENGINE=MyISAM DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `mandatory_disclosures`
--

INSERT INTO `mandatory_disclosures` (`id`, `title`, `category`, `session_label`, `status_text`, `document_url`, `description`, `created_at`) VALUES
('md-1', 'Pharmacy Council of India (PCI) Approval Letter', 'Regulatory', '2026–27 (Document Slot)', 'Upload Official PDF', '/uploads/sample-pdf-1798031425317.pdf', '', '2026-12-23 13:10:01'),
('md-2', 'Affiliating University Affiliation & Continuation Order', 'Affiliation', '2026–27 (Document Slot)', 'Upload Official PDF', '', '', '2026-12-23 13:10:01'),
('md-3', 'Approved Intake & Course-wise Seat Matrix', 'Admissions', '2026–27 (Sample)', 'Upload Official PDF', '', '', '2026-12-23 13:10:01'),
('md-4', 'Faculty List with Qualifications & PCI Registration', 'Faculty', '2026–27 (Sample)', 'View Faculty Directory', '', '', '2026-12-23 13:10:01'),
('md-5', 'Infrastructure, Land & Laboratory Compliance Report', 'Infrastructure', '2026–27 (Document Slot)', 'Upload Official PDF', '', '', '2026-12-23 13:10:01'),
('md-6', 'Fee Structure & Refund Policy Notification', 'Finance', '2026–27 (Sample)', 'View Fee Structure', '', '', '2026-12-23 13:10:01');

-- --------------------------------------------------------

--
-- Table structure for table `news_events`
--

DROP TABLE IF EXISTS `news_events`;
CREATE TABLE IF NOT EXISTS `news_events` (
  `id` varchar(64) COLLATE utf8mb4_unicode_ci NOT NULL,
  `type` enum('news','event') COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'news',
  `title` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `date` date NOT NULL,
  `category` varchar(80) COLLATE utf8mb4_unicode_ci NOT NULL,
  `location` varchar(200) COLLATE utf8mb4_unicode_ci DEFAULT '',
  `image` varchar(500) COLLATE utf8mb4_unicode_ci NOT NULL,
  `excerpt` text COLLATE utf8mb4_unicode_ci,
  `content` text COLLATE utf8mb4_unicode_ci NOT NULL,
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`)
) ENGINE=MyISAM DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `news_events`
--

INSERT INTO `news_events` (`id`, `type`, `title`, `date`, `category`, `location`, `image`, `excerpt`, `content`, `created_at`) VALUES
('news-1', 'news', 'National Seminar on Novel Drug Delivery Systems & QbD Concludes at SIPS', '2026-12-07', 'Academic Seminar', 'SIPS Campus', '/uploads/vbt93ur-nmc-has-retained-an-important-ac-1798027772841.webp', 'Eminent scientists from academia and pharmaceutical R&D shared insights on lipid nanoparticles, regulatory QbD frameworks, and career pathways.', 'Singur Institute of Pharmaceutical Sciences hosted a one-day National Seminar bringing together faculty, research scholars, and B.Pharm/M.Pharm students. Over 30 scientific posters were presented by students.', '2026-12-22 11:44:25'),
('news-2', 'news', 'B.Pharm Students Complete Industrial Exposure Visit at WHO-GMP Facility', '2026-11-28', 'Industry Visit', 'SIPS Campus', 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=900&q=80', 'Third-year B.Pharm students observed automated blister packaging, tablet coating, and HPLC quality control operations.', 'As part of the Practice School and Industrial Pharmacy curriculum, students toured sterile and solid oral dosage manufacturing lines under the guidance of QA/QC engineers.', '2026-12-22 11:44:25'),
('news-3', 'news', 'Community Health & Diabetes Screening Camp Organized in Singur', '2026-11-14', 'Community Outreach', 'SIPS Campus', 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=900&q=80', 'NSS volunteers and Pharmacy Practice faculty conducted free blood glucose screening and patient counseling on World Diabetes Day.', 'More than 180 local residents benefited from free BMI checks, blood pressure monitoring, and medication adherence counseling.', '2026-12-22 11:44:25'),
('evt-1', 'event', 'Annual Pharma-Tech Symposium & Poster Expo 2027', '2027-01-22', 'Symposium', 'SIPS Main Auditorium, Singur', 'https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=900&q=80', 'Inter-college scientific model & poster competition focusing on sustainable pharmaceutical manufacturing and herbal therapeutics.', 'Inter-college scientific model & poster competition focusing on sustainable pharmaceutical manufacturing and herbal therapeutics.', '2026-12-22 11:44:25'),
('evt-2', 'event', 'Hands-on HPLC & UV-Vis Instrumentation Workshop', '2027-02-06', 'Workshop', 'Central Instrumentation Room', 'https://images.unsplash.com/photo-1581093588401-fbb62a02f120?auto=format&fit=crop&w=900&q=80', 'Two-day practical certificate workshop on chromatographic method validation and spectral interpretation for final-year students.', 'Two-day practical certificate workshop on chromatographic method validation and spectral interpretation for final-year students.', '2026-12-22 11:44:25'),
('evt-3', 'event', 'Annual Alumni Meet & Career Mentorship Conclave', '2027-02-20', 'Alumni', 'Campus Seminar Hall', 'https://images.unsplash.com/photo-1523580494863-6f3031224c94?auto=format&fit=crop&w=900&q=80', 'Interactive panel with SIPS alumni working in QA, QC, regulatory affairs, and clinical research.', 'Interactive panel with SIPS alumni working in QA, QC, regulatory affairs, and clinical research.', '2026-12-22 11:44:25');

-- --------------------------------------------------------

--
-- Table structure for table `notices`
--

DROP TABLE IF EXISTS `notices`;
CREATE TABLE IF NOT EXISTS `notices` (
  `id` varchar(64) COLLATE utf8mb4_unicode_ci NOT NULL,
  `title` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `date` date NOT NULL,
  `category` varchar(60) COLLATE utf8mb4_unicode_ci NOT NULL,
  `is_new` tinyint(1) DEFAULT '1',
  `ref_no` varchar(100) COLLATE utf8mb4_unicode_ci NOT NULL,
  `summary` text COLLATE utf8mb4_unicode_ci NOT NULL,
  `body_json` json NOT NULL,
  `pdf_label` varchar(200) COLLATE utf8mb4_unicode_ci DEFAULT 'Download Circular (PDF)',
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  `attachment_url` varchar(500) COLLATE utf8mb4_unicode_ci DEFAULT '',
  PRIMARY KEY (`id`)
) ENGINE=MyISAM DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `notices`
--

INSERT INTO `notices` (`id`, `title`, `date`, `category`, `is_new`, `ref_no`, `summary`, `body_json`, `pdf_label`, `created_at`, `attachment_url`) VALUES
('not-2026-01', 'Admission Notification for D.Pharm & B.Pharm Academic Session 2026–27', '2026-12-14', 'Admission', 1, 'SIPS/ADM/2026-27/01', 'Applications are invited from eligible 10+2 Science candidates for admission into D.Pharm and B.Pharm programs for the academic session 2026–27.', '[\"Online and offline admission enquiry & counselling forms for the Academic Session 2026–27 are now open at the Campus Admission Cell.\", \"Candidates seeking admission to B.Pharm must fulfill PCI and affiliating university eligibility norms along with valid entrance rank / counseling guidelines.\", \"Document verification will be conducted on working days from 10:00 AM to 4:00 PM at the Administrative Block.\"]', 'sample-pdf.pdf', '2026-12-22 11:44:25', '/uploads/sample-pdf-1798027743493.pdf'),
('not-2026-02', 'Odd Semester End-Term Examination Form Fill-up & Schedule 2026–27', '2026-12-14', 'Examination', 1, 'SIPS/EXAM/2026/44', 'All regular and backlog students of B.Pharm Semesters I, III, V, and VII are instructed to complete examination form submission before the deadline.', '[\"Students must clear library dues and laboratory clearance prior to examination form verification.\", \"Admit cards will be issued digitally through the Examination Cell 5 days prior to the commencement of theory papers.\"]', 'Download Exam Notice (Sample PDF)', '2026-12-22 11:44:25', ''),
('not-2026-03', 'Academic Calendar & Practical Assessment Schedule — Spring 2027', '2026-12-08', 'Academic', 0, 'SIPS/ACAD/2026/19', 'Updated academic calendar detailing commencement of classes, sessional exams, industrial visit window, and vacation dates.', '[\"75% attendance in both theory and practical classes is mandatory as per Pharmacy Council of India regulations.\", \"Internal sessional examinations will be conducted in two cycles as notified in the academic calendar.\"]', 'Download Academic Calendar (Sample PDF)', '2026-12-22 11:44:25', ''),
('not-2026-04', 'SVMCM & Oasis Post-Matric Scholarship Verification Notice', '2026-12-02', 'General', 0, 'SIPS/SCH/2026/11', 'Students applying for Swami Vivekananda Merit-cum-Means (SVMCM) and Oasis scholarships must submit hard copies to the Student Welfare Desk.', '[\"Attach self-attested copies of Aadhaar, bank passbook, income certificate, and previous qualifying marksheets.\", \"Institutional verification will be processed within 7 working days of submission.\"]', 'Download Scholarship Checklist (Sample PDF)', '2026-12-22 11:44:25', ''),
('not-2026-05', 'Anti-Ragging Undertaking & Hostel Orientation Circular', '2026-11-24', 'General', 0, 'SIPS/ARC/2026/05', 'Mandatory submission of online Anti-Ragging Affidavit by all newly admitted and senior students as per UGC & PCI directives.', '[\"Singur Institute of Pharmaceutical Sciences maintains a strict zero-tolerance policy towards ragging in any form inside or outside the campus.\", \"Students must submit the anti-ragging reference number to the Proctorial Desk.\"]', 'Download Anti-Ragging Circular (Sample PDF)', '2026-12-22 11:44:25', ''),
('not-2026-06', 'GPAT 2027 Coaching & Mock Test Series Registration', '2026-11-15', 'Academic', 0, 'SIPS/GPAT/2026/03', 'Final-year and third-year B.Pharm students can enroll in the weekend GPAT & NIPER mentorship batch conducted by departmental faculty.', '[\"Sessions cover Pharmaceutics, Pharmacology, Medicinal Chemistry, and Pharmacognosy with weekly CBT-pattern mock tests.\"]', 'Download GPAT Schedule (Sample PDF)', '2026-12-22 11:44:25', '');

-- --------------------------------------------------------

--
-- Table structure for table `photo_gallery`
--

DROP TABLE IF EXISTS `photo_gallery`;
CREATE TABLE IF NOT EXISTS `photo_gallery` (
  `id` varchar(64) COLLATE utf8mb4_unicode_ci NOT NULL,
  `title` varchar(200) COLLATE utf8mb4_unicode_ci NOT NULL,
  `category` varchar(80) COLLATE utf8mb4_unicode_ci NOT NULL,
  `image` varchar(500) COLLATE utf8mb4_unicode_ci NOT NULL,
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`)
) ENGINE=MyISAM DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `photo_gallery`
--

INSERT INTO `photo_gallery` (`id`, `title`, `category`, `image`, `created_at`) VALUES
('pg-1', 'Pharmaceutics Formulation Laboratory', 'Laboratories', '/uploads/vbt93ur-nmc-has-retained-an-important-ac-1798030516622.webp', '2026-12-22 11:44:25'),
('pg-2', 'Analytical Chemistry Titration Session', 'Laboratories', 'https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?auto=format&fit=crop&w=1000&q=80', '2026-12-22 11:44:25'),
('pg-3', 'Academic Building & Campus Lawns', 'Campus', 'https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&w=1000&q=80', '2026-12-22 11:44:25'),
('pg-4', 'Central Reference Library', 'Campus', 'https://images.unsplash.com/photo-1521587760476-6c12a4b040da?auto=format&fit=crop&w=1000&q=80', '2026-12-22 11:44:25'),
('pg-5', 'National Pharmacy Seminar Keynote', 'Events', 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=1000&q=80', '2026-12-22 11:44:25'),
('pg-6', 'Students Collaborating on Research Project', 'Students', 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1000&q=80', '2026-12-22 11:44:25'),
('pg-7', 'WHO-GMP Manufacturing Industrial Visit', 'Industrial Visits', 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=1000&q=80', '2026-12-22 11:44:25'),
('pg-8', 'Annual Sports & Athletics Meet', 'Sports', 'https://images.unsplash.com/photo-1526232761682-d26e03ac148e?auto=format&fit=crop&w=1000&q=80', '2026-12-22 11:44:25');

-- --------------------------------------------------------

--
-- Table structure for table `seo_pages`
--

DROP TABLE IF EXISTS `seo_pages`;
CREATE TABLE IF NOT EXISTS `seo_pages` (
  `id` varchar(80) COLLATE utf8mb4_unicode_ci NOT NULL,
  `page_path` varchar(160) COLLATE utf8mb4_unicode_ci NOT NULL,
  `page_name` varchar(120) COLLATE utf8mb4_unicode_ci NOT NULL,
  `meta_title` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT '',
  `meta_description` text COLLATE utf8mb4_unicode_ci,
  `meta_keywords` text COLLATE utf8mb4_unicode_ci,
  `og_image` varchar(500) COLLATE utf8mb4_unicode_ci DEFAULT '',
  `robots_directive` varchar(80) COLLATE utf8mb4_unicode_ci DEFAULT 'index, follow',
  `canonical_url` varchar(500) COLLATE utf8mb4_unicode_ci DEFAULT '',
  `updated_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `page_path` (`page_path`)
) ENGINE=MyISAM DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `seo_pages`
--

INSERT INTO `seo_pages` (`id`, `page_path`, `page_name`, `meta_title`, `meta_description`, `meta_keywords`, `og_image`, `robots_directive`, `canonical_url`, `updated_at`) VALUES
('home', '/', 'Home', 'Singur Institute of Pharmaceutical Sciences | Pharmacy College in West Bengal', 'Premier pharmacy institution in Singur, Hooghly offering D.Pharm, B.Pharm, and M.Pharm with modern laboratories, research, and placement support.', 'Singur Pharmacy College, SIPS, B.Pharm West Bengal, D.Pharm Hooghly, M.Pharm', '', 'index, follow', '', '2026-12-30 10:50:05'),
('about', '/about', 'About Us', 'About Us | Singur Institute of Pharmaceutical Sciences', 'Learn about the academic legacy, vision, and pharmaceutical education excellence at Singur Institute of Pharmaceutical Sciences.', 'About SIPS, pharmacy college Singur, Hooghly pharmacy institute', '', 'index, follow', '', '2026-12-30 10:50:05'),
('vision-mission', '/vision-mission', 'Vision & Mission', 'Vision & Mission | Singur Institute of Pharmaceutical Sciences', 'Our institutional vision, mission, core values, and educational objectives in pharmaceutical sciences.', 'SIPS vision mission, pharmacy education goals', '', 'index, follow', '', '2026-12-30 10:50:05'),
('chairman-message', '/chairman-message', 'Chairman\'s Message', 'Chairman\'s Message | Singur Institute of Pharmaceutical Sciences', 'Message from the Chairman on institutional philosophy and commitment to healthcare education.', 'Chairman message SIPS, pharmacy leadership', '', 'index, follow', '', '2026-12-30 10:50:05'),
('principal-message', '/principal-message', 'Principal\'s Message', 'Principal\'s Message | Singur Institute of Pharmaceutical Sciences', 'Academic vision and welcome message from the Principal of Singur Institute of Pharmaceutical Sciences.', 'Principal message SIPS, pharmacy academics', '', 'index, follow', '', '2026-12-30 10:50:05'),
('courses', '/courses', 'Courses Offered', 'Pharmacy Courses (D.Pharm, B.Pharm, M.Pharm) | SIPS', 'Explore PCI-aligned Diploma, Undergraduate, and Postgraduate pharmacy programs offered at SIPS.', 'D.Pharm, B.Pharm, M.Pharm, pharmacy courses West Bengal', '', 'index, follow', '', '2026-12-30 10:50:05'),
('course-dpharm', '/courses/d-pharm', 'D.Pharm Course', 'Diploma in Pharmacy (D.Pharm) | SIPS Singur', '2-year Diploma in Pharmacy (D.Pharm) eligibility, curriculum, intake, and career prospects at SIPS.', 'D.Pharm admission, diploma in pharmacy Singur', '', 'index, follow', '', '2026-12-30 10:50:05'),
('course-bpharm', '/courses/b-pharm', 'B.Pharm Course', 'Bachelor of Pharmacy (B.Pharm) | SIPS Singur', '4-year Bachelor of Pharmacy (B.Pharm) degree program, WBJEE counseling, syllabus, and career pathways.', 'B.Pharm college Hooghly, bachelor of pharmacy West Bengal', '', 'index, follow', '', '2026-12-30 10:50:05'),
('course-mpharm', '/courses/m-pharm', 'M.Pharm Course', 'Master of Pharmacy (M.Pharm) | SIPS Singur', '2-year postgraduate M.Pharm program in specialized pharmaceutical sciences and research.', 'M.Pharm admission, master of pharmacy West Bengal', '', 'index, follow', '', '2026-12-30 10:50:05'),
('departments', '/departments', 'Departments', 'Academic Departments | Singur Institute of Pharmaceutical Sciences', 'Specialized departments including Pharmaceutics, Pharmacology, Pharmaceutical Chemistry, Pharmacognosy, and Analysis.', 'Pharmacy departments, Pharmaceutics, Pharmacology, Pharmacognosy', '', 'index, follow', '', '2026-12-30 10:50:05'),
('faculty', '/faculty', 'Faculty', 'Faculty Directory | Singur Institute of Pharmaceutical Sciences', 'Meet our experienced professors, researchers, and academic mentors across pharmacy departments.', 'Pharmacy faculty, SIPS professors, qualified teachers', '', 'index, follow', '', '2026-12-30 10:50:05'),
('infrastructure', '/infrastructure', 'Infrastructure & Facilities', 'Campus Infrastructure & Laboratories | SIPS', 'Modern pharmaceutical laboratories, central library, smart classrooms, hostel, and campus amenities.', 'Pharmacy labs, SIPS infrastructure, campus facilities', '', 'index, follow', '', '2026-12-30 10:50:05'),
('research', '/research', 'Research & Development', 'Research & Development | Singur Institute of Pharmaceutical Sciences', 'Explore faculty publications, pharmaceutical research projects, patents, and scientific conferences.', 'Pharmacy research, pharmaceutical publications, SIPS R&D', '', 'index, follow', '', '2026-12-30 10:50:05'),
('training-internship', '/training-internship', 'Training & Internship', 'Industrial Training & Hospital Internships | SIPS', 'Practical industry exposure, hospital training, MoUs, and workshops for pharmacy students.', 'Pharmacy internship, industrial training West Bengal', '', 'index, follow', '', '2026-12-30 10:50:05'),
('placement', '/placement', 'Placement', 'Placement Cell & Career Opportunities | SIPS', 'Dedicated placement cell supporting pharmacy graduates with career guidance and industry connections.', 'Pharmacy placement, pharmaceutical jobs, SIPS placement cell', '', 'index, follow', '', '2026-12-30 10:50:05'),
('admission', '/admission', 'Admission', 'Admissions 2026–27 | Apply Online | SIPS Singur', 'Apply online for D.Pharm, B.Pharm, and M.Pharm admissions. Check eligibility, process, and counseling guidelines.', 'Pharmacy admission 2026, apply online SIPS, WBJEE pharmacy', '', 'index, follow', '', '2026-12-30 10:50:05'),
('fee-structure', '/fee-structure', 'Fee Structure', 'Fee Structure | Singur Institute of Pharmaceutical Sciences', 'Transparent semester-wise fee structure for D.Pharm, B.Pharm, and M.Pharm programs.', 'Pharmacy college fees, B.Pharm fee structure West Bengal', '', 'index, follow', '', '2026-12-30 10:50:05'),
('scholarship', '/scholarship', 'Scholarships', 'Scholarships & Financial Assistance | SIPS', 'Guidance on SVMCM, Oasis, Aikyashree, NSP scholarships, and WB Student Credit Card scheme.', 'Pharmacy scholarship, SVMCM, WB Student Credit Card', '', 'index, follow', '', '2026-12-30 10:50:05'),
('student-life', '/student-life', 'Student Life', 'Student Life & Campus Culture | SIPS Singur', 'Cultural events, sports, NSS community outreach, and student clubs at SIPS.', 'SIPS student life, campus culture, pharmacy college events', '', 'index, follow', '', '2026-12-30 10:50:05'),
('news-events', '/news-events', 'News & Events', 'Latest News & Upcoming Events | SIPS', 'Stay updated on seminars, conferences, workshops, and institutional announcements.', 'SIPS news, pharmacy seminars, college events', '', 'index, follow', '', '2026-12-30 10:50:05'),
('notices', '/notices', 'Notice Board', 'Official Notice Board & Circulars | SIPS', 'Download official academic, admission, examination, and general circulars from SIPS.', 'SIPS notices, exam circular, admission notice', '', 'index, follow', '', '2026-12-30 10:50:05'),
('blogs', '/blogs', 'Blogs', 'Pharmaceutical Sciences Blog & Articles | SIPS', 'Read expert articles on pharmaceutical research, career guidance, and healthcare innovations.', 'Pharmacy blog, pharmaceutical articles, SIPS insights', '', 'index, follow', '', '2026-12-30 10:50:05'),
('photo-gallery', '/photo-gallery', 'Photo Gallery', 'Campus Photo Gallery | SIPS Singur', 'Browse photographs of laboratories, campus events, industrial visits, and student activities.', 'SIPS photo gallery, pharmacy campus photos', '', 'index, follow', '', '2026-12-30 10:50:05'),
('video-gallery', '/video-gallery', 'Video Gallery', 'Campus Video Gallery | SIPS Singur', 'Watch campus tours, laboratory demonstrations, and event highlights.', 'SIPS video gallery, pharmacy campus tour', '', 'index, follow', '', '2026-12-30 10:50:05'),
('alumni', '/alumni', 'Alumni', 'Alumni Network & Registration | SIPS', 'Connect with SIPS alumni working across pharmaceutical companies, hospitals, and academia.', 'SIPS alumni, pharmacy alumni network', '', 'index, follow', '', '2026-12-30 10:50:05'),
('committees', '/committees', 'Institutional Committees', 'Statutory & Institutional Committees | SIPS', 'Anti-Ragging Committee, ICC, Grievance Redressal Cell, SC/ST Cell, and IQAC details.', 'SIPS committees, anti-ragging cell, grievance redressal', '', 'index, follow', '', '2026-12-30 10:50:05'),
('mandatory-disclosure', '/mandatory-disclosure', 'Mandatory Disclosure', 'Mandatory Disclosure & Regulatory Documents | SIPS', 'Access PCI approval, university affiliation, intake, and statutory compliance documents.', 'PCI approval, mandatory disclosure, affiliation documents', '', 'index, follow', '', '2026-12-30 10:50:05'),
('downloads', '/downloads', 'Download Centre', 'Download Centre | Forms, Prospectus & Syllabus | SIPS', 'Download admission prospectus, academic calendar, scholarship forms, and syllabus PDFs.', 'SIPS downloads, pharmacy prospectus PDF, syllabus', '', 'index, follow', '', '2026-12-30 10:50:05'),
('faq', '/faq', 'FAQ', 'Frequently Asked Questions | SIPS Singur', 'Find answers to common questions on pharmacy admissions, eligibility, fees, hostel, and placements.', 'Pharmacy admission FAQ, SIPS questions', '', 'index, follow', '', '2026-12-30 10:50:05'),
('contact', '/contact', 'Contact Us', 'Contact Us | SIPS Singur', 'Reach out to SIPS Admission Cell, view campus map, office hours, and submit an enquiry.', 'Contact SIPS, Singur pharmacy college address, helpline', '', 'index, follow', '', '2026-12-30 10:58:57'),
('privacy-policy', '/privacy-policy', 'Privacy Policy', 'Privacy Policy | Singur Institute of Pharmaceutical Sciences', 'Privacy policy detailing how applicant and visitor data is handled on the SIPS website.', 'SIPS privacy policy', '', 'index, follow', '', '2026-12-30 10:50:05'),
('terms-and-conditions', '/terms-and-conditions', 'Terms & Conditions', 'Terms & Conditions | Singur Institute of Pharmaceutical Sciences', 'Terms and conditions governing use of the Singur Institute of Pharmaceutical Sciences website.', 'SIPS terms and conditions', '', 'index, follow', '', '2026-12-30 10:50:05');

-- --------------------------------------------------------

--
-- Table structure for table `seo_schemas`
--

DROP TABLE IF EXISTS `seo_schemas`;
CREATE TABLE IF NOT EXISTS `seo_schemas` (
  `id` varchar(64) COLLATE utf8mb4_unicode_ci NOT NULL,
  `name` varchar(160) COLLATE utf8mb4_unicode_ci NOT NULL,
  `schema_type` varchar(80) COLLATE utf8mb4_unicode_ci NOT NULL,
  `scope` enum('global','page') COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'global',
  `page_path` varchar(160) COLLATE utf8mb4_unicode_ci DEFAULT '',
  `json_ld` longtext COLLATE utf8mb4_unicode_ci NOT NULL,
  `is_active` tinyint(1) DEFAULT '1',
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`)
) ENGINE=MyISAM DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `seo_schemas`
--

INSERT INTO `seo_schemas` (`id`, `name`, `schema_type`, `scope`, `page_path`, `json_ld`, `is_active`, `created_at`) VALUES
('schema-org-global', 'Educational Organization (Global)', 'EducationalOrganization', 'global', '', '{\n  \"@context\": \"https://schema.org\",\n  \"@type\": \"EducationalOrganization\",\n  \"name\": \"Singur Institute of Pharmaceutical Sciences\",\n  \"alternateName\": \"SIPS\",\n  \"url\": \"https://singurpharmacy.edu.in\",\n  \"email\": \"info@singurpharmacy.edu.in\",\n  \"telephone\": \"+91 33 2630 0145\",\n  \"address\": {\n    \"@type\": \"PostalAddress\",\n    \"streetAddress\": \"NH-19, Singur\",\n    \"addressLocality\": \"Hooghly\",\n    \"addressRegion\": \"West Bengal\",\n    \"postalCode\": \"712409\",\n    \"addressCountry\": \"IN\"\n  }\n}', 1, '2026-12-30 10:50:05'),
('schema-website-global', 'Official Website Schema (Global)', 'WebSite', 'global', '', '{\n  \"@context\": \"https://schema.org\",\n  \"@type\": \"WebSite\",\n  \"name\": \"Singur Institute of Pharmaceutical Sciences\",\n  \"url\": \"https://singurpharmacy.edu.in\"\n}', 1, '2026-12-30 10:50:05');

-- --------------------------------------------------------

--
-- Table structure for table `seo_settings`
--

DROP TABLE IF EXISTS `seo_settings`;
CREATE TABLE IF NOT EXISTS `seo_settings` (
  `id` int NOT NULL DEFAULT '1',
  `ga_id` varchar(80) COLLATE utf8mb4_unicode_ci DEFAULT '',
  `gtm_id` varchar(80) COLLATE utf8mb4_unicode_ci DEFAULT '',
  `meta_pixel_id` varchar(80) COLLATE utf8mb4_unicode_ci DEFAULT '',
  `custom_head_code` longtext COLLATE utf8mb4_unicode_ci,
  `custom_body_code` longtext COLLATE utf8mb4_unicode_ci,
  `robots_txt` longtext COLLATE utf8mb4_unicode_ci,
  `sitemap_xml` longtext COLLATE utf8mb4_unicode_ci,
  `llms_txt` longtext COLLATE utf8mb4_unicode_ci,
  `updated_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`)
) ENGINE=MyISAM DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `seo_settings`
--

INSERT INTO `seo_settings` (`id`, `ga_id`, `gtm_id`, `meta_pixel_id`, `custom_head_code`, `custom_body_code`, `robots_txt`, `sitemap_xml`, `llms_txt`, `updated_at`) VALUES
(1, 'G-1234567890', 'GTM-123456', '', '', '', 'User-agent: *\nAllow: /\n\nDisallow: /admin\nDisallow: /admin/login\n\nSitemap: https://singurpharmacy.edu.in/sitemap.xml\nSitemap: https://singurpharmacy.edu.in/sitemap.xml\n', '<?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<urlset xmlns=\"http://www.sitemaps.org/xmlns/sitemap/0.9\">\n  <url>\n    <loc>https://singurpharmacy.edu.in/</loc>\n    <changefreq>weekly</changefreq>\n    <priority>1.0</priority>\n  </url>\n  <url>\n    <loc>https://singurpharmacy.edu.in/about</loc>\n    <changefreq>weekly</changefreq>\n    <priority>0.8</priority>\n  </url>\n  <url>\n    <loc>https://singurpharmacy.edu.in/vision-mission</loc>\n    <changefreq>weekly</changefreq>\n    <priority>0.8</priority>\n  </url>\n  <url>\n    <loc>https://singurpharmacy.edu.in/chairman-message</loc>\n    <changefreq>weekly</changefreq>\n    <priority>0.8</priority>\n  </url>\n  <url>\n    <loc>https://singurpharmacy.edu.in/principal-message</loc>\n    <changefreq>weekly</changefreq>\n    <priority>0.8</priority>\n  </url>\n  <url>\n    <loc>https://singurpharmacy.edu.in/courses</loc>\n    <changefreq>weekly</changefreq>\n    <priority>0.8</priority>\n  </url>\n  <url>\n    <loc>https://singurpharmacy.edu.in/courses/d-pharm</loc>\n    <changefreq>weekly</changefreq>\n    <priority>0.8</priority>\n  </url>\n  <url>\n    <loc>https://singurpharmacy.edu.in/courses/b-pharm</loc>\n    <changefreq>weekly</changefreq>\n    <priority>0.8</priority>\n  </url>\n  <url>\n    <loc>https://singurpharmacy.edu.in/courses/m-pharm</loc>\n    <changefreq>weekly</changefreq>\n    <priority>0.8</priority>\n  </url>\n  <url>\n    <loc>https://singurpharmacy.edu.in/departments</loc>\n    <changefreq>weekly</changefreq>\n    <priority>0.8</priority>\n  </url>\n  <url>\n    <loc>https://singurpharmacy.edu.in/faculty</loc>\n    <changefreq>weekly</changefreq>\n    <priority>0.8</priority>\n  </url>\n  <url>\n    <loc>https://singurpharmacy.edu.in/infrastructure</loc>\n    <changefreq>weekly</changefreq>\n    <priority>0.8</priority>\n  </url>\n  <url>\n    <loc>https://singurpharmacy.edu.in/research</loc>\n    <changefreq>weekly</changefreq>\n    <priority>0.8</priority>\n  </url>\n  <url>\n    <loc>https://singurpharmacy.edu.in/training-internship</loc>\n    <changefreq>weekly</changefreq>\n    <priority>0.8</priority>\n  </url>\n  <url>\n    <loc>https://singurpharmacy.edu.in/placement</loc>\n    <changefreq>weekly</changefreq>\n    <priority>0.8</priority>\n  </url>\n  <url>\n    <loc>https://singurpharmacy.edu.in/admission</loc>\n    <changefreq>weekly</changefreq>\n    <priority>0.8</priority>\n  </url>\n  <url>\n    <loc>https://singurpharmacy.edu.in/fee-structure</loc>\n    <changefreq>weekly</changefreq>\n    <priority>0.8</priority>\n  </url>\n  <url>\n    <loc>https://singurpharmacy.edu.in/scholarship</loc>\n    <changefreq>weekly</changefreq>\n    <priority>0.8</priority>\n  </url>\n  <url>\n    <loc>https://singurpharmacy.edu.in/student-life</loc>\n    <changefreq>weekly</changefreq>\n    <priority>0.8</priority>\n  </url>\n  <url>\n    <loc>https://singurpharmacy.edu.in/news-events</loc>\n    <changefreq>weekly</changefreq>\n    <priority>0.8</priority>\n  </url>\n  <url>\n    <loc>https://singurpharmacy.edu.in/notices</loc>\n    <changefreq>weekly</changefreq>\n    <priority>0.8</priority>\n  </url>\n  <url>\n    <loc>https://singurpharmacy.edu.in/blogs</loc>\n    <changefreq>weekly</changefreq>\n    <priority>0.8</priority>\n  </url>\n  <url>\n    <loc>https://singurpharmacy.edu.in/photo-gallery</loc>\n    <changefreq>weekly</changefreq>\n    <priority>0.8</priority>\n  </url>\n  <url>\n    <loc>https://singurpharmacy.edu.in/video-gallery</loc>\n    <changefreq>weekly</changefreq>\n    <priority>0.8</priority>\n  </url>\n  <url>\n    <loc>https://singurpharmacy.edu.in/alumni</loc>\n    <changefreq>weekly</changefreq>\n    <priority>0.8</priority>\n  </url>\n  <url>\n    <loc>https://singurpharmacy.edu.in/committees</loc>\n    <changefreq>weekly</changefreq>\n    <priority>0.8</priority>\n  </url>\n  <url>\n    <loc>https://singurpharmacy.edu.in/mandatory-disclosure</loc>\n    <changefreq>weekly</changefreq>\n    <priority>0.8</priority>\n  </url>\n  <url>\n    <loc>https://singurpharmacy.edu.in/downloads</loc>\n    <changefreq>weekly</changefreq>\n    <priority>0.8</priority>\n  </url>\n  <url>\n    <loc>https://singurpharmacy.edu.in/faq</loc>\n    <changefreq>weekly</changefreq>\n    <priority>0.8</priority>\n  </url>\n  <url>\n    <loc>https://singurpharmacy.edu.in/contact</loc>\n    <changefreq>weekly</changefreq>\n    <priority>0.8</priority>\n  </url>\n  <url>\n    <loc>https://singurpharmacy.edu.in/privacy-policy</loc>\n    <changefreq>weekly</changefreq>\n    <priority>0.8</priority>\n  </url>\n  <url>\n    <loc>https://singurpharmacy.edu.in/terms-and-conditions</loc>\n    <changefreq>weekly</changefreq>\n    <priority>0.8</priority>\n  </url>\n</urlset>\n', '# Singur Institute of Pharmaceutical Sciences (SIPS)\n\n> Premier pharmacy education institution located at NH-19, Singur, Hooghly, West Bengal 712409, India.\n\n## Academic Programs\n- [Courses Offered](https://singurpharmacy.edu.in/courses): D.Pharm (2 Years), B.Pharm (4 Years), M.Pharm (2 Years)\n- [Admissions 2026-27](https://singurpharmacy.edu.in/admission): Online application, eligibility, and counseling process\n- [Fee Structure](https://singurpharmacy.edu.in/fee-structure): Semester-wise fees and financial details\n- [Scholarships](https://singurpharmacy.edu.in/scholarship): SVMCM, Oasis, Aikyashree, and WB Student Credit Card\n\n## Campus & Research\n- [Departments](https://singurpharmacy.edu.in/departments): Pharmaceutics, Pharmacology, Pharmaceutical Chemistry, Pharmacognosy, Pharmaceutical Analysis\n- [Faculty](https://singurpharmacy.edu.in/faculty): Academic team and research profiles\n- [Infrastructure](https://singurpharmacy.edu.in/infrastructure): Pharmaceutical labs, library, smart classrooms, and hostel\n- [Mandatory Disclosure](https://singurpharmacy.edu.in/mandatory-disclosure): Regulatory and affiliation documents\n- [Contact Us](https://singurpharmacy.edu.in/contact): Campus location, helpline, and enquiry form\n', '2026-12-30 11:55:05');

-- --------------------------------------------------------

--
-- Table structure for table `student_life`
--

DROP TABLE IF EXISTS `student_life`;
CREATE TABLE IF NOT EXISTS `student_life` (
  `id` varchar(64) COLLATE utf8mb4_unicode_ci NOT NULL,
  `title` varchar(200) COLLATE utf8mb4_unicode_ci NOT NULL,
  `category` varchar(80) COLLATE utf8mb4_unicode_ci NOT NULL,
  `description` text COLLATE utf8mb4_unicode_ci NOT NULL,
  `image` varchar(500) COLLATE utf8mb4_unicode_ci NOT NULL,
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`)
) ENGINE=MyISAM DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `student_life`
--

INSERT INTO `student_life` (`id`, `title`, `category`, `description`, `image`, `created_at`) VALUES
('sl-1', 'World Pharmacists Day & Cultural Fest', 'Cultural', 'Annual celebration featuring scientific poster competitions, health rallies, and cultural performances.', '/uploads/vbt93ur-nmc-has-retained-an-important-ac-1798104485153.webp', '2026-12-24 09:27:32'),
('sl-2', 'NSS & Community Health Camps', 'Community', 'Free blood group detection, diabetes awareness, and rational medicine camps in Singur villages.', 'https://images.unsplash.com/photo-1559027615-cd4628902d4a?auto=format&fit=crop&w=800&q=80', '2026-12-24 09:27:32'),
('sl-3', 'Inter-College Sports Meet', 'Sports', 'Annual athletics, cricket, football, and indoor championships fostering teamwork and fitness.', 'https://images.unsplash.com/photo-1526232761682-d26e03ac148e?auto=format&fit=crop&w=800&q=80', '2026-12-24 09:27:32'),
('sl-4', 'GPAT Club & Pharma Quiz Society', 'Academic', 'Weekly peer-led problem-solving sessions, mock tests, and national pharmacy quiz preparation.', 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=800&q=80', '2026-12-24 09:27:32');

-- --------------------------------------------------------

--
-- Table structure for table `video_gallery`
--

DROP TABLE IF EXISTS `video_gallery`;
CREATE TABLE IF NOT EXISTS `video_gallery` (
  `id` varchar(64) COLLATE utf8mb4_unicode_ci NOT NULL,
  `title` varchar(220) COLLATE utf8mb4_unicode_ci NOT NULL,
  `category` varchar(80) COLLATE utf8mb4_unicode_ci NOT NULL,
  `duration` varchar(20) COLLATE utf8mb4_unicode_ci DEFAULT '03:00',
  `thumbnail` varchar(500) COLLATE utf8mb4_unicode_ci NOT NULL,
  `video_url` varchar(500) COLLATE utf8mb4_unicode_ci NOT NULL,
  `description` text COLLATE utf8mb4_unicode_ci NOT NULL,
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`)
) ENGINE=MyISAM DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `video_gallery`
--

INSERT INTO `video_gallery` (`id`, `title`, `category`, `duration`, `thumbnail`, `video_url`, `description`, `created_at`) VALUES
('vid-1', 'Campus Tour: Laboratories, Library & Smart Classrooms', 'Campus Tour', '03:45', 'https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&w=900&q=80', 'https://www.youtube.com/embed/dQw4w9WgXcQ', 'Walk through our academic block, central instrumentation room, and student amenities in Singur.', '2026-12-22 11:44:25'),
('vid-2', 'Inside the Pharmaceutics & Quality Control Labs', 'Academic Activities', '04:12', 'https://images.unsplash.com/photo-1582719471384-894fbb16e074?auto=format&fit=crop&w=900&q=80', 'https://www.youtube.com/embed/dQw4w9WgXcQ', 'Faculty and students demonstrate tablet dissolution testing and UV-Vis spectral analysis.', '2026-12-22 11:44:25'),
('vid-3', 'Student Voices & Career Readiness at SIPS', 'Student Experiences', '02:58', 'https://images.unsplash.com/photo-1523580494863-6f3031224c94?auto=format&fit=crop&w=900&q=80', 'https://www.youtube.com/embed/dQw4w9WgXcQ', 'Hear from B.Pharm and D.Pharm students about their academic journey and hospital training.', '2026-12-22 11:44:25');
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
