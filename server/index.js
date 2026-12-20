import express from 'express';
import cors from 'cors';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 3001;
const DATA_DIR = path.join(__dirname, 'data');
const DB_FILE = path.join(DATA_DIR, 'db.json');

app.use(cors());
app.use(express.json());

if (!fs.existsSync(DATA_DIR)) {
  fs.mkdirSync(DATA_DIR, { recursive: true });
}

function readDb() {
  if (!fs.existsSync(DB_FILE)) {
    return { packages: null, bookings: [], gallery: null, testimonials: null, settings: null };
  }
  return JSON.parse(fs.readFileSync(DB_FILE, 'utf-8'));
}

function writeDb(data) {
  fs.writeFileSync(DB_FILE, JSON.stringify(data, null, 2), 'utf-8');
}

app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok', service: 'Gulmarg Ski Himalaya API' });
});

app.get('/api/state', (_req, res) => {
  res.json(readDb());
});

app.post('/api/state/sync', (req, res) => {
  const current = readDb();
  const updated = { ...current, ...req.body };
  writeDb(updated);
  res.json(updated);
});

app.post('/api/bookings', (req, res) => {
  const db = readDb();
  const newBooking = {
    ...req.body,
    id: `enq-${Date.now()}`,
    status: 'new',
    createdAt: new Date().toISOString(),
  };
  db.bookings = [newBooking, ...(db.bookings || [])];
  writeDb(db);
  res.status(201).json(newBooking);
});

app.post('/api/admin/login', (req, res) => {
  const { username, password } = req.body;
  const adminUser = process.env.ADMIN_USER || 'musa01';
  const adminPass = process.env.ADMIN_PASS || 'gulmargskiking';
  if (username === adminUser && password === adminPass) {
    res.json({ ok: true, token: 'gsh-admin-session' });
  } else {
    res.status(401).json({ ok: false, message: 'Invalid administrator credentials' });
  }
});

app.listen(PORT, () => {
  console.log(`Gulmarg Ski Himalaya API running on http://localhost:${PORT}`);
});
