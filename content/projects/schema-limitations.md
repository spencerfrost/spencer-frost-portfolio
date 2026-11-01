# Project Schema Limitations

Below are the project schema limitations discovered while filling out the content templates for each project.

## Marquee

1. There's no field for the architecture change over time. The single most interesting thing here is that the app was rebuilt mid-life: frontend-only CRA with a leaked key (Aug 2024) → 20-month gap → detail views (Jun 2026) → Express proxy + repo restructure (Jun 28) → CRA-to-Vite (Jun 28) → filter system (Jul 4–5). challenges forces that into a flat list of independent problems, when it's actually one arc: a naive design, a discovered flaw, and a restructure that made everything after it possible. A timeline field ([{date, title, description}]) or an evolution prose field would let the case study tell it as a story. This is the highest-value addition.
2. Diagrams have nowhere to live. The data-flow rule (component → api.ts → /api/\* route → tmdb.ts → TMDB) is the organizing principle of the whole codebase and the reason the security fix was cheap — and it's currently a run-on sentence inside techStack. A diagrams: [{caption, mermaid | svgPath}] field, or even letting techStack render Markdown with fenced code, would let you show it in five lines instead of describing it in fifty words. Same for the before/after of the API-key fix, which is inherently a two-box picture.
3. features and challenges can't point at code. For an employer evaluating engineering judgment, the strongest move is "here's the claim, here's the file." Adding an optional links: [{label, url}] to each feature/challenge entry — deep links to server/src/routes/network.ts, discoverFiltered.ts, the observer effect in DiscoverPage.tsx — turns assertions into verifiable ones. Cheap to add, disproportionately convincing. (Depends on #3 above being resolved first — the links have to resolve.)
4. There's no field for constraints or explicit non-goals. "No database, no auth, no React Query, no test suite, no CI" are decisions on a personal tool, not omissions, and stating them as deliberate scope reads as judgment. Right now the schema only has room for what you built, so anything you consciously chose not to build either goes unsaid or gets awkwardly wedged into techStack. A short constraints or tradeoffs field would cover it.

## Taskmaster

1. No architecture diagram field. The single most interview-relevant thing here is the request path — browser → Axios (withCredentials) → CORS allowlist → authenticateToken (cookie, bearer fallback) → controller scoped by user_id → pickFields allowlist → Knex → Postgres. That's a picture, not a paragraph, and it's currently crammed into techStack where it reads as a wall of text. Suggest diagrams: [{ caption, image | mermaid }].
2. No before/after field. Three of the strongest items are migrations, not features: localStorage→httpOnly cookie, req.body spread→allowlist, CRA→Vite. challenges forces them into problem/solution prose when a two-column code diff would land harder. Suggest codeComparisons: [{ title, context, before, after, language, takeaway }] — e.g. update(req.body) vs update(pickFields(req.body, TASK_WRITABLE_FIELDS)) is four lines that prove more than four sentences.
3. No place for decisions you'd defend, or tradeoffs you'd concede. The snake_case-everywhere call and the client-side sorting/filtering call are both defensible and debatable — an interviewer will probe them, and being ready to say "here's what I'd change at scale" is the thing that separates a real engineer from a tag list. Suggest decisions: [{ decision, alternatives, rationale, tradeoff }] and a short futureWork string (server-side pagination/sorting, refresh tokens — the JWT is 1h with no refresh, so a session just expires into a redirect).
4. `features` and `challenges` are flat arrays with no severity or grouping. Seven of each, all rendered equally, buries the lede. Even a featured: boolean or an ordering hint so the cover card can surface the capacity matcher and the cookie migration would help.

## Crafty Q

