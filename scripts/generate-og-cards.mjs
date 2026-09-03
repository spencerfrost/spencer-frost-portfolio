/**
 * Generates the Open Graph cards under public/images/og/.
 *
 * Social scrapers will not run JavaScript and will not accept a relative image
 * path, so every card has to exist as a real 1200x630 file at an absolute URL.
 * Rather than hand-cutting one per project, each card is composed here from the
 * project's own cover image and Catppuccin accent, which keeps the cards in
 * step with content/projects/*.json.
 *
 * Run after adding, renaming, or re-covering a project:
 *
 *   pnpm og:generate
 *
 * Fonts: the brand faces (Nunito Black for the wordmark, Inter for everything
 * else) are fetched once into .cache/og-fonts and exposed to librsvg through a
 * scoped fontconfig file. Without this the SVG text silently falls back to a
 * system serif, which is the failure this indirection exists to prevent.
 */
import sharp from 'sharp'
import { spawnSync } from 'node:child_process'
import {
  existsSync,
  mkdirSync,
  readFileSync,
  readdirSync,
  writeFileSync,
} from 'node:fs'
import { fileURLToPath } from 'node:url'
import { dirname, resolve } from 'node:path'

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const FONT_DIR = resolve(ROOT, '.cache/og-fonts')
const FONT_CONF = resolve(FONT_DIR, 'fonts.conf')
const OUT_DIR = resolve(ROOT, 'public/images/og')

const W = 1200
const H = 630

/** Catppuccin Mocha — the cards are always dark, whatever flavour the visitor picked. */
const MOCHA = {
  base: '#1e1e2e',
  mantle: '#181825',
  crust: '#11111b',
  text: '#cdd6f4',
  subtext: '#a6adc8',
  overlay: '#bac2de',
  bright: '#eff1f5',
  rosewater: '#f5e0dc',
  flamingo: '#f2cdcd',
  pink: '#f5c2e7',
  mauve: '#cba6f7',
  red: '#f38ba8',
  maroon: '#eba0ac',
  peach: '#fab387',
  yellow: '#f9e2af',
  green: '#a6e3a1',
  teal: '#94e2d5',
  sky: '#89dceb',
  sapphire: '#74c7ec',
  blue: '#89b4fa',
  lavender: '#b4befe',
}

const GOOGLE_FONTS = [
  ['Inter:wght@400;700', 'Inter'],
  ['Nunito:wght@900', 'Nunito'],
]

const esc = value =>
  String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')

function ensureFonts() {
  mkdirSync(FONT_DIR, { recursive: true })
  const haveFonts = readdirSync(FONT_DIR).some(f => f.endsWith('.ttf'))

  if (!haveFonts) {
    // Google serves TrueType rather than woff2 to a plain UA string, and
    // librsvg cannot read woff2 — asking for ttf directly avoids needing a
    // decompressor in the toolchain.
    const UA = 'Mozilla/5.0'
    for (const [query, label] of GOOGLE_FONTS) {
      const css =
        spawnSync(
          'curl',
          [
            '-sS',
            '--max-time',
            '20',
            '-A',
            UA,
            `https://fonts.googleapis.com/css2?family=${query}`,
          ],
          { encoding: 'utf8' }
        ).stdout || ''
      const urls = css.match(/https:\/\/fonts\.gstatic\.com\/[^)]+\.ttf/g) || []
      if (!urls.length)
        throw new Error(`Could not resolve a TTF for ${label}. Are you online?`)
      urls.forEach((url, i) => {
        spawnSync('curl', [
          '-sS',
          '--max-time',
          '20',
          '-A',
          UA,
          url,
          '-o',
          resolve(FONT_DIR, `${label}-${i + 1}.ttf`),
        ])
      })
    }
  }

  writeFileSync(
    FONT_CONF,
    `<?xml version="1.0"?>
<!DOCTYPE fontconfig SYSTEM "fonts.dtd">
<fontconfig>
  <dir>${FONT_DIR}</dir>
  <dir>/usr/share/fonts</dir>
  <cachedir>${resolve(FONT_DIR, 'cache')}</cachedir>
</fontconfig>
`
  )
}

/** The site-wide card: what a bare spencerfrost.ca link unfurls to. */
async function buildDefaultCard() {
  const size = 300
  const avatar = await sharp(resolve(ROOT, 'public/images/spencer/kawaii.png'))
    .resize(size, size, { fit: 'cover' })
    .composite([
      {
        input: Buffer.from(
          `<svg width="${size}" height="${size}"><circle cx="${size / 2}" cy="${size / 2}" r="${size / 2}" fill="#fff"/></svg>`
        ),
        blend: 'dest-in',
      },
    ])
    .png()
    .toBuffer()

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}">
  <defs>
    <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="${MOCHA.base}"/>
      <stop offset="100%" stop-color="${MOCHA.mantle}"/>
    </linearGradient>
    <linearGradient id="bar" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="${MOCHA.rosewater}"/>
      <stop offset="50%" stop-color="${MOCHA.mauve}"/>
      <stop offset="100%" stop-color="${MOCHA.blue}"/>
    </linearGradient>
  </defs>
  <rect width="${W}" height="${H}" fill="url(#g)"/>
  <rect x="0" y="0" width="14" height="${H}" fill="url(#bar)"/>
  <circle cx="1010" cy="315" r="186" fill="none" stroke="${MOCHA.mauve}" stroke-opacity="0.35" stroke-width="3"/>
  <g font-family="Inter">
    <text x="86" y="252" font-size="92" font-weight="900" font-family="Nunito" fill="${MOCHA.rosewater}">Spencer<tspan fill="${MOCHA.mauve}">Frost</tspan></text>
    <text x="90" y="322" font-size="38" fill="${MOCHA.text}">Mindful Modern Development</text>
    <text x="90" y="404" font-size="26" fill="${MOCHA.subtext}">Front-end developer · Nuxt · Vue · TypeScript</text>
    <text x="90" y="530" font-size="24" font-weight="bold" fill="${MOCHA.green}">spencerfrost.ca</text>
  </g>
