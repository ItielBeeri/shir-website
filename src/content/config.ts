import { defineCollection, z } from 'astro:content';

const therapies = defineCollection({
  type: 'content',
  schema: z.object({
    title:             z.string(),
    kicker:            z.string(),
    accent:            z.enum(['psychotherapy', 'shiatsu', 'voice', 'workshops', 'ceremonies']),
    hero_image:        z.string(),
    teaser_image:      z.string().optional(),
    // The link preview; absent, hero_image. Likewise `cover` for a post and
    // `portrait_image` for about - see src/lib/share.ts.
    share_image:       z.string().optional(),
    summary:           z.string(),
    order:             z.number(),
    related_blog_tags: z.array(z.string()).optional(),
  }),
});

const blog = defineCollection({
  type: 'content',
  schema: z.object({
    title:           z.string(),
    excerpt:         z.string(),
    date:            z.coerce.date(),
    cover:           z.string().optional(),
    share_image:     z.string().optional(),
    tags:            z.array(z.string()).default([]),
    related_therapy: z.enum(['psychotherapy', 'shiatsu', 'voice', 'workshops', 'ceremonies']).optional(),
    order:           z.number().int().positive().optional(),
    draft:           z.boolean().default(false),
  }),
});

const about = defineCollection({
  type: 'content',
  schema: z.object({
    title:          z.string(),
    intro:          z.string(),
    portrait_image: z.string(),
    share_image:    z.string().optional(),
    more_links:     z.string().default(''),
  }),
});

export const collections = { therapies, blog, about };
