import Image from "next/image";
import { cn } from "@/utils/v1/cn";

export default function ProductShot({
  src,
  alt,
  width,
  height,
  caption,
  priority = false,
  className,
  sizes = "(max-width: 1024px) 100vw, 1120px",
}: {
  src: string;
  alt: string;
  width: number;
  height: number;
  caption?: string;
  priority?: boolean;
  className?: string;
  sizes?: string;
}) {
  return (
    <figure className={cn("flex min-w-0 flex-col gap-3", className)}>
      <div className="overflow-hidden rounded-md border border-v1-frost/15 bg-[#0b0b0b]">
        <Image
          src={src}
          alt={alt}
          width={width}
          height={height}
          priority={priority}
          sizes={sizes}
          className="h-auto w-full"
        />
      </div>
      {caption ? (
        <figcaption className="text-v1-body-sm text-v1-frost/60">
          {caption}
        </figcaption>
      ) : null}
    </figure>
  );
}
