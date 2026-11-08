// Company details used across the site
export const COMPANY = {
  name: 'NexaGrow',
  whatsappNumber: '923124993886',
  whatsappDisplay: '+92 312 4993886',
  email: 'nexxagrow@gmail.com',
  instagramId: 'nexa_grow.web',
  tiktokId: 'nexa_grow',
  whatsappMessage: 'Hi NexaGrow! I would like to discuss a website project.',
};

export const LINKS = {
  whatsapp: `https://wa.me/${COMPANY.whatsappNumber}?text=${encodeURIComponent(COMPANY.whatsappMessage)}`,
  email: `mailto:${COMPANY.email}`,
  instagram: `https://www.instagram.com/${COMPANY.instagramId}`,
  tiktok: `https://www.tiktok.com/@${COMPANY.tiktokId}`,
};

// Backend base URL. Leave empty in dev (Vite proxy). Set VITE_API_URL when frontend/backend are on different domains.
export const API_BASE = import.meta.env.VITE_API_URL || '';

export const assetUrl = (p) => (!p ? '' : /^https?:\/\//.test(p) ? p : `${API_BASE}${p}`);
