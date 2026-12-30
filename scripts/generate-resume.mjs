import { chromium } from 'playwright';
import { createServer } from 'vite';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const server = await createServer({ root, server: { host: '127.0.0.1', port: 0 } });
let browser;
try {
  await server.listen();
  browser = await chromium.launch({ headless: true });
  const page = await browser.newPage();
  const address = server.httpServer.address();
  await page.goto(`http://127.0.0.1:${address.port}/resume.html`, { waitUntil: 'networkidle' });
  await page.locator('.resume-sheet h1').waitFor();
  await page.evaluate(() => document.fonts.ready);
  await page.pdf({
    path: path.join(root, 'public', 'resume.pdf'),
    format: 'A4',
    preferCSSPageSize: true,
    printBackground: true,
    tagged: true,
    outline: true,
  });
  console.log('Created public/resume.pdf from src/data/data.js');
} finally {
  await browser?.close();
  await server.close();
}
