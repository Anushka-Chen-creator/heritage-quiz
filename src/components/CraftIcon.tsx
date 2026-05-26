import { motion } from 'framer-motion';
import { useLanguage } from '../context/LanguageContext';
import type { Craft } from '../data/crafts';

interface CraftIconProps {
  craft: Craft;
}

/** Lazy-friendly inline SVG placeholder; swap svgIconPath for real assets. */
export function CraftIcon({ craft }: CraftIconProps) {
  const { lang } = useLanguage();
  const name = lang === 'zh' ? craft.nameCN : craft.nameEN;
  const hue = (craft.id * 37) % 360;

  return (
    <motion.div
      className="mx-auto flex h-32 w-32 items-center justify-center sm:h-40 sm:w-40"
      initial={{ scale: 0.6, opacity: 0, rotate: -8 }}
      animate={{ scale: 1, opacity: 1, rotate: 0 }}
      transition={{ type: 'spring', stiffness: 200, damping: 18, delay: 0.2 }}
    >
      <svg
        viewBox="0 0 120 120"
        className="h-full w-full drop-shadow-md"
        role="img"
        aria-label={name}
      >
        <circle cx="60" cy="60" r="54" fill={`hsl(${hue} 45% 92%)`} stroke="#c9a227" strokeWidth="2" />
        <circle cx="60" cy="60" r="38" fill="none" stroke="#2c2416" strokeWidth="1" strokeDasharray="4 3" />
        <text
          x="60"
          y="58"
          textAnchor="middle"
          fontSize="14"
          fill="#2c2416"
          fontFamily="Noto Serif SC, serif"
        >
          {craft.id}
        </text>
        <text
          x="60"
          y="78"
          textAnchor="middle"
          fontSize="9"
          fill="#3d6b5e"
          fontFamily="Noto Sans SC, sans-serif"
        >
          {lang === 'zh' ? craft.nameCN.slice(0, 4) : craft.nameEN.split(' ')[0]?.slice(0, 8)}
        </text>
      </svg>
    </motion.div>
  );
}
