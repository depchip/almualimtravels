"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/lib/site";

const slides = [
  {
    image: siteConfig.assets.media.madinahImages[3],
    webp: "/assets/media/images/madinah/madinah-journey.webp",
    alt: "Madinah view",
    title: "For Pilgrims and Families",
    description:
      "Book with a team that helps you prepare before you travel, not just after you pay.",
    href: "/about",
    label: "Learn about AlMuallim Travels",
  },
  {
    image: siteConfig.assets.media.makkahImages[3],
    webp: "/assets/media/images/makkah/makkah-hero.webp",
    alt: "Makkah view",
    title: "Scholar-led Umrah",
    description:
      "Clear preparation, practical guidance, and support for your sacred journey.",
    href: "/umrah-with-guidance",
    label: "Explore guided Umrah",
  },
  {
    image: siteConfig.assets.media.madinahImages[2],
    webp: undefined,
    alt: "Sacred surroundings in Madinah",
    title: "Your Journey, Thoughtfully Planned",
    description:
      "Explore Hajj packages with preparation and dependable support.",
    href: "/hajj-packages",
    label: "Explore Hajj packages",
  },
];

export function JourneyFeatureSlider() {
  const [active, setActive] = useState(0);
  const [interacting, setInteracting] = useState(false);
  useEffect(() => {
    const reduce = matchMedia("(prefers-reduced-motion: reduce)");
    const site = document.querySelector(".journey-site");
    let timer: ReturnType<typeof setInterval> | undefined;
    const sync = () => {
      clearInterval(timer);
      if (
        !interacting &&
        !reduce.matches &&
        !document.hidden &&
        site?.getAttribute("data-motion-paused") !== "true"
      ) {
        timer = setInterval(
          () => setActive((value) => (value + 1) % slides.length),
          5500,
        );
      }
    };
    const observer = new MutationObserver(sync);
    if (site)
      observer.observe(site, {
        attributes: true,
        attributeFilter: ["data-motion-paused"],
      });
    reduce.addEventListener("change", sync);
    document.addEventListener("visibilitychange", sync);
    sync();
    return () => {
      clearInterval(timer);
      observer.disconnect();
      reduce.removeEventListener("change", sync);
      document.removeEventListener("visibilitychange", sync);
    };
  }, [interacting]);

  return (
    <div
      className="journey-feature journey-original-family"
      aria-roledescription="carousel"
      aria-label="Explore AlMuallim journeys"
      onMouseEnter={() => setInteracting(true)}
      onMouseLeave={() => setInteracting(false)}
      onFocusCapture={() => setInteracting(true)}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget))
          setInteracting(false);
      }}
    >
      <div className="journey-feature-slides">
        {slides.map((slide, i) => (
          <div
            key={slide.title}
            className="journey-feature-slide"
            data-active={i === active}
            aria-hidden={i !== active}
            inert={i !== active}
          >
            <div className="journey-feature-image">
              <picture>
                {slide.webp && <source srcSet={slide.webp} type="image/webp" />}
                <Image
                  src={slide.image}
                  fill
                  sizes="(max-width: 650px) 285px, 320px"
                  alt={slide.alt}
                  loading={i === 0 ? "eager" : "lazy"}
                />
              </picture>
            </div>
            <div className="journey-feature-body">
              <div>
                <h2>{slide.title}</h2>
                <p>{slide.description}</p>
              </div>
              <Link
                href={slide.href}
                className="journey-circle"
                aria-label={slide.label}
                tabIndex={i === active ? 0 : -1}
              >
                <ArrowUpRight size={18} aria-hidden="true" />
              </Link>
            </div>
          </div>
        ))}
      </div>
      <div
        className="journey-slider-dots"
        aria-label="Choose a featured journey"
      >
        {slides.map((slide, i) => (
          <button
            key={slide.title}
            onClick={() => setActive(i)}
            aria-label={`Show ${slide.title}`}
            aria-pressed={i === active}
          />
        ))}
      </div>
    </div>
  );
}
