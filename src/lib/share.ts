import { z } from 'zod';
import { loadToml } from './content';
import { shareSource } from './images';

/**
 * The picture a page unfurls into when its link is shared (og:image).
 *
 * A page names an images.toml id, or nothing for the site's own card. Blog
 * posts, therapy pages and about carry `share_image` in their frontmatter and
 * fall back to their own lead image; every other page is listed in share.toml.
 */

export interface ShareImage {
  url: string;
  width?: number;
  height?: number;
  alt?: string;
}

const SITE_CARD: ShareImage = {
  url: '/img/og-default.jpg',
  width: 1200,
  height: 630,
  alt: 'תמונה של שיר אמיתי',
};

const pagesSchema = z.object({
  home:            z.string(),
  blog:            z.string(),
  recommendations: z.string(),
  contact:         z.string(),
  accessibility:   z.string(),
  terms:           z.string(),
});

export type SharePage = keyof z.infer<typeof pagesSchema>;

const imagesSchema = z.record(z.string(), z.object({ file: z.string(), alt: z.string() }));

/** The id share.toml names for a page without frontmatter of its own. */
export function pageShareImage(page: SharePage): string {
  return loadToml('share.toml', pagesSchema)[page];
}

export function resolveShareImage(id: string | undefined): ShareImage {
  if (!id?.trim()) return SITE_CARD;
  const image = loadToml('images.toml', imagesSchema)[id];
  // SoftImage would paint a placeholder; as a link preview the site's own
  // card is the better stand-in.
  if (!image) {
    console.warn(`[share] no image "${id}" in images.toml - using the site's card.`);
    return SITE_CARD;
  }
  return { ...(shareSource(image.file) ?? { url: image.file }), alt: image.alt || undefined };
}
