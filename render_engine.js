// ── iLevel logo via base64 PNG (exact brandbook image) ────────
function makeIlevelLogo(targetH) {
  const b64 = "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";
  // Original logo aspect: 404×120 → scale to targetH
  const aspect = 404 / 120;
  const scaledH = targetH;
  const scaledW = Math.round(targetH * aspect);
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload  = () => resolve({ img, w: scaledW, h: scaledH });
    img.onerror = reject;
    img.src = "data:image/png;base64," + b64;
  });
}


const W = 1080;
const SCALE = 1.0;
const FONT = '"Inter", -apple-system, "SF Pro Display", Arial, sans-serif';

// ── parse ────────────────────────────────────────────────────
function parseInput(text, priceAdj) {
  priceAdj = priceAdj || 0;
  const result = [];

  // Helpers
  // Strip leading emoji/symbols/dashes that are decorators, not part of the name
  function cleanName(s) {
    // remove leading —/–/- and whitespace
    s = s.replace(/^[\s\-–—]+/, '').trim();
    return s;
  }

  // Normalise price string: keep digits and spaces only, append ₽, apply adjustment
  function cleanPrice(s) {
    // strip "рублей", "руб", "₽", whitespace around
    const raw = s.replace(/рублей|рубл\.|руб\.?|₽/gi, '').replace(/\s+/g, '').trim();
    const num = parseInt(raw.replace(/[^\d]/g, ''), 10);
    if (isNaN(num)) return raw + '\u00A0₽';
    const adjusted = num + priceAdj;
    const formatted = adjusted.toLocaleString('ru-RU').replace(/\s/g, '\u00A0');
    return formatted + '\u00A0₽';
  }

  // Is string a price? digits (with spaces/dots/commas)
  function isPrice(s) {
    return /^[\d\s.,]+(?:рублей|рубл\.|руб\.?|₽)?$/.test(s.trim());
  }

  for (const raw of text.split('\n')) {
    const line = raw.trim();
    if (!line) { result.push({ type: 'spacer' }); continue; }

    // ── Tab-separated: "Name \t price" ──────────────────────
    if (line.includes('\t')) {
      const parts = line.split('\t').map(p => p.trim()).filter(Boolean);
      if (parts.length >= 2) {
        const name  = cleanName(parts[0]);
        const after = parts[parts.length - 1];
        if (name) {
          if (isPrice(after)) {
            result.push({ type: 'item', name, price: cleanPrice(after) });
            continue;
          }
          // non-numeric after tab = pending label
          const pendingLabel = after.replace(/рублей|рубл\.|руб\.?|₽/gi,'').trim();
          result.push({ type: 'pending', name, label: pendingLabel || after });
          continue;
        }
      }
    }

    // ── Dash-separated: "Name - price" or "Name - label" ────
    // Match last occurrence of dash to split name / value
    const dashIdx = line.search(/\s[-–—]\s(?!.*\s[-–—]\s)/);
    if (dashIdx !== -1) {
      const namePart  = cleanName(line.slice(0, dashIdx));
      const valuePart = line.slice(dashIdx).replace(/^\s*[-–—]\s*/, '').trim();
      if (namePart) {
        if (isPrice(valuePart)) {
          result.push({ type: 'item', name: namePart, price: cleanPrice(valuePart) });
          continue;
        }
        if (valuePart) {
          result.push({ type: 'pending', name: namePart, label: valuePart });
          continue;
        }
      }
    }

    // ── Plain line: heading or single number (no dash, no tab) ──
    // Could be "Дисковод \t 8 500 рублей" already handled above
    // Check if entire line is "Name price" with no separator (rare)
    result.push({ type: 'heading', text: cleanName(line) || line });
  }
  return result;
}

// ── color helpers ────────────────────────────────────────────
function hexToRgb(hex) {
  return { r: parseInt(hex.slice(1,3),16), g: parseInt(hex.slice(3,5),16), b: parseInt(hex.slice(5,7),16) };
}
function darken(hex, f) {
  const {r,g,b} = hexToRgb(hex);
  return `rgb(${Math.round(r*f)},${Math.round(g*f)},${Math.round(b*f)})`;
}

