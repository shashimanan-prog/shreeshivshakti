import 'dotenv/config';
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import express from 'express';
import cors from 'cors';
import nodemailer from 'nodemailer';
import { readDb, writeDb, UPLOADS_DIR } from './db.js';

const app = express();
const PORT = Number(process.env.PORT) || 5000;
const FRONTEND_ORIGIN = process.env.FRONTEND_ORIGIN || 'http://localhost:5173';

app.use(
  cors({
    origin: [FRONTEND_ORIGIN, 'http://localhost:5173', 'http://localhost:4173', 'http://127.0.0.1:5173'],
    credentials: true,
  })
);
app.use(express.json({ limit: '12mb' }));
app.use('/uploads', express.static(UPLOADS_DIR));

// NOTE: Admin routes are currently open (no login required) as requested.
// Re-enable authentication in server/auth.js before deploying publicly.
const openAdmin = (_req, _res, next) => next();

// Helper: persist a base64 image data URL safely into server/uploads/
function saveDataUrlImage(dataUrl, prefix = 'img') {
  if (!dataUrl || typeof dataUrl !== 'string') return null;
  const match = dataUrl.match(/^data:image\/(png|jpeg|jpg|webp|gif);base64,([A-Za-z0-9+/=]+)$/);
  if (!match) {
    throw new Error('Invalid image format. Only PNG, JPG, WEBP or GIF images are allowed.');
  }
  const ext = match[1] === 'jpeg' ? 'jpg' : match[1];
  const buffer = Buffer.from(match[2], 'base64');
  if (buffer.length > 5 * 1024 * 1024) {
    throw new Error('Image size must be 5 MB or less.');
  }
  const filename = `${prefix}-${Date.now()}-${crypto.randomBytes(4).toString('hex')}.${ext}`;
  const fullPath = path.join(UPLOADS_DIR, filename);
  fs.writeFileSync(fullPath, buffer);
  return `/uploads/${filename}`;
}

// Optional SMTP email alert helper
async function sendEnquiryEmail(enquiry) {
  const { SMTP_HOST, SMTP_PORT, SMTP_SECURE, SMTP_USER, SMTP_PASS, ENQUIRY_NOTIFY_EMAIL } = process.env;
  if (!SMTP_HOST || !SMTP_USER || !SMTP_PASS || !ENQUIRY_NOTIFY_EMAIL) {
    return { sent: false, reason: 'SMTP not configured' };
  }
  const transporter = nodemailer.createTransport({
    host: SMTP_HOST,
    port: Number(SMTP_PORT) || 587,
    secure: SMTP_SECURE === 'true',
    auth: { user: SMTP_USER, pass: SMTP_PASS },
  });
  await transporter.sendMail({
    from: `"Shree Shiv Shakti Website" <${SMTP_USER}>`,
    to: ENQUIRY_NOTIFY_EMAIL,
    subject: `New Enquiry: ${enquiry.interest || 'Interior Decoration'} – ${enquiry.fullName}`,
    text: [
      `New website enquiry received on Shree Shiv Shakti:`,
      `Name: ${enquiry.fullName}`,
      `Mobile: ${enquiry.phone}`,
      `Email: ${enquiry.email || 'Not provided'}`,
      `City / Location: ${enquiry.location}`,
      `Product / Service: ${enquiry.interest}`,
      `Message: ${enquiry.message}`,
      enquiry.referenceImageUrl ? `Reference Image: ${enquiry.referenceImageUrl}` : '',
      `Submitted At: ${enquiry.createdAt}`,
    ]
      .filter(Boolean)
      .join('\n'),
  });
  return { sent: true };
}

// ============================================================
// PUBLIC ROUTES
// ============================================================

app.get('/api/health', (_req, res) => {
  res.json({ ok: true, service: 'shree-shiv-shakti-api', timestamp: new Date().toISOString() });
});

app.get('/api/bootstrap', (_req, res) => {
  const db = readDb();
  res.json({
    settings: db.settings,
    categories: db.categories,
    products: db.products,
    gallery: db.gallery,
  });
});

// Authorized server-side Google Places Reviews proxy (NEVER fabricates fake reviews)
app.get('/api/reviews', async (_req, res) => {
  const db = readDb();
  const apiKey = process.env.GOOGLE_PLACES_API_KEY;
  const placeId = process.env.GOOGLE_PLACE_ID;

  const basePayload = {
    configured: false,
    profileUrl: db.settings.googleProfileUrl,
    rating: db.settings.googleRating,
    reviewCount: db.settings.googleReviewCount,
    verifiedNote: db.settings.googleVerifiedNote,
    reviews: [],
  };

  if (!apiKey || !placeId) {
    return res.json(basePayload);
  }

  try {
    const url = `https://maps.googleapis.com/maps/api/place/details/json?place_id=${encodeURIComponent(
      placeId
    )}&fields=name,rating,user_ratings_total,reviews,url&key=${encodeURIComponent(apiKey)}`;
    const response = await fetch(url);
    const json = await response.json();
    if (json.status !== 'OK' || !json.result) {
      return res.json({ ...basePayload, error: 'Google Places API did not return place details.' });
    }
    return res.json({
      configured: true,
      profileUrl: json.result.url || db.settings.googleProfileUrl,
      rating: json.result.rating ?? db.settings.googleRating,
      reviewCount: json.result.user_ratings_total ?? db.settings.googleReviewCount,
      verifiedNote: 'Live reviews retrieved directly from the authorized Google Places API.',
      reviews: (json.result.reviews || []).map((r, idx) => ({
        id: `gp-${idx}-${r.time}`,
        authorName: r.author_name,
        rating: r.rating,
        text: r.text,
        relativeTime: r.relative_time_description,
        profilePhotoUrl: r.profile_photo_url || '',
        authorUrl: r.author_url || '',
      })),
    });
  } catch {
    return res.json({ ...basePayload, error: 'Unable to fetch live Google reviews at the moment.' });
  }
});

