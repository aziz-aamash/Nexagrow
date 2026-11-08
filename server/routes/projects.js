const router = require('express').Router();
const fs = require('fs');
const path = require('path');
const prisma = require('../config/prisma');
const protect = require('../middleware/auth');
const upload = require('../middleware/upload');
const asyncHandler = require('../middleware/asyncHandler');

const parseTech = (v) =>
  String(v || '')
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean)
    .slice(0, 12);

const isTrue = (v) => v === true || v === 'true';
const clip = (v, n) => (v === undefined ? undefined : String(v).trim().slice(0, n));

const removeImage = (img) => {
  if (!img || !img.startsWith('/uploads/')) return;
  const file = path.join(__dirname, '..', img);
  fs.promises.unlink(file).catch(() => {});
};

// Public: list projects (featured first, newest first)
router.get(
  '/',
  asyncHandler(async (req, res) => {
    const projects = await prisma.project.findMany({ orderBy: [{ featured: 'desc' }, { createdAt: 'desc' }] });
    res.json(projects);
  })
);

// Admin: add project
router.post(
  '/',
  protect,
  upload.single('image'),
  asyncHandler(async (req, res) => {
    const { title, description, category, techStack, liveUrl, githubUrl, featured, imageUrl } = req.body;
    if (!title || !description) return res.status(400).json({ message: 'Title and description are required' });
    const project = await prisma.project.create({
      data: {
        title: clip(title, 120),
        description: clip(description, 1500),
        category: clip(category, 60) || 'Web App',
        techStack: parseTech(techStack),
        liveUrl: clip(liveUrl, 500) || '',
        githubUrl: clip(githubUrl, 500) || '',
        featured: isTrue(featured),
        image: req.file ? `/uploads/${req.file.filename}` : clip(imageUrl, 1000) || '',
      },
    });
    res.status(201).json(project);
  })
);

// Admin: edit project
router.put(
  '/:id',
  protect,
  upload.single('image'),
  asyncHandler(async (req, res) => {
    const project = await prisma.project.findUnique({ where: { id: req.params.id } });
    if (!project) return res.status(404).json({ message: 'Project not found' });
    const { title, description, category, techStack, liveUrl, githubUrl, featured, imageUrl } = req.body;

    const data = {};
    if (title !== undefined) data.title = clip(title, 120);
    if (description !== undefined) data.description = clip(description, 1500);
    if (category !== undefined) data.category = clip(category, 60) || 'Web App';
    if (techStack !== undefined) data.techStack = parseTech(techStack);
    if (liveUrl !== undefined) data.liveUrl = clip(liveUrl, 500);
    if (githubUrl !== undefined) data.githubUrl = clip(githubUrl, 500);
    if (featured !== undefined) data.featured = isTrue(featured);

    if (req.file) {
      removeImage(project.image);
      data.image = `/uploads/${req.file.filename}`;
    } else if (imageUrl !== undefined && imageUrl !== project.image) {
      removeImage(project.image);
      data.image = clip(imageUrl, 1000);
    }

    res.json(await prisma.project.update({ where: { id: project.id }, data }));
  })
);

// Admin: delete project
router.delete(
  '/:id',
  protect,
  asyncHandler(async (req, res) => {
    const project = await prisma.project.findUnique({ where: { id: req.params.id } });
    if (!project) return res.status(404).json({ message: 'Project not found' });
    await prisma.project.delete({ where: { id: project.id } });
    removeImage(project.image);
    res.json({ message: 'Project deleted' });
  })
);

module.exports = router;
