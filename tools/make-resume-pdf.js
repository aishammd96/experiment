/* Makes assets/Aisha-Momand-Resume.pdf from resume.html. Run it again whenever the resume changes:
     npx -y serve -l 8124 .        (in another window)
     node tools/make-resume-pdf.js
   Needs Playwright. The print layout is the <doc-page> part of resume.html. */
const { chromium } = require("playwright");
(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  await page.goto("http://localhost:8124/resume.html", { waitUntil: "networkidle" });
  await page.evaluate(() => { document.title = "Aisha Momand Resume"; return document.fonts.ready; });
  /* wide letter spacing makes job application software read "S U M M A R Y", so the file uses less */
  await page.addStyleTag({ content: "doc-page .section-title{letter-spacing:.03em !important}" });
  await page.pdf({ path: "assets/Aisha-Momand-Resume.pdf", format: "Letter", preferCSSPageSize: true, printBackground: true, tagged: true });
  await browser.close();
})();
