import Image from 'next/image';

function blurDataURL(color = '#121623') {
  const svg =
    `<svg xmlns='http://www.w3.org/2000/svg' width='32' height='24'>` +
    `<rect width='100%' height='100%' fill='${color}'/>` +
    `</svg>`;

  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}

export function OptimizedImage(props: {
  src: string;
  alt: string;
  aspectRatio: number;
  sizes: string;
  priority?: boolean;
  quality?: number;
}) {
  const { src, alt, aspectRatio, sizes, priority, quality } = props;

  return (
    <div
      style={{
        position: 'relative',
        width: '100%',
        aspectRatio,
        overflow: 'hidden',
        borderRadius: 14,
        border: '1px solid var(--border)'
      }}
    >
      <Image
        src={src}
        alt={alt}
        fill
        sizes={sizes}
        quality={quality ?? 72}
        priority={priority}
        placeholder="blur"
        blurDataURL={blurDataURL()}
        style={{ objectFit: 'cover' }}
      />
    </div>
  );
}
