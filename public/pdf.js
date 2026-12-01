import { proxyImage } from './ui.js';
let library;
function loadLibrary() {
  if (window.jspdf) return Promise.resolve();
  if (library) return library;
  library = new Promise((resolve, reject) => {
    const script = document.createElement('script');
    script.src = '/assets/jspdf.umd.min.js';
    script.onload = resolve;
    script.onerror = () => {
      library = undefined;
      script.remove();
      reject(new Error('Falha ao abrir o gerador de PDF. Tente novamente.'));
    };
    document.head.append(script);
  });
  return library;
}
async function readImage(url) {
  const response = await fetch(url, { signal: AbortSignal.timeout(14500) });
  if (!response.ok) throw new Error();
  const blob = await response.blob();
  const src = URL.createObjectURL(blob),
    img = new Image();
  try {
    img.src = src;
    await img.decode();
    const scale = Math.min(1, 720 / Math.max(img.naturalWidth, img.naturalHeight));
    const canvas = document.createElement('canvas');
    canvas.width = Math.max(1, Math.round(img.naturalWidth * scale));
    canvas.height = Math.max(1, Math.round(img.naturalHeight * scale));
    const ctx = canvas.getContext('2d');
    ctx.fillStyle = 'white';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
    return { data: canvas.toDataURL('image/jpeg', 0.88), ratio: canvas.width / canvas.height };
  } finally {
    URL.revokeObjectURL(src);
  }
}
async function photo(src) {
  try {
    return await readImage(proxyImage(src));
  } catch {
    try {
      return await readImage(src);
    } catch {
      return null;
    }
  }
}
export async function exportPdf(rows, status) {
  await loadLibrary();
  const sources = [...new Set(rows.map((r) => r.image))],
    images = new Map();
  let next = 0;
  async function worker() {
    while (next < sources.length) {
      const src = sources[next++];
      images.set(src, await photo(src));
      status('Preparando fotos · ' + images.size + ' de ' + sources.length);
    }
  }
  await Promise.all(Array.from({ length: Math.min(4, sources.length) }, worker));
  const doc = new window.jspdf.jsPDF({ format: 'a4', unit: 'mm', compress: true });
  doc.setProperties({ title: 'Seleção de joias • Angelpiercings', author: 'Angelpiercings' });
  const date = new Date(),
    count = rows.length;
  const pages = Math.ceil(count / 6);
  function header(page) {
    doc.setFont('times', 'normal');
    doc.setFontSize(22);
    doc.setTextColor(23, 41, 54);
    doc.text('Angelpiercings', 12, 16);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9);
    doc.text('Catálogo de joias', 12, 22);
    doc.setFontSize(8);
    doc.text(date.toLocaleDateString('pt-BR') + '   |   ' + page + ' / ' + pages, 198, 16, {
      align: 'right',
    });
    doc.setDrawColor(175, 154, 117);
    doc.line(12, 26, 198, 26);
  }
  let missing = 0;
  rows.forEach((row, i) => {
    if (i % 6 === 0) {
      if (i) doc.addPage();
      header(Math.floor(i / 6) + 1);
    }
    const x = 12 + (i % 2) * 96,
      y = 31 + (Math.floor(i / 2) % 3) * 86,
      width = 90,
      height = 82;
    doc.setDrawColor(219, 218, 212);
    doc.rect(x, y, width, height);
    const img = images.get(row.image);
    if (img) {
      const w = Math.min(80, 39 * img.ratio),
        h = w / img.ratio;
      doc.addImage(img.data, 'JPEG', x + (width - w) / 2, y + 2 + (39 - h) / 2, w, h);
    } else {
      missing++;
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(8);
      doc.setTextColor(110);
      doc.text('Foto indisponível', x + 45, y + 23, { align: 'center' });
    }
    doc.setDrawColor(229, 227, 222);
    doc.line(x + 3, y + 43, x + width - 3, y + 43);
    doc.setTextColor(85, 85, 78);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.2);
    const meta =
      row.product.code +
      (row.product.model && row.product.model !== row.product.code
        ? '   /   Modelo ' + row.product.model
        : '');
    doc.text(meta, x + 3, y + 48, { maxWidth: width - 6 });
    doc.setTextColor(23, 41, 54);
    doc.setFont('times', 'bold');
    doc.setFontSize(10.5);
    const name = doc.splitTextToSize(row.product.name, width - 6);
    doc.text(name, x + 3, y + 54);
    const yLegend = y + 54 + name.length * 4.15;
    if (row.legend) {
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(8);
      doc.text(doc.splitTextToSize(row.legend, width - 6), x + 3, yLegend);
    }
    if (row.price) {
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(10);
      doc.text(row.price, x + 3, y + height - 4, { maxWidth: width - 6 });
    }
  });
  const pad = (n) => String(n).padStart(2, '0');
  doc.save(
    'Angelpiercings-catalogo-' +
      date.getFullYear() +
      pad(date.getMonth() + 1) +
      pad(date.getDate()) +
      '-' +
      pad(date.getHours()) +
      pad(date.getMinutes()) +
      '.pdf',
  );
  return missing;
}
