# Spencer Frost Portfolio - Copilot Instructions

## Project Context
- This is a Nuxt 4 SSR portfolio site.
- Use pnpm for all package and script commands.
- UI is built with Tailwind CSS + ShadCN/Vue components.
- Content comes from Nuxt Content JSON collections defined in content.config.ts.

## Working Style
- Prefer small, focused edits over broad refactors.
- Preserve the existing visual language and Catppuccin theming.
- Keep behavior SSR-safe in pages, plugins, and composables.
- Avoid introducing new dependencies unless there is a clear need.

## Code Style Requirements
- Match existing formatting:
  - no semicolons
  - single quotes
  - max line width 80
  - 2 spaces (no tabs)
  - trailing commas where valid in ES5
- Follow Vue attribute formatting enforced by ESLint:
  - up to 3 attributes on single-line tags
  - 1 attribute per line for multiline tags
- Keep Tailwind utility classes consistent with existing patterns.

## Nuxt and Routing Conventions
- App shell lives in app.vue + layouts/default.vue.
- Pages are file-based routes under pages/.
- Projects are rendered within the single page pages/projects.vue.
- Do not introduce or rely on dynamic project detail routes like /projects/[id].
- Project deep links should use /projects?project=<slug>.

## Data and Content Conventions
- Query content with queryCollection and useAsyncData.
- Keep collection shape changes synchronized with content.config.ts schemas.
- Prefer fixing content shape mismatches at the source JSON when practical.

## Theme and Design Conventions
- Theme state and flavor handling are in plugins/theme/.
- Respect existing theme tokens and CSS variables from assets/styles/tailwind.css.
- Reuse shared components before creating new custom primitives.

## API and Forms
- Contact form submits to /api/contact and proxies in server/api/contact.post.ts.
- Keep validation explicit and user-facing errors clear but concise.

## Validation Before Finishing
- For meaningful changes, run:
  - pnpm lint:check
- If formatting-only updates are needed, run:
  - pnpm format:write
- Do not add npm/yarn commands in docs or scripts.

## Change Safety
- Do not remove existing UX behavior unless requested.
- Keep accessibility basics in place (alt text, button labels, focus states).
- If touching links/buttons for projects, ensure empty external URLs are not rendered as clickable CTAs.
