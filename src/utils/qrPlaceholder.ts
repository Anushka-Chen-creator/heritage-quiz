/** Placeholder QR data URL — replace link in README for production. */
const BOOTH_URL = 'https://example.com/heritage-booth';

export function generateQrPlaceholder(size = 160): string {
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (!ctx) return '';

  ctx.fillStyle = '#faf6f0';
  ctx.fillRect(0, 0, size, size);

  const cell = size / 8;
  const pattern = [
    [1, 1, 1, 0, 1, 1, 1, 0],
    [1, 0, 1, 1, 0, 1, 0, 1],
    [1, 1, 1, 0, 1, 0, 1, 1],
    [0, 1, 0, 1, 1, 0, 1, 0],
    [1, 0, 1, 1, 0, 1, 0, 1],
    [0, 1, 1, 0, 1, 1, 1, 0],
    [1, 1, 0, 1, 0, 1, 0, 1],
    [1, 0, 1, 0, 1, 0, 1, 1],
  ];

  ctx.fillStyle = '#2c2416';
  for (let y = 0; y < 8; y++) {
    for (let x = 0; x < 8; x++) {
      if (pattern[y][x]) {
        ctx.fillRect(x * cell + 2, y * cell + 2, cell - 4, cell - 4);
      }
    }
  }

  ctx.fillStyle = '#2c2416';
  ctx.font = '8px sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('QR', size / 2, size - 6);

  void BOOTH_URL;
  return canvas.toDataURL('image/png');
}
