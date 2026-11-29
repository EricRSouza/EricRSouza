import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

/** Kinds of content in the unified feed. Order here is the order of the filter chips. */
export const postTypes = ['project', 'article', 'note'] as const;

/** Interactive or embedded piece shown above the post body. */
const media = z.discriminatedUnion('kind', [
  z.object({ kind: z.literal('revenue-explorer') }),
  z.object({ kind: z.literal('powerbi'), src: z.url() }),
]);

/**
 * Posts live in `src/content/posts/<lang>/<slug>.(md|mdx)`.
 * The same `<slug>` in both language folders marks a translation pair.
 */
const posts = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/posts' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    updated: z.coerce.date().optional(),
    type: z.enum(postTypes),
    /** Short topic tag shown in metadata lines, e.g. "BEES · Power BI & DAX". */
    kicker: z.string(),
    /** Optional headline impact figure shown on case cards and dossiers (e.g. "31×", "R$ 400k+"). */
    metric: z.string().optional(),
    /** Context line paired with `metric` (e.g. "mais rápido" / "em 3 meses"). */
    metricLabel: z.string().optional(),
    tags: z.array(z.string()).default([]),
    /** Shown in "Selected cases" (projects) or "From the blog" (articles) on the home page. */
    featured: z.boolean().default(false),
    /** Editorial/architectural diagram used on case cards and case pages. */
    cover: z.enum(['performance', 'cashback', 'finance', 'explorer']).optional(),
    media: media.optional(),
    /** "At a glance" facts shown beside a project's body. */
    glance: z.array(z.tuple([z.string(), z.string()])).default([]),
    /** Visible in `pnpm dev` only; never published. */
    draft: z.boolean().default(false),
  }),
});

export const collections = { posts };
