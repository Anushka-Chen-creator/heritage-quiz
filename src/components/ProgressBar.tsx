import { motion } from 'framer-motion';
import { COPY, t } from '../constants/copy';
import { useLanguage } from '../context/LanguageContext';

interface ProgressBarProps {
  current: number;
  total: number;
}

export function ProgressBar({ current, total }: ProgressBarProps) {
  const { lang } = useLanguage();
  const pct = total > 0 ? (current / total) * 100 : 0;

  return (
    <div className="mx-auto max-w-3xl px-4 pb-2 pt-1 sm:px-6">
      <div className="mb-1 flex justify-between text-xs text-heritage-ink/70">
        <span aria-hidden="true">{t('progressOf', lang)(current, total)}</span>
        <span className="sr-only">
          {COPY.aria.progress[lang]}: {current} of {total}
        </span>
      </div>
      <div
        className="h-2 overflow-hidden rounded-full bg-heritage-parchment"
        role="progressbar"
        aria-valuenow={current}
        aria-valuemin={0}
        aria-valuemax={total}
        aria-label={COPY.aria.progress[lang]}
      >
        <motion.div
          className="h-full rounded-full bg-gradient-to-r from-heritage-gold to-heritage-red"
          initial={{ width: 0 }}
          animate={{ width: `${pct}%` }}
          transition={{ type: 'spring', stiffness: 120, damping: 20 }}
        />
      </div>
    </div>
  );
}