</svg>`

  await sharp(Buffer.from(svg))
    .composite([{ input: avatar, left: 1010 - size / 2, top: 315 - size / 2 }])
    .png({ compressionLevel: 9 })
    .toFile(resolve(OUT_DIR, 'default.png'))

  console.log('  default.png')
}

async function buildProjectCards() {
  mkdirSync(resolve(OUT_DIR, 'projects'), { recursive: true })

  const files = readdirSync(resolve(ROOT, 'content/projects')).filter(
    f => f.endsWith('.json') && !f.startsWith('_')
  )

  for (const file of files) {
    const project = JSON.parse(
      readFileSync(resolve(ROOT, 'content/projects', file), 'utf8')
    )
    const accent = MOCHA[project.accent] || MOCHA.mauve
    const cover = resolve(
      ROOT,
      'public',
      project.coverImage.replace(/^\/+/, '')
    )

    if (!existsSync(cover)) {
      console.warn(
        `  ! ${project.slug}: cover image missing (${project.coverImage}) — skipped`
      )
      continue
    }

    const fitted = await sharp(cover)
      .resize(W, H, { fit: 'cover', position: 'top' })
      .toBuffer()

    // A fixed dim factor is not enough: a light-UI screenshot stays bright
    // enough to swallow the wordmark. Exposure is driven by the image's own
    // mean luminance so every card lands in the same readable range.
    const [r, g, b] = (await sharp(fitted).stats()).channels
    const mean = 0.2126 * r.mean + 0.7152 * g.mean + 0.0722 * b.mean
    const brightness = Math.max(0.22, Math.min(0.85, 58 / Math.max(mean, 1)))

    const base = await sharp(fitted)
      .modulate({ brightness, saturation: 0.8 })
      .blur(1.5)
      .toBuffer()

    const overlay = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}">
  <defs>
    <linearGradient id="scrim" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="${MOCHA.crust}" stop-opacity="0.62"/>
      <stop offset="22%" stop-color="${MOCHA.crust}" stop-opacity="0.42"/>
      <stop offset="55%" stop-color="${MOCHA.crust}" stop-opacity="0.80"/>
      <stop offset="100%" stop-color="${MOCHA.crust}" stop-opacity="0.97"/>
    </linearGradient>
  </defs>
  <rect width="${W}" height="${H}" fill="url(#scrim)"/>
  <rect x="0" y="0" width="14" height="${H}" fill="${accent}"/>
  <g font-family="Inter">
    <text x="86" y="404" font-size="24" font-weight="bold" fill="${accent}" letter-spacing="3">${esc((project.kind || 'Project').toUpperCase())}</text>
    <text x="82" y="492" font-size="72" font-weight="900" font-family="Nunito" fill="${MOCHA.bright}">${esc(project.title)}</text>
    <text x="86" y="546" font-size="26" fill="${MOCHA.overlay}">${esc((project.tech || []).slice(0, 4).join('  ·  '))}</text>
  </g>
  <g font-family="Nunito" font-weight="900">
    <text x="86" y="92" font-size="34" fill="${MOCHA.rosewater}">Spencer<tspan fill="${MOCHA.mauve}">Frost</tspan></text>
  </g>
</svg>`

    await sharp(base)
      .composite([{ input: Buffer.from(overlay) }])
      .jpeg({ quality: 86, mozjpeg: true })
      .toFile(resolve(OUT_DIR, 'projects', `${project.slug}.jpg`))

    console.log(`  projects/${project.slug}.jpg`)
  }
}

// fontconfig reads its config when the library first initialises, which happens
// inside sharp — so the env var has to be set before this process loads it.
// Re-exec once with the scoped config rather than hope for ordering.
if (!process.env.OG_FONTCONFIG_READY) {
  ensureFonts()
  const result = spawnSync(process.execPath, [fileURLToPath(import.meta.url)], {
    stdio: 'inherit',
    env: {
      ...process.env,
      FONTCONFIG_FILE: FONT_CONF,
      OG_FONTCONFIG_READY: '1',
    },
  })
  process.exit(result.status ?? 1)
}

mkdirSync(OUT_DIR, { recursive: true })
console.log('Generating Open Graph cards…')
await buildDefaultCard()
await buildProjectCards()
console.log('Done.')
