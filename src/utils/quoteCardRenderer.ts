export type QuoteCardTheme = 'obsidian' | 'sepia' | 'ivory';

export interface QuoteCardOptions {
  text: string;
  chapterId: number;
  chapterTitle: string;
  era: string;
  paragraphIndex: number;
  theme: QuoteCardTheme;
}

interface PaletteSpec {
  label: string;
  bgStart: string;
  bgEnd: string;
  surfaceGlow: string;
  border: string;
  textMain: string;
  textMuted: string;
  accent: string;
  orbitStroke: string;
}

export const QUOTE_CARD_PALETTES: Record<QuoteCardTheme, PaletteSpec> = {
  obsidian: {
    label: 'Obsidian Emas',
    bgStart: '#0b0e14',
    bgEnd: '#141a26',
    surfaceGlow: 'rgba(245, 158, 11, 0.08)',
    border: 'rgba(255, 255, 255, 0.14)',
    textMain: '#f1f5f9',
    textMuted: '#94a3b8',
    accent: '#f59e0b',
    orbitStroke: 'rgba(245, 158, 11, 0.14)',
  },
  sepia: {
    label: 'Perkamen Sepia',
    bgStart: '#f5efe4',
    bgEnd: '#eae0cc',
    surfaceGlow: 'rgba(154, 52, 18, 0.06)',
    border: 'rgba(44, 33, 23, 0.16)',
    textMain: '#2c2117',
    textMuted: '#685544',
    accent: '#9a3412',
    orbitStroke: 'rgba(154, 52, 18, 0.14)',
  },
  ivory: {
    label: 'Kertas Arsip',
    bgStart: '#ffffff',
    bgEnd: '#f1f5f9',
    surfaceGlow: 'rgba(180, 83, 9, 0.05)',
    border: 'rgba(15, 23, 42, 0.13)',
    textMain: '#0f172a',
    textMuted: '#475569',
    accent: '#b45309',
    orbitStroke: 'rgba(180, 83, 9, 0.12)',
  },
};

function wrapLines(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number,
): string[] {
  const words = text.trim().split(/\s+/);
  const lines: string[] = [];
  let current = '';

  for (const word of words) {
    const candidate = current ? `${current} ${word}` : word;
    if (ctx.measureText(candidate).width <= maxWidth) {
      current = candidate;
    } else {
      if (current) lines.push(current);
      current = word;
    }
  }
  if (current) lines.push(current);
  return lines;
}

