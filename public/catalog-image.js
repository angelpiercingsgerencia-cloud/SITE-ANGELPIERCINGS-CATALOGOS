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
  muted: '#5d686d',
  brass: '#a58759',
};
const photoDiameter = 342;
const textGap = 24;
const textInset = 24;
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
  const price = row.price ? wrapText(ctx, row.price, width) : [];
  return {
    groups,
    price,
    textHeight: groups.reduce((sum, group) => sum + group.lines.length * group.step + 7, 0),
    priceHeight: price.length * priceStep,
  };
}

function drawProduct(ctx, card, photo, center, y, height) {
  const radius = photoDiameter / 2;
  ctx.save();
  ctx.beginPath();
  ctx.arc(center, y + radius, radius, 0, Math.PI * 2);
  ctx.clip();
  ctx.fillStyle = colors.stone;
  ctx.fillRect(center - radius, y, photoDiameter, photoDiameter);
  if (photo) {
    const scale = photoDiameter / Math.max(photo.width, photo.height);
    const width = photo.width * scale;
    const height = photo.height * scale;
    ctx.drawImage(photo, center - width / 2, y + radius - height / 2, width, height);
  } else {
    ctx.fillStyle = colors.muted;
    ctx.font = '20px DM, Arial, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('Foto indisponível', center, y + radius - 12);
  }
  ctx.restore();
  ctx.textAlign = 'center';
  let textY = y + photoDiameter + textGap;
  for (const { font, step, color, lines } of card.groups) {
    ctx.font = font;
    ctx.fillStyle = color;
    for (const line of lines) {
      ctx.fillText(line, center, textY);
      textY += step;
    }
    textY += 7;
  }
  if (card.price.length) {
    const priceY = y + height - card.priceHeight;
    ctx.fillStyle = '#785a32';
    ctx.font = priceFont;
    card.price.forEach((line, i) => {
      ctx.fillText(line, center, priceY + i * priceStep);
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
  const width = 1200, margin = 54, columnGap = 36, rowGap = 52, header = 232;
  const columns = Math.min(2, rows.length);
  const columnWidth = (width - margin * 2 - columnGap * (columns - 1)) / columns;
  const products = rows.map((row) => describe(ctx, row, columnWidth - 2 * textInset));
  const rowHeights = [];
  for (let i = 0; i < rows.length; i += columns) {
    const pair = products.slice(i, i + columns);
    const maxText = Math.max(...pair.map((card) => card.textHeight));
    const maxPrice = Math.max(...pair.map((card) => card.priceHeight));
    rowHeights.push(photoDiameter + textGap + maxText + (maxPrice ? 10 + maxPrice : 0));
  }
  const height = header + margin + rowHeights.reduce((sum, size) => sum + size + rowGap, -rowGap);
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
        const center = margin + columnWidth / 2 + column * (columnWidth + columnGap);
        drawProduct(ctx, products[i], photo, center, y, rowHeight);
        if (column === columns - 1) y += rowHeight + rowGap;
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