// ── word-wrap ────────────────────────────────────────────────
function wrapText(ctx, text, maxW) {
  const words = text.split(' ');
  const lines = []; let cur = '';
  for (const w of words) {
    const test = cur + (cur ? ' ' : '') + w;
    if (ctx.measureText(test).width > maxW && cur) { lines.push(cur); cur = w; } else cur = test;
  }
  if (cur) lines.push(cur);
  return lines;
}

// ── footer: split by \n, then word-wrap each paragraph ───────
function buildFooterLines(ctx, text, fSize, maxW) {
  if (!text) return [];
  ctx.font = `500 ${fSize}px ${FONT}`;
  const paragraphs = text.split('\n');
  const all = [];
  for (const para of paragraphs) {
    const p = para.trim();
    if (!p) { all.push(''); continue; }
    const wrapped = wrapText(ctx, p, maxW);
    for (const wl of wrapped) all.push(wl);
  }
  // trim leading/trailing blanks
  while (all.length && all[0] === '') all.shift();
  while (all.length && all[all.length-1] === '') all.pop();
  return all;
}

// ── background: dark cinematic ────────────────────────────────
function isLightBg_(bgHex) {
  const {r,g,b} = hexToRgb(bgHex);
  return (0.299*r + 0.587*g + 0.114*b) > 160;
}

