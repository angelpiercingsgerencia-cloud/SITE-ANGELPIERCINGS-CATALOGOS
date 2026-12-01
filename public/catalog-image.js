import { proxyImage } from './ui.js';

async function loadPhoto(url) {
  if (!url) return null;
  for (const source of [proxyImage(url), url]) {
    try {
      const response = await fetch(source, { signal: AbortSignal.timeout(14500) });
      if (response.ok) return await createImageBitmap(await response.blob());
    } catch {
      // Try the original URL when the catalog API cannot deliver the image.
    }
  }
  return null;
}

function wrapText(ctx, text, width) {
  const lines = [];
  let line = '';
  for (const word of text.trim().split(/\s+/u)) {
    const next = line ? line + ' ' + word : word;
    if (ctx.measureText(next).width <= width) {
      line = next;
      continue;
    }
    if (line) lines.push(line);
    line = '';
    for (const character of word) {
      if (ctx.measureText(line + character).width > width) {
        lines.push(line);
        line = '';
      }
      line += character;
    }
  }
  if (line) lines.push(line);
  return lines;
}

const colors = {
  ink: '#172936',
  night: '#152630',
  paper: '#fbfaf7',
  stone: '#f2f0eb',
  line: '#d8d8d1',
  muted: '#5d686d',
  brass: '#a58759',
  price: '#f0e8d9',
};
const photoHeight = 330;
const cardInset = 28;
const priceFont = '700 36px DM, Arial, sans-serif';
const priceStep = 44;

function describe(ctx, row, width) {
  const { code, model, name } = row.product;
  const details = code + (model && model !== code ? '  /  Modelo ' + model : '');
  const groups = [
    [details, '600 17px DM, Arial, sans-serif', 24, colors.muted],
    [name, '600 36px Cormorant, Georgia, serif', 37, colors.ink],
    [row.legend, '20px DM, Arial, sans-serif', 27, colors.muted],
  ].filter(([value]) => value).map(([value, font, step, color]) => {
    ctx.font = font;
    return { font, step, color, lines: wrapText(ctx, value, width) };
  });
  ctx.font = priceFont;
  const price = row.price ? wrapText(ctx, row.price, width - 32) : [];
  return {
    groups,
    price,
    textHeight: groups.reduce((sum, group) => sum + group.lines.length * group.step + 7, 0),
    priceHeight: price.length ? 16 + price.length * priceStep : 0,
  };
}

function drawCard(ctx, card, photo, x, y, width, height) {
  ctx.fillStyle = '#fff';
  ctx.fillRect(x, y, width, height);
  ctx.fillStyle = colors.stone;
  ctx.fillRect(x, y, width, photoHeight);
  ctx.strokeStyle = colors.line;
  ctx.strokeRect(x + 0.5, y + 0.5, width - 1, height - 1);
  if (photo) {
    const ratio = Math.min((width - 30) / photo.width, (photoHeight - 24) / photo.height);
    const w = photo.width * ratio, h = photo.height * ratio;
    ctx.drawImage(photo, x + (width - w) / 2, y + (photoHeight - h) / 2, w, h);
  } else {
    ctx.fillStyle = colors.muted;
    ctx.font = '20px DM, Arial, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('Foto indisponível', x + width / 2, y + photoHeight / 2);
    ctx.textAlign = 'left';
  }
  let textY = y + photoHeight + 21;
  for (const { font, step, color, lines } of card.groups) {
    ctx.font = font;
    ctx.fillStyle = color;
    for (const line of lines) {
      ctx.fillText(line, x + cardInset, textY);
      textY += step;
    }
    textY += 7;
  }
  if (card.price.length) {
    const priceY = y + height - cardInset - card.priceHeight;
    ctx.fillStyle = colors.price;
    ctx.fillRect(x + cardInset, priceY, width - 2 * cardInset, card.priceHeight);
    ctx.fillStyle = colors.brass;
    ctx.fillRect(x + cardInset, priceY, 3, card.priceHeight);
    ctx.fillStyle = colors.ink;
    ctx.font = priceFont;
    card.price.forEach((line, i) => {
      ctx.fillText(line, x + cardInset + 16, priceY + 8 + i * priceStep);
    });
  }
}

