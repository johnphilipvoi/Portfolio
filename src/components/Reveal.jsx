import { motion, useReducedMotion } from 'framer-motion';

const directions = {
  up: { y: 30 },
  down: { y: -30 },
  left: { x: 30 },
  right: { x: -30 },
  none: {},
};

// Scroll-triggered fade. Used once, for the project panels.
export default function Reveal({
  children,
  className = '',
  delay = 0,
  duration = 0.7,
  direction = 'up',
  distance,
  amount = 0.15,
  once = true,
}) {
  const reduced = useReducedMotion();
  const offset = directions[direction] || directions.up;
  const from = reduced
    ? { opacity: 0 }
    : {
      opacity: 0,
      ...Object.fromEntries(Object.entries(offset).map(([axis, value]) => [axis, distance ?? value])),
    };

  return (
    <motion.div
      className={className}
      data-reveal=""
      initial={from}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once, amount, margin: '0px 0px -40px 0px' }}
      transition={{
        duration: reduced ? 0.45 : duration,
        delay: reduced ? 0 : delay,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      {children}
    </motion.div>
  );
}
