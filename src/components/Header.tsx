import { motion } from 'framer-motion';
import { COPY, t } from '../constants/copy';
import { useLanguage } from '../context/LanguageContext';

export function Header() {
  const { lang, setLang } = useLanguage();

  return (
    <header className="sticky top-0 z-30 border-b border-heritage-gold/20 bg-heritage-cream/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-3xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <div>
          <h1 className="font-display text-lg font-semibold text-heritage-ink sm:text-xl">
            {t('headerTitle', lang)}
            <span className="ml-1 text-sm font-normal text-heritage-jade sm:text-base">
              {t('headerSubtitle', lang)}
            </span>
          </h1>
        </div>
        <div
          className="flex rounded-full border border-heritage-gold/40 bg-heritage-parchment p-0.5"
          role="group"
          aria-label={COPY.aria.language[lang]}
        >
          <motion.button
            type="button"
            onClick={() => setLang('en')}
            className={`rounded-full px-3 py-1 text-sm font-medium transition-colors ${
              lang === 'en'
                ? 'bg-heritage-ink text-heritage-cream'
                : 'text-heritage-ink hover:bg-heritage-gold/20'
            }`}
            whileTap={{ scale: 0.95 }}
            aria-pressed={lang === 'en'}
          >
            {COPY.langToggleEN.en}
          </motion.button>
          <motion.button
            type="button"
            onClick={() => setLang('zh')}
            className={`rounded-full px-3 py-1 text-sm font-medium transition-colors ${
              lang === 'zh'
                ? 'bg-heritage-ink text-heritage-cream'
                : 'text-heritage-ink hover:bg-heritage-gold/20'
            }`}
            whileTap={{ scale: 0.95 }}
            aria-pressed={lang === 'zh'}
          >
            {COPY.langToggleZH.zh}
          </motion.button>
        </div>
      </div>
    </header>
  );
}
