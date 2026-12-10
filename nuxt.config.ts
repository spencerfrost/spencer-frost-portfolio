import tailwindcss from '@tailwindcss/vite'

// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2026-11-01',
  ssr: true,
  // Canonical origin for every absolute URL the site emits: og:url, og:image,
  // <link rel="canonical">, and the sitemap. Social scrapers reject relative
  // image paths outright, so nothing may hardcode a path without this prefix.
  runtimeConfig: {
    public: {
      siteUrl: process.env.NUXT_PUBLIC_SITE_URL || 'https://spencerfrost.ca',
    },
  },
  // Spencer+ used to have a page here that recreated parts of the dashboard.
  // The dashboard is live and public now, so old links go straight to it.
  routeRules: {
    '/spencer-plus': {
      redirect: { to: 'https://mrspinn.ca', statusCode: 301 },
    },
  },
  app: {
    head: {
      htmlAttrs: { lang: 'en' },
    },
  },
  devtools: {
    enabled: true,
    vscode: {
      reuseExistingServer: true,
    },
    timeline: {
      enabled: true,
    },
  },
  css: ['~/assets/styles/tailwind.css'],
  // The Vite plugin, not @tailwindcss/postcss: Vite 8's own postcss-import
  // runs first and can't resolve `@import 'tailwindcss'` as a bare package.
  vite: {
    plugins: [tailwindcss()],
  },
  fonts: {
    families: [
      {
        name: 'Inter',
        provider: 'google',
        weights: [400, 500, 600, 700],
      },
      {
        name: 'Newsreader',
        provider: 'google',
        weights: [400, 500, 600],
        styles: ['italic', 'normal'],
      },
      {
        name: 'JetBrains Mono',
        provider: 'google',
        weights: [400, 500, 700],
      },
      {
        name: 'Nunito',
        provider: 'google',
        weights: [400, 500, 600, 700],
      },
    ],
  },
  // Every raster image is served through IPX, sized to the breakpoint that
  // asked for it. The source PNGs stay in git at full resolution; only the
  // transformed output reaches a browser.
  //
  // `format` here only reaches <NuxtPicture>. <NuxtImg> keeps the source format
  // unless told otherwise, so the components that carry photos and screenshots
  // set `format="webp"` on the tag itself — the brand icons deliberately do
  // not, because one of them is an SVG that should stay vector.
  image: {
    // Browser cache lifetime for IPX output (its default is 60s). The URLs
    // carry no content hash, so a replaced image keeping its filename can show
    // stale for up to this long: a week, not a year, for that reason.
    ipx: { maxAge: 60 * 60 * 24 * 7 },
    quality: 72,
    format: ['webp'],
    // Mirrors the Tailwind breakpoints, including the custom md: 811px
    // (--breakpoint-md in assets/styles/tailwind.css).
    screens: {
      xs: 320,
      sm: 640,
      md: 811,
      lg: 1024,
      xl: 1280,
      xxl: 1536,
    },
  },
  modules: [
    'shadcn-nuxt',
    '@nuxt/devtools',
    '@nuxt/image',
    '@nuxt/eslint',
    '@nuxt/icon',
    '@nuxt/fonts',
    '@vee-validate/nuxt',
    '@nuxt/content',
    'v-gsap-nuxt',
    'vue3-carousel-nuxt',
  ],
  eslint: {
    config: {},
  },
  shadcn: {
    prefix: '',
    componentDir: './components/ui',
  },
})
