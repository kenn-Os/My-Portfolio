const puppeteer = require('puppeteer');
const path = require('path');

(async () => {
  console.log('Launching browser...');
  const browser = await puppeteer.launch({ headless: 'new' });
  const page = await browser.newPage();

  console.log('Navigating to resume page...');
  await page.goto('http://localhost:3002/resume', { waitUntil: 'networkidle0', timeout: 30000 });

  // Hide the print bar
  await page.evaluate(() => {
    const noPrint = document.querySelectorAll('.no-print');
    noPrint.forEach(el => el.style.display = 'none');
  });

  // Wait a moment for styles to apply
  await new Promise(r => setTimeout(r, 1000));

  const outputPath = path.join(__dirname, 'public', 'resume.pdf');
  console.log(`Generating PDF at: ${outputPath}`);

  await page.pdf({
    path: outputPath,
    format: 'Letter',
    printBackground: true,
    margin: {
      top: '0.4in',
      right: '0.5in',
      bottom: '0.4in',
      left: '0.5in',
    },
  });

  console.log('✓ Resume PDF generated successfully!');
  await browser.close();
})();
