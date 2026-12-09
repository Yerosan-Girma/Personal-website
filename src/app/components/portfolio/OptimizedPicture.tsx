import { useState } from "react";
import { optimizedImages, type OptimizedImageAsset } from "../../data/optimizedImages";

const assetBySrc = new Map<string, OptimizedImageAsset>(
  Object.values(optimizedImages).map((asset) => [asset.src, asset])
);

interface OptimizedPictureProps {
  src: string;
  alt: string;
  sizes: string;
  className?: string;
  pictureClassName?: string;
  loading?: "eager" | "lazy";
  decoding?: "async" | "sync" | "auto";
  fetchPriority?: "high" | "low" | "auto";
  draggable?: boolean;
  width?: number;
  height?: number;
}

export function OptimizedPicture({
  src,
  alt,
  sizes,
  className = "",
  pictureClassName = "block w-full h-full",
  loading = "lazy",
  decoding = "async",
  fetchPriority = "auto",
  draggable = false,
  width,
  height,
}: OptimizedPictureProps) {
  const asset = assetBySrc.get(src);
  const [loaded, setLoaded] = useState(false);

  const imgWidth = width ?? asset?.width;
  const imgHeight = height ?? asset?.height;

  const placeholderStyle =
    !loaded && asset?.blurDataUrl
      ? {
          backgroundImage: `url(${asset.blurDataUrl})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }
      : undefined;

  const fetchPriorityAttr =
    fetchPriority && fetchPriority !== "auto"
      ? ({ fetchpriority: fetchPriority } as Record<string, string>)
      : {};

  if (!asset) {
    return (
      <img
        src={src}
        alt={alt}
        className={className}
        loading={loading}
        decoding={decoding}
        width={imgWidth}
        height={imgHeight}
        draggable={draggable}
        {...fetchPriorityAttr}
      />
    );
  }

  return (
    <picture className={pictureClassName}>
      <source type="image/avif" srcSet={asset.avifSrcSet} sizes={sizes} />
      <source type="image/webp" srcSet={asset.webpSrcSet} sizes={sizes} />
      <img
        src={asset.src}
        alt={alt}
        width={imgWidth}
        height={imgHeight}
        loading={loading}
        decoding={decoding}
        draggable={draggable}
        onLoad={() => setLoaded(true)}
        style={placeholderStyle}
        className={className}
        {...fetchPriorityAttr}
      />
    </picture>
  );
}
