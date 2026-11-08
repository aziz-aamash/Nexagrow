require('dotenv').config();
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const path = require('path');
const fs = require('fs');
const prisma = require('./config/prisma');

if (!process.env.JWT_SECRET || !process.env.DATABASE_URL) {
  console.error('Missing DATABASE_URL or JWT_SECRET. Copy .env.example to .env and fill it in.');
  process.exit(1);
}

const app = express();
app.set('trust proxy', 1);

app.use(helmet({ crossOriginResourcePolicy: { policy: 'cross-origin' } }));
const origins = (process.env.CLIENT_URL || 'http://localhost:5173').split(',').map((s) => s.trim());
app.use(cors({ origin: origins }));
app.use(express.json({ limit: '100kb' }));

app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

app.get('/api/health', (req, res) => res.json({ ok: true }));
app.use('/api/auth', require('./routes/auth'));
app.use('/api/projects', require('./routes/projects'));
app.use('/api/services', require('./routes/services'));
app.use('/api/reviews', require('./routes/reviews'));
app.use('/api/contacts', require('./routes/contacts'));
app.use('/api/stats', require('./routes/stats'));

// Optional: serve the built React app from the same server (production)
const dist = path.join(__dirname, '..', 'client', 'dist');
if (fs.existsSync(dist)) {
  app.use(express.static(dist));
  app.get(/^\/(?!api|uploads).*/, (req, res) => res.sendFile(path.join(dist, 'index.html')));
}

app.use((req, res) => res.status(404).json({ message: 'Not found' }));

// eslint-disable-next-line no-unused-vars
app.use((err, req, res, next) => {
  if (err.code === 'P2025') return res.status(404).json({ message: 'Not found' });
  if (err.code === 'LIMIT_FILE_SIZE') return res.status(400).json({ message: 'Image must be 5MB or smaller' });
  console.error(err);
  const status = err.status || (err.name === 'PrismaClientKnownRequestError' || err.name === 'PrismaClientInitializationError' ? 500 : 400);
  res.status(status).json({ message: status === 500 ? 'Server error' : err.message || 'Bad request' });
});

const PORT = process.env.PORT || 5000;

(async () => {
  try {
    await prisma.$connect();
    console.log('Connected to Neon Postgres');
    app.listen(PORT, () => console.log(`NexaGrow API running on port ${PORT}`));
  } catch (err) {
    console.error('Database connection failed:', err.message);
    console.error('Check DATABASE_URL, and run `npm run db:push` once to create the tables.');
    process.exit(1);
  }
})();
