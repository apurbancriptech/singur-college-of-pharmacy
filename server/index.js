import express from 'express';
import cors from 'cors';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import multer from 'multer';
import fs from 'fs';
import dotenv from 'dotenv';
import { fileURLToPath } from 'url';
import { dirname, join, extname } from 'path';
import { getPool, initDatabase } from './db.js';

const __dirname = dirname(fileURLToPath(import.meta.url));
dotenv.config({ path: join(__dirname, '.env') });

const app = express();
const PORT = Number(process.env.PORT || 5000);
const JWT_SECRET = process.env.JWT_SECRET || 'sips_singur_pharmacy_admin_jwt_secret_2026';

const uploadsDir = join(__dirname, 'uploads');
if (!fs.existsSync(uploadsDir)) {
  fs.mkdirSync(uploadsDir, { recursive: true });
}

const storage = multer.diskStorage({
  destination: (_req, _file, cb) => cb(null, uploadsDir),
  filename: (_req, file, cb) => {
    const ext = extname(file.originalname).toLowerCase();
    const base = file.originalname
      .replace(ext, '')
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .slice(0, 40);
    cb(null, `${base || 'file'}-${Date.now()}${ext}`);
  },
});

const upload = multer({
  storage,
  limits: { fileSize: 10 * 1024 * 1024 }, // 10 MB
  fileFilter: (_req, file, cb) => {
    const allowed = [
      'application/pdf',
      'image/jpeg',
      'image/jpg',
      'image/png',
      'image/webp',
      'image/gif',
    ];
    if (allowed.includes(file.mimetype)) {
      cb(null, true);
    } else {
      cb(new Error('Only PDF, JPG, PNG, WEBP, and GIF files are allowed'));
    }
  },
});

app.use(cors());
app.use(express.json({ limit: '5mb' }));
app.use('/uploads', express.static(uploadsDir));

function formatDateOnly(val) {
  if (!val) return '';
  if (typeof val === 'string') return val.slice(0, 10);
  if (val instanceof Date) return val.toISOString().slice(0, 10);
  return String(val).slice(0, 10);
}

function safeParseJson(val, fallback = []) {
  if (Array.isArray(val) || (val && typeof val === 'object')) return val;
  try {
    return JSON.parse(val);
  } catch {
    return fallback;
  }
}

function requireAuth(req, res, next) {
  const auth = req.headers.authorization || '';
  const token = auth.startsWith('Bearer ') ? auth.slice(7) : null;
  if (!token) {
    return res.status(401).json({ message: 'Authentication required' });
  }
  try {
    req.admin = jwt.verify(token, JWT_SECRET);
    next();
  } catch {
    return res.status(401).json({ message: 'Invalid or expired session token' });
  }
}

// Health check
app.get('/api/health', async (_req, res) => {
  try {
    const db = await getPool();
    await db.query('SELECT 1');
    res.json({ ok: true, database: 'connected' });
  } catch (err) {
    res.status(500).json({ ok: false, error: err.message });
  }
});

// Admin Auth
app.post('/api/auth/login', async (req, res) => {
  try {
    const { email, password } = req.body || {};
    if (!email || !password) {
      return res.status(400).json({ message: 'Email and password are required' });
    }
    const db = await getPool();
    const [rows] = await db.query('SELECT * FROM admin_users WHERE email = ? LIMIT 1', [
      email.trim().toLowerCase(),
    ]);
    const user = rows[0];
    if (!user) {
      return res.status(401).json({ message: 'Invalid email or password' });
    }
    const valid = await bcrypt.compare(password, user.password_hash);
    if (!valid) {
      return res.status(401).json({ message: 'Invalid email or password' });
    }
    const token = jwt.sign(
      { id: user.id, name: user.name, email: user.email, role: user.role },
      JWT_SECRET,
      { expiresIn: '12h' }
    );
    res.json({
      token,
      user: { id: user.id, name: user.name, email: user.email, role: user.role },
    });
  } catch (err) {
    res.status(500).json({ message: 'Login failed', error: err.message });
  }
});

app.get('/api/auth/me', requireAuth, (req, res) => {
  res.json({ user: req.admin });
});

