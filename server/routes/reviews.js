const router = require('express').Router();
const rateLimit = require('express-rate-limit');
const prisma = require('../config/prisma');
const protect = require('../middleware/auth');
const asyncHandler = require('../middleware/asyncHandler');

const postLimiter = rateLimit({
  windowMs: 60 * 60 * 1000,
  max: 5,
  message: { message: 'Too many reviews from this connection. Please try again later.' },
});

// Public: approved reviews + summary
router.get(
  '/',
  asyncHandler(async (req, res) => {
    const [reviews, agg] = await Promise.all([
      prisma.review.findMany({ where: { approved: true }, orderBy: { createdAt: 'desc' }, take: 60 }),
      prisma.review.aggregate({ where: { approved: true }, _avg: { rating: true }, _count: true }),
    ]);
    const average = agg._avg.rating ? Math.round(agg._avg.rating * 10) / 10 : 0;
    res.json({ reviews, count: agg._count, average });
  })
);

// Public: submit review
router.post(
  '/',
  postLimiter,
  asyncHandler(async (req, res) => {
    const { name, rating, message } = req.body;
    const r = Number(rating);
    if (!name || !message || !Number.isInteger(r) || r < 1 || r > 5) {
      return res.status(400).json({ message: 'Name, a rating from 1 to 5, and a message are required' });
    }
    const approved = process.env.REVIEWS_AUTO_APPROVE !== 'false';
    const review = await prisma.review.create({
      data: { name: String(name).trim().slice(0, 60), rating: r, message: String(message).trim().slice(0, 600), approved },
    });
    res.status(201).json({ review, approved });
  })
);

// Admin: all reviews
router.get(
  '/admin/all',
  protect,
  asyncHandler(async (req, res) => {
    res.json(await prisma.review.findMany({ orderBy: { createdAt: 'desc' } }));
  })
);

// Admin: approve / hide
router.patch(
  '/:id/approve',
  protect,
  asyncHandler(async (req, res) => {
    const review = await prisma.review.findUnique({ where: { id: req.params.id } });
    if (!review) return res.status(404).json({ message: 'Review not found' });
    res.json(await prisma.review.update({ where: { id: review.id }, data: { approved: !review.approved } }));
  })
);

// Admin: delete
router.delete(
  '/:id',
  protect,
  asyncHandler(async (req, res) => {
    const review = await prisma.review.findUnique({ where: { id: req.params.id } });
    if (!review) return res.status(404).json({ message: 'Review not found' });
    await prisma.review.delete({ where: { id: review.id } });
    res.json({ message: 'Review deleted' });
  })
);

module.exports = router;
