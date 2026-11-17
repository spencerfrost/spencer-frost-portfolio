# Spencer Frost Portfolio

My personal portfolio site with case studies for my projects, an about page, and
a showcase for Spencer+, my self-hosted homelab. Built on Nuxt 4 around a
philosophy of "Mindful Modern Development": clean, purposeful code over quick
fixes.

Live at [spencerfrost.ca](https://spencerfrost.ca).

## 🛠️ Tech Stack

- **Framework**: [Nuxt 4](https://nuxt.com/) with SSR
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/) (CSS-first config) with [Catppuccin](https://github.com/catppuccin/tailwindcss) v1
- **UI Library**: [ShadCN/Vue](https://www.shadcn-vue.com)
- **Content**: [Nuxt Content](https://content.nuxtjs.org/) with type-safe Zod collections (JSON-based)
- **Forms**: [Vee-Validate](https://vee-validate.logaretm.com/v4/) with Zod
- **Icons**: [Lucide Icons](https://lucide.dev/) via `@nuxt/icon`
- **Animations**: [v-gsap-nuxt](https://github.com/tahul/v-gsap-nuxt) (GSAP)
- **Package Manager**: [pnpm](https://pnpm.io/)
- **Deployment**: CircleCI → rsync → PM2

## 🎨 Theming

Four Catppuccin flavours, managed through a custom plugin system
(`plugins/theme/`):

- **Latte** - light theme
- **Frappé**, **Macchiato**, **Mocha** - dark themes (Mocha is the default)

Theme choice persists via a cookie and is applied to `<html>` on the server,
so there's no flash of the wrong theme on load.

## 🧩 Pages

- **Home** (`pages/index.vue`) - hero, featured projects, intro
- **Projects** (`pages/projects/[slug].vue`) - full-bleed case studies with
  tech, features, and challenges; no list view — a sticky `ProjectRail` acts
  as the index, and each project has a colour accent drawn from its Catppuccin
  accent name
- **About** (`pages/about.vue`) - experience, skills, education, philosophy
- **Spencer+** (`pages/spencer-plus.vue`) - an interactive front door to my
  self-hosted homelab dashboard
- **Contact** (`pages/contact.vue`) - contact form, proxied server-side to a
  separate mail service
- **Theme** (`pages/theme.vue`) - theme picker

## 📦 Content

Content lives as type-safe JSON collections defined in `content.config.ts`:

- `content/projects/**.json` - project entries
- `content/about.json` - professional experience, skills, education
- `content/spencer-plus.json` - homelab services

## 👤 Author

Spencer Frost

- Website: [spencerfrost.ca](https://spencerfrost.ca)
- GitHub: [@spencerfrost](https://github.com/spencerfrost)
- LinkedIn: [Spencer Frost](https://www.linkedin.com/in/spencer-frost-40405463/)
