import mysql from 'mysql2/promise';
import bcrypt from 'bcryptjs';
import dotenv from 'dotenv';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';
import { noticesData } from '../src/data/notices.js';
import { newsData } from '../src/data/news.js';
import { eventsData, photoGalleryData, videoGalleryData } from '../src/data/events.js';
import { blogsData } from '../src/data/blogs.js';
import { facultyData } from '../src/data/faculty.js';
import { facilitiesData, studentLifeItems } from '../src/data/facilities.js';
import { downloadsData, mandatoryDisclosures, alumniProfiles } from '../src/data/testimonials.js';

const __dirname = dirname(fileURLToPath(import.meta.url));
dotenv.config({ path: join(__dirname, '.env') });

function resolveDbConfig() {
  if (process.env.DATABASE_URL) {
    const parsed = new URL(process.env.DATABASE_URL);
    return {
      host: parsed.hostname,
      port: Number(parsed.port || 3306),
      user: decodeURIComponent(parsed.username),
      password: decodeURIComponent(parsed.password),
      database: parsed.pathname.replace(/^\//, ''),
      waitForConnections: true,
      connectionLimit: 10,
      queueLimit: 0,
    };
  }
  return {
    host: process.env.DB_HOST || '127.0.0.1',
    port: Number(process.env.DB_PORT || 3306),
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || '',
    database: process.env.DB_NAME || 'singur_pharmacy',
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0,
  };
}

const dbConfig = resolveDbConfig();

let pool;

export async function getPool() {
  if (!pool) {
    pool = mysql.createPool(dbConfig);
  }
  return pool;
}

export async function initDatabase() {
  // Ensure database exists locally (skip gracefully on managed hosts like Hostinger)
  try {
    const rootConn = await mysql.createConnection({
      host: dbConfig.host,
      port: dbConfig.port,
      user: dbConfig.user,
      password: dbConfig.password,
    });
    await rootConn.query(
      `CREATE DATABASE IF NOT EXISTS \`${dbConfig.database}\` CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci`
    );
    await rootConn.end();
  } catch {
    // Managed MySQL databases are pre-created via hosting panel
  }

  const db = await getPool();

  // Create tables
  await db.query(`
    CREATE TABLE IF NOT EXISTS admin_users (
      id INT AUTO_INCREMENT PRIMARY KEY,
      name VARCHAR(120) NOT NULL,
      email VARCHAR(160) NOT NULL UNIQUE,
      password_hash VARCHAR(255) NOT NULL,
      role VARCHAR(50) DEFAULT 'Super Admin',
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    )
  `);

  await db.query(`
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
    )
  `);

  // Ensure attachment_url exists on pre-existing notices tables
  const [noticeCols] = await db.query(
    "SHOW COLUMNS FROM notices LIKE 'attachment_url'"
  );
  if (noticeCols.length === 0) {
    await db.query(
      "ALTER TABLE notices ADD COLUMN attachment_url VARCHAR(500) DEFAULT ''"
    );
  }

  await db.query(`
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
    )
  `);

  await db.query(`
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
    )
  `);

  await db.query(`
    CREATE TABLE IF NOT EXISTS faculty_departments (
      id INT AUTO_INCREMENT PRIMARY KEY,
      name VARCHAR(120) NOT NULL UNIQUE,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    )
  `);

  await db.query(`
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
    )
  `);

  await db.query(`
    CREATE TABLE IF NOT EXISTS photo_gallery (
      id VARCHAR(64) PRIMARY KEY,
      title VARCHAR(200) NOT NULL,
      category VARCHAR(80) NOT NULL,
      image VARCHAR(500) NOT NULL,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    )
  `);

  await db.query(`
    CREATE TABLE IF NOT EXISTS video_gallery (
      id VARCHAR(64) PRIMARY KEY,
      title VARCHAR(220) NOT NULL,
      category VARCHAR(80) NOT NULL,
      duration VARCHAR(20) DEFAULT '03:00',
      thumbnail VARCHAR(500) NOT NULL,
      video_url VARCHAR(500) NOT NULL,
      description TEXT NOT NULL,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    )
  `);

  await db.query(`
    CREATE TABLE IF NOT EXISTS downloads (
      id VARCHAR(64) PRIMARY KEY,
      title VARCHAR(220) NOT NULL,
      category VARCHAR(80) NOT NULL,
      size_label VARCHAR(60) DEFAULT 'PDF',
      file_url VARCHAR(500) DEFAULT '',
      description TEXT,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    )
  `);

  await db.query(`
    CREATE TABLE IF NOT EXISTS mandatory_disclosures (
      id VARCHAR(64) PRIMARY KEY,
      title VARCHAR(220) NOT NULL,
      category VARCHAR(80) NOT NULL,
      session_label VARCHAR(80) DEFAULT '2026–27',
      status_text VARCHAR(160) DEFAULT 'Document Attached',
      document_url VARCHAR(500) DEFAULT '',
      description TEXT,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    )
  `);

  await db.query(`
    CREATE TABLE IF NOT EXISTS facility_categories (
      id INT AUTO_INCREMENT PRIMARY KEY,
      name VARCHAR(80) NOT NULL UNIQUE,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    )
  `);

  await db.query(`
    CREATE TABLE IF NOT EXISTS facilities (
      id VARCHAR(64) PRIMARY KEY,
      title VARCHAR(200) NOT NULL,
      category VARCHAR(80) NOT NULL,
      description TEXT NOT NULL,
      image VARCHAR(500) NOT NULL,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    )
  `);

  await db.query(`
    CREATE TABLE IF NOT EXISTS student_life (
      id VARCHAR(64) PRIMARY KEY,
      title VARCHAR(200) NOT NULL,
      category VARCHAR(80) NOT NULL,
      description TEXT NOT NULL,
      image VARCHAR(500) NOT NULL,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    )
  `);

  await db.query(`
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
    )
  `);

  await db.query(`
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
      declaration_accepted TINYINT(1) DEFAULT 1,
      status ENUM('Pending', 'Reviewed', 'Approved', 'Rejected') DEFAULT 'Pending',
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    )
  `);

  // Ensure newer admissions columns exist on pre-existing tables
  const [admCols] = await db.query('SHOW COLUMNS FROM admissions');
  const admColNames = new Set(admCols.map((c) => c.Field));
  const admMigrations = [
    ['dob', 'DATE NULL'],
    ['gender', "VARCHAR(30) DEFAULT ''"],
    ['category', "VARCHAR(40) DEFAULT ''"],
    ['father_name', "VARCHAR(160) DEFAULT ''"],
    ['mother_name', "VARCHAR(160) DEFAULT ''"],
    ['guardian_phone', "VARCHAR(40) DEFAULT ''"],
    ['pin_code', "VARCHAR(20) DEFAULT ''"],
    ['address', 'TEXT'],
    ['state', "VARCHAR(120) DEFAULT 'West Bengal'"],
    ['admission_mode', "VARCHAR(120) DEFAULT ''"],
    ['tenth_percentage', "VARCHAR(30) DEFAULT ''"],
    ['board', "VARCHAR(80) DEFAULT ''"],
    ['stream', "VARCHAR(40) DEFAULT ''"],
    ['passing_year', "VARCHAR(20) DEFAULT ''"],
    ['entrance_rank', "VARCHAR(120) DEFAULT ''"],
    ['hostel_required', "VARCHAR(60) DEFAULT 'No'"],
    ['transport_required', "VARCHAR(20) DEFAULT 'No'"],
    ['remarks', 'TEXT'],
    ['declaration_accepted', 'TINYINT(1) DEFAULT 1'],
  ];
  for (const [colName, colDef] of admMigrations) {
    if (!admColNames.has(colName)) {
      await db.query(`ALTER TABLE admissions ADD COLUMN ${colName} ${colDef}`);
    }
  }

  await db.query(`
    CREATE TABLE IF NOT EXISTS contacts (
      id INT AUTO_INCREMENT PRIMARY KEY,
      name VARCHAR(160) NOT NULL,
      email VARCHAR(160) NOT NULL,
      phone VARCHAR(40) NOT NULL,
      course VARCHAR(80) NOT NULL,
      message TEXT NOT NULL,
      status ENUM('New', 'In Progress', 'Resolved') DEFAULT 'New',
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    )
  `);

  // Seed default Admin User if empty
  const [[adminCount]] = await db.query('SELECT COUNT(*) AS cnt FROM admin_users');
  if (adminCount.cnt === 0) {
    const hash = await bcrypt.hash('Admin@123', 10);
    await db.query(
      'INSERT INTO admin_users (name, email, password_hash, role) VALUES (?, ?, ?, ?)',
      ['SIPS Administrator', 'admin@singurpharmacy.edu.in', hash, 'Super Admin']
    );
  }

  // Seed Notices
  const [[noticeCount]] = await db.query('SELECT COUNT(*) AS cnt FROM notices');
  if (noticeCount.cnt === 0) {
    for (const n of noticesData) {
      await db.query(
        'INSERT INTO notices (id, title, date, category, is_new, ref_no, summary, body_json, pdf_label) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)',
        [
          n.id,
          n.title,
          n.date,
          n.category,
          Boolean(n.isNew),
          n.refNo,
          n.summary,
          JSON.stringify(n.body || []),
          n.pdfLabel || 'Download Circular (PDF)',
        ]
      );
    }
  }

  // Seed News & Events
  const [[neCount]] = await db.query('SELECT COUNT(*) AS cnt FROM news_events');
  if (neCount.cnt === 0) {
    for (const n of newsData) {
      await db.query(
        'INSERT INTO news_events (id, type, title, date, category, location, image, excerpt, content) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)',
        [n.id, 'news', n.title, n.date, n.category, 'SIPS Campus', n.image, n.excerpt, n.content]
      );
    }
    for (const e of eventsData) {
      await db.query(
        'INSERT INTO news_events (id, type, title, date, category, location, image, excerpt, content) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)',
        [
          e.id,
          'event',
          e.title,
          e.date,
          e.category,
          e.location,
          e.image,
          e.description,
          e.description,
        ]
      );
    }
  }

  // Seed Blogs
  const [[blogCount]] = await db.query('SELECT COUNT(*) AS cnt FROM blogs');
  if (blogCount.cnt === 0) {
    for (const b of blogsData) {
      await db.query(
        `INSERT INTO blogs (id, slug, title, category, published_at, read_time, featured, author_name, author_role, author_avatar, image, alt, excerpt, tags_json, key_takeaways_json, sections_json)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [
          b.id,
          b.slug,
          b.title,
          b.category,
          b.publishedAt,
          b.readTime,
          Boolean(b.featured),
          b.author.name,
          b.author.role,
          b.author.avatar,
          b.image,
          b.alt || b.title,
          b.excerpt,
          JSON.stringify(b.tags || []),
          JSON.stringify(b.keyTakeaways || []),
          JSON.stringify(b.sections || []),
        ]
      );
    }
  }

  // Seed Faculty Departments
  const [[deptCount]] = await db.query('SELECT COUNT(*) AS cnt FROM faculty_departments');
  if (deptCount.cnt === 0) {
    const defaultDepts = [
      'Pharmaceutics',
      'Pharmaceutical Chemistry',
      'Pharmacology',
      'Pharmacognosy',
      'Pharmaceutical Analysis',
      'Pharmacy Practice',
    ];
    for (const dName of defaultDepts) {
      await db.query('INSERT IGNORE INTO faculty_departments (name) VALUES (?)', [dName]);
    }
  }

  // Seed Faculty
  const [[facCount]] = await db.query('SELECT COUNT(*) AS cnt FROM faculty');
  if (facCount.cnt === 0) {
    for (const f of facultyData) {
      await db.query(
        'INSERT INTO faculty (id, name, designation, department, qualification, experience, publications, specialization, email, image) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)',
        [
          f.id,
          f.name,
          f.designation,
          f.department,
          f.qualification,
          f.experience,
          f.publications,
          f.specialization,
          f.email,
          f.image,
        ]
      );
    }
  }

  // Seed Photo Gallery
  const [[photoCount]] = await db.query('SELECT COUNT(*) AS cnt FROM photo_gallery');
  if (photoCount.cnt === 0) {
    for (const p of photoGalleryData) {
      await db.query(
        'INSERT INTO photo_gallery (id, title, category, image) VALUES (?, ?, ?, ?)',
        [p.id, p.title, p.category, p.image]
      );
    }
  }

  // Seed Video Gallery
  const [[vidCount]] = await db.query('SELECT COUNT(*) AS cnt FROM video_gallery');
  if (vidCount.cnt === 0) {
    for (const v of videoGalleryData) {
      await db.query(
        'INSERT INTO video_gallery (id, title, category, duration, thumbnail, video_url, description) VALUES (?, ?, ?, ?, ?, ?, ?)',
        [v.id, v.title, v.category, v.duration, v.thumbnail, v.videoUrl, v.description]
      );
    }
  }

  // Seed Downloads
  const [[dlCount]] = await db.query('SELECT COUNT(*) AS cnt FROM downloads');
  if (dlCount.cnt === 0) {
    for (const dl of downloadsData) {
      await db.query(
        'INSERT INTO downloads (id, title, category, size_label, file_url, description) VALUES (?, ?, ?, ?, ?, ?)',
        [dl.id, dl.title, dl.category, dl.size, dl.fileUrl || '', dl.description || '']
      );
    }
  }

  // Seed Mandatory Disclosures
  const [[discCount]] = await db.query('SELECT COUNT(*) AS cnt FROM mandatory_disclosures');
  if (discCount.cnt === 0) {
    let idx = 1;
    for (const md of mandatoryDisclosures) {
      await db.query(
        'INSERT INTO mandatory_disclosures (id, title, category, session_label, status_text, document_url, description) VALUES (?, ?, ?, ?, ?, ?, ?)',
        [
          md.id || `md-${idx++}`,
          md.title,
          md.category,
          md.session || '2026–27',
          md.status || '',
          md.documentUrl || '',
          md.description || '',
        ]
      );
    }
  }

  // Seed Facility Categories
  const [[facCatCount]] = await db.query('SELECT COUNT(*) AS cnt FROM facility_categories');
  if (facCatCount.cnt === 0) {
    for (const cName of ['Academic', 'Research', 'Campus']) {
      await db.query('INSERT IGNORE INTO facility_categories (name) VALUES (?)', [cName]);
    }
  }

  // Seed Facilities
  const [[facilCount]] = await db.query('SELECT COUNT(*) AS cnt FROM facilities');
  if (facilCount.cnt === 0) {
    for (const f of facilitiesData) {
      await db.query(
        'INSERT INTO facilities (id, title, category, description, image) VALUES (?, ?, ?, ?, ?)',
        [f.id, f.title, f.category, f.description, f.image]
      );
    }
  }

  // Seed Student Life
  const [[slCount]] = await db.query('SELECT COUNT(*) AS cnt FROM student_life');
  if (slCount.cnt === 0) {
    let idx = 1;
    for (const sl of studentLifeItems) {
      await db.query(
        'INSERT INTO student_life (id, title, category, description, image) VALUES (?, ?, ?, ?, ?)',
        [sl.id || `sl-${idx++}`, sl.title, sl.category, sl.description, sl.image]
      );
    }
  }

  // Seed Alumni Profiles
  const [[alCount]] = await db.query('SELECT COUNT(*) AS cnt FROM alumni_profiles');
  if (alCount.cnt === 0) {
    for (const al of alumniProfiles) {
      await db.query(
        'INSERT INTO alumni_profiles (id, name, batch, role, organization, story, image, email, status) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)',
        [
          al.id,
          al.name,
          al.batch,
          al.role || '',
          al.organization || '',
          al.story || '',
          al.image || '',
          al.email || '',
          'Featured',
        ]
      );
    }
  }

  // Seed Sample Admissions if empty
  const [[admCount]] = await db.query('SELECT COUNT(*) AS cnt FROM admissions');
  if (admCount.cnt === 0) {
    const sampleAdmissions = [
      [
        'Aarav Mukherjee',
        '2007-05-14',
        'Male',
        'General',
        'Subrata Mukherjee',
        'Ananya Mukherjee',
        'aarav.mukherjee@example.com',
        '+91 98301 44512',
        '+91 98301 44510',
        '712409',
        '14 Station Road, Singur',
        'Hooghly',
        'West Bengal',
        'B.Pharm',
        'WBJEE Counseling',
        '88%',
        'WBCHSE',
        'PCB',
        '84%',
        '2026',
        'WBJEE Rank 11240',
        'No',
        'Yes',
        'Interested in SVMCM scholarship guidance.',
        1,
        'Pending',
      ],
      [
        'Ritika Banerjee',
        '2006-11-22',
        'Female',
        'OBC-B',
        'Debashis Banerjee',
        'Mousumi Banerjee',
        'ritika.banerjee@example.com',
        '+91 97482 31094',
        '+91 97482 31090',
        '712101',
        '28 GT Road, Chinsurah',
        'Hooghly',
        'West Bengal',
        'D.Pharm',
        'Direct / Management Quota',
        '79%',
        'CBSE',
        'PCMB',
        '76%',
        '2026',
        '',
        'Yes - Girls Hostel',
        'No',
        'Would like to visit the campus labs before counseling.',
        1,
        'Reviewed',
      ],
      [
        'Sayan Chatterjee',
        '2003-08-09',
        'Male',
        'General',
        'Pradip Chatterjee',
        'Sutapa Chatterjee',
        'sayan.chatterjee@example.com',
        '+91 90514 78231',
        '+91 90514 78230',
        '700091',
        '42 Salt Lake Sector II',
        'Kolkata',
        'West Bengal',
        'M.Pharm',
        'GPAT / PG Admission',
        '91%',
        'ISC',
        'PCB',
        '82%',
        '2025',
        'GPAT Score 198',
        'Yes - Boys Hostel',
        'No',
        'Applying for M.Pharm Pharmaceutics specialization.',
        1,
        'Approved',
      ],
    ];
    for (const row of sampleAdmissions) {
      await db.query(
        `INSERT INTO admissions (
          full_name, dob, gender, category, father_name, mother_name, email, phone, guardian_phone,
          pin_code, address, city, state, program, admission_mode, tenth_percentage, board, stream,
          percentage, passing_year, entrance_rank, hostel_required, transport_required, remarks,
          declaration_accepted, status
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        row
      );
    }
  }

  // Seed Sample Contact Enquiries if empty
  const [[conCount]] = await db.query('SELECT COUNT(*) AS cnt FROM contacts');
  if (conCount.cnt === 0) {
    await db.query(
      'INSERT INTO contacts (name, email, phone, course, message, status) VALUES (?, ?, ?, ?, ?, ?), (?, ?, ?, ?, ?, ?)',
      [
        'Priya Sen',
        'priya.sen@example.com',
        '+91 98312 66421',
        'B.Pharm',
        'Could you share the semester-wise fee structure and WB Student Credit Card process for B.Pharm 2026-27?',
        'New',
        'Rahul Das',
        'rahul.das@example.com',
        '+91 94331 55208',
        'D.Pharm',
        'Requesting campus visit timing for D.Pharm admission enquiry.',
        'In Progress',
      ]
    );
  }

  // SEO: Page-wise Meta Tags
  await db.query(`
    CREATE TABLE IF NOT EXISTS seo_pages (
      id VARCHAR(80) PRIMARY KEY,
      page_path VARCHAR(160) NOT NULL UNIQUE,
      page_name VARCHAR(120) NOT NULL,
      meta_title VARCHAR(255) DEFAULT '',
      meta_description TEXT,
      meta_keywords TEXT,
      og_image VARCHAR(500) DEFAULT '',
      robots_directive VARCHAR(80) DEFAULT 'index, follow',
      canonical_url VARCHAR(500) DEFAULT '',
      updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
    )
  `);

  // SEO: Multiple JSON-LD Schemas (Global & Page-wise)
  await db.query(`
    CREATE TABLE IF NOT EXISTS seo_schemas (
      id VARCHAR(64) PRIMARY KEY,
      name VARCHAR(160) NOT NULL,
      schema_type VARCHAR(80) NOT NULL,
      scope ENUM('global', 'page') NOT NULL DEFAULT 'global',
      page_path VARCHAR(160) DEFAULT '',
      json_ld LONGTEXT NOT NULL,
      is_active TINYINT(1) DEFAULT 1,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    )
  `);

  // SEO: Tracking Codes, Custom Scripts & Technical Files (robots.txt, sitemap.xml, llms.txt)
  await db.query(`
    CREATE TABLE IF NOT EXISTS seo_settings (
      id INT PRIMARY KEY DEFAULT 1,
      ga_id VARCHAR(80) DEFAULT '',
      gtm_id VARCHAR(80) DEFAULT '',
      meta_pixel_id VARCHAR(80) DEFAULT '',
      custom_head_code LONGTEXT,
      custom_body_code LONGTEXT,
      robots_txt LONGTEXT,
      sitemap_xml LONGTEXT,
      llms_txt LONGTEXT,
      updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
    )
  `);

  // Seed SEO Pages (all application routes)
  const defaultSeoPages = [
    ['home', '/', 'Home', 'Singur Institute of Pharmaceutical Sciences | Pharmacy College in West Bengal', 'Premier pharmacy institution in Singur, Hooghly offering D.Pharm, B.Pharm, and M.Pharm with modern laboratories, research, and placement support.', 'Singur Pharmacy College, SIPS, B.Pharm West Bengal, D.Pharm Hooghly, M.Pharm'],
    ['about', '/about', 'About Us', 'About Us | Singur Institute of Pharmaceutical Sciences', 'Learn about the academic legacy, vision, and pharmaceutical education excellence at Singur Institute of Pharmaceutical Sciences.', 'About SIPS, pharmacy college Singur, Hooghly pharmacy institute'],
    ['vision-mission', '/vision-mission', 'Vision & Mission', 'Vision & Mission | Singur Institute of Pharmaceutical Sciences', 'Our institutional vision, mission, core values, and educational objectives in pharmaceutical sciences.', 'SIPS vision mission, pharmacy education goals'],
    ['chairman-message', '/chairman-message', "Chairman's Message", "Chairman's Message | Singur Institute of Pharmaceutical Sciences", 'Message from the Chairman on institutional philosophy and commitment to healthcare education.', 'Chairman message SIPS, pharmacy leadership'],
    ['principal-message', '/principal-message', "Principal's Message", "Principal's Message | Singur Institute of Pharmaceutical Sciences", 'Academic vision and welcome message from the Principal of Singur Institute of Pharmaceutical Sciences.', 'Principal message SIPS, pharmacy academics'],
    ['courses', '/courses', 'Courses Offered', 'Pharmacy Courses (D.Pharm, B.Pharm, M.Pharm) | SIPS', 'Explore PCI-aligned Diploma, Undergraduate, and Postgraduate pharmacy programs offered at SIPS.', 'D.Pharm, B.Pharm, M.Pharm, pharmacy courses West Bengal'],
    ['course-dpharm', '/courses/d-pharm', 'D.Pharm Course', 'Diploma in Pharmacy (D.Pharm) | SIPS Singur', '2-year Diploma in Pharmacy (D.Pharm) eligibility, curriculum, intake, and career prospects at SIPS.', 'D.Pharm admission, diploma in pharmacy Singur'],
    ['course-bpharm', '/courses/b-pharm', 'B.Pharm Course', 'Bachelor of Pharmacy (B.Pharm) | SIPS Singur', '4-year Bachelor of Pharmacy (B.Pharm) degree program, WBJEE counseling, syllabus, and career pathways.', 'B.Pharm college Hooghly, bachelor of pharmacy West Bengal'],
    ['course-mpharm', '/courses/m-pharm', 'M.Pharm Course', 'Master of Pharmacy (M.Pharm) | SIPS Singur', '2-year postgraduate M.Pharm program in specialized pharmaceutical sciences and research.', 'M.Pharm admission, master of pharmacy West Bengal'],
    ['departments', '/departments', 'Departments', 'Academic Departments | Singur Institute of Pharmaceutical Sciences', 'Specialized departments including Pharmaceutics, Pharmacology, Pharmaceutical Chemistry, Pharmacognosy, and Analysis.', 'Pharmacy departments, Pharmaceutics, Pharmacology, Pharmacognosy'],
    ['faculty', '/faculty', 'Faculty', 'Faculty Directory | Singur Institute of Pharmaceutical Sciences', 'Meet our experienced professors, researchers, and academic mentors across pharmacy departments.', 'Pharmacy faculty, SIPS professors, qualified teachers'],
    ['infrastructure', '/infrastructure', 'Infrastructure & Facilities', 'Campus Infrastructure & Laboratories | SIPS', 'Modern pharmaceutical laboratories, central library, smart classrooms, hostel, and campus amenities.', 'Pharmacy labs, SIPS infrastructure, campus facilities'],
    ['research', '/research', 'Research & Development', 'Research & Development | Singur Institute of Pharmaceutical Sciences', 'Explore faculty publications, pharmaceutical research projects, patents, and scientific conferences.', 'Pharmacy research, pharmaceutical publications, SIPS R&D'],
    ['training-internship', '/training-internship', 'Training & Internship', 'Industrial Training & Hospital Internships | SIPS', 'Practical industry exposure, hospital training, MoUs, and workshops for pharmacy students.', 'Pharmacy internship, industrial training West Bengal'],
    ['placement', '/placement', 'Placement', 'Placement Cell & Career Opportunities | SIPS', 'Dedicated placement cell supporting pharmacy graduates with career guidance and industry connections.', 'Pharmacy placement, pharmaceutical jobs, SIPS placement cell'],
    ['admission', '/admission', 'Admission', 'Admissions 2026–27 | Apply Online | SIPS Singur', 'Apply online for D.Pharm, B.Pharm, and M.Pharm admissions. Check eligibility, process, and counseling guidelines.', 'Pharmacy admission 2026, apply online SIPS, WBJEE pharmacy'],
    ['fee-structure', '/fee-structure', 'Fee Structure', 'Fee Structure | Singur Institute of Pharmaceutical Sciences', 'Transparent semester-wise fee structure for D.Pharm, B.Pharm, and M.Pharm programs.', 'Pharmacy college fees, B.Pharm fee structure West Bengal'],
    ['scholarship', '/scholarship', 'Scholarships', 'Scholarships & Financial Assistance | SIPS', 'Guidance on SVMCM, Oasis, Aikyashree, NSP scholarships, and WB Student Credit Card scheme.', 'Pharmacy scholarship, SVMCM, WB Student Credit Card'],
    ['student-life', '/student-life', 'Student Life', 'Student Life & Campus Culture | SIPS Singur', 'Cultural events, sports, NSS community outreach, and student clubs at SIPS.', 'SIPS student life, campus culture, pharmacy college events'],
    ['news-events', '/news-events', 'News & Events', 'Latest News & Upcoming Events | SIPS', 'Stay updated on seminars, conferences, workshops, and institutional announcements.', 'SIPS news, pharmacy seminars, college events'],
    ['notices', '/notices', 'Notice Board', 'Official Notice Board & Circulars | SIPS', 'Download official academic, admission, examination, and general circulars from SIPS.', 'SIPS notices, exam circular, admission notice'],
    ['blogs', '/blogs', 'Blogs', 'Pharmaceutical Sciences Blog & Articles | SIPS', 'Read expert articles on pharmaceutical research, career guidance, and healthcare innovations.', 'Pharmacy blog, pharmaceutical articles, SIPS insights'],
    ['photo-gallery', '/photo-gallery', 'Photo Gallery', 'Campus Photo Gallery | SIPS Singur', 'Browse photographs of laboratories, campus events, industrial visits, and student activities.', 'SIPS photo gallery, pharmacy campus photos'],
    ['video-gallery', '/video-gallery', 'Video Gallery', 'Campus Video Gallery | SIPS Singur', 'Watch campus tours, laboratory demonstrations, and event highlights.', 'SIPS video gallery, pharmacy campus tour'],
    ['alumni', '/alumni', 'Alumni', 'Alumni Network & Registration | SIPS', 'Connect with SIPS alumni working across pharmaceutical companies, hospitals, and academia.', 'SIPS alumni, pharmacy alumni network'],
    ['committees', '/committees', 'Institutional Committees', 'Statutory & Institutional Committees | SIPS', 'Anti-Ragging Committee, ICC, Grievance Redressal Cell, SC/ST Cell, and IQAC details.', 'SIPS committees, anti-ragging cell, grievance redressal'],
    ['mandatory-disclosure', '/mandatory-disclosure', 'Mandatory Disclosure', 'Mandatory Disclosure & Regulatory Documents | SIPS', 'Access PCI approval, university affiliation, intake, and statutory compliance documents.', 'PCI approval, mandatory disclosure, affiliation documents'],
    ['downloads', '/downloads', 'Download Centre', 'Download Centre | Forms, Prospectus & Syllabus | SIPS', 'Download admission prospectus, academic calendar, scholarship forms, and syllabus PDFs.', 'SIPS downloads, pharmacy prospectus PDF, syllabus'],
    ['faq', '/faq', 'FAQ', 'Frequently Asked Questions | SIPS Singur', 'Find answers to common questions on pharmacy admissions, eligibility, fees, hostel, and placements.', 'Pharmacy admission FAQ, SIPS questions'],
    ['contact', '/contact', 'Contact Us', 'Contact Us & Campus Location | SIPS Singur', 'Reach out to SIPS Admission Cell, view campus map, office hours, and submit an enquiry.', 'Contact SIPS, Singur pharmacy college address, helpline'],
    ['privacy-policy', '/privacy-policy', 'Privacy Policy', 'Privacy Policy | Singur Institute of Pharmaceutical Sciences', 'Privacy policy detailing how applicant and visitor data is handled on the SIPS website.', 'SIPS privacy policy'],
    ['terms-and-conditions', '/terms-and-conditions', 'Terms & Conditions', 'Terms & Conditions | Singur Institute of Pharmaceutical Sciences', 'Terms and conditions governing use of the Singur Institute of Pharmaceutical Sciences website.', 'SIPS terms and conditions'],
  ];

  for (const [id, pagePath, pageName, metaTitle, metaDesc, metaKw] of defaultSeoPages) {
    await db.query(
      `INSERT IGNORE INTO seo_pages (id, page_path, page_name, meta_title, meta_description, meta_keywords)
       VALUES (?, ?, ?, ?, ?, ?)`,
      [id, pagePath, pageName, metaTitle, metaDesc, metaKw]
    );
  }

  // Seed starter JSON-LD Schemas if empty
  const [[schemaCount]] = await db.query('SELECT COUNT(*) AS cnt FROM seo_schemas');
  if (schemaCount.cnt === 0) {
    const orgSchema = JSON.stringify(
      {
        '@context': 'https://schema.org',
        '@type': 'EducationalOrganization',
        name: 'Singur Institute of Pharmaceutical Sciences',
        alternateName: 'SIPS',
        url: 'https://singurpharmacy.edu.in',
        email: 'info@singurpharmacy.edu.in',
        telephone: '+91 33 2630 0145',
        address: {
          '@type': 'PostalAddress',
          streetAddress: 'NH-19, Singur',
          addressLocality: 'Hooghly',
          addressRegion: 'West Bengal',
          postalCode: '712409',
          addressCountry: 'IN',
        },
      },
      null,
      2
    );
    const websiteSchema = JSON.stringify(
      {
        '@context': 'https://schema.org',
        '@type': 'WebSite',
        name: 'Singur Institute of Pharmaceutical Sciences',
        url: 'https://singurpharmacy.edu.in',
      },
      null,
      2
    );
    await db.query(
      'INSERT INTO seo_schemas (id, name, schema_type, scope, page_path, json_ld, is_active) VALUES (?, ?, ?, ?, ?, ?, ?), (?, ?, ?, ?, ?, ?, ?)',
      [
        'schema-org-global',
        'Educational Organization (Global)',
        'EducationalOrganization',
        'global',
        '',
        orgSchema,
        1,
        'schema-website-global',
        'Official Website Schema (Global)',
        'WebSite',
        'global',
        '',
        websiteSchema,
        1,
      ]
    );
  }

  // Seed SEO Settings (tracking, custom scripts, robots.txt, sitemap.xml, llms.txt) if empty
  const [[seoSetCount]] = await db.query('SELECT COUNT(*) AS cnt FROM seo_settings');
  if (seoSetCount.cnt === 0) {
    const defaultRobots = `User-agent: *\nAllow: /\n\nDisallow: /admin\nDisallow: /admin/login\n\nSitemap: https://singurpharmacy.edu.in/sitemap.xml\n`;
    const defaultSitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/xmlns/sitemap/0.9">\n${defaultSeoPages
      .map(
        ([, p]) =>
          `  <url>\n    <loc>https://singurpharmacy.edu.in${p}</loc>\n    <changefreq>weekly</changefreq>\n    <priority>${p === '/' ? '1.0' : '0.8'}</priority>\n  </url>`
      )
      .join('\n')}\n</urlset>\n`;
    const defaultLlms = `# Singur Institute of Pharmaceutical Sciences (SIPS)\n\n> Premier pharmacy education institution located at NH-19, Singur, Hooghly, West Bengal 712409, India.\n\n## Academic Programs\n- [Courses Offered](https://singurpharmacy.edu.in/courses): D.Pharm (2 Years), B.Pharm (4 Years), M.Pharm (2 Years)\n- [Admissions 2026-27](https://singurpharmacy.edu.in/admission): Online application, eligibility, and counseling process\n- [Fee Structure](https://singurpharmacy.edu.in/fee-structure): Semester-wise fees and financial details\n- [Scholarships](https://singurpharmacy.edu.in/scholarship): SVMCM, Oasis, Aikyashree, and WB Student Credit Card\n\n## Campus & Research\n- [Departments](https://singurpharmacy.edu.in/departments): Pharmaceutics, Pharmacology, Pharmaceutical Chemistry, Pharmacognosy, Pharmaceutical Analysis\n- [Faculty](https://singurpharmacy.edu.in/faculty): Academic team and research profiles\n- [Infrastructure](https://singurpharmacy.edu.in/infrastructure): Pharmaceutical labs, library, smart classrooms, and hostel\n- [Mandatory Disclosure](https://singurpharmacy.edu.in/mandatory-disclosure): Regulatory and affiliation documents\n- [Contact Us](https://singurpharmacy.edu.in/contact): Campus location, helpline, and enquiry form\n`;

    await db.query(
      `INSERT INTO seo_settings (id, ga_id, gtm_id, meta_pixel_id, custom_head_code, custom_body_code, robots_txt, sitemap_xml, llms_txt)
       VALUES (1, '', '', '', '', '', ?, ?, ?)`,
      [defaultRobots, defaultSitemap, defaultLlms]
    );
  }

  console.log('MySQL database & tables verified/seeded successfully.');
}
