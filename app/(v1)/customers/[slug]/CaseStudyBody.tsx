"use client";

import type { ImgHTMLAttributes } from "react";
import Image from "next/image";
import { MDXRemote, type MDXRemoteSerializeResult } from "next-mdx-remote";

// Case-study images go through the image optimizer, so readers get them
// resized for the 800px column as WebP/AVIF. Width and height come from the
// server (rehypeLocalImageSize in _story.tsx); max-width keeps small images
// at their natural size. Without a known size, fall back to a plain img.
function CaseStudyImage({
  src,
  alt = "",
  title,
  width,
  height,
  className,
}: ImgHTMLAttributes<HTMLImageElement>) {
  if (typeof src !== "string") return null;
  if (!width || !height) {
    // eslint-disable-next-line @next/next/no-img-element
    return <img src={src} alt={alt} title={title} className={className} />;
  }
  return (
    <Image
      src={src}
      alt={alt}
      title={title}
      className={className}
      width={Number(width)}
      height={Number(height)}
      sizes="(min-width: 848px) 800px, 100vw"
      style={{ maxWidth: "100%", height: "auto" }}
    />
  );
}

const components = { img: CaseStudyImage, Img: CaseStudyImage };

// Client island for the legacy case-study MDX body. The page serialises
// the markdown server-side and hands the compiled result here.
export default function CaseStudyBody({
  source,
}: {
  source: MDXRemoteSerializeResult;
}) {
  return <MDXRemote {...source} components={components} />;
}
