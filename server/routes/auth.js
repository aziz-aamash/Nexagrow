const router = require('express').Router();
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const rateLimit = require('express-rate-limit');
const prisma = require('../config/prisma');
const protect = require('../middleware/auth');
const asyncHandler = require('../middleware/asyncHandler');

const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 10,
  message: { message: 'Too many login attempts. Try again in 15 minutes.' },
});

router.post(
  '/login',
  loginLimiter,
  asyncHandler(async (req, res) => {
    const { email, password } = req.body;
    if (!email || !password) return res.status(400).json({ message: 'Email and password are required' });
    const admin = await prisma.admin.findUnique({ where: { email: String(email).toLowerCase().trim() } });
    if (!admin || !(await bcrypt.compare(String(password), admin.password))) {
      return res.status(401).json({ message: 'Invalid email or password' });
    }
    const token = jwt.sign({ id: admin.id, email: admin.email }, process.env.JWT_SECRET, { expiresIn: '7d' });
    res.json({ token, email: admin.email });
  })
);

router.get('/me', protect, (req, res) => res.json({ email: req.admin.email }));

router.put(
  '/password',
  protect,
  asyncHandler(async (req, res) => {
    const { currentPassword, newPassword } = req.body;
    if (!newPassword || String(newPassword).length < 8) {
      return res.status(400).json({ message: 'New password must be at least 8 characters' });
    }
    const admin = await prisma.admin.findUnique({ where: { id: req.admin.id } });
    if (!admin || !(await bcrypt.compare(String(currentPassword || ''), admin.password))) {
      return res.status(401).json({ message: 'Current password is incorrect' });
    }
    await prisma.admin.update({ where: { id: admin.id }, data: { password: await bcrypt.hash(String(newPassword), 12) } });
    res.json({ message: 'Password updated' });
  })
);

module.exports = router;
