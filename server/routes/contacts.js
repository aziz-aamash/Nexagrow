const router = require('express').Router();
const rateLimit = require('express-rate-limit');
const prisma = require('../config/prisma');
const protect = require('../middleware/auth');
const asyncHandler = require('../middleware/asyncHandler');

const postLimiter = rateLimit({
  windowMs: 60 * 60 * 1000,
  max: 8,
  message: { message: 'Too many messages from this connection. Please try again later.' },
});

const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const clip = (v, n) => String(v || '').trim().slice(0, n);

// Public: contact form
router.post(
  '/',
  postLimiter,
  asyncHandler(async (req, res) => {
    const { name, email, phone, service, message } = req.body;
    if (!name || !email || !message) return res.status(400).json({ message: 'Name, email and message are required' });
    if (!emailRe.test(String(email).trim())) return res.status(400).json({ message: 'Please enter a valid email address' });
    await prisma.contact.create({
      data: {
        name: clip(name, 80),
        email: clip(email, 120).toLowerCase(),
        phone: clip(phone, 30),
        service: clip(service, 80),
        message: clip(message, 2000),
      },
    });
    res.status(201).json({ message: 'Thanks! We received your message and will reply soon.' });
  })
);

// Admin: list messages
router.get(
  '/',
  protect,
  asyncHandler(async (req, res) => {
    res.json(await prisma.contact.findMany({ orderBy: { createdAt: 'desc' } }));
  })
);

// Admin: toggle read
router.patch(
  '/:id/read',
  protect,
  asyncHandler(async (req, res) => {
    const c = await prisma.contact.findUnique({ where: { id: req.params.id } });
    if (!c) return res.status(404).json({ message: 'Message not found' });
    const read = req.body.read !== undefined ? !!req.body.read : !c.read;
    res.json(await prisma.contact.update({ where: { id: c.id }, data: { read } }));
  })
);

// Admin: delete
router.delete(
  '/:id',
  protect,
  asyncHandler(async (req, res) => {
    const c = await prisma.contact.findUnique({ where: { id: req.params.id } });
    if (!c) return res.status(404).json({ message: 'Message not found' });
    await prisma.contact.delete({ where: { id: c.id } });
    res.json({ message: 'Message deleted' });
  })
);

module.exports = router;
