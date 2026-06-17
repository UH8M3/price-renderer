/**
 * Price Image Renderer Server
 * --------------------------------------------------------------
 * Receives a price-list text payload (from Google Apps Script),
 * renders it via the existing canvas-based HTML generator inside
 * a headless Chrome page, and returns the resulting image as a
 * base64 JPEG (or directly uploads it to Google Drive if configured).
 *
 * Endpoint: POST /render
 * Body: {
 *   shop:   "baza" | "ilevel",
 *   text:   "Name - price\nName - price\n...",
 *   title:  "iPhone 17 Pro Max",      // optional
 *   footer: "Гарантия ...",            // optional
 *   accent: "#FF8C00",                 // optional
 *   bg:     "#141c2e",                 // optional
 *   emoji:  "📱 "                       // optional
 * }
 *
 * Response: { success: true, image: "data:image/jpeg;base64,...", width, height }
 */

const express = require('express');
const puppeteer = require('puppeteer');
const path = require('path');

const app = express();
app.use(express.json({ limit: '2mb' }));

const PORT = process.env.PORT || 3000;
const API_KEY = process.env.API_KEY || 'change-me-please'; // simple shared secret

let browser = null;
let page = null;
let pageReady = false;

// ── Launch a persistent headless Chrome + page, reused across requests ──
async function initBrowser() {
  if (browser) return;
  console.log('Launching headless Chrome...');
  browser = await puppeteer.launch({
    headless: 'new',
    args: [
      '--no-sandbox',
      '--disable-setuid-sandbox',
      '--disable-dev-shm-usage',
      '--disable-gpu'
    ]
  });
  page = await browser.newPage();
  await page.setViewport({ width: 1200, height: 1600 });

  const filePath = 'file://' + path.join(__dirname, 'headless.html');
  await page.goto(filePath, { waitUntil: 'networkidle0' });

  // Wait until our render engine signals readiness
  await page.waitForFunction('window.__RENDERER_READY__ === true', { timeout: 15000 });
  pageReady = true;
  console.log('Headless Chrome ready.');
}

// ── Health check ──────────────────────────────────────────────
app.get('/', (req, res) => {
  res.json({ status: 'ok', ready: pageReady });
});

// ── Main render endpoint ─────────────────────────────────────
app.post('/render', async (req, res) => {
  try {
    // Simple auth check
    const key = req.headers['x-api-key'] || req.query.key;
    if (key !== API_KEY) {
      return res.status(401).json({ success: false, error: 'Unauthorized' });
    }

    if (!pageReady) {
      await initBrowser();
    }

    const input = {
      shop:   req.body.shop   || 'baza',
      text:   req.body.text   || '',
      title:  req.body.title  || '',
      footer: req.body.footer || '',
      accent: req.body.accent || (req.body.shop === 'ilevel' ? '#E8005A' : '#FF8C00'),
      bg:     req.body.bg     || (req.body.shop === 'ilevel' ? '#ffffff' : '#141c2e'),
      emoji:  req.body.emoji  || ''
    };

    if (!input.text.trim()) {
      return res.status(400).json({ success: false, error: 'Empty price text' });
    }

    // Run the render function inside the page context
    const result = await page.evaluate(async (inputData) => {
      return await window.renderPriceImage(inputData);
    }, input);

    res.json({
      success: true,
      image: result.dataUrl,
      width: result.width,
      height: result.height
    });

  } catch (err) {
    console.error('Render error:', err);
    res.status(500).json({ success: false, error: err.message });
  }
});

// ── Batch render endpoint (multiple groups in one request) ────
app.post('/render-batch', async (req, res) => {
  try {
    const key = req.headers['x-api-key'] || req.query.key;
    if (key !== API_KEY) {
      return res.status(401).json({ success: false, error: 'Unauthorized' });
    }

    if (!pageReady) {
      await initBrowser();
    }

    const groups = req.body.groups || [];
    if (!Array.isArray(groups) || groups.length === 0) {
      return res.status(400).json({ success: false, error: 'No groups provided' });
    }

    const results = [];
    for (const group of groups) {
      const input = {
        shop:   group.shop   || req.body.shop   || 'baza',
        text:   group.text   || '',
        title:  group.title  || '',
        footer: group.footer || req.body.footer || '',
        accent: group.accent || (group.shop === 'ilevel' ? '#E8005A' : '#FF8C00'),
        bg:     group.bg     || (group.shop === 'ilevel' ? '#ffffff' : '#141c2e'),
        emoji:  group.emoji  || ''
      };

      if (!input.text.trim()) {
        results.push({ title: input.title, success: false, error: 'Empty text' });
        continue;
      }

      try {
        const result = await page.evaluate(async (inputData) => {
          return await window.renderPriceImage(inputData);
        }, input);

        results.push({
          title: input.title,
          success: true,
          image: result.dataUrl,
          width: result.width,
          height: result.height
        });
      } catch (e) {
        results.push({ title: input.title, success: false, error: e.message });
      }
    }

    res.json({ success: true, results });

  } catch (err) {
    console.error('Batch render error:', err);
    res.status(500).json({ success: false, error: err.message });
  }
});

// ── Graceful shutdown ───────────────────────────────────────────
process.on('SIGINT', async () => {
  if (browser) await browser.close();
  process.exit(0);
});
process.on('SIGTERM', async () => {
  if (browser) await browser.close();
  process.exit(0);
});

// ── Start ────────────────────────────────────────────────────
app.listen(PORT, async () => {
  console.log(`Price Image Renderer listening on port ${PORT}`);
  try {
    await initBrowser();
  } catch (e) {
    console.error('Failed to launch browser on startup:', e.message);
    console.error('Will retry on first request.');
  }
});
