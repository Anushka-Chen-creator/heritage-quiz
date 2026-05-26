import { motion } from 'framer-motion';
import { useLanguage } from '../context/LanguageContext';
import type { QuestionOption } from '../data/questions';

interface OptionCardProps {
  option: QuestionOption;
  index: number;
  selected: boolean;
  focused: boolean;
  confirmed: boolean;
  onSelect: () => void;
  disabled: boolean;
}

export function OptionCard({
  option,
  index,
  selected,
  focused,
  confirmed,
  onSelect,
  disabled,
}: OptionCardProps) {
  const { lang } = useLanguage();
  const label = lang === 'zh' ? option.textCN : option.textEN;
  const letter = String.fromCharCode(65 + index);

  return (
    <motion.button
      type="button"
      onClick={onSelect}
      disabled={disabled}
      className={`relative w-full rounded-2xl border-2 px-4 py-4 text-left shadow-sm transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-heritage-gold focus-visible:ring-offset-2 sm:px-5 sm:py-5 ${
        selected
          ? 'border-heritage-gold bg-heritage-gold/15 shadow-md'
          : focused
            ? 'border-heritage-jade bg-heritage-jade/5 shadow-md'
            : 'border-heritage-gold/25 bg-white hover:border-heritage-gold/60'
      } ${disabled ? 'pointer-events-none opacity-80' : ''}`}
      tabIndex={disabled ? -1 : 0}
      whileHover={disabled ? undefined : { scale: 1.02, y: -2 }}
      whileTap={disabled ? undefined : { scale: 0.98 }}
      animate={
        confirmed && selected
          ? { scale: [1, 1.04, 1], boxShadow: '0 8px 24px rgba(201, 162, 39, 0.35)' }
          : {}
      }
      transition={{ duration: 0.25 }}
      aria-pressed={selected}
    >
      <span className="mb-1 block text-xs font-semibold uppercase tracking-wide text-heritage-jade">
        {letter}
      </span>
      <span className="block text-base font-medium text-heritage-ink sm:text-lg">
        {label}
      </span>
      {confirmed && selected && (
        <motion.span
          className="absolute right-4 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full bg-heritage-jade text-white"
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: 'spring', stiffness: 400, damping: 15 }}
          aria-hidden="true"
        >
          <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="3">
            <path d="M5 13l4 4L19 7" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </motion.span>
      )}
    </motion.button>
  );
}
