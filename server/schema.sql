CREATE DATABASE IF NOT EXISTS singur_pharmacy CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE singur_pharmacy;

CREATE TABLE IF NOT EXISTS admin_users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(120) NOT NULL,
  email VARCHAR(160) NOT NULL UNIQUE,
  password_hash VARCHAR(255) NOT NULL,
  role VARCHAR(50) DEFAULT 'Super Admin',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS notices (
  id VARCHAR(64) PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  date DATE NOT NULL,
  category VARCHAR(60) NOT NULL,
  is_new BOOLEAN DEFAULT TRUE,
  ref_no VARCHAR(100) NOT NULL,
  summary TEXT NOT NULL,
  body_json JSON NOT NULL,
  pdf_label VARCHAR(200) DEFAULT 'Download Circular (PDF)',
  attachment_url VARCHAR(500) DEFAULT '',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS news_events (
  id VARCHAR(64) PRIMARY KEY,
  type ENUM('news', 'event') NOT NULL DEFAULT 'news',
  title VARCHAR(255) NOT NULL,
  date DATE NOT NULL,
  category VARCHAR(80) NOT NULL,
  location VARCHAR(200) DEFAULT '',
  image VARCHAR(500) NOT NULL,
  excerpt TEXT,
  content TEXT NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS blogs (
  id VARCHAR(64) PRIMARY KEY,
  slug VARCHAR(200) NOT NULL UNIQUE,
  title VARCHAR(255) NOT NULL,
  category VARCHAR(80) NOT NULL,
  published_at DATE NOT NULL,
  read_time VARCHAR(40) DEFAULT '5 min read',
  featured BOOLEAN DEFAULT FALSE,
  author_name VARCHAR(140) NOT NULL,
  author_role VARCHAR(160) NOT NULL,
  author_avatar VARCHAR(500) NOT NULL,
  image VARCHAR(500) NOT NULL,
  alt VARCHAR(255) DEFAULT '',
  excerpt TEXT NOT NULL,
  tags_json JSON NOT NULL,
  key_takeaways_json JSON NOT NULL,
  sections_json JSON NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS faculty_departments (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(120) NOT NULL UNIQUE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS faculty (
  id VARCHAR(64) PRIMARY KEY,
  name VARCHAR(160) NOT NULL,
  designation VARCHAR(160) NOT NULL,
  department VARCHAR(120) NOT NULL,
  qualification VARCHAR(160) NOT NULL,
  experience VARCHAR(80) NOT NULL,
  publications VARCHAR(120) DEFAULT '',
  specialization VARCHAR(255) NOT NULL,
  email VARCHAR(160) NOT NULL,
  image VARCHAR(500) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS photo_gallery (
  id VARCHAR(64) PRIMARY KEY,
  title VARCHAR(200) NOT NULL,
  category VARCHAR(80) NOT NULL,
  image VARCHAR(500) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS video_gallery (
  id VARCHAR(64) PRIMARY KEY,
  title VARCHAR(220) NOT NULL,
  category VARCHAR(80) NOT NULL,
  duration VARCHAR(20) DEFAULT '03:00',
  thumbnail VARCHAR(500) NOT NULL,
  video_url VARCHAR(500) NOT NULL,
  description TEXT NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS downloads (
  id VARCHAR(64) PRIMARY KEY,
  title VARCHAR(220) NOT NULL,
  category VARCHAR(80) NOT NULL,
  size_label VARCHAR(60) DEFAULT 'PDF',
  file_url VARCHAR(500) DEFAULT '',
  description TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS mandatory_disclosures (
  id VARCHAR(64) PRIMARY KEY,
  title VARCHAR(220) NOT NULL,
  category VARCHAR(80) NOT NULL,
  session_label VARCHAR(80) DEFAULT '2026–27',
  status_text VARCHAR(160) DEFAULT 'Document Attached',
  document_url VARCHAR(500) DEFAULT '',
  description TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS facility_categories (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(80) NOT NULL UNIQUE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS facilities (
  id VARCHAR(64) PRIMARY KEY,
  title VARCHAR(200) NOT NULL,
  category VARCHAR(80) NOT NULL,
  description TEXT NOT NULL,
  image VARCHAR(500) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS student_life (
  id VARCHAR(64) PRIMARY KEY,
  title VARCHAR(200) NOT NULL,
  category VARCHAR(80) NOT NULL,
  description TEXT NOT NULL,
  image VARCHAR(500) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS alumni_profiles (
  id VARCHAR(64) PRIMARY KEY,
  name VARCHAR(160) NOT NULL,
  batch VARCHAR(80) NOT NULL,
  role VARCHAR(160) DEFAULT '',
  organization VARCHAR(200) DEFAULT '',
  story TEXT,
  image VARCHAR(500) DEFAULT '',
  email VARCHAR(160) DEFAULT '',
  status ENUM('Featured', 'Approved', 'Pending') DEFAULT 'Featured',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS admissions (
  id INT AUTO_INCREMENT PRIMARY KEY,
  full_name VARCHAR(160) NOT NULL,
  dob DATE NULL,
  gender VARCHAR(30) DEFAULT '',
  category VARCHAR(40) DEFAULT '',
  father_name VARCHAR(160) DEFAULT '',
  mother_name VARCHAR(160) DEFAULT '',
  email VARCHAR(160) NOT NULL,
  phone VARCHAR(40) NOT NULL,
  guardian_phone VARCHAR(40) DEFAULT '',
  pin_code VARCHAR(20) DEFAULT '',
  address TEXT,
  city VARCHAR(120) NOT NULL,
  state VARCHAR(120) DEFAULT 'West Bengal',
  program VARCHAR(60) NOT NULL,
  admission_mode VARCHAR(120) DEFAULT '',
  tenth_percentage VARCHAR(30) DEFAULT '',
  board VARCHAR(80) DEFAULT '',
  stream VARCHAR(40) DEFAULT '',
  percentage VARCHAR(30) NOT NULL,
  passing_year VARCHAR(20) DEFAULT '',
  entrance_rank VARCHAR(120) DEFAULT '',
  hostel_required VARCHAR(60) DEFAULT 'No',
  transport_required VARCHAR(20) DEFAULT 'No',
  remarks TEXT,
  status ENUM('Pending', 'Reviewed', 'Approved', 'Rejected') DEFAULT 'Pending',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS contacts (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(160) NOT NULL,
  email VARCHAR(160) NOT NULL,
  phone VARCHAR(40) NOT NULL,
  course VARCHAR(80) NOT NULL,
  message TEXT NOT NULL,
  status ENUM('New', 'In Progress', 'Resolved') DEFAULT 'New',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
