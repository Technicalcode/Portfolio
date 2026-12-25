import puppeteer from 'puppeteer-core';
import path from 'path';

const EDGE_PATH = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';
const ARTIFACTS_DIR = 'C:\\Users\\Hp\\.gemini\\antigravity\\brain\\8a8045bf-99b5-4cc0-8ffe-69a4e7808310';

async function scrollThroughPage(page) {
  const height = await page.evaluate(() => document.body.scrollHeight);
  const step = 300;
  for (let y = 0; y <= height + 300; y += step) {
    await page.evaluate((currY) => window.scrollTo(0, currY), y);
    await new Promise((res) => setTimeout(res, 120));
  }
  // Wait after reaching bottom for any spring animations
  await new Promise((res) => setTimeout(res, 500));
}

async function main() {
  console.log('Launching browser via Edge...');
  const browser = await puppeteer.launch({
    executablePath: EDGE_PATH,
    headless: true,
    args: ['--no-sandbox', '--disable-setuid-sandbox']
  });

  const page = await browser.newPage();

  const consoleMessages = [];
  const errors = [];

  page.on('console', msg => {
    const text = msg.text();
    const type = msg.type();
    consoleMessages.push({ type, text });
    if (type === 'error') {
      errors.push(text);
      console.error(`[Browser Console Error]: ${text}`);
    }
  });

  page.on('pageerror', err => {
    errors.push(err.toString());
    console.error(`[Browser Page Error]: ${err.toString()}`);
  });

  console.log('Navigating to http://127.0.0.1:5173/ ...');
  await page.goto('http://127.0.0.1:5173/', { waitUntil: 'networkidle0' });

  // 1. Desktop Viewport
  console.log('Setting Desktop Viewport (1280x850)...');
  await page.setViewport({ width: 1280, height: 850, deviceScaleFactor: 2 });
  await new Promise(res => setTimeout(res, 2000));

  console.log('Capturing Desktop Hero screenshot...');
  await page.screenshot({
    path: path.join(ARTIFACTS_DIR, 'desktop_screenshot.png'),
    fullPage: false
  });

  console.log('Progressively scrolling desktop page...');
  await scrollThroughPage(page);

  console.log('Capturing Desktop Fullpage screenshot...');
  await page.screenshot({
    path: path.join(ARTIFACTS_DIR, 'desktop_fullpage.png'),
    fullPage: true
  });

  // 2. Mobile Viewport (iPhone 13/14: 390x844)
  console.log('Setting Mobile Viewport (390x844)...');
  await page.setViewport({ width: 390, height: 844, isMobile: true, hasTouch: true, deviceScaleFactor: 2 });
  await page.evaluate(() => window.scrollTo(0, 0));
  await new Promise(res => setTimeout(res, 1500));

  console.log('Capturing Mobile Hero screenshot...');
  await page.screenshot({
    path: path.join(ARTIFACTS_DIR, 'mobile_screenshot.png'),
    fullPage: false
  });

  console.log('Progressively scrolling mobile page...');
  await scrollThroughPage(page);

  console.log('Capturing Mobile Fullpage screenshot...');
  await page.screenshot({
    path: path.join(ARTIFACTS_DIR, 'mobile_fullpage.png'),
    fullPage: true
  });

  await browser.close();

  console.log('Verification finished.');
  console.log(`Total errors: ${errors.length}`);
  if (errors.length > 0) {
    console.error('Errors found:', errors);
    process.exit(1);
  } else {
    console.log('SUCCESS: All checks passed with 0 console errors!');
  }
}

main().catch(err => {
  console.error('Script failed:', err);
  process.exit(1);
});
