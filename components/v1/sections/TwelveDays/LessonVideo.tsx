"use client";

import { useEffect, useRef, useState } from "react";

/**
 * A lesson video behind an open door. The door is too small to watch
 * in, so it shows the video's thumbnail in a glowing yellow frame with a
 * big play button; tapping it opens the video, nearly full screen, in a
 * pop-up. The player only exists while the pop-up is open, so closing it
 * stops the video.
 *
 * A native modal <dialog>, like the raffle pop-up: focus stays inside,
 * Escape closes it, and so does clicking outside the video.
 *
 * Under the player, chips to the lesson's docs and code. They open in a
 * new tab, so the video keeps playing here.
 */
export default function LessonVideo({
  youtubeId,
  day,
  primitive,
  links = [],
}: {
  youtubeId: string;
  day: number;
  primitive: string;
  /** Chips under the player, each opened in a new tab. */
  links?: { label: string; href: string }[];
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const [playing, setPlaying] = useState(false);
  const titleId = `lesson-${day}-video-title`;

  const open = () => {
    setPlaying(true);
    ref.current?.showModal();
  };
  const close = () => ref.current?.close();

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    // Escape, the close button and the backdrop all end in "close".
    const onClose = () => setPlaying(false);
    const onClick = (e: MouseEvent) => {
      if (e.target === dialog) dialog.close();
    };
    dialog.addEventListener("close", onClose);
    dialog.addEventListener("click", onClick);
    return () => {
      dialog.removeEventListener("close", onClose);
      dialog.removeEventListener("click", onClick);
    };
  }, []);

  return (
    <>
      <button
        type="button"
        onClick={open}
        aria-label={`Play the Lesson ${day} video: ${primitive}`}
        className="group relative block aspect-video w-full shrink-0 overflow-hidden rounded-md border-[3px] border-[#020202] bg-[#020202] shadow-[4px_4px_0_#020202] outline-none focus-visible:ring-4 focus-visible:ring-[#020202] focus-visible:ring-offset-2"
      >
        {/* hqdefault exists for every video; it's 4:3 with bars, so
            cover-crop it to 16:9. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={`https://i.ytimg.com/vi/${youtubeId}/hqdefault.jpg`}
          alt=""
          loading="lazy"
          className="absolute inset-0 h-full w-full object-cover opacity-90 transition-opacity group-hover:opacity-100"
        />
        {/* The highlighted frame, pulsing to say "tap me". */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-[3px] border-[5px] border-[#F7DA10] motion-safe:animate-lesson-glow"
        />
        <span
          aria-hidden="true"
          className="absolute left-1/2 top-1/2 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-[3px] border-[#020202] bg-[#F7DA10] shadow-[3px_3px_0_#020202] transition-transform group-hover:scale-110"
        >
          <svg viewBox="0 0 24 24" className="ml-1 h-6 w-6" fill="#020202">
            <path d="M6 4l15 8-15 8z" />
          </svg>
        </span>
        <span
          aria-hidden="true"
          className="absolute bottom-2 left-2 rounded border-2 border-[#020202] bg-[#F7DA10] px-2 py-0.5 font-v1Label text-[11px] uppercase tracking-[0.08em] text-[#020202]"
        >
          Watch the lesson
        </span>
      </button>

      <dialog
        ref={ref}
        aria-labelledby={titleId}
        className="m-auto w-[calc(100%-24px)] max-w-[min(1280px,calc((100dvh-140px)*16/9))] overflow-visible rounded-xl border-[3px] border-[#020202] bg-[#F7DA10] p-0 text-[#020202] shadow-[8px_8px_0_#020202] backdrop:bg-[#020202]/80"
      >
        <div className="flex flex-col gap-3 p-3 sm:p-4">
          <div className="flex items-center justify-between gap-3">
            <p id={titleId} className="font-v1Label text-[13px]">
              Lesson {day} · {primitive}
            </p>
            <button
              type="button"
              onClick={close}
              aria-label="Close the video"
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md border-2 border-[#020202] bg-white text-[18px] leading-none hover:bg-[#020202] hover:text-white focus-visible:outline focus-visible:outline-4 focus-visible:outline-offset-2 focus-visible:outline-[#020202]"
            >
              <span aria-hidden="true">×</span>
            </button>
          </div>
          <div className="aspect-video w-full overflow-hidden rounded-md border-2 border-[#020202] bg-[#020202]">
            {playing && (
              <iframe
                src={`https://www.youtube-nocookie.com/embed/${youtubeId}?autoplay=1&rel=0&playsinline=1`}
                title={`Lesson ${day}: ${primitive}`}
                allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
                allowFullScreen
                className="h-full w-full border-0"
              />
            )}
          </div>
          {links.length > 0 && (
            <ul className="flex flex-wrap gap-2 pl-0">
              {links.map((l) => (
                <li key={l.href} className="list-none">
                  <a
                    href={l.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full border-2 border-[#020202] bg-white px-3 py-1 font-v1Label text-[13px] text-[#020202] shadow-[2px_2px_0_#020202] transition-colors hover:bg-[#020202] hover:text-white focus-visible:outline focus-visible:outline-4 focus-visible:outline-offset-2 focus-visible:outline-[#020202]"
                  >
                    {l.label} <span aria-hidden="true">↗</span>
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>
      </dialog>
    </>
  );
}
