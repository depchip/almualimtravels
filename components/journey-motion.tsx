"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { Pause, Play } from "lucide-react";

/** Decorative motion is optional; server-rendered content is always readable. */
export function JourneyMotion() {
  const path = usePathname();
  const [paused, setPaused] = useState(false);
  const ring = useRef<HTMLDivElement>(null);
  const progress = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const site = document.querySelector<HTMLElement>(".journey-site");
    if (!site) return;
    site.dataset.motionPaused = String(paused);
    return () => {
      delete site.dataset.motionPaused;
    };
  }, [paused]);

  useEffect(() => {
    const media = matchMedia("(prefers-reduced-motion: reduce)");
    let cleanup = () => {};
    const setup = () => {
      cleanup();
      if (media.matches || paused) return;
      const site = document.querySelector<HTMLElement>(".journey-site");
      if (!site) return;
      const targets = [
        ...site.querySelectorAll<HTMLElement>(
          'main [data-ui="section-heading"], main .motion-reveal, main .journey-original-promises > div, main .gold-ring:not(:has(.motion-reveal)), main .journey-page-hero-panel, main .journey-package-hero-panel',
        ),
      ].filter((el) => !el.parentElement?.closest(".motion-reveal"));
      targets.forEach((el, i) => {
        el.classList.add("journey-reveal");
        el.style.setProperty("--reveal-delay", `${(i % 3) * 0.08}s`);
      });
      let observer: IntersectionObserver | undefined;
      // Native timelines drive the reveal when supported. IO is the older-browser fallback.
      if (
        !CSS.supports(
          "(animation-timeline: view()) and (animation-range: entry)",
        )
      ) {
        observer = new IntersectionObserver(
          (entries) => {
            entries.forEach((entry) => {
              if (entry.isIntersecting) {
                entry.target.classList.add("journey-visible");
                observer?.unobserve(entry.target);
              }
            });
          },
          { threshold: 0.08, rootMargin: "0px 0px -24px 0px" },
        );
        targets.forEach((el) => {
          if (el.getBoundingClientRect().top > innerHeight) {
            el.classList.add("journey-reveal-pending");
            observer?.observe(el);
          }
        });
      }
      const fine = matchMedia("(hover: hover) and (pointer: fine)");
      let frame = 0;
      const pointer = (event: PointerEvent) => {
        if (!fine.matches || !ring.current) return;
        cancelAnimationFrame(frame);
        frame = requestAnimationFrame(() => {
          if (!ring.current) return;
          ring.current.style.transform = `translate3d(${event.clientX - 20}px, ${event.clientY - 20}px, 0)`;
          ring.current.dataset.visible = "true";
          ring.current.dataset.active = String(
            !!(event.target as Element)?.closest(
              "a,button,input,select,textarea,summary",
            ),
          );
        });
      };
      const leave = () => {
        if (ring.current) ring.current.dataset.visible = "false";
      };
      const updateProgress = () => {
        const height = document.documentElement.scrollHeight - innerHeight;
        if (progress.current)
          progress.current.style.scale = `${height > 0 ? scrollY / height : 0} 1`;
      };
      const nativeScroll = CSS.supports("animation-timeline: scroll()");
      if (!nativeScroll) {
        updateProgress();
        window.addEventListener("scroll", updateProgress, { passive: true });
        window.addEventListener("resize", updateProgress);
      }
      document.addEventListener("pointermove", pointer, { passive: true });
      document.addEventListener("pointerleave", leave);
      cleanup = () => {
        observer?.disconnect();
        cancelAnimationFrame(frame);
        document.removeEventListener("pointermove", pointer);
        document.removeEventListener("pointerleave", leave);
        window.removeEventListener("scroll", updateProgress);
        window.removeEventListener("resize", updateProgress);
        targets.forEach((el) => el.classList.remove("journey-reveal-pending"));
        leave();
      };
    };
    setup();
    media.addEventListener("change", setup);
    return () => {
      cleanup();
      media.removeEventListener("change", setup);
    };
  }, [path, paused]);

  return (
    <>
      <div
        ref={progress}
        className="journey-scroll-progress"
        aria-hidden="true"
      />
      <div ref={ring} className="journey-cursor-ring" aria-hidden="true" />
      <button
        className="journey-motion-toggle"
        onClick={() => setPaused((value) => !value)}
        aria-label={
          paused ? "Play decorative animations" : "Pause decorative animations"
        }
      >
        {paused ? (
          <Play size={13} aria-hidden="true" />
        ) : (
          <Pause size={13} aria-hidden="true" />
        )}
        <span>{paused ? "Play motion" : "Pause motion"}</span>
      </button>
    </>
  );
}

export function JourneyMarquee() {
  const words = [
    "Hajj",
    "Umrah",
    "Scholar-led guidance",
    "Family-ready journeys",
    "Discover Pakistan",
    "International tours",
    "Travel with purpose",
  ];
  return (
    <div className="journey-marquee" aria-label={words.join(" · ")}>
      <div className="journey-marquee-track" aria-hidden="true">
        {[0, 1].map((copy) => (
          <div className="journey-marquee-group" key={copy}>
            {[...words, ...words].map((word, i) => (
              <span key={i}>
                {word}
                <i />
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

export function JourneyParticles() {
  return (
    <div className="journey-particles" aria-hidden="true">
      {Array.from({ length: 22 }, (_, i) => (
        <i
          key={i}
          style={{
            left: `${(i * 37 + 11) % 100}%`,
            top: `${(i * 23 + 8) % 94}%`,
            animationDuration: `${16 + (i % 8) * 3}s`,
            animationDelay: `${-i * 1.3}s`,
          }}
        />
      ))}
    </div>
  );
}
