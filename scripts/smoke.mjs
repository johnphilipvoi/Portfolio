import assert from 'node:assert/strict';
import { chromium } from 'playwright';
import { preview } from 'vite';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));
const server = await preview({ root, preview: { host: '127.0.0.1', port: 0, open: false } });
let browser;
try {
  browser = await chromium.launch();
  const origin = `http://127.0.0.1:${server.httpServer.address().port}`;
  const context = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const page = await context.newPage();
  const errors = [];
  context.on('page', (tab) => tab.on('pageerror', (error) => errors.push(error.message)));
  page.on('pageerror', (error) => errors.push(error.message));
  const settled = () => page.waitForFunction(() => !document.documentElement.matches('.theme-transitioning, .theme-fading'));
  const dark = () => page.evaluate(() => document.documentElement.classList.contains('dark'));
  const noOverflow = async () => assert.equal(await page.evaluate(() => document.documentElement.scrollWidth > innerWidth), false);

  await page.goto(origin);
  await page.getByRole('heading', { level: 1 }).waitFor();

  // Content below the fold starts faded out and fades in on scroll.
  const projectsReveal = page.locator('#projects [data-reveal]').first();
  assert.equal(await projectsReveal.evaluate((node) => getComputedStyle(node).opacity), '0');
  await page.evaluate(() => document.getElementById('projects').scrollIntoView());
  await page.waitForFunction(() => getComputedStyle(document.querySelector('#projects [data-reveal]')).opacity === '1');
  await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }));

  await page.getByRole('button', { name: 'Switch to dark mode' }).click();
  await page.waitForFunction(() => document.getAnimations().some((animation) =>
    animation.effect?.pseudoElement === '::view-transition-group(theme-reveal)' && animation.currentTime > 100));
  const reveal = await page.evaluate(() => {
    const animation = document.getAnimations().find((item) => item.effect?.pseudoElement === '::view-transition-group(theme-reveal)');
    const rect = document.querySelector('.theme-toggle').getBoundingClientRect();
    const style = getComputedStyle(document.documentElement);
    return {
      centered: Math.abs(parseFloat(style.getPropertyValue('--theme-reveal-x')) - rect.left - rect.width / 2) < 2
        && Math.abs(parseFloat(style.getPropertyValue('--theme-reveal-y')) - rect.top - rect.height / 2) < 2,
      easing: animation.effect.getTiming().easing,
      duration: animation.effect.getTiming().duration,
      transformOnly: animation.effect.getKeyframes().every((frame) => frame.transform && !frame.clipPath),
      counterScale: document.getAnimations().some((item) => item.effect?.pseudoElement === '::view-transition-image-pair(theme-reveal)'),
    };
  });
  assert.deepEqual(reveal, { centered: true, easing: 'linear', duration: 900, transformOnly: true, counterScale: true });
  await settled();
  assert.equal(await dark(), true);
  await page.reload();
  assert.equal(await dark(), true);
  // Interrupt a native transition twice; the latest preference must win without errors.
  await page.evaluate(() => {
    const toggle = document.querySelector('.theme-toggle');
    toggle.click();
    toggle.click();
  });
  await settled();
  assert.equal(await dark(), true);
  await page.evaluate(() => { document.startViewTransition = undefined; });
  await page.getByRole('button', { name: 'Switch to light mode' }).click();
  await page.waitForFunction(() => document.body.getAnimations().some((animation) => animation.currentTime > 100));
  assert.equal(await page.evaluate(() => getComputedStyle(document.body).transitionDuration), '0.4s');
  await settled();
  assert.equal(await dark(), false);
  await page.evaluate(() => { document.startViewTransition = () => { throw new Error('Simulated unsupported transition'); }; });
  await page.getByRole('button', { name: 'Switch to dark mode' }).click();
  await settled();
  assert.equal(await dark(), true);
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.getByRole('button', { name: 'Switch to light mode' }).click();
  await page.waitForFunction(() => document.body.getAnimations().some((animation) => animation.currentTime > 100));
  assert.equal(await page.evaluate(() => getComputedStyle(document.body).transitionDuration), '0.4s');
  await settled();
  await page.getByRole('button', { name: 'Switch to dark mode' }).click();
  await settled();

  // Reload restores the native API; the requested theme effect also works with
  // the device's Reduced Motion preference, independently of Framer Motion.
  await page.reload();
  await page.getByRole('button', { name: 'Switch to light mode' }).click();
  await page.waitForFunction(() => document.getAnimations().some((animation) =>
    animation.effect?.pseudoElement === '::view-transition-group(theme-reveal)'));
  await settled();
  assert.equal(await dark(), false);
  assert.equal(await page.evaluate(() => document.documentElement.style.viewTransitionName), '');
  await page.getByRole('button', { name: 'Switch to dark mode' }).click();
  await settled();

  // Cables are revealed on scroll, and picking a project traces only its own.
  await page.locator('.patch-panel').scrollIntoViewIfNeeded();
  await page.waitForFunction(() => /^inset\(0(%|px)?( 0(%|px)?)*\)$/.test(getComputedStyle(document.querySelector('.patch-panel > svg')).clipPath));
  assert.equal(await page.locator('.patch-cable').count(), 8);
  await page.locator('#skills').getByRole('button', { name: 'Fishly Poppers POS' }).click();
  assert.equal(await page.locator('.patch-cable[data-traced="true"]').count(), 2);

  assert.equal(await page.locator('.project-card').count(), 3);
  const project = page.getByRole('button', { name: 'View Fishly Poppers POS project details' });
  await project.click();
  await page.getByRole('dialog').waitFor();
  assert.equal(await page.evaluate(() => document.getElementById('root').inert), true);
  await page.keyboard.press('Shift+Tab');
  assert.equal(await page.getByRole('dialog').getByRole('link', { name: 'View live app' }).evaluate((node) => node === document.activeElement), true);
  await page.keyboard.press('Tab');
  assert.equal(await page.getByRole('button', { name: 'Close project details' }).evaluate((node) => node === document.activeElement), true);
  await page.keyboard.press('Escape');
  await page.getByRole('dialog').waitFor({ state: 'detached' });
  assert.equal(await project.evaluate((node) => node === document.activeElement), true);
  assert.equal(await page.evaluate(() => document.getElementById('root').inert), false);

  await page.getByRole('button', { name: 'View résumé', exact: true }).first().click();
  await page.getByRole('dialog').waitFor();
  assert.equal(await page.locator('object[type="application/pdf"]').count(), 0);
  assert.equal(await page.locator('.resume-sheet--modal h1').textContent(), 'John Philip Voi G. Dalangin');
  assert.equal(await page.locator('.resume-sheet--modal .resume-photo').count(), 1);
  await page.keyboard.press('Shift+Tab');
  assert.equal(await page.locator('.resume-sheet--modal a').last().evaluate((node) => node === document.activeElement), true);
  await page.keyboard.press('Tab');
  assert.equal(await page.getByRole('button', { name: 'Back', exact: true }).evaluate((node) => node === document.activeElement), true);
  await page.getByRole('button', { name: 'Back', exact: true }).click();
  await page.getByRole('dialog').waitFor({ state: 'detached' });
  const pdf = await page.request.get(`${origin}/resume.pdf`);
  assert.equal(pdf.ok(), true);
  assert.equal((await pdf.body()).subarray(0, 4).toString(), '%PDF');

  await page.getByRole('button', { name: 'Send message' }).click();
  assert.equal(await page.locator('[aria-invalid="true"]').count(), 4);
  assert.equal(await page.locator('#name').evaluate((node) => node === document.activeElement), true);
  for (const width of [320, 390, 768, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    await noOverflow();
  }
  await page.setViewportSize({ width: 390, height: 844 });
  await page.getByRole('button', { name: 'Open navigation' }).click();
  await page.locator('#mobile-menu').getByRole('link', { name: 'Skills' }).click();
  await page.locator('#mobile-menu').waitFor({ state: 'detached' });
  await page.getByRole('button', { name: 'View résumé', exact: true }).first().click();
  await page.getByRole('dialog').waitFor();
  await noOverflow();
  await page.keyboard.press('Escape');
  await page.getByRole('dialog').waitFor({ state: 'detached' });
  await page.goto(`${origin}/resume.html`);
  await page.locator('.resume-sheet h1').waitFor();
  await noOverflow();

  for (const kind of ['taskflow', 'helpdesk', 'notes']) {
    await page.goto(`${origin}/demo.html?project=${kind}`);
    const text = `Regression check ${kind}`;
    await page.locator('#new-item').fill(text);
    await page.locator('button[type="submit"]').click();
    await page.reload();
    await page.getByText(text, { exact: true }).waitFor();
    if (kind === 'notes') {
      await page.getByRole('searchbox').fill(text);
      assert.equal(await page.locator('.note').count(), 1);
      await page.getByRole('button', { name: 'Delete note' }).click();
      assert.equal(await page.locator('.note').count(), 0);
    } else {
      await page.getByRole('button', { name: `Complete: ${text}`, exact: true }).click();
      await page.getByRole('button', { name: kind === 'helpdesk' ? 'Resolved' : 'Completed', exact: true }).click();
      await page.getByRole('button', { name: `Reopen: ${text}`, exact: true }).waitFor();
    }
    await noOverflow();
  }
  await page.goto(`${origin}/demo.html?project=minimal`);
  await page.getByRole('button', { name: 'Add to bag +' }).first().click();
  await page.reload();
  await page.getByRole('heading', { name: 'Your bag (1)' }).waitFor();
  await page.getByRole('button', { name: 'Add one The everyday mug' }).click();
  await page.getByRole('heading', { name: 'Your bag (2)' }).waitFor();
  await noOverflow();
  assert.deepEqual(errors, []);
  console.log('Passed: theme reveal/fallback/persistence, modal focus traps, project panels, résumé, contact validation, responsive layouts, and four demos.');
} finally {
  await browser?.close();
  await new Promise((resolve, reject) => server.httpServer.close((error) => error ? reject(error) : resolve()));
}
