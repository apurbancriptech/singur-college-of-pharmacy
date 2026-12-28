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

  console.log('MySQL database & tables verified/seeded successfully.');
}
