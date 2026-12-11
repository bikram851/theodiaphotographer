/**
 * Builds responsive AVIF/WebP/JPEG URLs for Unsplash photography
 * while preserving non-Unsplash URLs gracefully.
 */
function buildFormatUrl(baseUrl, width, format) {
  if (!baseUrl.includes('images.unsplash.com')) return baseUrl;
  const separator = baseUrl.includes('?') ? '&' : '?';
  return `${baseUrl}${separator}w=${width}&q=82&fit=crop&fm=${format}`;
}

export default function ResponsiveImage({
  src,
  alt,
  className = '',
  sizes = '(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw',
  priority = false,
  width,
  height,
  style,
}) {
  const isUnsplash = src.includes('images.unsplash.com');

  if (!isUnsplash) {
    return (
      <img
        src={src}
        alt={alt}
        className={className}
        loading={priority ? 'eager' : 'lazy'}
        decoding={priority ? 'sync' : 'async'}
        width={width}
        height={height}
        style={style}
      />
    );
  }

  const widths = [640, 1080, 1600];

  return (
    <picture>
      <source
        type="image/avif"
        srcSet={widths.map((w) => `${buildFormatUrl(src, w, 'avif')} ${w}w`).join(', ')}
        sizes={sizes}
      />
      <source
        type="image/webp"
        srcSet={widths.map((w) => `${buildFormatUrl(src, w, 'webp')} ${w}w`).join(', ')}
        sizes={sizes}
      />
      <img
        src={buildFormatUrl(src, 1200, 'jpg')}
        alt={alt}
        className={className}
        loading={priority ? 'eager' : 'lazy'}
        decoding={priority ? 'sync' : 'async'}
        fetchPriority={priority ? 'high' : 'auto'}
        width={width}
        height={height}
        style={style}
      />
    </picture>
  );
}
