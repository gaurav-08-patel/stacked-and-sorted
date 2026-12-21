"use client";

import Image, { type ImageProps } from "next/image";
import { useEffect, useRef, useState } from "react";
import { sanityImageUrl, type SanityImageSource } from "@/lib/sanityImage";

type ShimmerImageProps = ImageProps & { sanitySource?: SanityImageSource };

export default function ShimmerImage({
  className = "",
  alt,
  onLoad,
  onError,
  src,
  sanitySource,
  ...props
}: ShimmerImageProps) {
  const [loadedSource, setLoadedSource] = useState<ImageProps["src"] | null>(
    null,
  );
  const imageRef = useRef<HTMLImageElement>(null);
  const isLoaded = loadedSource === src;
  const roundedClasses = className
    .split(/\s+/)
    .filter((className) => className.startsWith("rounded"))
    .join(" ");

  useEffect(() => {
    const image = imageRef.current;
    if (!image) return;

    const markLoaded = () => {
      if (image.complete && image.naturalWidth > 0) setLoadedSource(src);
    };

    image.addEventListener("load", markLoaded);
    markLoaded();
    return () => image.removeEventListener("load", markLoaded);
  }, [src]);

  return (
    <span className={`relative block overflow-hidden ${roundedClasses}`}>
      <Image
        {...props}
        ref={imageRef}
        src={src}
        alt={alt}
        loader={
          sanitySource
            ? ({ width }) => sanityImageUrl(sanitySource, width)
            : undefined
        }
        quality={sanitySource ? 80 : props.quality}
        onLoad={(event) => {
          setLoadedSource(src);
          onLoad?.(event);
        }}
        onError={(event) => {
          onError?.(event);
        }}
        className={`block ${className} transition-opacity duration-300 ${isLoaded ? "opacity-100" : "opacity-0"}`}
      />
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 bg-paper-soft transition-opacity duration-300 dark:bg-night-soft ${roundedClasses} ${isLoaded ? "opacity-0" : "opacity-100"}`}
      >
        <span className="image-shimmer-sweep absolute inset-y-0 left-0 w-[200%] bg-gradient-to-r from-transparent via-paper to-transparent dark:via-cream/25" />
      </span>
    </span>
  );
}
