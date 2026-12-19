import type { ImageMetadata } from 'astro';
import { artCases, type ArtCase } from './art';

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

// Paintings: any folder named Painting, Paintings or نقاشی inside /Portfolio.
export const paintingImages = all.filter((i) => /^(paintings?|نقاشی)$/i.test(i.folder.normalize('NFC')));
