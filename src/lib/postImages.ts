import sizes from './postImages.json';

// WebP verzije slika iz članaka (pravi ih `npm run generisi:slike`). Deli se između BlogPost.tsx i vite.config.ts,
// da statični HTML i React traže isti fajl.
const SMALL_WIDTH = 800; // isto kao SMALL u scripts/generisi-slike-clanaka.mjs

// putanja originala → [širina, visina veće verzije, otisak originala]
export const POST_IMAGES = sizes as unknown as Record<string, [width: number, height: number, hash: string] | undefined>;

export const postImageFiles = (src: string): { large: string; small: string } => {
  const name = src.replace(/^.*\//, '').replace(/\.[^.]+$/, '');
  return { large: `/slike/clanci/${name}.webp`, small: `/slike/clanci/${name}-${SMALL_WIDTH}.webp` };
};

// `first` = slika koja se vidi odmah: učitava se bez čekanja i sa prednošću, ostale tek kad im se čitalac približi.
export function postImageProps(src: string, first: boolean) {
  const size = POST_IMAGES[src];
  const files = postImageFiles(src);
  return {
    ...(size
      ? {
          // `sizes` ide ispred `src`, da browser ne zatraži veću sliku prije nego što zna širinu.
          sizes: '(min-width: 820px) 780px, calc(100vw - 40px)',
          srcSet: `${files.small} ${SMALL_WIDTH}w, ${files.large} ${size[0]}w`,
          width: size[0],
          height: size[1],
          src: files.large,
        }
      : { src }),
    // React 18 ne poznaje `fetchPriority`, a mala slova propušta u HTML.
    ...(first ? { fetchpriority: 'high' } : { loading: 'lazy' as const }),
    decoding: 'async' as const,
  };
}