export async function exportCatalogImage(rows, status) {
  await Promise.allSettled([
    document.fonts.load('600 36px Cormorant'),
    document.fonts.load('italic 72px Cormorant'),
    document.fonts.load('400 20px DM'),
    document.fonts.load('700 36px DM'),
  ]);
  const canvas = document.createElement('canvas');
  const ctx = canvas.getContext('2d');
  const width = 1200, margin = 48, gap = 28, header = 232;
  const columns = Math.min(2, rows.length);
  const cardWidth = (width - margin * 2 - gap * (columns - 1)) / columns;
  const cards = rows.map((row) => describe(ctx, row, cardWidth - 2 * cardInset));
  const rowHeights = [];
  for (let i = 0; i < rows.length; i += columns) {
    const pair = cards.slice(i, i + columns);
    const maxText = Math.max(...pair.map((card) => card.textHeight));
    const maxPrice = Math.max(...pair.map((card) => card.priceHeight));
    rowHeights.push(photoHeight + 21 + maxText + (maxPrice ? 10 + maxPrice : 0) + cardInset);
  }
  const height = header + margin + rowHeights.reduce((sum, size) => sum + size + gap, -gap);
  const scale = Math.min(1, 8192 / height, Math.sqrt(8_000_000 / (width * height)));
  canvas.width = Math.ceil(width * scale);
  canvas.height = Math.ceil(height * scale);
  ctx.scale(scale, scale);
  ctx.textBaseline = 'top';
  ctx.fillStyle = colors.paper;
  ctx.fillRect(0, 0, width, height);
  const date = new Date();
  const backdrop = ctx.createLinearGradient(0, 0, width, 184);
  backdrop.addColorStop(0, colors.night);
  backdrop.addColorStop(1, '#263d49');
  ctx.fillStyle = backdrop;
  ctx.fillRect(0, 0, width, 184);
  ctx.fillStyle = colors.brass;
  ctx.fillRect(margin, 48, 46, 2);
  ctx.fillRect(0, 184, width, 2);
  ctx.fillStyle = colors.paper;
  ctx.font = 'italic 72px Cormorant, Georgia, serif';
  ctx.fillText('Catálogo de joias', margin, 63);
  ctx.textAlign = 'right';
  ctx.fillStyle = '#ebe0cf';
  ctx.font = '600 21px DM, Arial, sans-serif';
  ctx.fillText(date.toLocaleDateString('pt-BR'), width - margin, 124);
  ctx.textAlign = 'left';

  let missing = 0, y = header;
  for (let start = 0; start < rows.length; start += 4) {
    const batch = rows.slice(start, start + 4);
    const sources = [...new Set(batch.map((row) => row.image))];
    const photos = new Map(await Promise.all(sources.map(async (src) => [src, await loadPhoto(src)])));
    try {
      batch.forEach((row, index) => {
        const i = start + index;
        const column = i % columns;
        const rowHeight = rowHeights[Math.floor(i / columns)];
        const photo = photos.get(row.image);
        if (!photo) missing++;
        drawCard(ctx, cards[i], photo, margin + column * (cardWidth + gap), y, cardWidth, rowHeight);
        if (column === columns - 1) y += rowHeight + gap;
      });
    } finally {
      for (const photo of photos.values()) photo?.close();
    }
    status('Preparando catálogo · ' + (start + batch.length) + ' de ' + rows.length);
  }
  const blob = await new Promise((resolve) => canvas.toBlob(resolve, 'image/png'));
  if (!blob) throw new Error('Não foi possível criar a imagem do catálogo.');
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'catalogo-de-joias-' + date.toLocaleDateString('sv-SE') + '.png';
  document.body.append(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 30000);
  return missing;
}
