# Heritage Quiz / 传承测验

A responsive, animated, bilingual (English / 中文) single-page quiz that matches visitors to one of **20 intangible cultural heritage crafts** through 12 indirect, fun questions.

Built with **React**, **TypeScript**, **Vite**, **Tailwind CSS**, and **Framer Motion**. All state is client-side — no backend, no analytics, no personal data storage.

## Quick start

```bash
cd heritage-quiz
npm install
npm run dev
```

Open **http://localhost:5173** in your browser.

### Production build

```bash
npm run build
npm run preview
```

### Tests

```bash
npm test
```

Scoring tests live in `src/lib/__tests__/scoring.test.ts` (tie-break: highest count, then **latest question wins**).

## Project structure

| Path | Purpose |
|------|---------|
| `src/data/questions.ts` | 12 bilingual questions, 4 options each → `craftId` |
| `src/data/crafts.ts` | 20 craft entries (names, descriptions, icon paths) |
| `src/lib/scoring.ts` | `getResult(answers)` and tie-break logic |
| `src/constants/copy.ts` | All UI strings (EN / 中文) |
| `src/context/LanguageContext.tsx` | Language toggle; answers persist on switch |
| `src/components/` | Header, ProgressBar, QuestionCard, OptionCard, ResultCard, Footer |
| `public/assets/icons/` | 20 SVG placeholders (`craft-01.svg` … `craft-20.svg`) |
| `public/lottie/` | Optional Lottie JSON placeholder |

## Replacing placeholder assets

### Craft SVG icons

1. Export 20 SVGs (64×64 or larger, square).
2. Drop them into `public/assets/icons/` as `craft-01.svg` … `craft-20.svg`.
3. Paths in `src/data/crafts.ts` (`svgIconPath`) already point to `/assets/icons/craft-XX.svg`.
4. To use them in the UI, update `CraftIcon.tsx` to lazy-load:

```tsx
<img src={craft.svgIconPath} alt="" loading="lazy" className="h-32 w-32" />
```

### Xiaohongshu QR on the result page

The result page uses `public/xiaohongshu‑qr.png` (see `XIAOHONGSHU_QR_SRC` in `src/constants/copy.ts`). Replace that file to update the code; copy text is in `COPY.xiaohongshuQr`.

### Lottie (optional bonus)

1. Add `lottie-react`: `npm install lottie-react`
2. Export animation to `public/lottie/result-celebration.json`
3. Follow the comment in `src/components/LottiePlaceholder.tsx` to swap the Framer placeholder for `<Lottie animationData={...} />`.

## Optional features (off by default)

In `src/App.tsx`:

- `ENABLE_OPTIONAL_STATS = true` — anonymous daily completion count in footer via `localStorage`.
- `USE_MANUAL_NEXT = true` — show **Next** / **下一题** instead of auto-advance after 420ms.

## Accessibility & keyboard

- Semantic landmarks (`header`, `main`, `footer`)
- `aria` labels on progress, options, and result
- Desktop: **↑/↓** or **←/→** move focus among options, **Enter** selects, **Backspace** goes back

## License

MIT — customize copy, crafts, and assets for your booth or museum event.
