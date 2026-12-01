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

function describe(ctx, row, width) {
  const { code, model, name } = row.product;
  const details = code + (model && model !== code ? '  /  Modelo ' + model : '');
  return [
    [details, '17px Arial', 23, '#55554e'],
    [name, 'bold 25px Georgia', 30, '#172936'],
    [row.legend, '19px Arial', 25, '#172936'],
    [row.price, 'bold 23px Arial', 28, '#172936'],
  ].filter(([value]) => value).map(([value, font, step, color]) => {
    ctx.font = font;
    return { font, step, color, lines: wrapText(ctx, value, width) };
  });
}

function drawCard(ctx, card, photo, x, y, width, height) {
  ctx.strokeStyle = '#dbdad4';
  ctx.strokeRect(x + 0.5, y + 0.5, width - 1, height - 1);
  const photoHeight = 260;
  if (photo) {
    const ratio = Math.min((width - 36) / photo.width, (photoHeight - 20) / photo.height);
    const w = photo.width * ratio, h = photo.height * ratio;
    ctx.drawImage(photo, x + (width - w) / 2, y + (photoHeight - h) / 2, w, h);
  } else {
    ctx.fillStyle = '#666';
    ctx.font = '18px Arial';
    ctx.textAlign = 'center';
    ctx.fillText('Foto indisponível', x + width / 2, y + photoHeight / 2);
    ctx.textAlign = 'left';
  }
  ctx.beginPath();
  ctx.moveTo(x + 18, y + photoHeight);
  ctx.lineTo(x + width - 18, y + photoHeight);
  ctx.stroke();
  let textY = y + photoHeight + 18;
  for (const { font, step, color, lines } of card) {
    ctx.font = font;
    ctx.fillStyle = color;
    for (const line of lines) {
      ctx.fillText(line, x + 18, textY);
      textY += step;
    }
    textY += 6;
  }
}

export async function exportCatalogImage(rows, status) {
  const canvas = document.createElement('canvas');
  const ctx = canvas.getContext('2d');
  const width = 1200, margin = 42, gap = 28, header = 128;
  const columns = Math.min(2, rows.length);
  const cardWidth = (width - margin * 2 - gap * (columns - 1)) / columns;
  const cards = rows.map((row) => describe(ctx, row, cardWidth - 36));
  const rowHeights = [];
  for (let i = 0; i < rows.length; i += columns) {
    rowHeights.push(Math.max(...cards.slice(i, i + columns).map((card) =>
      290 + card.reduce((sum, group) => sum + group.lines.length * group.step + 6, 0))));
  }
  const height = header + margin + rowHeights.reduce((sum, size) => sum + size + gap, -gap);
  const scale = Math.min(1, 8192 / height, Math.sqrt(8_000_000 / (width * height)));
  canvas.width = Math.ceil(width * scale);
  canvas.height = Math.ceil(height * scale);
  ctx.scale(scale, scale);
  ctx.textBaseline = 'top';
  ctx.fillStyle = '#fff';
  ctx.fillRect(0, 0, width, height);
  ctx.fillStyle = '#172936';
  ctx.font = '44px Georgia';
  ctx.fillText('Angelpiercings', margin, 25);
  ctx.font = '20px Arial';
  ctx.fillText('Catálogo de joias', margin, 81);
  ctx.textAlign = 'right';
  const date = new Date();
  ctx.fillText(date.toLocaleDateString('pt-BR'), width - margin, 81);
  ctx.textAlign = 'left';
  ctx.strokeStyle = '#af9a75';
  ctx.beginPath();
  ctx.moveTo(margin, 109);
  ctx.lineTo(width - margin, 109);
  ctx.stroke();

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
  link.download = 'Angelpiercings-catalogo-' + date.toLocaleDateString('sv-SE') + '.png';
  document.body.append(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 30000);
  return missing;
}
