const puppeteer = require('puppeteer');

(async () => {
  const browser = await puppeteer.launch();
  const page = await browser.newPage();
  
  page.on('console', msg => console.log('BROWSER LOG:', msg.text()));
  page.on('pageerror', err => console.log('BROWSER ERROR:', err.message));
  
  await page.goto('http://localhost:5173/', { waitUntil: 'networkidle0' });
  console.log('Home loaded. URL:', page.url());
  
  // click the shop link
  await page.click('a[href="/shop"]');
  await new Promise(r => setTimeout(r, 1000));
  
  console.log('After click URL:', page.url());
  const content = await page.content();
  console.log('Is shop loaded?', content.includes('Filters'));
  
  await browser.close();
})();
