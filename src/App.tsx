import { AnimatePresence, motion } from 'framer-motion';
import { useCallback, useEffect, useRef, useState } from 'react';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { ProgressBar } from './components/ProgressBar';
import { QuestionCard } from './components/QuestionCard';
import { ResultCard } from './components/ResultCard';
import { COPY, t } from './constants/copy';
import { useLanguage } from './context/LanguageContext';
import { questions, TOTAL_QUESTIONS } from './data/questions';
import { useOptionalStats } from './hooks/useOptionalStats';
import { getResult } from './lib/scoring';

type Phase = 'intro' | 'quiz' | 'result';

/** Set true to enable optional anonymous localStorage completion counter in footer. */
const ENABLE_OPTIONAL_STATS = false;

/** Set true to require manual "Next" instead of auto-advance after selection. */
const USE_MANUAL_NEXT = false;

const AUTO_ADVANCE_MS = 420;

export default function App() {
  const { lang } = useLanguage();
  const [phase, setPhase] = useState<Phase>('intro');
  const [questionIndex, setQuestionIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  /** Selected option index per question (null = unanswered). */
  const [selections, setSelections] = useState<(number | null)[]>(
    () => Array(TOTAL_QUESTIONS).fill(null),
  );
  const [confirmed, setConfirmed] = useState(false);
  const [focusedOption, setFocusedOption] = useState(0);
  const advanceTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const { count, increment } = useOptionalStats(ENABLE_OPTIONAL_STATS);

  const currentQuestion = questions[questionIndex];
  const selectedOption = selections[questionIndex];

  const craftAnswers = selections
    .map((sel, qi) => {
      if (sel === null) return null;
      return questions[qi].options[sel].craftId;
    })
    .filter((id): id is number => id !== null);

  const clearAdvanceTimer = () => {
    if (advanceTimer.current) {
      clearTimeout(advanceTimer.current);
      advanceTimer.current = null;
    }
  };

  const goNext = useCallback(() => {
    clearAdvanceTimer();
    setConfirmed(false);
    if (questionIndex >= TOTAL_QUESTIONS - 1) {
      setPhase('result');
      if (ENABLE_OPTIONAL_STATS) increment();
      return;
    }
    setDirection(1);
    setQuestionIndex((i) => i + 1);
    const nextSel = selections[questionIndex + 1];
    setFocusedOption(nextSel ?? 0);
  }, [questionIndex, selections, increment]);

  const goBack = useCallback(() => {
    clearAdvanceTimer();
    setConfirmed(false);
    if (questionIndex <= 0) return;
    setDirection(-1);
    setQuestionIndex((i) => i - 1);
    const prevSel = selections[questionIndex - 1];
    setFocusedOption(prevSel ?? 0);
  }, [questionIndex, selections]);

  const handleSelect = useCallback(
    (optionIndex: number) => {
      if (confirmed) return;
      setSelections((prev) => {
        const next = [...prev];
        next[questionIndex] = optionIndex;
        return next;
      });
      setConfirmed(true);
      setFocusedOption(optionIndex);

      if (!USE_MANUAL_NEXT) {
        advanceTimer.current = setTimeout(goNext, AUTO_ADVANCE_MS);
      }
    },
    [confirmed, questionIndex, goNext],
  );

  useEffect(() => {
    return () => clearAdvanceTimer();
  }, []);

  useEffect(() => {
    if (phase !== 'quiz') return;

    const onKeyDown = (e: KeyboardEvent) => {
      const q = questions[questionIndex];
      if (!q) return;

      if (e.key === 'ArrowDown' || e.key === 'ArrowRight') {
        e.preventDefault();
        if (!confirmed) {
          setFocusedOption((i) => Math.min(i + 1, q.options.length - 1));
        }
      } else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') {
        e.preventDefault();
        if (!confirmed) {
          setFocusedOption((i) => Math.max(i - 1, 0));
        }
      } else if (e.key === 'Enter' || e.key === ' ') {
        if (!confirmed && document.activeElement?.tagName !== 'BUTTON') {
          e.preventDefault();
          handleSelect(focusedOption);
        }
      } else if (e.key === 'Backspace' && !confirmed) {
        e.preventDefault();
        goBack();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [phase, questionIndex, confirmed, focusedOption, goBack, handleSelect]);

  const handleRetry = () => {
    clearAdvanceTimer();
    setPhase('intro');
    setQuestionIndex(0);
    setSelections(Array(TOTAL_QUESTIONS).fill(null));
    setConfirmed(false);
    setDirection(1);
    setFocusedOption(0);
  };

  const result =
    phase === 'result' ? getResult(craftAnswers) : null;

  return (
    <div className="flex min-h-screen flex-col bg-heritage-cream">
      <Header />
      {phase === 'quiz' && (
        <ProgressBar current={questionIndex + 1} total={TOTAL_QUESTIONS} />
      )}

      <main
        className="mx-auto flex w-full max-w-3xl flex-1 flex-col px-4 py-6 sm:px-6 sm:py-10"
        role="application"
        aria-label={COPY.aria.quizRegion[lang]}
      >
        <AnimatePresence mode="wait">
          {phase === 'intro' && (
            <motion.div
              key="intro"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              className="flex flex-1 flex-col items-center justify-center text-center"
            >
              <motion.div
                className="mb-8 h-24 w-24 rounded-full border-4 border-heritage-gold/50 bg-heritage-parchment"
                animate={{ rotate: [0, 5, -5, 0] }}
                transition={{ repeat: Infinity, duration: 6, ease: 'easeInOut' }}
              />
              <p className="max-w-md text-lg text-heritage-ink/80">
                {t('startPrompt', lang)}
              </p>
              <motion.button
                type="button"
                onClick={() => setPhase('quiz')}
                className="mt-8 rounded-full bg-heritage-ink px-10 py-3 text-lg font-medium text-heritage-cream"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.97 }}
              >
                {t('startButton', lang)}
              </motion.button>
            </motion.div>
          )}

          {phase === 'quiz' && currentQuestion && (
            <motion.div
              key="quiz"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex flex-1 flex-col justify-center"
            >
              <QuestionCard
                question={currentQuestion}
                questionIndex={questionIndex}
                direction={direction}
                selectedOption={selectedOption}
                focusedOption={focusedOption}
                confirmed={confirmed}
                onSelect={handleSelect}
                onBack={goBack}
                showNextButton={USE_MANUAL_NEXT && confirmed}
                onNext={goNext}
              />
            </motion.div>
          )}

          {phase === 'result' && result && (
            <motion.div
              key="result"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex flex-1 flex-col justify-center py-4"
            >
              <ResultCard result={result} onRetry={handleRetry} />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      <Footer showStats={ENABLE_OPTIONAL_STATS} completionCount={count} />
    </div>
  );
}
