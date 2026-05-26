import { COPY } from '../constants/copy';
import { useLanguage } from '../context/LanguageContext';

interface FooterProps {
  showStats?: boolean;
  completionCount?: number;
}

export function Footer({ showStats = false, completionCount = 0 }: FooterProps) {
  const { lang } = useLanguage();
  const year = new Date().getFullYear();

  return (
    <footer className="mt-auto border-t border-heritage-gold/15 py-6 text-center text-xs text-heritage-ink/50">
      {showStats && completionCount > 0 && (
        <p className="mb-2 text-heritage-jade">
          {COPY.optionalStatsLabel[lang](completionCount)}
        </p>
      )}
      <p>© {year} Heritage Quiz · 传承测验</p>
      <p className="mt-1">No personal data collected · 不收集个人数据</p>
    </footer>
  );
}
