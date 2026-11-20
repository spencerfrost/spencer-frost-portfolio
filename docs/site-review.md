# Site review: fix list

Findings from a code read-through on 2026-11-01 (branch `chore/tailwind-v4`).
Nothing here was checked in a browser yet, so confirm each one on the dev
server before fixing. Copy and positioning were deliberately left out of scope.

Ordered by priority. Tick items off as they land.

## Bugs

- [ ] **Mobile menu stays open after navigating.**
      `components/AppHeader.vue`: `isSheetOpen` is bound to the `<Sheet>` but
      never set back to `false`, and nothing watches the route. Tapping a link
      in the sheet loads the new page behind the still-open menu.
      _Fix:_ `watch(() => route.path, () => (isSheetOpen.value = false))`
      (`route` is already in scope).

- [ ] **Role-typing animation leaks and ignores reduced motion.**
      `components/home/About.vue`: the GSAP timeline uses `repeat: -1` and is
      never killed, so each visit to `/` stacks another infinite loop that
      outlives the component. It also runs regardless of
      `prefers-reduced-motion` (the bubbles, odometer and FLIP morph all
      respect it), and assistive tech either re-announces the changing text or
      gets nothing meaningful.
      _Fix:_ build the timeline inside `gsap.context()` and `revert()` it in
      `onUnmounted`; skip the animation (show the first role statically) under
      reduced motion; add an `sr-only` list of the roles and `aria-hidden` the
      animated span.

- [ ] **No custom error page.**
      There is no `error.vue`, so a bad `/projects/<slug>` or any other 404
      shows Nuxt's default error screen.
      _Fix:_ add `error.vue` using the default layout styling. The existing
      `public/images/spencer/construction.png` illustration would suit a 404.

## Accessibility and markup

- [ ] **Buttons nested inside links in the hero.**
      `components/home/Hero.vue`: `<NuxtLink as="div"><Button>…</Button></NuxtLink>`
      gives a double tab stop and invalid interactive nesting.
      _Fix:_ `<Button as-child variant="…"><NuxtLink to="…">…</NuxtLink></Button>`.

- [ ] **Heading levels skip.**
      `components/home/Hero.vue`: the tagline "Mindful Modern Development" is an
      `<h4>` directly under the `<h1>`. It's presentational, so make it a `<p>`
      with the same classes.

- [ ] **Header nav has no current-page state.**
      `components/AppHeader.vue`: neither the desktop pill nor the mobile sheet
      marks the active link. `ProjectRail` and `CaseToc` already set
      `aria-current`; the header should match, with a visible active style too.
      Note `/projects/*` should count as active for "Projects".

## Contact form

- [ ] **No spam protection on the contact endpoint.**
      `server/api/contact.post.ts` forwards every schema-valid POST straight to
      `email.spencerfrost.ca`.
      _Fix:_ a hidden honeypot field (add to `shared/contact-schema.ts`, silently
      return success when filled) plus a simple per-IP rate limit in the
      handler.

## Cleanup

- [ ] **`gsap` is an undeclared dependency.**
      `components/home/About.vue` and `components/BackgroundBubbles.vue` import
      `gsap` directly, but it isn't in `package.json`; it only resolves because
      `v-gsap-nuxt` pulls it in. Add `gsap` as a direct dependency **before**
      removing the module below.

- [ ] **Unused modules and packages.**
  - `v-gsap-nuxt`: registered in `nuxt.config.ts`, no `v-gsap` usage.
  - `vue3-carousel-nuxt`: registered, never used. (The ShadCN `Carousel` in
    `ShadCNDemo.vue` uses `embla-carousel-vue`, which is separate.)
  - `sass`: no `.scss` or `lang="scss"` anywhere.
  - `@nuxt/devtools`: in `dependencies` and `modules`, but Nuxt bundles
    devtools already and `devtools: { … }` config is enough.

- [ ] **Unused component.** `components/WipBanner.vue` isn't referenced.

- [ ] **Public demo page.** `/theme` (with `ShadCNDemo`) is reachable in
      production though the sitemap already treats it as non-content. Either
      gate it like `/review` or turn it into a real "how the theming works"
      page linked from the portfolio case study.

- [ ] **Duplicate source images.** `public/images/spencer/` holds `.png`,
      `.jpeg` and `.webp` copies of the same photos (barista, mailman,
      finger-guns) and several 1 to 1.5 MB PNGs. IPX resizes for visitors, so
      this only costs repo size and deploy rsync time. Prune to one source per
      image before merging this branch, and check every reference still
      resolves.

## Polish

- [ ] **Logo colour mismatch.** "Frost" is `text-primary` in the desktop
      header logo but `text-mauve` in the hero and mobile sheet. Pick one.
- [ ] **Thin footer.** `components/AppFooter.vue` is a copyright line and
      social icons. A row of page links plus the resume PDF would give people
      who scroll to the bottom somewhere to go.

## Not yet checked

- Visual and mobile behaviour in a real browser (Playwright pass against the
  dev server).
- Lighthouse / LCP on the home page with the spinning hero image.