// Public Aggregated Data Endpoint (syncs entire website)
app.get('/api/public/all', async (_req, res) => {
  try {
    const db = await getPool();
    const [noticeRows] = await db.query('SELECT * FROM notices ORDER BY date DESC, created_at DESC');
    const [neRows] = await db.query('SELECT * FROM news_events ORDER BY date DESC, created_at DESC');
    const [blogRows] = await db.query(
      'SELECT * FROM blogs ORDER BY published_at DESC, created_at DESC'
    );
    const [facRows] = await db.query('SELECT * FROM faculty ORDER BY created_at ASC');
    const [deptRows] = await db.query('SELECT * FROM faculty_departments ORDER BY id ASC');
    const [photoRows] = await db.query('SELECT * FROM photo_gallery ORDER BY created_at DESC');
    const [videoRows] = await db.query('SELECT * FROM video_gallery ORDER BY created_at DESC');
    const [downloadRows] = await db.query('SELECT * FROM downloads ORDER BY created_at DESC');
    const [disclosureRows] = await db.query(
      'SELECT * FROM mandatory_disclosures ORDER BY created_at ASC'
    );
    const [facilityRows] = await db.query('SELECT * FROM facilities ORDER BY created_at ASC');
    const [facCatRows] = await db.query('SELECT * FROM facility_categories ORDER BY id ASC');
    const [slRows] = await db.query('SELECT * FROM student_life ORDER BY created_at DESC');
    const [alumniRows] = await db.query(
      "SELECT * FROM alumni_profiles WHERE status IN ('Featured', 'Approved') ORDER BY created_at DESC"
    );

    const notices = noticeRows.map((n) => ({
      id: n.id,
      title: n.title,
      date: formatDateOnly(n.date),
      category: n.category,
      isNew: Boolean(n.is_new),
      refNo: n.ref_no,
      summary: n.summary,
      body: safeParseJson(n.body_json, []),
      pdfLabel: n.pdf_label,
      attachmentUrl: n.attachment_url || '',
    }));

    const news = neRows
      .filter((item) => item.type === 'news')
      .map((n) => ({
        id: n.id,
        type: 'news',
        title: n.title,
        date: formatDateOnly(n.date),
        category: n.category,
        location: n.location,
        image: n.image,
        excerpt: n.excerpt,
        content: n.content,
      }));

    const events = neRows
      .filter((item) => item.type === 'event')
      .map((e) => ({
        id: e.id,
        type: 'event',
        title: e.title,
        date: formatDateOnly(e.date),
        category: e.category,
        location: e.location,
        image: e.image,
        description: e.excerpt || e.content,
        content: e.content,
      }));

    const blogs = blogRows.map((b) => ({
      id: b.id,
      slug: b.slug,
      title: b.title,
      category: b.category,
      publishedAt: formatDateOnly(b.published_at),
      readTime: b.read_time,
      featured: Boolean(b.featured),
      author: {
        name: b.author_name,
        role: b.author_role,
        avatar: b.author_avatar,
      },
      image: b.image,
      alt: b.alt,
      excerpt: b.excerpt,
      tags: safeParseJson(b.tags_json, []),
      keyTakeaways: safeParseJson(b.key_takeaways_json, []),
      sections: safeParseJson(b.sections_json, []),
    }));

    const faculty = facRows.map((f) => ({
      id: f.id,
      name: f.name,
      designation: f.designation,
      department: f.department,
      qualification: f.qualification,
      experience: f.experience,
      publications: f.publications,
      specialization: f.specialization,
      email: f.email,
      image: f.image,
    }));

    const photos = photoRows.map((p) => ({
      id: p.id,
      title: p.title,
      category: p.category,
      image: p.image,
    }));

    const videos = videoRows.map((v) => ({
      id: v.id,
      title: v.title,
      category: v.category,
      duration: v.duration,
      thumbnail: v.thumbnail,
      videoUrl: v.video_url,
      description: v.description,
    }));

    const downloads = downloadRows.map((d) => ({
      id: d.id,
      title: d.title,
      category: d.category,
      size: d.size_label,
      fileUrl: d.file_url || '',
      description: d.description || '',
    }));

    const disclosures = disclosureRows.map((m) => ({
      id: m.id,
      title: m.title,
      category: m.category,
      session: m.session_label,
      status: m.status_text,
      documentUrl: m.document_url || '',
      description: m.description || '',
    }));

    const facilities = facilityRows.map((f) => ({
      id: f.id,
      title: f.title,
      category: f.category,
      description: f.description,
      image: f.image,
    }));

    const studentLife = slRows.map((s) => ({
      id: s.id,
      title: s.title,
      category: s.category,
      description: s.description,
      image: s.image,
    }));

    const alumni = alumniRows.map((a) => ({
      id: a.id,
      name: a.name,
      batch: a.batch,
      role: a.role,
      organization: a.organization,
      story: a.story,
      image: a.image,
      email: a.email,
      status: a.status,
    }));

    const facultyDepartments = deptRows.map((d) => ({ id: d.id, name: d.name }));
    const facilityCategories = facCatRows.map((c) => ({ id: c.id, name: c.name }));

    const [seoPageRows] = await db.query('SELECT * FROM seo_pages ORDER BY page_path ASC');
    const [seoSchemaRows] = await db.query(
      'SELECT * FROM seo_schemas WHERE is_active = 1 ORDER BY created_at ASC'
    );
    const [[seoSettingRow]] = await db.query('SELECT * FROM seo_settings WHERE id = 1');

    const seo = {
      pages: seoPageRows.map((p) => ({
        id: p.id,
        pagePath: p.page_path,
        pageName: p.page_name,
        metaTitle: p.meta_title || '',
        metaDescription: p.meta_description || '',
        metaKeywords: p.meta_keywords || '',
        ogImage: p.og_image || '',
        robotsDirective: p.robots_directive || 'index, follow',
        canonicalUrl: p.canonical_url || '',
      })),
      schemas: seoSchemaRows.map((s) => ({
        id: s.id,
        name: s.name,
        schemaType: s.schema_type,
        scope: s.scope,
        pagePath: s.page_path || '',
        jsonLd: s.json_ld,
        isActive: Boolean(s.is_active),
      })),
      settings: seoSettingRow
        ? {
            gaId: seoSettingRow.ga_id || '',
            gtmId: seoSettingRow.gtm_id || '',
            metaPixelId: seoSettingRow.meta_pixel_id || '',
            customHeadCode: seoSettingRow.custom_head_code || '',
            customBodyCode: seoSettingRow.custom_body_code || '',
          }
        : {
            gaId: '',
            gtmId: '',
            metaPixelId: '',
            customHeadCode: '',
            customBodyCode: '',
          },
    };

    res.json({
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
    });
  } catch (err) {
    res.status(500).json({ message: 'Failed to load public content', error: err.message });
  }
});

