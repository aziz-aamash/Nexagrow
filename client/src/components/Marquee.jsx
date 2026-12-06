const tech = ['React', 'Node.js', 'Express', 'MongoDB', 'PostgreSQL', 'Next.js', 'TypeScript', 'Tailwind CSS', 'REST APIs', 'Shopify', 'WordPress', 'Figma', 'SEO', 'Stripe', 'Firebase'];

export default function Marquee() {
  // Two identical halves so translateX(-50%) loops seamlessly
  const list = [...tech, ...tech];
  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee-track">
        {list.map((t, i) => (
          <span key={i}>{t}</span>
        ))}
      </div>
    </div>
  );
}