// Public Enquiry Submission — persisted to backend before returning 201
app.post('/api/enquiries', async (req, res) => {
  try {
    const { fullName, phone, email, location, interest, message, referenceImageDataUrl } = req.body || {};

    if (!fullName || String(fullName).trim().length < 2) {
      return res.status(400).json({ error: 'Please enter your full name.' });
    }
    const cleanPhone = String(phone || '').replace(/[\s\-()]/g, '');
    if (!/^(\+91|91|0)?[6-9]\d{9}$/.test(cleanPhone)) {
      return res.status(400).json({ error: 'Please enter a valid 10-digit Indian mobile number.' });
    }
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(email).trim())) {
      return res.status(400).json({ error: 'Please enter a valid email address.' });
    }
    if (!location || String(location).trim().length < 2) {
      return res.status(400).json({ error: 'Please specify your city or area.' });
    }
    if (!interest || String(interest).trim().length < 2) {
      return res.status(400).json({ error: 'Please select a product or service.' });
    }
    if (!message || String(message).trim().length < 10) {
      return res.status(400).json({ error: 'Please provide a brief message (at least 10 characters).' });
    }

    let referenceImageUrl = '';
    if (referenceImageDataUrl) {
      referenceImageUrl = saveDataUrlImage(referenceImageDataUrl, 'enquiry');
    }

    const db = readDb();
    const enquiry = {
      id: `enq-${Date.now()}-${crypto.randomBytes(3).toString('hex')}`,
      fullName: String(fullName).trim(),
      phone: String(phone).trim(),
      email: email ? String(email).trim() : '',
      location: String(location).trim(),
      interest: String(interest).trim(),
      message: String(message).trim(),
      referenceImageUrl,
      status: 'Pending',
      createdAt: new Date().toISOString(),
    };

    db.enquiries.unshift(enquiry);
    writeDb(db);

    let emailResult = { sent: false };
    try {
      emailResult = await sendEnquiryEmail(enquiry);
    } catch {
      emailResult = { sent: false, reason: 'Email alert failed' };
    }

    res.status(201).json({
      success: true,
      id: enquiry.id,
      emailNotified: emailResult.sent,
      message: 'Your enquiry has been received by Shree Shiv Shakti. We will contact you shortly.',
    });
  } catch (err) {
    res.status(400).json({ error: err.message || 'Unable to process enquiry.' });
  }
});

// ============================================================
// ADMIN ROUTES (Open Access — re-enable auth before public deploy)
// ============================================================

app.post('/api/admin/upload', openAdmin, (req, res) => {
  try {
    const { dataUrl, prefix } = req.body || {};
    const url = saveDataUrlImage(dataUrl, prefix === 'gallery' ? 'gallery' : 'product');
    if (!url) return res.status(400).json({ error: 'Missing image data.' });
    res.status(201).json({ url });
  } catch (err) {
    res.status(400).json({ error: err.message || 'Image upload failed.' });
  }
});

// Categories
app.get('/api/admin/categories', openAdmin, (_req, res) => {
  res.json(readDb().categories);
});

app.post('/api/admin/categories', openAdmin, (req, res) => {
  const { name, description, imageUrl } = req.body || {};
  if (!name || String(name).trim().length < 2) {
    return res.status(400).json({ error: 'Category name is required.' });
  }
  const slug = String(name)
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
  const db = readDb();
  if (db.categories.some((c) => c.slug === slug)) {
    return res.status(409).json({ error: 'A category with this name already exists.' });
  }
  const category = {
    id: slug,
    name: String(name).trim(),
    slug,
    description: String(description || '').trim(),
    image: imageUrl || '',
    imageKey: 'heroLiving',
  };
  db.categories.push(category);
  writeDb(db);
  res.status(201).json(category);
});

app.delete('/api/admin/categories/:id', openAdmin, (req, res) => {
  const db = readDb();
  db.categories = db.categories.filter((c) => c.id !== req.params.id);
  writeDb(db);
  res.json({ success: true });
});

// Products
app.get('/api/admin/products', openAdmin, (_req, res) => {
  res.json(readDb().products);
});

