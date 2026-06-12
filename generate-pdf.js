const puppeteer = require('puppeteer-core');
const path = require('path');

(async () => {
  const browser = await puppeteer.launch({
    executablePath: '/usr/local/bin/google-chrome',
    headless: true,
    args: ['--no-sandbox', '--disable-setuid-sandbox', '--disable-dev-shm-usage'],
  });

  const page = await browser.newPage();
  await page.goto(`file://${path.resolve(__dirname, 'resume.html')}`, {
    waitUntil: 'networkidle0',
  });

  await page.pdf({
    path: path.resolve(__dirname, 'Jan_Lawrence_Salazar_Resume.pdf'),
    format: 'Letter',
    printBackground: true,
    preferCSSPageSize: true,
    margin: { top: '0.28in', right: '0.38in', bottom: '0.05in', left: '0.38in' },
  });

  await browser.close();
  console.log('PDF generated successfully');
})();