1. Performance numbers have nowhere to live. Your strongest engineering story here is the LCP work, and it's currently an unfalsifiable assertion. A metrics: [{ label, value, note }] array would let you show Lighthouse/CrUX scores, the client bundle size, or the image payload before/after the compression pass. That pass is visible in your history and is dramatic — commit 4b6d0ca took twelve images from ~2.5–4MB each down to ~300KB each, roughly a 90% reduction. Right now nothing in the schema can show that.
2. No field for the Server/Client component split. For a Next.js App Router project this is the architecture, and a prose paragraph undersells it. Even a simple architecture: { diagram?: string, notes?: string } — or a componentBreakdown table of component → server/client → why — would let a reviewer see the boundary at a glance instead of parsing a 300-word paragraph.
3. `challenges` has no room for what you rejected. The interesting judgment in this project is mostly in the roads not taken: no CMS, no database, no booking SaaS, no client-side form library. A decisions: [{ decision, alternatives, rationale }] array captures the reasoning that challenges can only imply — and "why not X" is usually the better interview question.
4. `opensource`: true is doing very little work. For a public repo you could surface commit count, active span, and a link to a representative commit or file. This project is 34 commits across three working days (Jul 4, 8, 19 2026), which is honest and reads as focused scope — but the schema gives it no place to appear, so a reader has to guess whether this was three days or three months.
5. One smaller thing: liveUrl is a single string, but this project genuinely has two live deployments on different infrastructure. deployments: [{ label, url, infra }] would let you show the Vercel/self-hosted split, which is a real point of interest — you built the same app to run both ways.

## Skin Anvil

1. A before/after or GIF is the actual selling point, and it's already half-solved. The README leads with a demo GIF showing live merge-and-paint in action. A single screenshot can't convey "updates live as you click parts" or "paints directly on the rotating 3D model" the way a short GIF/video embed can. If the schema doesn't already support a demoVideo/demoGif field distinct from screenshots, that would do more for this project than another static image.
2. A small "before vs. now" architecture note would strengthen the case study. This project visibly evolved: CRA → Vite, server-side Sharp-based merging → fully client-side canvas compositing, CircleCI → self-hosted deploy script. That's a legitimate "I made an architectural call and executed a migration" story, distinct from challenges (which are in-the-weeds technical problems) and learnings (retrospective). A dedicated evolution/timeline field (a short list of { from, to, why }) would let you tell that story without cramming it into learnings, where it currently lives awkwardly.
3. Test coverage as a discrete stat. I noted "~65 test cases across 9 files, client-only" in techStack prose, but a structured field like metrics: { testCount, testFramework, ... } would let a portfolio UI render it as a badge/stat rather than a sentence buried in a paragraph — useful signal for engineers skimming, less useful buried in prose.

## Portfolio Site

1. There's no way to express a timeline — and it's this project's best story.
   The single most distinctive fact here is that it's one git history spanning Vue 2 CLI (2018) → Vue 3 + Vite (2024) → Nuxt 3 (2025), 237 commits, and I had to smuggle it into longDescription and learnings as prose. It deserves to be structural:

```
timeline: z.array(z.object({
  date: z.string(),        // "Oct 2018", "Jul 2024"
  title: z.string(),       // "Vue 2 + vue-cli"
  description: z.string(),
  stack: z.array(z.string()).optional(),  // renders as a mini spec row
})).optional()
```

Renders naturally as a vertical rail with your accent colour. Only a few projects would use it, but for a long-lived one it converts "I've maintained this" from a claim into a visual. 2. No code. For an engineering portfolio this is the biggest structural gap.
Three of the seven challenges resolve to about five lines of code each — the rgba(var(--token), <alpha-value>) mapping, the z.union([z.string().url(), z.literal('')]) fix, the grid-rows-[0fr] collapse. A reader has to take my paragraph on faith when the code would be more convincing and shorter. Either a top-level array, or an optional field on each challenge:

```
// on challenges[]
code: z.object({
  language: z.string(),
  snippet: z.string(),
  caption: z.string().optional(),
}).optional()
```

