import { defineCollection, defineContentConfig, z } from '@nuxt/content'

export default defineContentConfig({
  collections: {
    about: defineCollection({
      type: 'data',
      source: 'about.json',
      schema: z.object({
        title: z.string(),
        // Hero copy. Lives here rather than in Introduction.vue so the
        // positioning can change without touching a component.
        tagline: z.string(),
        overview: z.string(),
        personal: z.object({
          bio: z.string(),
          titles: z.array(z.string()),
        }),
        // The homepage About Me teaser. Shorter and structured differently
        // from `overview`/`personal.bio` on purpose — it's a standalone pitch
        // that ends on a CTA, not the full case for either.
        homeIntro: z.object({
          identity: z.string(),
          personal: z.string(),
          currentFocus: z.string(),
          cta: z.string(),
        }),
        // The /contact page. Kept out of the components so the pitch can be
        // reworded without touching Vue, same reasoning as `homeIntro`.
        contact: z.object({
          heading: z.string(),
          intro: z.string(),
          availability: z.string(),
          responseNote: z.string(),
        }),
        keyHighlights: z.array(
          z.object({
            title: z.string(),
            desc: z.string(),
          })
        ),
        professionalExperience: z.object({
          title: z.string(),
          jobs: z.array(
            z.object({
              role: z.string(),
              company: z.string().optional(),
              period: z.string().optional(),
              location: z.string().optional(),
              points: z.array(z.string()),
            })
          ),
        }),
        // The period since Aug 2023. Same shape the old `careerBreak` had,
        // but framed as work done rather than time explained.
        independentWork: z.object({
          title: z.string(),
          role: z.string().optional(),
          period: z.string().optional(),
          desc: z.string(),
          pointsTitle: z.string().optional(),
          image: z.string().optional(),
          points: z.array(
            z.object({
              title: z.string(),
              description: z.string(),
            })
          ),
        }),
        skills: z.array(
          z.object({
            title: z.string(),
            points: z.array(z.string()),
          })
        ),
        education: z.array(
          z.object({
            degree: z.string(),
            program: z.string().optional(),
            institution: z.string().optional(),
            period: z.string().optional(),
            honors: z.array(z.string()).optional(),
            extra: z.string().optional(),
          })
        ),
        targetCareer: z.string().optional(),
      }),
    }),
    spencerPlus: defineCollection({
      type: 'data',
      source: 'spencer-plus.json',
      schema: z.object({
        hero: z.object({
          // A few lines on what Spencer+ actually is. Purely presentational
          // before this, the page never said.
          blurb: z.array(z.string()),
          containers: z.number(),
          liveUrl: z.string().url(),
          caseStudySlug: z.string().optional(),
        }),
        savings: z.object({
          epoch: z.string(),
          monthly: z.number(),
          subscriptionCount: z.number(),
        }),
        catalog: z.array(
          z.object({
            key: z.string(),
            name: z.string(),
            description: z.string(),
            // Live service link, external.
            url: z.string().optional(),
            // In-house work with a case study: wins over `url` when present.
            projectSlug: z.string().optional(),
            // Absent -> ServiceNode falls back to a monogram.
            icon: z.string().optional(),
            custom: z.boolean().optional(),
          })
        ),
        lanes: z.array(
          z.object({
            label: z.string(),
            services: z.array(z.string()),
          })
        ),
        stacks: z.array(
          z.object({
            id: z.string(),
            label: z.string(),
            capability: z.string(),
            groups: z.array(
              z.object({
                label: z.string(),
                caption: z.string(),
                services: z.array(z.string()),
              })
            ),
          })
        ),
      }),
    }),
    projects: defineCollection({
      type: 'data',
      source: {
        include: 'projects/**.json',
        exclude: ['**/_*'],
      },
      schema: z.object({
        title: z.string(),
        slug: z.string(),
        description: z.string(),
        longDescription: z.string(),
        liveUrl: z.union([z.string().url(), z.literal('')]).optional(),
        repoUrl: z.union([z.string().url(), z.literal('')]).optional(),
        tech: z.array(z.string()),
        coverImage: z.string(),
        screenshots: z.array(z.string()),
        // Project wordmark or icon, shown as a small mark above the hero
        // eyebrow. Most projects don't have one; the hero collapses without it.
        logo: z.string().optional(),
        // What kind of thing this is, shown as the rail eyebrow.
        kind: z.string().optional(),
        // Catppuccin accent this project tints the page with. Resolved as a
        // flavour-adaptive CSS var, so it stays legible in latte through mocha.
        accent: z
          .enum([
            'rosewater',
            'flamingo',
            'pink',
            'mauve',
            'red',
            'maroon',
            'peach',
            'yellow',
            'green',
            'teal',
            'sky',
            'sapphire',
            'blue',
            'lavender',
          ])
          .optional(),
        year: z.string().optional(),
        // Lower sorts first. Projects without one fall to the end, alphabetically.
        order: z.number().optional(),
        // Long-form copy has been reviewed and is approved to publish. Until
        // then the page renders lean: hero, media, and the details sheet.
        reviewed: z.boolean().optional(),
        // Captioned visuals, interleaved between the case study sections.
        // Falls back to `screenshots` when absent.
        visuals: z
          .array(
            z.object({
              src: z.string(),
              caption: z.string(),
              alt: z.string().optional(),
              // Diagrams render unframed and theme-aware; screenshots and
              // videos keep the crust backing and accent ring.
              type: z.enum(['screenshot', 'diagram', 'video']).optional(),
              // Videos only: first-frame still, shown until the clip paints
              // and left in place for anyone who prefers reduced motion.
              poster: z.string().optional(),
            })
          )
          .optional(),
        // Only for projects with a real arc worth showing — a rebuild, a
        // migration, years of maintenance. Most projects should omit it.
        timeline: z
          .array(
            z.object({
              date: z.string(),
              title: z.string(),
              description: z.string().optional(),
              stack: z.array(z.string()).optional(),
            })
          )
          .optional(),
        // Distinct from `challenges`: these are calls made, not problems
        // solved. `tradeoff` is what it cost, and is the point of the field.
        decisions: z
          .array(
            z.object({
              decision: z.string(),
              alternatives: z.array(z.string()).optional(),
              rationale: z.string(),
              tradeoff: z.string(),
            })
          )
          .optional(),
        // Measured figures only. An unverified number is worse than none.
        metrics: z
          .array(
            z.object({
              label: z.string(),
              value: z.string(),
              note: z.string().optional(),
            })
          )
          .optional(),
        // Long-form prose accepts an array of paragraphs. A bare string still
        // works, so existing entries keep validating.
        goals: z.union([z.string(), z.array(z.string())]),
        role: z.array(z.string()),
        techStack: z.union([z.string(), z.array(z.string())]),
        features: z.array(
          z.object({
            title: z.string(),
            description: z.string(),
          })
        ),
        challenges: z.array(
          z.object({
            challenge: z.string(),
            solution: z.string(),
            // Kept on the challenge so the snippet stays attached to the
            // problem it answers.
            code: z
              .object({
                language: z.string(),
                snippet: z.string(),
                caption: z.string().optional(),
              })
              .optional(),
          })
        ),
        learnings: z.union([z.string(), z.array(z.string())]),
        opensource: z.boolean(),
      }),
    }),
  },
})
