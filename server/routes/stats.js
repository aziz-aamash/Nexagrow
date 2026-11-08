const router = require('express').Router();
const prisma = require('../config/prisma');
const protect = require('../middleware/auth');
const asyncHandler = require('../middleware/asyncHandler');

router.get(
  '/',
  protect,
  asyncHandler(async (req, res) => {
    const [projects, services, messages, unread, reviews] = await Promise.all([
      prisma.project.count(),
      prisma.service.count(),
      prisma.contact.count(),
      prisma.contact.count({ where: { read: false } }),
      prisma.review.count(),
    ]);
    res.json({ projects, services, messages, unread, reviews });
  })
);

module.exports = router;