The per-challenge version is better — it keeps the snippet attached to the problem it answers, and CaseChallenges.vue already has a natural slot for it under the accent rule. 3. challenges forces a problem→solution shape that some material doesn't fit.
The Tailwind v4 rollback isn't a challenge I solved — it's a decision I made and reversed, and the interesting part is the tradeoff, not the fix. Same for choosing SSR over static generation, or cookies over localStorage. A separate field would let those be honest:

```
decisions: z.array(z.object({
  decision: z.string(),
  alternatives: z.array(z.string()),
  rationale: z.string(),
  tradeoff: z.string(),   // what it cost — this is the field that signals maturity
})).optional()
```

"Here's what I gave up" is the thing interviewers actually probe for, and right now the schema has no place to put it. 4. Diagrams. Two things here are genuinely hard to read as prose: the token resolution chain (.mocha class → --ctp-mauve → --primary → bg-primary/10 → rendered pixel) and the deploy topology (CircleCI → rsync → server build → native rebuild → PM2 cluster → nginx → :3032). Your visuals array already handles captioned images — this may just need an inline SVG convention rather than a schema change, but a visuals[].type: 'diagram' | 'screenshot' discriminator would let you style them differently (diagrams want theme-aware currentColor strokes and no bg-crust frame; screenshots want the frame). 5. Metrics. No metrics: [{ label, value, note }]. I deliberately claimed zero numbers because I didn't measure any, but "TTFB", "Lighthouse", "bundle size", "commits", "LOC" as a small stat row under the hero would carry weight — as long as you actually measure rather than estimate. 6. No status / "what's unfinished" field. This site is live and actively in progress: @nuxt/image unused, v-gsap-nuxt unused, \_-prefixed drafts sitting in content/projects/. A status: 'shipped' | 'active' | 'archived' plus an optional nextUp: string[] would let a case study say "here's what I know is wrong with it and what's next," which reads as engineering maturity rather than as a gap. Right now the schema quietly implies every project is finished. 7. No relationship between projects. This portfolio is hosted on the infrastructure documented in Spencer Plus, and there's no way to say so. A relatedSlugs: z.array(z.string()).optional() would let NextProject.vue be smarter than "next in order" and let these two pages point at each other — which is a real story, not just navigation.

## Open Karaoke Studio

1. No place for a diagram. This is the biggest gap. The README's ASCII architecture diagram and the three-stage separation pipeline both communicate more in five seconds than the techStack paragraph does in a minute. screenshots[] is typed for UI images and rendered as a gallery, so a diagram dumped in there sits next to player screenshots with no caption explaining it. Suggest diagrams: [{ src, caption, alt }] as a separate optional field, rendered full-width rather than in a gallery grid.
2. No timeline or scale metrics. This has 1,170 commits from April 2025 to July 2026 — 15 months of sustained solo work, two framework migrations, 37 migrations, 789 tests, coverage 47% → 80%. That's evidence of persistence and of maintaining something rather than building a weekend demo, and there is nowhere to put it. Suggest timeline: { start, end, status } and metrics: [{ label, value }]. The status distinction matters: "actively maintained" reads very differently from "archived," and right now a visitor can't tell.
3. challenges can't show the comparison. The most interesting artifact here is that seven separation engines exist side by side in the repo and were evaluated against real audio — there's even an AdminThreeTrackComparePage in the frontend for A/B-ing them. The challenge/solution pair forces that into prose, which loses the thing an employer actually wants to see: that you built the harness to compare approaches instead of picking one and defending it. An optional comparison: { title, columns, rows } on a challenge, or a top-level deepDives: [{ title, body }] for longer-form markdown, would let that breathe.
4. Two smaller ones: role is string[] but there's no team or context field, so "solo, self-hosted, for personal use" versus "solo on a client project" is unstated; and tech as a flat array of 25 tags loses the layering the README's table has — tech as { [category]: string[] } (or an optional techGroups) would render as grouped chips instead of an undifferentiated wall.
