/**
 * Renders resume/resume.html to public/resume.pdf.
 *
 * The source HTML is deliberately plain (single column, real text, no layout
 * tables) so applicant tracking systems can parse it. Printing it through a
 * real browser preserves that: the PDF carries selectable text rather than an
 * image of a page, which is the whole point.
 *
 * Run manually after editing the resume, and commit the output:
 *
 *   pnpm resume:pdf
 *
 * This mirrors `pnpm og:generate` — it never runs in CI or on deploy. Playwright
 * is a devDependency and its browser-download postinstall is not in
 * pnpm-workspace.yaml's `onlyBuiltDependencies`, so the server never fetches a
 * browser even when it installs dependencies to build.
 */
import { chromium } from 'playwright'
import { existsSync } from 'node:fs'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { dirname, resolve } from 'node:path'

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const SOURCE = resolve(ROOT, 'resume/resume.html')
const OUT = resolve(ROOT, 'public/resume.pdf')

if (!existsSync(SOURCE)) {
  console.error(`No resume source at ${SOURCE}`)
  process.exit(1)
}

const browser = await chromium.launch()

try {
  const page = await browser.newPage()
  // `file://` rather than setContent so any relative asset in the resume
  // resolves the same way it does when opened in a browser.
  await page.goto(pathToFileURL(SOURCE).href, { waitUntil: 'networkidle' })
  await page.pdf({
    path: OUT,
    format: 'Letter',
    printBackground: true,
    // The source sets its own 0.5in page padding; a second margin here would
    // stack on top of it.
    margin: { top: '0', right: '0', bottom: '0', left: '0' },
  })
  console.log(`Wrote ${OUT}`)
} finally {
  await browser.close()
}
