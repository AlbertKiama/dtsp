interface SourceSet {
  avif?: string;
  webp?: string;
  jpeg?: string;
}

interface ResponsiveImageProps {
  /** Base path without extension, e.g. /hero/hero-1280 */
  basePath: string;
  widths?: number[];
  alt: string;
  width: number;
  height: number;
  className?: string;
  priority?: boolean;
  sizes?: string;
}

const DEFAULT_WIDTHS = [640, 960, 1280, 1920];

function buildSrcSet(basePath: string, widths: number[], ext: string) {
  return widths.map((w) => `${basePath.replace(/-\d+$/, "")}-${w}.${ext} ${w}w`).join(", ");
}

/** Hero and static images served from public/ with AVIF/WebP/JPEG srcsets */
export function ResponsiveImage({
  basePath,
  widths = DEFAULT_WIDTHS,
  alt,
  width,
  height,
  className = "",
  priority = false,
  sizes = "100vw",
}: ResponsiveImageProps) {
  const prefix = basePath.replace(/-\d+$/, "");
  const avifSrcSet = buildSrcSet(prefix, widths, "avif");
  const webpSrcSet = buildSrcSet(prefix, widths, "webp");
  const fallbackWidth = widths.includes(1280) ? 1280 : widths[widths.length - 1];
  const fallbackSrc = `${prefix}-${fallbackWidth}.jpg`;

  return (
    <picture>
      <source type="image/avif" srcSet={avifSrcSet} sizes={sizes} />
      <source type="image/webp" srcSet={webpSrcSet} sizes={sizes} />
      <img
        src={fallbackSrc}
        alt={alt}
        width={width}
        height={height}
        sizes={sizes}
        fetchPriority={priority ? "high" : undefined}
        loading={priority ? "eager" : "lazy"}
        decoding="async"
        className={className}
      />
    </picture>
  );
}

/** Content images from Vite imports with explicit dimensions */
export function ContentImage({
  src,
  alt,
  width,
  height,
  className = "",
}: {
  src: string;
  alt: string;
  width: number;
  height: number;
  className?: string;
}) {
  return (
    <img
      src={src}
      alt={alt}
      width={width}
      height={height}
      loading="lazy"
      decoding="async"
      className={className}
    />
  );
}

export type { SourceSet };
