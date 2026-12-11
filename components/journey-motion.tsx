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
      let tilted: HTMLElement | null = null;
      const resetTilt = () => {
        if (tilted)
          tilted.style.transform =
            "perspective(900px) rotateX(0deg) rotateY(0deg)";
        tilted = null;
      };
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
          const surface = (event.target as Element)?.closest<HTMLElement>(
            "[data-motion-tilt-surface]",
          );
          const layer =
            surface?.querySelector<HTMLElement>("[data-motion-tilt-layer]") ??
            null;
          if (layer !== tilted) resetTilt();
          if (surface && layer) {
            tilted = layer;
            // Measure the stationary clipping frame, never the animated image.
            const rect = surface.getBoundingClientRect();
            const x = Math.max(
              -0.5,
              Math.min(0.5, (event.clientX - rect.left) / rect.width - 0.5),
            );
            const y = Math.max(
              -0.5,
              Math.min(0.5, (event.clientY - rect.top) / rect.height - 0.5),
            );
            layer.style.transform = `perspective(900px) rotateX(${-y * 3}deg) rotateY(${x * 3}deg)`;
          }
        });
      };
      const leave = () => {
        if (ring.current) ring.current.dataset.visible = "false";
        resetTilt();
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
      window.addEventListener("scroll", resetTilt, { passive: true });
      window.addEventListener("blur", leave);
      cleanup = () => {
        observer?.disconnect();
        cancelAnimationFrame(frame);
        document.removeEventListener("pointermove", pointer);
        document.removeEventListener("pointerleave", leave);
        window.removeEventListener("scroll", resetTilt);
        window.removeEventListener("blur", leave);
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

/** Count only real figures from siteConfig, once when they become visible. */
export function JourneyCount({
  value,
  decimals = 0,
}: {
  value: number;
  decimals?: number;
}) {
  const node = useRef<HTMLSpanElement>(null);
  const [display, setDisplay] = useState(value.toFixed(decimals));
  useEffect(() => {
    const media = matchMedia("(prefers-reduced-motion: reduce)");
    const site = document.querySelector(".journey-site");
    let frame = 0;
    let observer: IntersectionObserver | undefined;
    const finish = () => {
      cancelAnimationFrame(frame);
      setDisplay(value.toFixed(decimals));
    };
    const preferenceChanged = () => {
      if (
        media.matches ||
        site?.getAttribute("data-motion-paused") === "true"
      ) {
        observer?.disconnect();
        finish();
      }
    };
    if (!media.matches && site?.getAttribute("data-motion-paused") !== "true") {
      observer = new IntersectionObserver(
        (entries) => {
          if (!entries.some((entry) => entry.isIntersecting)) return;
          observer?.disconnect();
          const start = performance.now();
          const tick = (now: number) => {
            const progress = Math.min(1, (now - start) / 1800);
            setDisplay(
              (value * (1 - Math.pow(1 - progress, 3))).toFixed(decimals),
            );
            if (progress < 1) frame = requestAnimationFrame(tick);
          };
          frame = requestAnimationFrame(tick);
        },
        { threshold: 0.5 },
      );
      if (node.current) observer.observe(node.current);
    }
    const preferences = new MutationObserver(preferenceChanged);
    if (site)
      preferences.observe(site, {
        attributes: true,
        attributeFilter: ["data-motion-paused"],
      });
    media.addEventListener("change", preferenceChanged);
    return () => {
      observer?.disconnect();
      preferences.disconnect();
      cancelAnimationFrame(frame);
      media.removeEventListener("change", preferenceChanged);
    };
  }, [value, decimals]);
  return (
    <span ref={node} aria-label={value.toFixed(decimals)}>
      {display}
    </span>
  );
}
