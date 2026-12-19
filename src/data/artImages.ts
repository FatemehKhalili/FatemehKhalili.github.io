import type { ImageMetadata } from 'astro';
import { artCases, type ArtCase } from './art';
import { featured as featuredPaintings, mediumOrder } from './paintings';

// Every picture inside /Portfolio/<folder>/ is picked up at build time.
const files = import.meta.glob<{ default: ImageMetadata }>(
  '/Portfolio/*/*.{png,jpg,jpeg,webp,PNG,JPG,JPEG,WEBP}',
  { eager: true },
);

export type ArtImage = { src: ImageMetadata; stem: string; folder: string };

const all: ArtImage[] = Object.entries(files)
  .map(([path, mod]) => {
    const parts = path.split('/');
    const file = parts[parts.length - 1];
    return { src: mod.default, folder: parts[parts.length - 2], stem: file.replace(/\.[^.]+$/, '') };
  })
  .sort((a, b) => a.stem.localeCompare(b.stem, 'en', { numeric: true }));

export function imagesFor(c: ArtCase): ArtImage[] {
  const list = all.filter((i) => i.folder.toLowerCase() === c.folder.toLowerCase());
  if (c.order) {
    const rank = (s: string) => {
      const k = c.order!.indexOf(s);
      return k < 0 ? c.order!.length : k;
    };
    return list.sort((a, b) => rank(a.stem) - rank(b.stem));
  }
  // A file named like "Poster" leads; otherwise keep filename order.
  const lead = list.findIndex((i) => /poster/i.test(i.stem));
  if (lead > 0) list.unshift(...list.splice(lead, 1));
  return list;
}

export function captionFor(c: ArtCase, img: ArtImage, lang: 'fa' | 'en') {
  const cap = c.captions?.[img.stem];
  if (cap) return cap[lang];
  return img.stem.replace(/^\d+[\s._-]*/, '').replace(/[_-]+/g, ' ');
}

export const featured = (() => {
  for (const c of artCases) {
    const imgs = imagesFor(c);
    if (imgs.length) return { c, img: imgs[0] };
  }
  return undefined;
})();

// Paintings: /Portfolio/Paintings/<Medium>/<file>. Featured ones first, then by medium.
const paintFiles = import.meta.glob<{ default: ImageMetadata }>(
  '/Portfolio/Paintings/*/*.{png,jpg,jpeg,webp,PNG,JPG,JPEG,WEBP}',
  { eager: true },
);
export type Painting = { src: ImageMetadata; stem: string; medium: string; featured: boolean };
export const paintingImages: Painting[] = Object.entries(paintFiles)
  .map(([path, mod]) => {
    const parts = path.split('/');
    const stem = parts[parts.length - 1].replace(/\.[^.]+$/, '');
    return { src: mod.default, stem, medium: parts[parts.length - 2], featured: featuredPaintings.includes(stem) };
  })
  .sort((a, b) => {
    const fa = featuredPaintings.indexOf(a.stem), fb = featuredPaintings.indexOf(b.stem);
    if (fa >= 0 || fb >= 0) return (fa < 0 ? 999 : fa) - (fb < 0 ? 999 : fb);
    return a.medium.localeCompare(b.medium) || mediumRank(a) - mediumRank(b) || a.stem.localeCompare(b.stem);
  });

// Position of a painting inside its medium: the listed order first, then filename order.
export function mediumRank(p: { stem: string; medium: string }) {
  const k = mediumOrder[p.medium]?.indexOf(p.stem) ?? -1;
  return k < 0 ? 999 : k;
}
