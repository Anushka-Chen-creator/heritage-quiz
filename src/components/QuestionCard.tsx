import { AnimatePresence, motion } from 'framer-motion';
import { COPY, t } from '../constants/copy';
import { useLanguage } from '../context/LanguageContext';
import type { Question } from '../data/questions';
import { OptionCard } from './OptionCard';

const cardVariants = {
  enter: (direction: number) => ({
    x: direction > 0 ? 40 : -40,
    opacity: 0,
  }),
  center: { x: 0, opacity: 1 },
  exit: (direction: number) => ({
    x: direction > 0 ? -40 : 40,
    opacity: 0,
  }),
};

interface QuestionCardProps {
  question: Question;
  questionIndex: number;
  direction: number;
  selectedOption: number | null;
  focusedOption: number;
  confirmed: boolean;
  onSelect: (optionIndex: number) => void;
  onBack: () => void;
  showNextButton: boolean;
  onNext: () => void;
}

export function QuestionCard({
  question,
  questionIndex,
  direction,
  selectedOption,
  focusedOption,
  confirmed,
  onSelect,
  onBack,
  showNextButton,
  onNext,
}: QuestionCardProps) {
  const { lang } = useLanguage();
  const prompt = lang === 'zh' ? question.textCN : question.textEN;
  const isFirst = questionIndex === 0;

  return (
    <AnimatePresence mode="wait" custom={direction}>
      <motion.section
        key={question.id}
        custom={direction}
        variants={cardVariants}
        initial="enter"
        animate="center"
        exit="exit"
        transition={{ duration: 0.35, ease: 'easeOut' }}
        className="w-full"
        aria-labelledby="question-heading"
        aria-describedby="question-hint"
      >
        <p
          id="question-hint"
          className="mb-4 text-center text-sm text-heritage-jade"
        >
          {t('encouragement', lang)}
        </p>
        <h2
          id="question-heading"
          className="mb-6 text-center font-display text-xl font-semibold leading-snug text-heritage-ink sm:text-2xl"
        >
          <span className="sr-only">{COPY.aria.question[lang]} </span>
          {prompt}
        </h2>
        <div
          className="grid gap-3 sm:gap-4"
          role="listbox"
          aria-label={COPY.aria.options[lang]}
        >
          {question.options.map((opt, idx) => (
            <OptionCard
              key={idx}
              option={opt}
              index={idx}
              selected={selectedOption === idx}
              focused={focusedOption === idx}
              confirmed={confirmed}
              onSelect={() => onSelect(idx)}
              disabled={confirmed}
            />
          ))}
        </div>
        <div className="mt-6 flex items-center justify-between gap-4">
          <motion.button
            type="button"
            onClick={onBack}
            disabled={isFirst}
            className="flex items-center gap-1 rounded-lg px-3 py-2 text-sm font-medium text-heritage-ink disabled:opacity-30"
            whileHover={isFirst ? undefined : { x: -2 }}
            aria-label={t('back', lang)}
          >
            <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M15 18l-6-6 6-6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            {t('back', lang)}
          </motion.button>
          {showNextButton && (
            <motion.button
              type="button"
              onClick={onNext}
              className="rounded-full bg-heritage-ink px-6 py-2 text-sm font-medium text-heritage-cream"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
            >
              {questionIndex === 11 ? t('finish', lang) : t('next', lang)}
            </motion.button>
          )}
        </div>
      </motion.section>
    </AnimatePresence>
  );
}