app.post('/api/admin/products', openAdmin, (req, res) => {
  const { name, category, shortDescription, description, images, featured, tags, highlights } = req.body || {};
  if (!name || !category) {
    return res.status(400).json({ error: 'Product name and category are required.' });
  }
  const db = readDb();
  const slug = `${String(name)
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')}-${crypto.randomBytes(2).toString('hex')}`;
  const product = {
    id: `prd-${Date.now()}`,
    slug,
    name: String(name).trim(),
    category: String(category).trim(),
    shortDescription: String(shortDescription || '').trim(),
    description: String(description || '').trim(),
    images: Array.isArray(images) ? images.filter(Boolean) : [],
    featured: Boolean(featured),
    tags: Array.isArray(tags) ? tags : [],
    highlights: Array.isArray(highlights) ? highlights : [],
    createdAt: new Date().toISOString(),
  };
  db.products.unshift(product);
  writeDb(db);
  res.status(201).json(product);
});

app.put('/api/admin/products/:id', openAdmin, (req, res) => {
  const db = readDb();
  const idx = db.products.findIndex((p) => p.id === req.params.id);
  if (idx === -1) return res.status(404).json({ error: 'Product not found.' });
  const existing = db.products[idx];
  db.products[idx] = {
    ...existing,
    ...req.body,
    id: existing.id,
    updatedAt: new Date().toISOString(),
  };
  writeDb(db);
  res.json(db.products[idx]);
});

app.delete('/api/admin/products/:id', openAdmin, (req, res) => {
  const db = readDb();
  db.products = db.products.filter((p) => p.id !== req.params.id);
  writeDb(db);
  res.json({ success: true });
});

// Gallery
app.get('/api/admin/gallery', openAdmin, (_req, res) => {
  res.json(readDb().gallery);
});

app.post('/api/admin/gallery', openAdmin, (req, res) => {
  const { title, category, location, type, image, description } = req.body || {};
  if (!title || !category || !image) {
    return res.status(400).json({ error: 'Title, category and image are required.' });
  }
  const db = readDb();
  const item = {
    id: `gal-${Date.now()}`,
    title: String(title).trim(),
    category: String(category).trim(),
    location: String(location || 'Delhi NCR').trim(),
    type: type === 'completed' ? 'completed' : 'inspiration',
    image,
    description: String(description || '').trim(),
    createdAt: new Date().toISOString(),
  };
  db.gallery.unshift(item);
  writeDb(db);
  res.status(201).json(item);
});

app.put('/api/admin/gallery/:id', openAdmin, (req, res) => {
  const db = readDb();
  const idx = db.gallery.findIndex((g) => g.id === req.params.id);
  if (idx === -1) return res.status(404).json({ error: 'Gallery item not found.' });
  db.gallery[idx] = { ...db.gallery[idx], ...req.body, id: db.gallery[idx].id };
  writeDb(db);
  res.json(db.gallery[idx]);
});

app.delete('/api/admin/gallery/:id', openAdmin, (req, res) => {
  const db = readDb();
  db.gallery = db.gallery.filter((g) => g.id !== req.params.id);
  writeDb(db);
  res.json({ success: true });
});

// Enquiries
app.get('/api/admin/enquiries', openAdmin, (_req, res) => {
  res.json(readDb().enquiries);
});

app.patch('/api/admin/enquiries/:id', openAdmin, (req, res) => {
  const { status } = req.body || {};
  if (!['Pending', 'Contacted', 'Completed'].includes(status)) {
    return res.status(400).json({ error: 'Invalid status value.' });
  }
  const db = readDb();
  const item = db.enquiries.find((e) => e.id === req.params.id);
  if (!item) return res.status(404).json({ error: 'Enquiry not found.' });
  item.status = status;
  item.updatedAt = new Date().toISOString();
  writeDb(db);
  res.json(item);
});

app.delete('/api/admin/enquiries/:id', openAdmin, (req, res) => {
  const db = readDb();
  db.enquiries = db.enquiries.filter((e) => e.id !== req.params.id);
  writeDb(db);
  res.json({ success: true });
});

// Settings
app.get('/api/admin/settings', openAdmin, (_req, res) => {
  res.json(readDb().settings);
});

app.put('/api/admin/settings', openAdmin, (req, res) => {
  const db = readDb();
  db.settings = { ...db.settings, ...req.body };
  writeDb(db);
  res.json(db.settings);
});

// Serve production Vite build when dist/ exists (single-server Node hosting)
const DIST_DIR = path.resolve(path.dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1')), '../dist');
if (fs.existsSync(DIST_DIR)) {
  app.use(express.static(DIST_DIR));
  app.get('*', (req, res, next) => {
    if (req.path.startsWith('/api/') || req.path.startsWith('/uploads/')) return next();
    res.sendFile(path.join(DIST_DIR, 'index.html'));
  });
}

app.listen(PORT, () => {
  console.log(`[Shree Shiv Shakti API] Running on http://localhost:${PORT}`);
});
