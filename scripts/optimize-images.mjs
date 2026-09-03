/**
 * Re-encodes the PNGs under public/images/ with palette quantisation.
 *
 * These are UI screenshots and flat illustrations — image classes where a
 * 256-colour palette is visually indistinguishable from truecolour but roughly
 * a third of the bytes. A plain lossless re-encode was measured first and came
 * out *larger* than the originals, so quantisation is the only real lever here.
 *
 * Nothing is trusted blindly: every candidate is compared against its original
 * pixel-for-pixel, and a file is only replaced when the difference stays under
 * the perceptual threshold below AND the result is actually smaller. Anything
 * with real photographic gradients trips the threshold and is left alone.
 *
 * Only git-tracked, unmodified files are touched, so `git checkout` is always
 * a complete undo.
 *
 *   pnpm images:optimize          # report only
 *   pnpm images:optimize --write  # apply
 */
import sharp from 'sharp'
import { execFileSync } from 'node:child_process'
import { readdirSync, statSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'

const WRITE = process.argv.includes('--write')
const ROOT = 'public/images'
const MEAN_DIFF_LIMIT = 1.5 // average channel delta, out of 255
const OUTLIER_DELTA = 32 // a channel delta a viewer could actually notice
const OUTLIER_SHARE_LIMIT = 0.001 // at most 0.1% of samples may exceed it

const walk = dir =>
  readdirSync(dir, { withFileTypes: true }).flatMap(e =>
    e.isDirectory() ? walk(join(dir, e.name)) : [join(dir, e.name)]
  )

/** Files git knows about and that have no uncommitted changes. */
function safeToRewrite() {
  const tracked = new Set(
    execFileSync('git', ['ls-files', ROOT], { encoding: 'utf8' })
      .split('\n')
      .filter(Boolean)
  )
  const dirty = new Set(
    execFileSync('git', ['status', '--porcelain', ROOT], { encoding: 'utf8' })
      .split('\n')
      .filter(Boolean)
      .map(line => line.slice(3).trim())
  )
  return path => tracked.has(path) && !dirty.has(path)
}

const isSafe = safeToRewrite()
const kb = bytes => Math.round(bytes / 1024)

let before = 0
let after = 0
let changed = 0
const skipped = []

for (const file of walk(ROOT)
  .filter(f => /\.png$/i.test(f))
  .sort()) {
  const originalSize = statSync(file).size
  before += originalSize

  if (!isSafe(file)) {
    after += originalSize
    skipped.push([file, 'untracked or uncommitted'])
    continue
  }

  const candidate = await sharp(file)
    .png({ compressionLevel: 9, effort: 10, palette: true, quality: 100 })
    .toBuffer()

  if (candidate.length >= originalSize) {
    after += originalSize
    skipped.push([file, `no gain (${kb(originalSize)}KB)`])
    continue
  }

  // Both sides are forced to RGBA: palette encoding can add or drop an alpha
  // channel, and comparing buffers of different shape silently yields garbage.
  const [a, b] = await Promise.all([
    sharp(file).ensureAlpha().raw().toBuffer(),
    sharp(candidate).ensureAlpha().raw().toBuffer(),
  ])

  if (a.length !== b.length) {
    after += originalSize
    skipped.push([file, 'geometry mismatch'])
    continue
  }

  // Peak delta is not a useful gate on its own — quantisation always leaves a
  // handful of dithered pixels far from the original, even in a result nobody
  // can tell apart. What matters is the average, plus how *many* pixels moved
  // far enough to see.
  let sum = 0
  let outliers = 0
  for (let i = 0; i < a.length; i++) {
    const d = Math.abs(a[i] - b[i])
    sum += d
    if (d > OUTLIER_DELTA) outliers++
  }
  const mean = sum / a.length
  const outlierShare = outliers / a.length

  if (mean > MEAN_DIFF_LIMIT || outlierShare > OUTLIER_SHARE_LIMIT) {
    after += originalSize
    skipped.push([
      file,
      `too lossy (mean ${mean.toFixed(2)}, ${(outlierShare * 100).toFixed(2)}% visible)`,
    ])
    continue
  }

  after += candidate.length
  changed++
  console.log(
    `${WRITE ? 'wrote ' : 'would '} ${String(kb(originalSize)).padStart(5)}KB -> ` +
      `${String(kb(candidate.length)).padStart(5)}KB  ${file}`
  )
  if (WRITE) writeFileSync(file, candidate)
}

console.log(`\n${changed} file(s) ${WRITE ? 'rewritten' : 'eligible'}`)
console.log(
  `${kb(before)}KB -> ${kb(after)}KB (${Math.round((1 - after / before) * 100)}% smaller)`
)
if (skipped.length) {
  console.log(`\nleft alone (${skipped.length}):`)
  for (const [f, why] of skipped) console.log(`  ${f} — ${why}`)
}
if (!WRITE) console.log('\nDry run. Re-run with --write to apply.')