// Public Form Submissions
app.post('/api/admissions', async (req, res) => {
  try {
    const d = req.body || {};
    const fullName = String(d.fullName || '').trim();
    const email = String(d.email || '').trim();
    const phone = String(d.phone || '').trim();
    const program = String(d.program || '').trim();
    if (!fullName || !email || !phone || !program) {
      return res.status(400).json({ message: 'Full name, email, phone, and program are required.' });
    }
    const db = await getPool();
    const [result] = await db.query(
      `INSERT INTO admissions (
        full_name, dob, gender, category, father_name, mother_name, email, phone, guardian_phone,
        pin_code, address, city, state, program, admission_mode, tenth_percentage, board, stream,
        percentage, passing_year, entrance_rank, hostel_required, transport_required, remarks,
        declaration_accepted
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        fullName,
        d.dob || null,
        d.gender || '',
        d.category || '',
        d.fatherName || '',
        d.motherName || '',
        email,
        phone,
        d.guardianPhone || '',
        d.pinCode || '',
        d.address || '',
        d.city || '',
        d.state || 'West Bengal',
        program,
        d.admissionMode || '',
        d.tenthPercentage || '',
        d.board || '',
        d.stream || '',
        d.percentage || '',
        d.passingYear || '',
        d.entranceRank || '',
        d.hostelRequired || 'No',
        d.transportRequired || 'No',
        d.remarks || '',
        d.declaration === false ? 0 : 1,
      ]
    );
    res.status(201).json({ id: result.insertId, message: 'Admission application saved' });
  } catch (err) {
    res.status(500).json({ message: 'Failed to submit admission', error: err.message });
  }
});

app.post('/api/contacts', async (req, res) => {
  try {
    const d = req.body || {};
    const name = String(d.name || '').trim();
    const email = String(d.email || '').trim();
    const phone = String(d.phone || '').trim();
    const message = String(d.message || '').trim();
    if (!name || !email || !phone || !message) {
      return res.status(400).json({ message: 'Name, email, phone, and message are required.' });
    }
    const db = await getPool();
    const [result] = await db.query(
      'INSERT INTO contacts (name, email, phone, course, message) VALUES (?, ?, ?, ?, ?)',
      [name, email, phone, d.course || 'General Enquiry', message]
    );
    res.status(201).json({ id: result.insertId, message: 'Contact enquiry saved' });
  } catch (err) {
    res.status(500).json({ message: 'Failed to submit contact enquiry', error: err.message });
  }
});

// Public Alumni Registration
app.post('/api/alumni/register', async (req, res) => {
  try {
    const d = req.body || {};
    if (!d.name || !d.batch || !d.email) {
      return res.status(400).json({ message: 'Name, passing batch, and email are required' });
    }
    const id = `al-${Date.now()}`;
    const db = await getPool();
    await db.query(
      'INSERT INTO alumni_profiles (id, name, batch, role, organization, story, image, email, status) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)',
      [
        id,
        d.name,
        d.batch,
        d.role || 'Alumni Member',
        d.organization || '',
        d.story || 'Registered member of the SIPS Alumni Association.',
        d.image ||
          'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=400&q=80',
        d.email,
        'Pending',
      ]
    );
    res.status(201).json({ id, message: 'Alumni registration recorded' });
  } catch (err) {
    res.status(500).json({ message: 'Failed to register alumni', error: err.message });
  }
});

// ================= ADMIN CRUD ROUTES =================

// File Upload (PDFs & Images)
app.post('/api/admin/upload', requireAuth, (req, res) => {
  upload.single('file')(req, res, (err) => {
    if (err) {
      return res.status(400).json({ message: err.message || 'File upload failed' });
    }
    if (!req.file) {
      return res.status(400).json({ message: 'No file provided' });
    }
    res.status(201).json({
      url: `/uploads/${req.file.filename}`,
      originalName: req.file.originalname,
      mimeType: req.file.mimetype,
      size: req.file.size,
    });
  });
});

// Notices
app.post('/api/admin/notices', requireAuth, async (req, res) => {
  try {
    const d = req.body;
    const id = d.id || `not-${Date.now()}`;
    const db = await getPool();
    await db.query(
      'INSERT INTO notices (id, title, date, category, is_new, ref_no, summary, body_json, pdf_label, attachment_url) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)',
      [
        id,
        d.title,
        d.date,
        d.category,
        Boolean(d.isNew),
        d.refNo,
        d.summary,
        JSON.stringify(d.body || [d.summary]),
        d.pdfLabel || 'Download Circular (PDF)',
        d.attachmentUrl || '',
      ]
    );
    res.status(201).json({ id });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

app.put('/api/admin/notices/:id', requireAuth, async (req, res) => {
  try {
    const d = req.body;
    const db = await getPool();
    await db.query(
      'UPDATE notices SET title=?, date=?, category=?, is_new=?, ref_no=?, summary=?, body_json=?, pdf_label=?, attachment_url=? WHERE id=?',
      [
        d.title,
        d.date,
        d.category,
        Boolean(d.isNew),
        d.refNo,
        d.summary,
        JSON.stringify(d.body || [d.summary]),
        d.pdfLabel || 'Download Circular (PDF)',
        d.attachmentUrl || '',
        req.params.id,
      ]
    );
    res.json({ ok: true });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

app.delete('/api/admin/notices/:id', requireAuth, async (req, res) => {
  try {
    const db = await getPool();
    await db.query('DELETE FROM notices WHERE id=?', [req.params.id]);
    res.json({ ok: true });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// News & Events
app.post('/api/admin/news-events', requireAuth, async (req, res) => {
  try {
    const d = req.body;
    const id = d.id || `${d.type || 'news'}-${Date.now()}`;
    const db = await getPool();
    await db.query(
      'INSERT INTO news_events (id, type, title, date, category, location, image, excerpt, content) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)',
      [
        id,
        d.type || 'news',
        d.title,
        d.date,
        d.category,
        d.location || 'SIPS Campus',
        d.image,
        d.excerpt || d.content,
        d.content || d.excerpt,
      ]
    );
    res.status(201).json({ id });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

app.put('/api/admin/news-events/:id', requireAuth, async (req, res) => {
  try {
    const d = req.body;
    const db = await getPool();
    await db.query(
      'UPDATE news_events SET type=?, title=?, date=?, category=?, location=?, image=?, excerpt=?, content=? WHERE id=?',
      [
        d.type || 'news',
        d.title,
        d.date,
        d.category,
        d.location || 'SIPS Campus',
        d.image,
        d.excerpt || d.content,
        d.content || d.excerpt,
        req.params.id,
      ]
    );
    res.json({ ok: true });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

app.delete('/api/admin/news-events/:id', requireAuth, async (req, res) => {
  try {
    const db = await getPool();
    await db.query('DELETE FROM news_events WHERE id=?', [req.params.id]);
    res.json({ ok: true });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Blogs
app.post('/api/admin/blogs', requireAuth, async (req, res) => {
  try {
    const d = req.body;
    const id = d.id || `blog-${Date.now()}`;
    const slug =
      d.slug ||
      d.title
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/(^-|-$)/g, '') +
        '-' +
        Date.now().toString().slice(-4);
    const db = await getPool();
    await db.query(
      `INSERT INTO blogs (id, slug, title, category, published_at, read_time, featured, author_name, author_role, author_avatar, image, alt, excerpt, tags_json, key_takeaways_json, sections_json)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        id,
        slug,
        d.title,
        d.category,
        d.publishedAt,
        d.readTime || '5 min read',
        Boolean(d.featured),
        d.authorName || 'SIPS Faculty',
        d.authorRole || 'Academic Department',
        d.authorAvatar ||
          'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=300&q=80',
        d.image,
        d.title,
        d.excerpt,
        JSON.stringify(d.tags || []),
        JSON.stringify(d.keyTakeaways || []),
        JSON.stringify(d.sections || []),
      ]
    );
    res.status(201).json({ id, slug });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

app.put('/api/admin/blogs/:id', requireAuth, async (req, res) => {
  try {
    const d = req.body;
    const db = await getPool();
    await db.query(
      `UPDATE blogs SET title=?, category=?, published_at=?, read_time=?, featured=?, author_name=?, author_role=?, author_avatar=?, image=?, alt=?, excerpt=?, tags_json=?, key_takeaways_json=?, sections_json=? WHERE id=?`,
      [
        d.title,
        d.category,
        d.publishedAt,
        d.readTime || '5 min read',
        Boolean(d.featured),
        d.authorName || 'SIPS Faculty',
        d.authorRole || 'Academic Department',
        d.authorAvatar ||
          'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=300&q=80',
        d.image,
        d.title,
        d.excerpt,
        JSON.stringify(d.tags || []),
        JSON.stringify(d.keyTakeaways || []),
        JSON.stringify(d.sections || []),
        req.params.id,
      ]
    );
    res.json({ ok: true });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

app.delete('/api/admin/blogs/:id', requireAuth, async (req, res) => {
  try {
    const db = await getPool();
    await db.query('DELETE FROM blogs WHERE id=?', [req.params.id]);
    res.json({ ok: true });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Faculty Departments Management
app.post('/api/admin/faculty-departments', requireAuth, async (req, res) => {
  try {
    const name = (req.body?.name || '').trim();
    if (!name) return res.status(400).json({ message: 'Department name is required' });
    const db = await getPool();
    const [result] = await db.query('INSERT INTO faculty_departments (name) VALUES (?)', [name]);
    res.status(201).json({ id: result.insertId, name });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

app.put('/api/admin/faculty-departments/:id', requireAuth, async (req, res) => {
  try {
    const name = (req.body?.name || '').trim();
    if (!name) return res.status(400).json({ message: 'Department name is required' });
    const db = await getPool();
    const [[existing]] = await db.query('SELECT name FROM faculty_departments WHERE id=?', [
      req.params.id,
    ]);
    await db.query('UPDATE faculty_departments SET name=? WHERE id=?', [name, req.params.id]);
    if (existing?.name) {
      await db.query('UPDATE faculty SET department=? WHERE department=?', [name, existing.name]);
    }
    res.json({ ok: true });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

app.delete('/api/admin/faculty-departments/:id', requireAuth, async (req, res) => {
  try {
    const db = await getPool();
    await db.query('DELETE FROM faculty_departments WHERE id=?', [req.params.id]);
    res.json({ ok: true });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Faculty
app.post('/api/admin/faculty', requireAuth, async (req, res) => {
  try {
    const d = req.body;
    const id = d.id || `fac-${Date.now()}`;
    const db = await getPool();
    await db.query(
      'INSERT INTO faculty (id, name, designation, department, qualification, experience, publications, specialization, email, image) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)',
      [
        id,
        d.name,
        d.designation,
        d.department,
        d.qualification,
        d.experience,
        d.publications || '',
        d.specialization,
        d.email,
        d.image,
      ]
    );
    res.status(201).json({ id });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

app.put('/api/admin/faculty/:id', requireAuth, async (req, res) => {
  try {
    const d = req.body;
    const db = await getPool();
    await db.query(
      'UPDATE faculty SET name=?, designation=?, department=?, qualification=?, experience=?, publications=?, specialization=?, email=?, image=? WHERE id=?',
      [
        d.name,
        d.designation,
        d.department,
        d.qualification,
        d.experience,
        d.publications || '',
        d.specialization,
        d.email,
        d.image,
        req.params.id,
      ]
    );
    res.json({ ok: true });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

app.delete('/api/admin/faculty/:id', requireAuth, async (req, res) => {
  try {
    const db = await getPool();
    await db.query('DELETE FROM faculty WHERE id=?', [req.params.id]);
    res.json({ ok: true });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Photo Gallery
app.post('/api/admin/photos', requireAuth, async (req, res) => {
  try {
    const d = req.body;
    const id = d.id || `pg-${Date.now()}`;
    const db = await getPool();
    await db.query('INSERT INTO photo_gallery (id, title, category, image) VALUES (?, ?, ?, ?)', [
      id,
      d.title,
      d.category,
      d.image,
    ]);
    res.status(201).json({ id });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

app.put('/api/admin/photos/:id', requireAuth, async (req, res) => {
  try {
    const d = req.body;
    const db = await getPool();
    await db.query('UPDATE photo_gallery SET title=?, category=?, image=? WHERE id=?', [
      d.title,
      d.category,
      d.image,
      req.params.id,
    ]);
    res.json({ ok: true });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

app.delete('/api/admin/photos/:id', requireAuth, async (req, res) => {
  try {
    const db = await getPool();
    await db.query('DELETE FROM photo_gallery WHERE id=?', [req.params.id]);
    res.json({ ok: true });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Video Gallery
app.post('/api/admin/videos', requireAuth, async (req, res) => {
  try {
    const d = req.body;
    const id = d.id || `vid-${Date.now()}`;
    const db = await getPool();
    await db.query(
      'INSERT INTO video_gallery (id, title, category, duration, thumbnail, video_url, description) VALUES (?, ?, ?, ?, ?, ?, ?)',
      [id, d.title, d.category, d.duration || '03:00', d.thumbnail, d.videoUrl, d.description]
    );
    res.status(201).json({ id });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

app.put('/api/admin/videos/:id', requireAuth, async (req, res) => {
  try {
    const d = req.body;
    const db = await getPool();
    await db.query(
      'UPDATE video_gallery SET title=?, category=?, duration=?, thumbnail=?, video_url=?, description=? WHERE id=?',
      [
        d.title,
        d.category,
        d.duration || '03:00',
        d.thumbnail,
        d.videoUrl,
        d.description,
        req.params.id,
      ]
    );
    res.json({ ok: true });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

app.delete('/api/admin/videos/:id', requireAuth, async (req, res) => {
  try {
    const db = await getPool();
    await db.query('DELETE FROM video_gallery WHERE id=?', [req.params.id]);
    res.json({ ok: true });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Downloads Management
app.post('/api/admin/downloads', requireAuth, async (req, res) => {
  try {
    const d = req.body;
    const id = d.id || `dl-${Date.now()}`;
    const db = await getPool();
    await db.query(
      'INSERT INTO downloads (id, title, category, size_label, file_url, description) VALUES (?, ?, ?, ?, ?, ?)',
      [id, d.title, d.category, d.size || 'PDF', d.fileUrl || '', d.description || '']
    );
    res.status(201).json({ id });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

app.put('/api/admin/downloads/:id', requireAuth, async (req, res) => {
  try {
    const d = req.body;
    const db = await getPool();
    await db.query(
      'UPDATE downloads SET title=?, category=?, size_label=?, file_url=?, description=? WHERE id=?',
      [d.title, d.category, d.size || 'PDF', d.fileUrl || '', d.description || '', req.params.id]
    );
    res.json({ ok: true });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

app.delete('/api/admin/downloads/:id', requireAuth, async (req, res) => {
  try {
    const db = await getPool();
    await db.query('DELETE FROM downloads WHERE id=?', [req.params.id]);
    res.json({ ok: true });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Mandatory Disclosures Management
app.post('/api/admin/disclosures', requireAuth, async (req, res) => {
  try {
    const d = req.body;
    const id = d.id || `md-${Date.now()}`;
    const db = await getPool();
    await db.query(
      'INSERT INTO mandatory_disclosures (id, title, category, session_label, status_text, document_url, description) VALUES (?, ?, ?, ?, ?, ?, ?)',
      [
        id,
        d.title,
        d.category,
        d.session || '2026–27',
        d.status || 'Verified Document',
        d.documentUrl || '',
        d.description || '',
      ]
    );
    res.status(201).json({ id });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

app.put('/api/admin/disclosures/:id', requireAuth, async (req, res) => {
  try {
    const d = req.body;
    const db = await getPool();
    await db.query(
      'UPDATE mandatory_disclosures SET title=?, category=?, session_label=?, status_text=?, document_url=?, description=? WHERE id=?',
      [
        d.title,
        d.category,
        d.session || '2026–27',
        d.status || 'Verified Document',
        d.documentUrl || '',
        d.description || '',
        req.params.id,
      ]
    );
    res.json({ ok: true });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

app.delete('/api/admin/disclosures/:id', requireAuth, async (req, res) => {
  try {
    const db = await getPool();
    await db.query('DELETE FROM mandatory_disclosures WHERE id=?', [req.params.id]);
    res.json({ ok: true });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Facility Categories Management
app.post('/api/admin/facility-categories', requireAuth, async (req, res) => {
  try {
    const name = (req.body?.name || '').trim();
    if (!name) return res.status(400).json({ message: 'Category name is required' });
    const db = await getPool();
    const [result] = await db.query('INSERT INTO facility_categories (name) VALUES (?)', [name]);
    res.status(201).json({ id: result.insertId, name });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

app.put('/api/admin/facility-categories/:id', requireAuth, async (req, res) => {
  try {
    const name = (req.body?.name || '').trim();
    if (!name) return res.status(400).json({ message: 'Category name is required' });
    const db = await getPool();
    const [[existing]] = await db.query('SELECT name FROM facility_categories WHERE id=?', [
      req.params.id,
    ]);
    await db.query('UPDATE facility_categories SET name=? WHERE id=?', [name, req.params.id]);
    if (existing?.name) {
      await db.query('UPDATE facilities SET category=? WHERE category=?', [name, existing.name]);
    }
    res.json({ ok: true });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

app.delete('/api/admin/facility-categories/:id', requireAuth, async (req, res) => {
  try {
    const db = await getPool();
    await db.query('DELETE FROM facility_categories WHERE id=?', [req.params.id]);
    res.json({ ok: true });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Facilities Management
app.post('/api/admin/facilities', requireAuth, async (req, res) => {
  try {
    const d = req.body;
    const id = d.id || `facil-${Date.now()}`;
    const db = await getPool();
    await db.query(
      'INSERT INTO facilities (id, title, category, description, image) VALUES (?, ?, ?, ?, ?)',
      [id, d.title, d.category, d.description, d.image]
    );
    res.status(201).json({ id });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

app.put('/api/admin/facilities/:id', requireAuth, async (req, res) => {
  try {
    const d = req.body;
    const db = await getPool();
    await db.query(
      'UPDATE facilities SET title=?, category=?, description=?, image=? WHERE id=?',
      [d.title, d.category, d.description, d.image, req.params.id]
    );
    res.json({ ok: true });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

app.delete('/api/admin/facilities/:id', requireAuth, async (req, res) => {
  try {
    const db = await getPool();
    await db.query('DELETE FROM facilities WHERE id=?', [req.params.id]);
    res.json({ ok: true });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Student Life Management
app.post('/api/admin/student-life', requireAuth, async (req, res) => {
  try {
    const d = req.body;
    const id = d.id || `sl-${Date.now()}`;
    const db = await getPool();
    await db.query(
      'INSERT INTO student_life (id, title, category, description, image) VALUES (?, ?, ?, ?, ?)',
      [id, d.title, d.category, d.description, d.image]
    );
    res.status(201).json({ id });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

app.put('/api/admin/student-life/:id', requireAuth, async (req, res) => {
  try {
    const d = req.body;
    const db = await getPool();
    await db.query(
      'UPDATE student_life SET title=?, category=?, description=?, image=? WHERE id=?',
      [d.title, d.category, d.description, d.image, req.params.id]
    );
    res.json({ ok: true });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

app.delete('/api/admin/student-life/:id', requireAuth, async (req, res) => {
  try {
    const db = await getPool();
    await db.query('DELETE FROM student_life WHERE id=?', [req.params.id]);
    res.json({ ok: true });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Alumni Connect Management
app.get('/api/admin/alumni', requireAuth, async (_req, res) => {
  try {
    const db = await getPool();
    const [rows] = await db.query('SELECT * FROM alumni_profiles ORDER BY created_at DESC');
    res.json({ alumni: rows });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

app.post('/api/admin/alumni', requireAuth, async (req, res) => {
  try {
    const d = req.body;
    const id = d.id || `al-${Date.now()}`;
    const db = await getPool();
    await db.query(
      'INSERT INTO alumni_profiles (id, name, batch, role, organization, story, image, email, status) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)',
      [
        id,
        d.name,
        d.batch,
        d.role || '',
        d.organization || '',
        d.story || '',
        d.image || '',
        d.email || '',
        d.status || 'Featured',
      ]
    );
    res.status(201).json({ id });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

app.put('/api/admin/alumni/:id', requireAuth, async (req, res) => {
  try {
    const d = req.body;
    const db = await getPool();
    await db.query(
      'UPDATE alumni_profiles SET name=?, batch=?, role=?, organization=?, story=?, image=?, email=?, status=? WHERE id=?',
      [
        d.name,
        d.batch,
        d.role || '',
        d.organization || '',
        d.story || '',
        d.image || '',
        d.email || '',
        d.status || 'Featured',
        req.params.id,
      ]
    );
    res.json({ ok: true });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

app.delete('/api/admin/alumni/:id', requireAuth, async (req, res) => {
  try {
    const db = await getPool();
    await db.query('DELETE FROM alumni_profiles WHERE id=?', [req.params.id]);
    res.json({ ok: true });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Admissions Management
app.get('/api/admin/admissions', requireAuth, async (_req, res) => {
  try {
    const db = await getPool();
    const [rows] = await db.query('SELECT * FROM admissions ORDER BY created_at DESC');
    res.json({ admissions: rows });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

app.patch('/api/admin/admissions/:id/status', requireAuth, async (req, res) => {
  try {
    const { status } = req.body;
    const allowed = ['Pending', 'Reviewed', 'Approved', 'Rejected'];
    if (!allowed.includes(status)) {
      return res.status(400).json({ message: 'Invalid admission status' });
    }
    const db = await getPool();
    await db.query('UPDATE admissions SET status=? WHERE id=?', [status, req.params.id]);
    res.json({ ok: true, status });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

app.delete('/api/admin/admissions/:id', requireAuth, async (req, res) => {
  try {
    const db = await getPool();
    await db.query('DELETE FROM admissions WHERE id=?', [req.params.id]);
    res.json({ ok: true });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Contacts Management
app.get('/api/admin/contacts', requireAuth, async (_req, res) => {
  try {
    const db = await getPool();
    const [rows] = await db.query('SELECT * FROM contacts ORDER BY created_at DESC');
    res.json({ contacts: rows });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

app.patch('/api/admin/contacts/:id/status', requireAuth, async (req, res) => {
  try {
    const { status } = req.body;
    const allowed = ['New', 'In Progress', 'Resolved'];
    if (!allowed.includes(status)) {
      return res.status(400).json({ message: 'Invalid contact status' });
    }
    const db = await getPool();
    await db.query('UPDATE contacts SET status=? WHERE id=?', [status, req.params.id]);
    res.json({ ok: true, status });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

app.delete('/api/admin/contacts/:id', requireAuth, async (req, res) => {
  try {
    const db = await getPool();
    await db.query('DELETE FROM contacts WHERE id=?', [req.params.id]);
    res.json({ ok: true });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// ==================== SEO MANAGER API ====================
app.get('/api/admin/seo', requireAuth, async (_req, res) => {
  try {
    const db = await getPool();
    const [pageRows] = await db.query('SELECT * FROM seo_pages ORDER BY page_path ASC');
    const [schemaRows] = await db.query('SELECT * FROM seo_schemas ORDER BY created_at DESC');
    const [[settingRow]] = await db.query('SELECT * FROM seo_settings WHERE id = 1');

    res.json({
      pages: pageRows.map((p) => ({
        id: p.id,
        pagePath: p.page_path,
        pageName: p.page_name,
        metaTitle: p.meta_title || '',
        metaDescription: p.meta_description || '',
        metaKeywords: p.meta_keywords || '',
        ogImage: p.og_image || '',
        robotsDirective: p.robots_directive || 'index, follow',
        canonicalUrl: p.canonical_url || '',
        updatedAt: p.updated_at,
      })),
      schemas: schemaRows.map((s) => ({
        id: s.id,
        name: s.name,
        schemaType: s.schema_type,
        scope: s.scope,
        pagePath: s.page_path || '',
        jsonLd: s.json_ld,
        isActive: Boolean(s.is_active),
        createdAt: s.created_at,
      })),
      settings: settingRow
        ? {
            gaId: settingRow.ga_id || '',
            gtmId: settingRow.gtm_id || '',
            metaPixelId: settingRow.meta_pixel_id || '',
            customHeadCode: settingRow.custom_head_code || '',
            customBodyCode: settingRow.custom_body_code || '',
            robotsTxt: settingRow.robots_txt || '',
            sitemapXml: settingRow.sitemap_xml || '',
            llmsTxt: settingRow.llms_txt || '',
            updatedAt: settingRow.updated_at,
          }
        : {},
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

app.post('/api/admin/seo/pages', requireAuth, async (req, res) => {
  try {
    const d = req.body || {};
    const pagePath = String(d.pagePath || '').trim();
    const pageName = String(d.pageName || '').trim();
    if (!pagePath || !pageName) {
      return res.status(400).json({ message: 'Page path and page name are required' });
    }
    const id = d.id || `seo-${Date.now()}`;
    const db = await getPool();
    await db.query(
      `INSERT INTO seo_pages (id, page_path, page_name, meta_title, meta_description, meta_keywords, og_image, robots_directive, canonical_url)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
       ON DUPLICATE KEY UPDATE page_name=VALUES(page_name), meta_title=VALUES(meta_title), meta_description=VALUES(meta_description), meta_keywords=VALUES(meta_keywords), og_image=VALUES(og_image), robots_directive=VALUES(robots_directive), canonical_url=VALUES(canonical_url)`,
      [
        id,
        pagePath.startsWith('/') ? pagePath : `/${pagePath}`,
        pageName,
        d.metaTitle || '',
        d.metaDescription || '',
        d.metaKeywords || '',
        d.ogImage || '',
        d.robotsDirective || 'index, follow',
        d.canonicalUrl || '',
      ]
    );
    res.status(201).json({ id, ok: true });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

app.put('/api/admin/seo/pages/:id', requireAuth, async (req, res) => {
  try {
    const d = req.body || {};
    const pagePath = String(d.pagePath || '').trim();
    const pageName = String(d.pageName || '').trim();
    if (!pagePath || !pageName) {
      return res.status(400).json({ message: 'Page path and page name are required' });
    }
    const db = await getPool();
    await db.query(
      `UPDATE seo_pages SET page_path=?, page_name=?, meta_title=?, meta_description=?, meta_keywords=?, og_image=?, robots_directive=?, canonical_url=? WHERE id=?`,
      [
        pagePath.startsWith('/') ? pagePath : `/${pagePath}`,
        pageName,
        d.metaTitle || '',
        d.metaDescription || '',
        d.metaKeywords || '',
        d.ogImage || '',
        d.robotsDirective || 'index, follow',
        d.canonicalUrl || '',
        req.params.id,
      ]
    );
    res.json({ ok: true });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

app.delete('/api/admin/seo/pages/:id', requireAuth, async (req, res) => {
  try {
    const db = await getPool();
    await db.query('DELETE FROM seo_pages WHERE id=?', [req.params.id]);
    res.json({ ok: true });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

app.post('/api/admin/seo/schemas', requireAuth, async (req, res) => {
  try {
    const d = req.body || {};
    if (!d.name || !d.jsonLd) {
      return res.status(400).json({ message: 'Schema name and JSON-LD are required' });
    }
    try {
      JSON.parse(d.jsonLd);
    } catch {
      return res.status(400).json({ message: 'Invalid JSON-LD syntax. Please fix JSON formatting.' });
    }
    const id = `schema-${Date.now()}`;
    const db = await getPool();
    await db.query(
      'INSERT INTO seo_schemas (id, name, schema_type, scope, page_path, json_ld, is_active) VALUES (?, ?, ?, ?, ?, ?, ?)',
      [
        id,
        d.name,
        d.schemaType || 'Custom',
        d.scope === 'page' ? 'page' : 'global',
        d.scope === 'page' ? d.pagePath || '/' : '',
        d.jsonLd,
        d.isActive === false ? 0 : 1,
      ]
    );
    res.status(201).json({ id, ok: true });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

app.put('/api/admin/seo/schemas/:id', requireAuth, async (req, res) => {
  try {
    const d = req.body || {};
    if (!d.name || !d.jsonLd) {
      return res.status(400).json({ message: 'Schema name and JSON-LD are required' });
    }
    try {
      JSON.parse(d.jsonLd);
    } catch {
      return res.status(400).json({ message: 'Invalid JSON-LD syntax. Please fix JSON formatting.' });
    }
    const db = await getPool();
    await db.query(
      'UPDATE seo_schemas SET name=?, schema_type=?, scope=?, page_path=?, json_ld=?, is_active=? WHERE id=?',
      [
        d.name,
        d.schemaType || 'Custom',
        d.scope === 'page' ? 'page' : 'global',
        d.scope === 'page' ? d.pagePath || '/' : '',
        d.jsonLd,
        d.isActive === false ? 0 : 1,
        req.params.id,
      ]
    );
    res.json({ ok: true });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

app.delete('/api/admin/seo/schemas/:id', requireAuth, async (req, res) => {
  try {
    const db = await getPool();
    await db.query('DELETE FROM seo_schemas WHERE id=?', [req.params.id]);
    res.json({ ok: true });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

app.put('/api/admin/seo/settings', requireAuth, async (req, res) => {
  try {
    const d = req.body || {};
    const db = await getPool();
    const [[existing]] = await db.query('SELECT * FROM seo_settings WHERE id = 1');
    const merged = {
      gaId: d.gaId !== undefined ? d.gaId : existing?.ga_id || '',
      gtmId: d.gtmId !== undefined ? d.gtmId : existing?.gtm_id || '',
      metaPixelId: d.metaPixelId !== undefined ? d.metaPixelId : existing?.meta_pixel_id || '',
      customHeadCode:
        d.customHeadCode !== undefined ? d.customHeadCode : existing?.custom_head_code || '',
      customBodyCode:
        d.customBodyCode !== undefined ? d.customBodyCode : existing?.custom_body_code || '',
      robotsTxt: d.robotsTxt !== undefined ? d.robotsTxt : existing?.robots_txt || '',
      sitemapXml: d.sitemapXml !== undefined ? d.sitemapXml : existing?.sitemap_xml || '',
      llmsTxt: d.llmsTxt !== undefined ? d.llmsTxt : existing?.llms_txt || '',
    };

    await db.query(
      `INSERT INTO seo_settings (id, ga_id, gtm_id, meta_pixel_id, custom_head_code, custom_body_code, robots_txt, sitemap_xml, llms_txt)
       VALUES (1, ?, ?, ?, ?, ?, ?, ?, ?)
       ON DUPLICATE KEY UPDATE ga_id=VALUES(ga_id), gtm_id=VALUES(gtm_id), meta_pixel_id=VALUES(meta_pixel_id), custom_head_code=VALUES(custom_head_code), custom_body_code=VALUES(custom_body_code), robots_txt=VALUES(robots_txt), sitemap_xml=VALUES(sitemap_xml), llms_txt=VALUES(llms_txt)`,
      [
        merged.gaId,
        merged.gtmId,
        merged.metaPixelId,
        merged.customHeadCode,
        merged.customBodyCode,
        merged.robotsTxt,
        merged.sitemapXml,
        merged.llmsTxt,
      ]
    );

    // Sync technical SEO files to public/ (for Vite dev) and dist/ (if built)
    const publicDir = join(__dirname, '..', 'public');
    const distOutDir = join(__dirname, '..', 'dist');
    const filesToSync = [
      ['robots.txt', merged.robotsTxt],
      ['sitemap.xml', merged.sitemapXml],
      ['llms.txt', merged.llmsTxt],
    ];
    for (const dir of [publicDir, distOutDir]) {
      if (fs.existsSync(dir)) {
        for (const [fname, content] of filesToSync) {
          fs.writeFileSync(join(dir, fname), content || '', 'utf8');
        }
      }
    }

    res.json({ ok: true });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

app.post('/api/admin/seo/generate-sitemap', requireAuth, async (req, res) => {
  try {
    const baseUrl = String(req.body?.baseUrl || 'https://singurpharmacy.edu.in').replace(/\/+$/, '');
    const db = await getPool();
    const [pages] = await db.query(
      "SELECT page_path FROM seo_pages WHERE robots_directive NOT LIKE '%noindex%' ORDER BY page_path ASC"
    );
    const [blogs] = await db.query('SELECT slug, published_at FROM blogs ORDER BY published_at DESC');
    const [notices] = await db.query('SELECT id, date FROM notices ORDER BY date DESC');

    const urls = new Map();
    for (const p of pages) {
      urls.set(p.page_path, { priority: p.page_path === '/' ? '1.0' : '0.8', changefreq: 'weekly' });
    }
    for (const b of blogs) {
      if (b.slug) {
        urls.set(`/blogs/${b.slug}`, {
          priority: '0.7',
          changefreq: 'monthly',
          lastmod: formatDateOnly(b.published_at),
        });
      }
    }
    for (const n of notices) {
      if (n.id) {
        urls.set(`/notices/${n.id}`, {
          priority: '0.6',
          changefreq: 'monthly',
          lastmod: formatDateOnly(n.date),
        });
      }
    }

    const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/xmlns/sitemap/0.9">\n${Array.from(
      urls.entries()
    )
      .map(
        ([path, meta]) =>
          `  <url>\n    <loc>${baseUrl}${path}</loc>${
            meta.lastmod ? `\n    <lastmod>${meta.lastmod}</lastmod>` : ''
          }\n    <changefreq>${meta.changefreq}</changefreq>\n    <priority>${meta.priority}</priority>\n  </url>`
      )
      .join('\n')}\n</urlset>\n`;

    res.json({ sitemapXml: xml, totalUrls: urls.size });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// JSON 404 for any unmatched /api routes
app.use('/api', (_req, res) => {
  res.status(404).json({ message: 'API endpoint not found' });
});

// Dynamic Technical SEO Files (robots.txt, sitemap.xml, llms.txt)
app.get('/robots.txt', async (_req, res) => {
  try {
    const db = await getPool();
    const [[row]] = await db.query('SELECT robots_txt FROM seo_settings WHERE id = 1');
    res.type('text/plain; charset=utf-8').send(row?.robots_txt || 'User-agent: *\nAllow: /\n');
  } catch {
    res.type('text/plain; charset=utf-8').send('User-agent: *\nAllow: /\n');
  }
});

app.get('/sitemap.xml', async (_req, res) => {
  try {
    const db = await getPool();
    const [[row]] = await db.query('SELECT sitemap_xml FROM seo_settings WHERE id = 1');
    res
      .type('application/xml; charset=utf-8')
      .send(row?.sitemap_xml || '<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/xmlns/sitemap/0.9"></urlset>');
  } catch {
    res
      .type('application/xml; charset=utf-8')
      .send('<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/xmlns/sitemap/0.9"></urlset>');
  }
});

app.get('/llms.txt', async (_req, res) => {
  try {
    const db = await getPool();
    const [[row]] = await db.query('SELECT llms_txt FROM seo_settings WHERE id = 1');
    res.type('text/plain; charset=utf-8').send(row?.llms_txt || '');
  } catch {
    res.type('text/plain; charset=utf-8').send('');
  }
});

// Serve built React frontend & SPA fallback in production (Hostinger Node.js / VPS)
const distDir = join(__dirname, '..', 'dist');
if (fs.existsSync(distDir)) {
  app.use(express.static(distDir));
  app.use((req, res, next) => {
    if (
      req.method === 'GET' &&
      !req.path.startsWith('/api') &&
      !req.path.startsWith('/uploads')
    ) {
      return res.sendFile(join(distDir, 'index.html'));
    }
    next();
  });
}

// Start Server
initDatabase()
  .then(() => {
    app.listen(PORT, () => {
      console.log(`SIPS Backend API running at http://localhost:${PORT}`);
    });
  })
  .catch((err) => {
    console.error('MySQL Initialization Error:', err.message);
    process.exit(1);
  });
