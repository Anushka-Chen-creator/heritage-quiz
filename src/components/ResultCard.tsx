import { motion } from 'framer-motion';
import { lazy, Suspense, useEffect, useState } from 'react';
import {
  COPY,
  XIAOHONGSHU_QR_SRC,
  buildShareText,
  t,
} from '../constants/copy';
import { useLanguage } from '../context/LanguageContext';
import { craftById } from '../data/crafts';
import type { QuizResult } from '../lib/scoring';
import { Confetti } from './Confetti';
import { CraftIcon } from './CraftIcon';

const LottiePlaceholder = lazy(() =>
  import('./LottiePlaceholder').then((m) => ({ default: m.LottiePlaceholder })),
);

interface ResultCardProps {
  result: QuizResult;
  onRetry: () => void;
}

export function ResultCard({ result, onRetry }: ResultCardProps) {
  const { lang } = useLanguage();
  const craft = craftById.get(result.craftId)!;
  const [copied, setCopied] = useState(false);
  const [showConfetti, setShowConfetti] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setShowConfetti(false), 3500);
    return () => clearTimeout(timer);
  }, []);

  const handleCopy = async () => {
    const text = buildShareText(lang, result.craftNameEN, result.craftNameCN);
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* clipboard may be unavailable */
    }
  };

  return (
    <>
      <Confetti active={showConfetti} />
      <motion.section
        className="w-full text-center"
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        aria-label={COPY.aria.result[lang]}
      >
        <p className="mb-2 text-sm font-medium uppercase tracking-widest text-heritage-jade">
          {t('resultTitle', lang)}
        </p>
        <motion.h2
          className="font-display text-3xl font-bold text-heritage-ink sm:text-4xl"
          initial={{ scale: 0.9 }}
          animate={{ scale: 1 }}
          transition={{ type: 'spring', stiffness: 300, damping: 20 }}
        >
          {lang === 'zh' ? result.craftNameCN : result.craftNameEN}
        </motion.h2>
        <p className="mt-1 text-lg text-heritage-ink/70">
          {lang === 'zh' ? result.craftNameEN : result.craftNameCN}
        </p>

        <Suspense fallback={<div className="mx-auto mt-4 h-24 w-24 animate-pulse rounded-full bg-heritage-parchment" />}>
          <LottiePlaceholder />
        </Suspense>

        <CraftIcon craft={craft} />

        <p className="mx-auto mt-4 max-w-lg text-base leading-relaxed text-heritage-ink/90">
          {lang === 'zh' ? result.descriptionCN : result.descriptionEN}
        </p>

        <div className="mx-auto mt-6 max-w-md rounded-2xl border border-heritage-gold/30 bg-heritage-parchment/60 px-4 py-3">
          <p className="text-xs font-semibold uppercase text-heritage-jade">
            {t('resultWhy', lang)}
          </p>
          <p className="mt-1 text-sm text-heritage-ink">
            {lang === 'zh' ? result.whyCN : result.whyEN}
          </p>
        </div>

        <motion.a
          href="#xiaohongshu"
          className="mt-8 inline-block rounded-full bg-heritage-red px-8 py-3 text-base font-semibold text-white shadow-lg"
          whileHover={{ scale: 1.04, boxShadow: '0 12px 28px rgba(184, 50, 50, 0.35)' }}
          whileTap={{ scale: 0.98 }}
        >
          {t('boothCta', lang)}
        </motion.a>

        <div
          id="xiaohongshu"
          className="mx-auto mt-10 flex max-w-sm flex-col items-center gap-4 border-t border-heritage-gold/20 pt-8"
        >
          <img
            src={XIAOHONGSHU_QR_SRC}
            alt={t('xiaohongshuQr', lang)}
            width={192}
            height={192}
            className="h-44 w-44 rounded-lg border border-heritage-gold/30 bg-white object-contain p-1 sm:h-48 sm:w-48"
            loading="lazy"
          />
          <p className="max-w-xs px-2 text-center font-display text-sm leading-relaxed text-heritage-ink/85 sm:max-w-md sm:text-base">
            {t('xiaohongshuQr', lang)}
          </p>
        </div>

        <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
          <motion.button
            type="button"
            onClick={onRetry}
            className="rounded-full border-2 border-heritage-ink px-6 py-2.5 text-sm font-medium text-heritage-ink"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
          >
            {t('tryAgain', lang)}
          </motion.button>
          <motion.button
            type="button"
            onClick={handleCopy}
            className="rounded-full bg-heritage-jade px-6 py-2.5 text-sm font-medium text-white"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
          >
            {copied ? t('copied', lang) : t('copyShare', lang)}
          </motion.button>
        </div>
      </motion.section>
    </>
  );
}
