// Built-in portfolio projects. Images live in client/public/projects so they never
// disappear (the server's upload folder is wiped on Render's free plan).
// Projects added from the admin panel are shown after these.
export const FEATURED_PROJECTS = [
  {
    id: 'aziz-schools',
    title: 'Aziz Schools: Website & School Management System',
    description:
      'Website and management system for Aziz Public Schools, a group of four campuses in Multan. Parents see every campus, events and announcements, while the school runs admissions, staff and campus content from its own admin panel.',
    category: 'School System',
    techStack: ['React', 'TypeScript', 'Node.js', 'Express', 'Prisma', 'PostgreSQL'],
    image: '/projects/aziz-schools.jpg',
    liveUrl: 'https://azizschools.me',
    featured: true,
  },
  {
    id: 'j-electronics',
    title: 'J Electronics: Full-Stack E-commerce Store',
    description:
      'A complete online store for an electronics retailer. It has a fast product catalog with pagination and quick view, a customer query and support ticket system, and a separate React admin dashboard. The backend is built with Node.js, Express and Prisma on PostgreSQL, and the whole app is deployed live with a custom domain.',
    category: 'E-commerce',
    techStack: ['React', 'TypeScript', 'Node.js', 'Express', 'Prisma', 'PostgreSQL'],
    image: '/projects/j-electronics.jpg',
    liveUrl: 'https://jelectronics.store',
    featured: true,
  },
  {
    id: 'kaam-ki-cheez',
    title: 'Kaam Ki Cheez: Cash-on-Delivery Store',
    description:
      'A fast, mobile-first online shop for home gadgets across Pakistan. Each product has its own page, orders go straight into Google Sheets, and Meta Pixel tracking and Google SEO are set up from day one.',
    category: 'E-commerce',
    techStack: ['HTML', 'CSS', 'JavaScript', 'Google Sheets', 'Vercel'],
    image: '/projects/kaam-ki-cheez.jpg',
    liveUrl: 'https://www.kaamkicheez.store',
    featured: false,
  },
];

const host = (u) => {
  try {
    return new URL(u).hostname.replace(/^www\./, '');
  } catch {
    return '';
  }
};

// Built-in projects first, then admin-panel projects that are not already listed.
export function mergeProjects(fromApi = []) {
  const seen = new Set(FEATURED_PROJECTS.map((p) => host(p.liveUrl)).filter(Boolean));
  const extra = fromApi.filter((p) => !p.liveUrl || !seen.has(host(p.liveUrl)));
  return [...FEATURED_PROJECTS, ...extra];
}
