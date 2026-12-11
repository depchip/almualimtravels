"use client";

import { useRef, useState } from "react";
import { Play } from "lucide-react";

export function TourHighlightVideo({ src, poster, title }: {
  src: string;
  poster: string;
  title: string;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [started, setStarted] = useState(false);

  function startPlayback() {
    const video = videoRef.current;
    if (!video) return;

    setStarted(true);
    video.focus();
    void video.play().catch(() => {
      // Leave native controls available if the visitor needs to retry.
    });
  }

  return (
    <figure className="rounded-[2rem] bg-primary p-3 shadow-glow">
      <div className="relative overflow-hidden rounded-[1.5rem] bg-black">
        <video
          ref={videoRef}
          src={src}
          poster={poster}
          controls={started}
          preload="none"
          playsInline
          tabIndex={started ? 0 : -1}
          aria-label={title}
          className={`block aspect-[4/5] w-full ${started ? "object-contain" : "object-cover"}`}
        />
        {!started && (
          <button
            type="button"
            onClick={startPlayback}
            aria-label={`Play ${title}`}
            className="group absolute inset-0 flex items-center justify-center bg-black/10 transition-colors hover:bg-black/25 focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-[#ffda39]"
          >
            <span className="grid size-16 place-items-center rounded-full bg-[#ffda39] text-slate-950 shadow-lg transition-transform motion-safe:group-hover:scale-105">
              <Play aria-hidden="true" className="ml-0.5 size-6 fill-current" />
            </span>
          </button>
        )}
      </div>
      <figcaption className="px-2 pb-1 pt-3 text-sm font-semibold text-white">{title}</figcaption>
    </figure>
  );
}
