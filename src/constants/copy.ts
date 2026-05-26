export type Lang = 'en' | 'zh';

export const COPY = {
  headerTitle: {
    en: 'Heritage Quiz',
    zh: '传承测验',
  },
  headerSubtitle: {
    en: '/ 传承测验',
    zh: '/ Heritage Quiz',
  },
  langToggleEN: { en: 'EN', zh: 'EN' },
  langToggleZH: { en: '中文', zh: '中文' },
  progressOf: {
    en: (current: number, total: number) => `${current} / ${total}`,
    zh: (current: number, total: number) => `第 ${current} / ${total} 题`,
  },
  encouragement: {
    en: 'No wrong answers—go with your first instinct!',
    zh: '没有标准答案，跟着第一直觉走就好！',
  },
  back: { en: 'Back', zh: '上一题' },
  next: { en: 'Next', zh: '下一题' },
  finish: { en: 'Finish', zh: '完成' },
  tryAgain: { en: 'Try Again', zh: '重新测试' },
  resultTitle: { en: 'Your craft match', zh: '你的非遗手艺' },
  resultWhy: { en: 'Why this suits you', zh: '为什么适合你' },
  boothCta: {
    en: 'Try the 2-minute micro-make at our booth',
    zh: '现场2分钟微手作',
  },
  copyShare: { en: 'Copy share text', zh: '复制分享文案' },
  copied: { en: 'Copied!', zh: '已复制！' },
  xiaohongshuQr: {
    en: 'Anu Talks Intangible Cultural Heritage | Follow me on Xiaohongshu',
    zh: '阿努讲非遗 | 扫描二维码，在小红书找到我',
  },
  startPrompt: {
    en: 'Discover which intangible cultural craft fits your vibe.',
    zh: '测测哪种非物质文化遗产手艺最合你气质。',
  },
  startButton: { en: 'Begin quiz', zh: '开始测验' },
  optionalStatsLabel: {
    en: (count: number) => `${count} people completed this quiz today`,
    zh: (count: number) => `今日已有 ${count} 人完成测验`,
  },
  aria: {
    quizRegion: { en: 'Heritage quiz', zh: '传承测验' },
    progress: { en: 'Quiz progress', zh: '答题进度' },
    question: { en: 'Question', zh: '问题' },
    options: { en: 'Answer options', zh: '选项' },
    language: { en: 'Switch language', zh: '切换语言' },
    result: { en: 'Quiz result', zh: '测验结果' },
  },
} as const;

/** True for { en, zh } leaves only — excludes nested groups like `aria`. */
function isFlatBilingual(entry: unknown): entry is Record<Lang, string | ((...args: never[]) => string)> {
  if (typeof entry !== 'object' || entry === null) return false;
  const keys = Object.keys(entry);
  return keys.length === 2 && keys.includes('en') && keys.includes('zh');
}

/** Resolve flat bilingual copy. For nested groups (e.g. aria) use COPY.aria.*[lang]. */
export function t<K extends keyof typeof COPY>(
  key: K,
  lang: Lang,
): (typeof COPY)[K] extends Record<Lang, infer V> ? V : never {
  const entry = COPY[key];
  if (isFlatBilingual(entry)) {
    return entry[lang] as never;
  }
  throw new Error(
    `t(): "${String(key)}" is not flat bilingual copy. Use COPY.${String(key)}.*[lang] instead.`,
  );
}

/** Public folder QR image (filename uses U+2011 non-breaking hyphen). */
export const XIAOHONGSHU_QR_SRC = '/xiaohongshu\u2011qr.png';

export function buildShareText(
  lang: Lang,
  craftNameEN: string,
  craftNameCN: string,
): string {
  if (lang === 'zh') {
    return `我刚完成了「传承测验」，我的非遗手艺是【${craftNameCN}】！你也来测测吧～ Heritage Quiz: my match is ${craftNameEN}.`;
  }
  return `I just took the Heritage Quiz — my intangible craft match is ${craftNameEN}! 我的结果是【${craftNameCN}】. Try it at the booth!`;
}
