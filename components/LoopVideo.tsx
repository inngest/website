"use client";

import { useEffect, useRef, useState } from "react";

type LoopVideoProps = {
  /** MP4 converted from the original GIF. */
  src: string;
  /** First frame, shown before the video loads and when motion is reduced. */
  poster: string;
  /** Intrinsic size, so the page reserves the right space before load. */
  width: number;
  height: number;
  /** The text the GIF's alt attribute carried. */
  alt: string;
  className?: string;
};

// Plays a short screen recording the way an animated GIF did (muted, looping,
// no controls) at a fraction of the file size. The video only downloads and
// plays while it is on screen: preload="none" keeps the browser from fetching
// it at page load, and the observer starts it shortly before it scrolls into
// view. Readers who ask for reduced motion get the still frame and controls.
export function LoopVideo({
  src,
  poster,
  width,
  height,
  alt,
  className,
}: LoopVideoProps) {
  const ref = useRef<HTMLVideoElement>(null);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    // React does not always set the muted attribute, and browsers only allow
    // autoplay of muted video.
    video.muted = true;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setReducedMotion(true);
      return;
    }

    const play = () => video.play().catch(() => {});
    if (!("IntersectionObserver" in window)) {
      play();
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) play();
        else video.pause();
      },
      { rootMargin: "200px 0px" }
    );
    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  return (
    <video
      ref={ref}
      src={src}
      poster={poster}
      width={width}
      height={height}
      aria-label={alt}
      title={alt}
      className={className}
      style={{ width: "100%", height: "auto" }}
      muted
      loop
      playsInline
      preload="none"
      controls={reducedMotion}
    />
  );
}
