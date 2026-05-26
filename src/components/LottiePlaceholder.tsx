import { motion } from 'framer-motion';

/**
 * Optional Lottie on result reveal.
 * Replace with lottie-react + your JSON from /public/lottie/result-celebration.json
 *
 * Example:
 *   import Lottie from 'lottie-react';
 *   import animation from '../../public/lottie/result-celebration.json';
 *   return <Lottie animationData={animation} loop={false} className="h-24 w-24 mx-auto" />;
 */
export function LottiePlaceholder() {
  return (
    <motion.div
      className="mx-auto mt-4 flex h-20 w-20 items-center justify-center"
      animate={{ rotate: [0, 8, -8, 0], scale: [1, 1.08, 1] }}
      transition={{ repeat: 2, duration: 0.6 }}
      aria-hidden="true"
    >
      <svg viewBox="0 0 80 80" className="h-full w-full">
        <motion.circle
          cx="40"
          cy="40"
          r="28"
          fill="none"
          stroke="#c9a227"
          strokeWidth="3"
          strokeDasharray="8 6"
          animate={{ rotate: 360 }}
          transition={{ repeat: Infinity, duration: 4, ease: 'linear' }}
          style={{ originX: '40px', originY: '40px' }}
        />
        <text x="40" y="46" textAnchor="middle" fontSize="20" fill="#b83232">
          ✦
        </text>
      </svg>
    </motion.div>
  );
}
