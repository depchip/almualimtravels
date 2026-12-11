"use client";

import { Maximize2, X } from "lucide-react";
import { type ReactNode, useRef } from "react";

export function GalleryImageViewer({ src, label, children, className = "absolute inset-0 block", showExpandIcon = true }: {
  src: string;
  label: string;
  children: ReactNode;
  className?: string;
  showExpandIcon?: boolean;
}) {
  const viewer = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLAnchorElement>(null);

  return (
    <>
      <a
        ref={trigger}
        href={src}
        aria-label={`Open full image: ${label}`}
        aria-haspopup="dialog"
        className={`${className} focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-[#ffda39]`}
        onClick={(event) => {
          if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || !viewer.current?.showModal) return;
          event.preventDefault();
          viewer.current.showModal();
        }}
      >
        {children}
        {showExpandIcon && <span className="absolute right-3 top-3 grid size-10 place-items-center rounded-full bg-black/70 text-white">
          <Maximize2 size={17} aria-hidden="true" />
        </span>}
      </a>
      <dialog
        ref={viewer}
        aria-label={label}
        onClose={() => trigger.current?.focus({ preventScroll: true })}
        onClick={(event) => {
          if (event.target === event.currentTarget) event.currentTarget.close();
        }}
        className="fixed inset-0 m-auto max-h-[95dvh] max-w-[96vw] overflow-auto rounded-2xl bg-slate-950 p-2 text-white backdrop:bg-black/85"
      >
        <div className="relative">
          <form method="dialog">
            <button
              type="submit"
              aria-label="Close photo"
              className="absolute right-2 top-2 grid size-11 place-items-center rounded-full bg-black/75 text-white hover:bg-black focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#ffda39]"
            >
              <X size={22} aria-hidden="true" />
            </button>
          </form>
          {/* The viewer displays the original file without image optimization. */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={src} alt={label} loading="lazy" className="block max-h-[89dvh] max-w-[calc(96vw-1rem)] rounded-xl object-contain" />
        </div>
      </dialog>
    </>
  );
}
