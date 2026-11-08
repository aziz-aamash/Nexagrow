import { motion } from 'framer-motion';

const dirs = {
  up: { y: 50, x: 0 },
  down: { y: -50, x: 0 },
  left: { x: 60, y: 0 },
  right: { x: -60, y: 0 },
  zoom: { scale: 0.85, x: 0, y: 0 },
};

export default function Reveal({ children, delay = 0, direction = 'up', className = '', as = 'div', ...rest }) {
  const Tag = motion[as] || motion.div;
  return (
    <Tag
      className={className}
      initial={{ opacity: 0, filter: 'blur(6px)', ...dirs[direction] }}
      whileInView={{ opacity: 1, filter: 'blur(0px)', x: 0, y: 0, scale: 1 }}
      viewport={{ once: true, margin: '-70px' }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
      {...rest}
    >
      {children}
    </Tag>
  );
}
