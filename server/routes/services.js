const router = require('express').Router();
const prisma = require('../config/prisma');
const protect = require('../middleware/auth');
const asyncHandler = require('../middleware/asyncHandler');

const clip = (v, n) => (v === undefined ? undefined : String(v).trim().slice(0, n));

router.get(
  '/',
  asyncHandler(async (req, res) => {
    res.json(await prisma.service.findMany({ orderBy: [{ order: 'asc' }, { createdAt: 'asc' }] }));
  })
);

router.post(
  '/',
  protect,
  asyncHandler(async (req, res) => {
    const { title, description, icon, color } = req.body;
    if (!title || !description) return res.status(400).json({ message: 'Title and description are required' });
    const count = await prisma.service.count();
    const service = await prisma.service.create({
      data: {
        title: clip(title, 80),
        description: clip(description, 300),
        icon: clip(icon, 8) || '</>',
        color: clip(color, 20) || '#22e6a8',
        order: count,
      },
    });
    res.status(201).json(service);
  })
);

router.put(
  '/:id',
  protect,
  asyncHandler(async (req, res) => {
    const existing = await prisma.service.findUnique({ where: { id: req.params.id } });
    if (!existing) return res.status(404).json({ message: 'Service not found' });
    const { title, description, icon, color } = req.body;
    const data = {};
    if (title !== undefined) data.title = clip(title, 80);
    if (description !== undefined) data.description = clip(description, 300);
    if (icon !== undefined) data.icon = clip(icon, 8) || '</>';
    if (color !== undefined) data.color = clip(color, 20) || '#22e6a8';
    res.json(await prisma.service.update({ where: { id: existing.id }, data }));
  })
);

router.delete(
  '/:id',
  protect,
  asyncHandler(async (req, res) => {
    const existing = await prisma.service.findUnique({ where: { id: req.params.id } });
    if (!existing) return res.status(404).json({ message: 'Service not found' });
    await prisma.service.delete({ where: { id: existing.id } });
    res.json({ message: 'Service deleted' });
  })
);

module.exports = router;
