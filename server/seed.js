require('dotenv').config();
const bcrypt = require('bcryptjs');
const prisma = require('./config/prisma');

const services = [
  { title: 'Business Websites', description: 'Clean, fast and built to impress', icon: '</>', color: '#22e6a8' },
  { title: 'Web Apps', description: 'Custom full-stack systems that scale', icon: '{ }', color: '#2f7cf0' },
  { title: 'E-commerce', description: 'Online stores that actually sell', icon: '$', color: '#7c2be8' },
  { title: 'Landing Pages', description: 'Designed to turn visitors into clients', icon: '↗', color: '#22c8e8' },
];

(async () => {
  const email = (process.env.ADMIN_EMAIL || '').toLowerCase().trim();
  const password = process.env.ADMIN_PASSWORD;
  if (!email || !password) throw new Error('Set ADMIN_EMAIL and ADMIN_PASSWORD in .env');
  if (password.length < 8) throw new Error('ADMIN_PASSWORD must be at least 8 characters');

  const hash = await bcrypt.hash(password, 12);
  const existing = await prisma.admin.findUnique({ where: { email } });
  if (existing) {
    await prisma.admin.update({ where: { id: existing.id }, data: { password: hash } });
    console.log(`Admin password reset for ${email}`);
  } else {
    await prisma.admin.create({ data: { email, password: hash } });
    console.log(`Admin created: ${email}`);
  }

  if ((await prisma.service.count()) === 0) {
    await prisma.service.createMany({ data: services.map((s, i) => ({ ...s, order: i })) });
    console.log('Default services added');
  }

  console.log('Seed complete');
})()
  .catch((e) => {
    console.error(e.message);
    process.exitCode = 1;
  })
  .finally(() => prisma.$disconnect());
