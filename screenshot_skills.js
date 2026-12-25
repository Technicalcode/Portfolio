import puppeteer from 'puppeteer-core';

const browser = await puppeteer.launch({
  executablePath: 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
  headless: true,
  args: ['--no-sandbox', '--disable-setuid-sandbox', '--window-size=1920,1080'],
});
const page = await browser.newPage();
await page.setViewport({ width: 1920, height: 1080 });
await page.goto('http://localhost:5174/#skills', { waitUntil: 'networkidle2', timeout: 30000 });
await page.evaluate(() => {
  const el = document.getElementById('skills');
  if (el) el.scrollIntoView({ behavior: 'instant', block: 'start' });
});
await new Promise(r => setTimeout(r, 1500));
await page.screenshot({ path: 'C:\\Users\\Hp\\.gemini\\antigravity\\brain\\6f8515a9-6194-4282-82d3-0af1927f8499\\skills_new.png', fullPage: false });
console.log('Screenshot saved!');
await browser.close();