function drawBackground(ctx, W, H, bgHex) {
  const {r,g,b} = hexToRgb(bgHex);
  const light = isLightBg_(bgHex);

  if (light) {
    // Чистый светлый фон (для iLevel) — без тёмного градиента/виньетки
    ctx.fillStyle = bgHex;
    ctx.fillRect(0, 0, W, H);
    // едва заметная тень снизу, чтобы не было плоско
    const grad = ctx.createLinearGradient(0, H*0.7, 0, H);
    grad.addColorStop(0, 'rgba(0,0,0,0)');
    grad.addColorStop(1, 'rgba(0,0,0,0.04)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, W, H);
    return;
  }

  // base dark fill
  ctx.fillStyle = `rgb(${Math.round(r*0.35)},${Math.round(g*0.35)},${Math.round(b*0.35)})`;
  ctx.fillRect(0, 0, W, H);

  // diagonal colour sweep top-left → bottom-right
  const sweep = ctx.createLinearGradient(0, 0, W, H);
  sweep.addColorStop(0,   `rgba(${r},${g},${b},0.55)`);
  sweep.addColorStop(0.4, `rgba(${r},${g},${b},0.20)`);
  sweep.addColorStop(1,   `rgba(${Math.round(r*0.5)},${Math.round(g*0.5)},${Math.round(b*0.5)},0.40)`);
  ctx.fillStyle = sweep;
  ctx.fillRect(0, 0, W, H);

  // soft highlight blob top-right
  const blob1 = ctx.createRadialGradient(W*0.85, H*0.08, 0, W*0.85, H*0.08, W*0.55);
  blob1.addColorStop(0, `rgba(${r},${g},${b},0.35)`);
  blob1.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = blob1;
  ctx.fillRect(0, 0, W, H);

  // soft highlight blob bottom-left
  const blob2 = ctx.createRadialGradient(W*0.1, H*0.9, 0, W*0.1, H*0.9, W*0.5);
  blob2.addColorStop(0, `rgba(${Math.round(r*1.3)},${Math.round(g*1.1)},${Math.round(b*1.5)},0.22)`);
  blob2.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = blob2;
  ctx.fillRect(0, 0, W, H);

  // subtle noise grain texture (drawn as tiny random rects)
  for (let i = 0; i < 18000; i++) {
    const gx = Math.random() * W, gy = Math.random() * H;
    const bright = Math.random() > 0.5 ? 1 : 0;
    ctx.globalAlpha = Math.random() * 0.035;
    ctx.fillStyle = bright ? '#ffffff' : '#000000';
    ctx.fillRect(gx, gy, 1, 1);
  }
  ctx.globalAlpha = 1;

  // edge vignette
  const vig = ctx.createRadialGradient(W/2, H/2, H*0.15, W/2, H/2, H*0.82);
  vig.addColorStop(0, 'rgba(0,0,0,0)');
  vig.addColorStop(1, 'rgba(0,0,0,0.60)');
  ctx.fillStyle = vig;
  ctx.fillRect(0, 0, W, H);
}

// ── BAZA logo: simplified wordmark only (like brandbook "Сокращённый") ─
function makeBazaWordmarkLogo(targetH) {
  // Wide canvas, text only: "BAZA" bold white
  // ~4 chars × ~0.65 ratio = wide. Use 340×100 canvas.
  const VW = 340, VH = 100;

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${VW}" height="${VH}" viewBox="0 0 ${VW} ${VH}">
  <text x="170" y="54"
    font-family="Arial Black, Impact, sans-serif"
    font-weight="900"
    font-size="80"
    fill="white"
    text-anchor="middle"
    dominant-baseline="middle"
    letter-spacing="6">BAZA</text>
</svg>`;

  const scaledH = targetH;
  const scaledW = Math.round(targetH * VW / VH);
  const blob = new Blob([svg], { type: 'image/svg+xml' });
  const url  = URL.createObjectURL(blob);
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload  = () => { URL.revokeObjectURL(url); resolve({ img, w: scaledW, h: scaledH }); };
    img.onerror = reject;
    img.src = url;
  });
}


// ── measure total H ──────────────────────────────────────────
function measureH(ctx, items, sizes, titleText, footerText, PAD_X, PAD_TOP, PAD_BOT, LOGO_H) {
  const { baseSize, priceSize, titleSize, lh, fSize } = sizes;
  const CW = W - PAD_X * 2;
  let y = PAD_TOP + LOGO_H;

  if (titleText) {
    ctx.font = `800 ${titleSize}px ${FONT}`;
    const tLines = wrapText(ctx, titleText, CW);
    y += tLines.length * Math.round(titleSize * 1.3) + Math.round(titleSize * 0.85);
  }

  // pre-pass: find max right-column width (prices + badges), capped at 35%
  const badgeFont = `600 ${Math.round(baseSize * 0.82)}px ${FONT}`;
  const bPadH = 14;
  const maxColCap = Math.round(CW * 0.35);
  ctx.font = `700 ${priceSize}px ${FONT}`;
  let maxPW = 0;
  for (const item of items) {
    if (item.type === 'item') {
      ctx.font = `700 ${priceSize}px ${FONT}`;
      const pw = ctx.measureText(item.price).width;
      if (pw > maxPW) maxPW = pw;
    }
    if (item.type === 'pending') {
      ctx.font = badgeFont;
      const bw = ctx.measureText(item.label).width + bPadH * 2;
      if (bw > maxPW) maxPW = bw;
    }
  }
  maxPW = Math.min(maxPW, maxColCap);
  const priceColX = PAD_X + CW - maxPW;
  const nameMaxW  = priceColX - PAD_X - 32;

  for (const item of items) {
    if (item.type === 'spacer') { y += Math.round(lh * 0.5); continue; }
    if (item.type === 'heading') {
      ctx.font = `600 ${baseSize}px ${FONT}`;
      const hLines = wrapText(ctx, item.text, CW);
      y += hLines.length * Math.round(baseSize * 1.4) + Math.round(lh * 0.5);
      continue;
    }
    if (item.type === 'pending') {
      ctx.font = `400 ${baseSize}px ${FONT}`;
      const nLines = wrapText(ctx, item.name, nameMaxW);
      y += Math.max(lh, nLines.length * Math.round(baseSize * 1.4) + Math.round(baseSize * 0.6));
      continue;
    }
    if (item.type === 'item') {
      ctx.font = `400 ${baseSize}px ${FONT}`;
      const nLines = wrapText(ctx, item.name, nameMaxW);
      y += Math.max(lh, nLines.length * Math.round(baseSize * 1.4) + Math.round(baseSize * 0.6));
    }
  }

  if (footerText) {
    ctx.font = `500 ${fSize}px ${FONT}`;
    const fLines = buildFooterLines(ctx, footerText, fSize, CW - 72);
    const fLH  = Math.round(fSize * 1.65);
    const fPad = Math.round(fSize * 1.0);
    y += Math.round(lh * 0.6) + fLines.length * fLH + fPad * 2;
  }

  return y + PAD_BOT;
}

function selectCat(btn) {
  document.querySelectorAll('.cat-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
}

function getEmoji() {
  const active = document.querySelector('.cat-btn.active');
  return active ? active.dataset.emoji + ' ' : '';
}

// ── main (headless version for server rendering) ───────────────
async function generateHeadless(input) {
  const text       = (input.text || '').trim();
  if (!text) { throw new Error('Empty price text'); }
  const titleText  = (input.title || '').trim();
  const footerText = input.footer || '';
  const accent     = input.accent || '#FF8C00';
  const bgHex       = input.bg || '#141c2e';
  const emoji       = input.emoji || '';
  const priceAdj     = (input.shop === 'ilevel') ? -100 : 0;

  const rawItems  = parseInput(text, priceAdj);
  // prepend emoji to every item/pending name
  const items = rawItems.map(item => {
    if ((item.type === 'item' || item.type === 'pending') && emoji) {
      return { ...item, name: emoji + item.name };
    }
    return item;
  });
  const itemCount = items.filter(i => i.type === 'item').length;

  let baseSize;
  if      (itemCount <= 4)  baseSize = Math.round(W * 0.052);
  else if (itemCount <= 8)  baseSize = Math.round(W * 0.044);
  else if (itemCount <= 14) baseSize = Math.round(W * 0.037);
  else                      baseSize = Math.round(W * 0.031);

  const priceSize = Math.round(baseSize * 1.12);
  const titleSize = Math.round(W * 0.060);
  const fSize     = Math.round(W * 0.029);
  const lh        = Math.round(baseSize * 1.85);
  const sizes     = { baseSize, priceSize, titleSize, lh, fSize };

  const PAD_X   = Math.round(W * 0.08);
  const PAD_TOP = Math.round(W * 0.06);
  const PAD_BOT = Math.round(W * 0.07);
  const CW      = W - PAD_X * 2;

  const LOGO_H    = Math.round(W * 0.115);  // logo block total height

  // dry-run measure
  const off = document.createElement('canvas'); off.width = W; off.height = 10;
  const mctx = off.getContext('2d');
  const H = Math.round(measureH(mctx, items, sizes, titleText, footerText, PAD_X, PAD_TOP, PAD_BOT, LOGO_H));

  const canvas = document.createElement('canvas');
  canvas.width  = W * SCALE;
  canvas.height = H * SCALE;
  const ctx = canvas.getContext('2d');
  ctx.scale(SCALE, SCALE);

  // ── background ────────────────────────────────────────────
  drawBackground(ctx, W, H, bgHex);

  // ── logo (SVG → Image, drawn centered) ───────────────────
  try {
    const logoFn = (input.shop === 'ilevel') ? makeIlevelLogo : makeBazaWordmarkLogo;
  const { img, w: lw, h: lh2 } = await logoFn(LOGO_H * 0.75);
    const lx = W / 2 - lw / 2;
    const ly = PAD_TOP + (LOGO_H - lh2) / 2;
    ctx.drawImage(img, lx, ly, lw, lh2);
  } catch(e) {
    // fallback: plain text
    const lightFallback = isLightBg_(bgHex);
    ctx.font = `900 ${Math.round(LOGO_H*0.55)}px ${FONT}`;
    ctx.fillStyle = lightFallback ? '#111111' : '#ffffff';
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText('BAZA', W/2, PAD_TOP + LOGO_H/2);
  }

  // ── pre-pass: find max right-column width (prices + badges) ─
  const PRICE_FONT   = `700 ${priceSize}px ${FONT}`;
  const BADGE_FONT   = `600 ${Math.round(baseSize * 0.82)}px ${FONT}`;
  const BADGE_PAD_H  = 14;
  const MAX_COL_W    = Math.round(CW * 0.35); // right column never exceeds 35% of content width
  let maxColW = 0;

  for (const item of items) {
    if (item.type === 'item') {
      ctx.font = PRICE_FONT;
      const pw = ctx.measureText(item.price).width;
      if (pw > maxColW) maxColW = pw;
    }
    if (item.type === 'pending') {
      ctx.font = BADGE_FONT;
      const fullBw = ctx.measureText(item.label).width + BADGE_PAD_H * 2;
      const shortBw = ctx.measureText('ожидаем').width + BADGE_PAD_H * 2;
      // use short fallback width for column sizing (label will be replaced if too wide)
      const bw = Math.min(fullBw, shortBw * 1.5);
      if (bw > maxColW) maxColW = bw;
    }
  }
  maxColW = Math.min(maxColW, MAX_COL_W);

  // Fixed left edge of right column — prices and badges start here
  const PRICE_COL_X = PAD_X + CW - maxColW;
  // Name column width
  const NAME_MAX_W  = PRICE_COL_X - PAD_X - 32;

  const light = isLightBg_(bgHex);
  const dimColor   = light ? 'rgba(0,0,0,0.55)' : 'rgba(255,255,255,0.58)';
  const mainColor  = light ? '#111111'          : '#ffffff';
  const sepColor   = light ? 'rgba(0,0,0,0.10)' : 'rgba(255,255,255,0.08)';
  const sepColor2  = light ? 'rgba(0,0,0,0.12)' : 'rgba(255,255,255,0.06)';
  const pendNameC  = light ? 'rgba(0,0,0,0.40)' : 'rgba(255,255,255,0.35)';
  const badgeBg    = light ? 'rgba(0,0,0,0.06)' : 'rgba(255,255,255,0.07)';
  const badgeBrd   = light ? 'rgba(0,0,0,0.25)' : 'rgba(255,255,255,0.15)';
  const badgeTxt   = light ? 'rgba(0,0,0,0.55)' : 'rgba(255,255,255,0.42)';
  const footerBg   = light ? 'rgba(0,0,0,0.05)' : 'rgba(0,0,0,0.38)';
  const footerTxt  = light ? 'rgba(0,0,0,0.62)' : 'rgba(255,255,255,0.62)';
  let y = PAD_TOP + LOGO_H;

  // ── title ─────────────────────────────────────────────────
  if (titleText) {
    ctx.font = `800 ${titleSize}px ${FONT}`;
    ctx.fillStyle = mainColor;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'top';
    const tLines = wrapText(ctx, titleText, CW);
    const tLH = Math.round(titleSize * 1.3);
    for (const tl of tLines) { ctx.fillText(tl, W/2, y); y += tLH; }
    ctx.fillStyle = accent;
    const tw = ctx.measureText(tLines[tLines.length-1]).width;
    ctx.fillRect(W/2 - tw/2, y + 4, tw, 3);
    y += Math.round(titleSize * 0.85);
  }

  // ── items ─────────────────────────────────────────────────
  for (const item of items) {
    if (item.type === 'spacer') { y += Math.round(lh * 0.5); continue; }

    if (item.type === 'heading') {
      ctx.textAlign = 'center'; ctx.textBaseline = 'top';
      ctx.font = `600 ${baseSize}px ${FONT}`;
      ctx.fillStyle = dimColor;
      const hLines = wrapText(ctx, item.text, CW);
      const hLH = Math.round(baseSize * 1.4);
      for (const hl of hLines) { ctx.fillText(hl, W/2, y); y += hLH; }
      y += Math.round(lh * 0.22);
      continue;
    }

    if (item.type === 'pending') {
      ctx.textBaseline = 'middle';
      ctx.font = `400 ${baseSize}px ${FONT}`;
      const nLines = wrapText(ctx, item.name, NAME_MAX_W);
      const nLH = Math.round(baseSize * 1.4);
      const nbH = nLines.length * nLH;
      const rowH = Math.max(lh, nbH + Math.round(baseSize * 0.6));
      const mid = y + rowH / 2;

      ctx.fillStyle = pendNameC;
      ctx.textAlign = 'left';
      let ny = mid - nbH/2 + nLH*0.5;
      for (const nl of nLines) { ctx.fillText(nl, PAD_X, ny); ny += nLH; }

      ctx.font = `600 ${Math.round(baseSize * 0.82)}px ${FONT}`;
      const bpH = 14, bpV = 7;
      const maxBadgeW = PAD_X + CW - PRICE_COL_X;
      // если не влезает — показываем только «ожидаем»
      let labelTxt = item.label;
      if (ctx.measureText(labelTxt).width + bpH * 2 > maxBadgeW) {
        labelTxt = 'ожидаем';
      }
      const lbW = ctx.measureText(labelTxt).width;
      const bW = lbW + bpH*2, bH2 = Math.round(baseSize*0.82) + bpV*2;
      const bX = PRICE_COL_X, bY = mid - bH2/2;
      ctx.fillStyle = badgeBg;
      ctx.strokeStyle = badgeBrd;
      ctx.lineWidth = 1;
      ctx.beginPath();
      if (ctx.roundRect) ctx.roundRect(bX, bY, bW, bH2, 6); else ctx.rect(bX, bY, bW, bH2);
      ctx.fill(); ctx.stroke();
      ctx.fillStyle = badgeTxt;
      ctx.textAlign = 'center';
      ctx.fillText(labelTxt, bX + bW/2, mid);

      y += rowH;
      ctx.strokeStyle = sepColor2; ctx.lineWidth = 1;
      ctx.setLineDash([2,8]);
      ctx.beginPath(); ctx.moveTo(PAD_X, y); ctx.lineTo(PAD_X+CW, y); ctx.stroke();
      ctx.setLineDash([]);
      continue;
    }

    if (item.type === 'item') {
      ctx.textBaseline = 'middle';
      ctx.font = `400 ${baseSize}px ${FONT}`;
      const nLines = wrapText(ctx, item.name, NAME_MAX_W);
      const nLH = Math.round(baseSize * 1.4);
      const nbH = nLines.length * nLH;
      const rowH = Math.max(lh, nbH + Math.round(baseSize * 0.6));
      const mid = y + rowH / 2;

      // name — always left, dim
      ctx.save();
      ctx.fillStyle = dimColor; ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
      ctx.font = `400 ${baseSize}px ${FONT}`;
      let ny = mid - nbH/2 + nLH*0.5;
      for (const nl of nLines) { ctx.fillText(nl, PAD_X, ny); ny += nLH; }
      ctx.restore();

      // price — left-aligned from fixed column
      ctx.save();
      ctx.font = PRICE_FONT;
      ctx.fillStyle = accent;
      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      ctx.fillText(item.price, PRICE_COL_X, mid);
      ctx.restore();

      y += rowH;
      ctx.strokeStyle = sepColor; ctx.lineWidth = 1;
      ctx.setLineDash([2,8]);
      ctx.beginPath(); ctx.moveTo(PAD_X, y); ctx.lineTo(PAD_X+CW, y); ctx.stroke();
      ctx.setLineDash([]);
    }
  }

  // ── footer ────────────────────────────────────────────────
  if (footerText && footerText.trim()) {
    ctx.font = `500 ${fSize}px ${FONT}`;
    const fLines = buildFooterLines(ctx, footerText, fSize, CW - 72);
    const fLH  = Math.round(fSize * 1.65);
    const fPad = Math.round(fSize * 1.0);
    const blkH = fLines.length * fLH + fPad * 2;
    const blkY = y + Math.round(lh * 0.6);

    // block bg
    ctx.fillStyle = footerBg;
    ctx.beginPath();
    if (ctx.roundRect) ctx.roundRect(PAD_X, blkY, CW, blkH, 10);
    else ctx.rect(PAD_X, blkY, CW, blkH);
    ctx.fill();

    // left accent stripe
    ctx.fillStyle = accent;
    ctx.fillRect(PAD_X, blkY, 3, blkH);

    // text
    ctx.fillStyle = footerTxt;
    ctx.font = `500 ${fSize}px ${FONT}`;
    ctx.textAlign = 'center'; ctx.textBaseline = 'top';
    let fy = blkY + fPad;
    for (const fl of fLines) {
      if (fl !== '') ctx.fillText(fl, W/2, fy);
      fy += fLH;
    }
  }

  return canvas;
}


// ── Public API for Puppeteer ────────────────────────────────────
window.renderPriceImage = async function(input) {
  const canvas = await generateHeadless(input);
  let quality = 0.78;
  let dataUrl = canvas.toDataURL('image/jpeg', quality);

  // If still too large (Google Apps Script blob limit ~2MB for insertImage),
  // progressively reduce quality until it fits comfortably under 1.5MB.
  const MAX_BYTES = 1500 * 1024; // 1.5 MB safety margin
  function approxBytes(durl) {
    // base64 → bytes: length * 3/4 (roughly, ignoring padding)
    return Math.floor(durl.length * 0.75);
  }

  while (approxBytes(dataUrl) > MAX_BYTES && quality > 0.35) {
    quality -= 0.12;
    dataUrl = canvas.toDataURL('image/jpeg', quality);
  }

  return {
    dataUrl: dataUrl,
    width: canvas.width,
    height: canvas.height,
    finalQuality: quality,
    approxKB: Math.round(approxBytes(dataUrl) / 1024)
  };
};

window.__RENDERER_READY__ = true;