function drawRoundedRectPath(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number,
): void {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

export async function renderQuoteCardToCanvas(
  canvas: HTMLCanvasElement,
  options: QuoteCardOptions,
): Promise<void> {
  if (typeof document !== 'undefined' && document.fonts?.ready) {
    try {
      await document.fonts.ready;
    } catch {
      // Proceed with fallback system fonts if font loading settles with error
    }
  }

  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const palette = QUOTE_CARD_PALETTES[options.theme];
  const width = 1080;
  const outerPad = 64;
  const innerPad = 68;
  const contentWidth = width - (outerPad + innerPad) * 2;
  const trimmed = options.text.trim();
  const isDialogue = trimmed.startsWith('“') && trimmed.endsWith('”');

  // Measure adaptive quote typography so any paragraph length fits crisply
  const candidateSizes = [42, 38, 34, 30, 27];
  let chosenSize = 27;
  let wrappedLines: string[] = [];
  let lineHeight = 44;

  for (const size of candidateSizes) {
    ctx.font = `${isDialogue ? 'italic ' : ''}400 ${size}px "Lora", Georgia, serif`;
    const lines = wrapLines(ctx, trimmed, contentWidth);
    const lh = Math.round(size * 1.6);
    if (lines.length * lh <= 740 || size === candidateSizes[candidateSizes.length - 1]) {
      chosenSize = size;
      wrappedLines = lines;
      lineHeight = lh;
      break;
    }
  }

  const headerBlockHeight = 180;
  const quoteMarkHeight = 56;
  const textBlockHeight = wrappedLines.length * lineHeight;
  const footerBlockHeight = 148;
  const minHeight = 1350;
  const computedHeight = Math.max(
    minHeight,
    outerPad * 2 +
      innerPad * 2 +
      headerBlockHeight +
      quoteMarkHeight +
      textBlockHeight +
      footerBlockHeight +
      48,
  );

  canvas.width = width;
  canvas.height = computedHeight;

  // 1. Background gradient
  const bgGrad = ctx.createLinearGradient(0, 0, width, computedHeight);
  bgGrad.addColorStop(0, palette.bgStart);
  bgGrad.addColorStop(1, palette.bgEnd);
  ctx.fillStyle = bgGrad;
  ctx.fillRect(0, 0, width, computedHeight);

  // Subtle ambient radial glow at top-right
  const glow = ctx.createRadialGradient(
    width * 0.85,
    computedHeight * 0.14,
    20,
    width * 0.85,
    computedHeight * 0.14,
    540,
  );
  glow.addColorStop(0, palette.surfaceGlow);
  glow.addColorStop(1, 'transparent');
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, width, computedHeight);

  // 2. Inner archival frame
  const frameX = outerPad;
  const frameY = outerPad;
  const frameW = width - outerPad * 2;
  const frameH = computedHeight - outerPad * 2;

  ctx.save();
  drawRoundedRectPath(ctx, frameX, frameY, frameW, frameH, 28);
  ctx.clip();

  // Subtle planetary orbital motif in upper-right corner
  ctx.strokeStyle = palette.orbitStroke;
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.arc(frameX + frameW - 60, frameY + 60, 150, 0, Math.PI * 2);
  ctx.stroke();

  ctx.save();
  ctx.translate(frameX + frameW - 60, frameY + 60);
  ctx.rotate(-0.42);
  ctx.beginPath();
  ctx.ellipse(0, 0, 230, 74, 0, 0, Math.PI * 2);
  ctx.stroke();
  ctx.restore();

  ctx.restore();

  // Frame hairline border
  ctx.strokeStyle = palette.border;
  ctx.lineWidth = 2;
  drawRoundedRectPath(ctx, frameX, frameY, frameW, frameH, 28);
  ctx.stroke();

  // 3. Top Header Metadata
  const leftX = frameX + innerPad;
  let cursorY = frameY + innerPad + 14;

  ctx.fillStyle = palette.accent;
  ctx.font = '700 21px "Plus Jakarta Sans", -apple-system, sans-serif';
  ctx.fillText('KRONIK NIBIRU & ASAL-USUL MANUSIA', leftX, cursorY);

  cursorY += 38;
  ctx.fillStyle = palette.textMuted;
  ctx.font = '600 22px "Plus Jakarta Sans", -apple-system, sans-serif';
  const metaText = `${options.era}  ·  Bab ${options.chapterId}: ${options.chapterTitle}`;
  const metaLines = wrapLines(ctx, metaText, contentWidth);
  for (const mLine of metaLines) {
    ctx.fillText(mLine, leftX, cursorY);
    cursorY += 30;
  }

  cursorY += 16;
  ctx.strokeStyle = palette.border;
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(leftX, cursorY);
  ctx.lineTo(leftX + 120, cursorY);
  ctx.stroke();

  // 4. Quote Body (Vertically balanced in remaining space)
  const bodyTopMin = cursorY + 42;
  const footerTop = frameY + frameH - innerPad - 82;
  const availableBodySpace = footerTop - bodyTopMin;
  const totalQuoteVisualHeight = quoteMarkHeight + textBlockHeight;
  const startBodyY =
    bodyTopMin + Math.max(0, (availableBodySpace - totalQuoteVisualHeight) / 2);

  // Opening stylized quotation glyph
  ctx.fillStyle = palette.accent;
  ctx.font = '700 84px "Lora", Georgia, serif';
  ctx.fillText('“', leftX - 4, startBodyY + 52);

  // Wrapped story quote
  ctx.fillStyle = palette.textMain;
  ctx.font = `${isDialogue ? 'italic ' : ''}400 ${chosenSize}px "Lora", Georgia, serif`;
  let textY = startBodyY + quoteMarkHeight + 28;
  for (const line of wrappedLines) {
    ctx.fillText(line, leftX, textY);
    textY += lineHeight;
  }

  // 5. Bottom Attribution Footer
  ctx.strokeStyle = palette.border;
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(leftX, footerTop);
  ctx.lineTo(frameX + frameW - innerPad, footerTop);
  ctx.stroke();

  const footerTextY = footerTop + 46;
  ctx.fillStyle = palette.textMain;
  ctx.font = '700 22px "Plus Jakarta Sans", -apple-system, sans-serif';
  ctx.fillText('Ditulis oleh Arif Tirtana', leftX, footerTextY);

  ctx.fillStyle = palette.accent;
  ctx.font = '600 20px "Plus Jakarta Sans", -apple-system, sans-serif';
  ctx.fillText('ariftirtana.my.id', leftX, footerTextY + 32);

  const paraLabel = `Bab ${options.chapterId} · Paragraf ${options.paragraphIndex + 1}`;
  ctx.fillStyle = palette.textMuted;
  ctx.font = '600 20px "Plus Jakarta Sans", -apple-system, sans-serif';
  const paraLabelWidth = ctx.measureText(paraLabel).width;
  ctx.fillText(
    paraLabel,
    frameX + frameW - innerPad - paraLabelWidth,
    footerTextY + 14,
  );
}

export function canvasToPngBlob(canvas: HTMLCanvasElement): Promise<Blob | null> {
  return new Promise((resolve) => {
    canvas.toBlob((blob) => resolve(blob), 'image/png', 1);
  });
}
