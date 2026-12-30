import { chromium } from 'playwright';
import { preview } from 'vite';
import { fileURLToPath } from 'node:url';

// Diagnostic measurements, not FPS assertions: results depend on the machine/GPU.
const server = await preview({
  root: fileURLToPath(new URL('../', import.meta.url)),
  preview: { host: '127.0.0.1', port: 0, open: false },
});
let browser;
try {
  browser = await chromium.launch();
  for (const viewport of [{ width: 1440, height: 900 }, { width: 390, height: 844 }]) {
    const page = await browser.newPage({ viewport });
    await page.addInitScript(() => sessionStorage.setItem('portfolio-loaded', 'true'));
    await page.goto(`http://127.0.0.1:${server.httpServer.address().port}`);
    await page.evaluate(() => document.fonts.ready);
    await page.waitForFunction(() => getComputedStyle(document.querySelector('h1').parentElement).opacity === '1');
    const client = await page.context().newCDPSession(page);
    await client.send('Performance.enable');
    await client.send('Emulation.setCPUThrottlingRate', { rate: 4 });
    for (const theme of ['dark', 'light']) {
      const before = (await client.send('Performance.getMetrics')).metrics;
      await page.evaluate(() => {
        window.themeProfile = { frames: [], start: performance.now(), last: null, recording: true };
        const sample = (now) => {
          const data = window.themeProfile;
          if (!data.recording) return;
          if (data.last !== null) data.frames.push(now - data.last);
          data.last = now;
          requestAnimationFrame(sample);
        };
        requestAnimationFrame(sample);
        document.querySelector('.theme-toggle').click();
      });
      await page.waitForFunction(() => !document.documentElement.matches('.theme-transitioning, .theme-fading'));
      const frames = await page.evaluate(() => {
        const data = window.themeProfile;
        data.recording = false;
        const sorted = [...data.frames].sort((a, b) => a - b);
        return {
          elapsedMs: Math.round(performance.now() - data.start),
          frameCount: sorted.length,
          p95FrameMs: Math.round(sorted[Math.floor(sorted.length * 0.95)] || 0),
          maxFrameMs: Math.round(sorted.at(-1) || 0),
          framesOver33ms: sorted.filter((time) => time > 33.4).length,
        };
      });
      const after = (await client.send('Performance.getMetrics')).metrics;
      const costs = Object.fromEntries(['TaskDuration', 'ScriptDuration', 'LayoutDuration', 'RecalcStyleDuration'].map((name) =>
        [name, Math.round(1000 * (after.find((item) => item.name === name).value - before.find((item) => item.name === name).value))]));
      console.log(JSON.stringify({ viewport, theme, cpuSlowdown: 4, ...frames, mainThreadMs: costs }));
    }
    await page.close();
  }
} finally {
  await browser?.close();
  await new Promise((resolve) => server.httpServer.close(resolve));
}
