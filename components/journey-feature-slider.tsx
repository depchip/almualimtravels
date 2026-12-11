"use client";

import {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/lib/site";

const slides = [
  {
    title: "Makkah",
    desktopImage: "/assets/media/images/hero/makkah-dawn-2k.webp",
    headline: ["Makkah", "Guided Umrah"],
    eyebrow: "Sacred Travel, Guided Properly",
    image: siteConfig.assets.media.makkahImages[3],
    webp: "/assets/media/images/makkah/makkah-dawn.webp",
    card: "/assets/media/images/makkah/makkah-dawn-card.webp",
    alt: "The Kaaba and the illuminated Grand Mosque after dawn prayer",
    description:
      "Plan your Hajj, Umrah, or tour with clarity, trust, and real guidance.",
    cardTitle: "Makkah — For Pilgrims and Families",
    cardDescription:
      "Book with a team that helps you prepare before you travel, not just after you pay.",
    href: "/umrah-with-guidance",
    action: "Explore Guided Umrah",
    tags: [
      "Scholar-led guidance",
      "Thoughtfully planned",
      "Family-ready journeys",
    ],
  },
  {
    title: "Madinah",
    desktopImage: "/assets/media/images/hero/madinah-journey-2k.webp",
    headline: ["Madinah", "A Place of Peace"],
    eyebrow: "A Journey of Peace and Reflection",
    image: siteConfig.assets.media.madinahImages[3],
    webp: "/assets/media/images/madinah/madinah-journey.webp",
    card: "/assets/media/images/madinah/madinah-journey.webp",
    alt: "Al-Masjid an-Nabawi and the city of Madinah",
    description:
      "Make time for Madinah with a thoughtfully arranged Umrah journey, comfortable stays, and support along the way.",
    cardTitle: "Madinah — Moments of Peace",
    cardDescription:
      "Explore Makkah and Madinah packages arranged around your journey.",
    href: "/umrah-packages",
    action: "View Umrah Packages",
    tags: ["Makkah & Madinah", "Comfortable stays", "Travel with support"],
  },
  {
    title: "Pakistan Tours",
    photoCredit: { name: "Adil Riaz", source: "https://commons.wikimedia.org/wiki/File:Upper_kachura.jpg" },
    desktopImage: "/assets/media/images/hero/skardu-kachura-desktop.webp",
    headline: ["Explore", "Pakistan"],
    eyebrow: "Discover the Beauty of Pakistan",
    image: "/assets/media/images/hero/skardu-kachura.webp",
    webp: undefined,
    card: "/assets/media/images/hero/skardu-kachura-card.webp",
    alt: "Turquoise waters of Upper Kachura Lake surrounded by mountains in Skardu, Pakistan",
    description:
      "From Hunza’s mountain scenery to Skardu’s unforgettable landscapes, discover Pakistan with a journey planned for you.",
    cardTitle: "Pakistan — Closer to Nature",
    cardDescription:
      "Discover domestic tours for families, groups, and your next escape.",
    href: "/domestic-tours",
    action: "Explore Pakistan Tours",
    tags: ["Hunza & Skardu", "Family adventures", "Thoughtful itineraries"],
  },
  {
    title: "World Tours",
    desktopImage: "/assets/media/images/hero/world-tour-2k.webp",
    headline: ["Discover", "the World"],
    eyebrow: "New Places, Lasting Memories",
    image: "/assets/media/images/hero/world-tour.webp",
    webp: undefined,
    card: "/assets/media/images/hero/world-tour-card.webp",
    alt: "Istanbul’s historic skyline across the Bosphorus",
    description:
      "Explore international destinations with thoughtful itineraries, comfortable travel arrangements, and a team to help you plan.",
    cardTitle: "The World — Yours to Explore",
    cardDescription:
      "Explore international tours and ask us about your preferred destination.",
    href: "/international-tours",
    action: "Explore World Tours",
    tags: [
      "International destinations",
      "Custom travel planning",
      "Memorable experiences",
    ],
  },
  {
    title: "Ticketing Services",
    desktopImage: "/assets/media/images/hero/ticketing-takeoff-desktop.webp",
    headline: ["Book Your", "Next Flight"],
    focalPoint: "ticketing",
    eyebrow: "Your Next Journey Starts Here",
    image: "/assets/media/images/hero/ticketing-takeoff.webp",
    webp: undefined,
    card: "/assets/media/images/hero/ticketing-takeoff-card.webp",
    alt: "A passenger jet climbing into blue sky after takeoff",
    description:
      "Share your destination and travel dates. Our team can help you explore flight options and arrange your next booking.",
    cardTitle: "Air Tickets — Let’s Get You There",
    cardDescription:
      "Speak with our team about routes, dates, and airline ticket bookings.",
    href: "/contact?service=Ticketing#travel-inquiry",
    action: "Enquire About Flights",
    tags: ["Domestic & international", "Flight options", "Personal assistance"],
  },
  {
    title: "Worldwide Visa Services",
    desktopImage: "/assets/media/images/hero/visa-services-2k.webp",
    headline: ["Worldwide", "Visa Services"],
    focalPoint: "visa",
    eyebrow: "Prepare for What’s Ahead",
    image: "/assets/media/images/hero/visa-services.webp",
    webp: undefined,
    card: "/assets/media/images/hero/visa-services-card.webp",
    alt: "Passport and travel documents beside an airplane window",
    description:
      "Planning a trip abroad? Ask our team about destination-specific visa requirements, documentation, and application support.",
    cardTitle: "Visa Support — Across the Globe",
    cardDescription:
      "Get help understanding documentation and the next steps for your destination.",
    href: "/contact?service=Visa#travel-inquiry",
    action: "Enquire About Visas",
    tags: [
      "Destination-specific guidance",
      "Document preparation",
      "Application support",
    ],
  },
];

type HeroState = {
  active: number;
  goTo: (index: number) => void;
  setHovered: (value: boolean) => void;
  setFocused: (value: boolean) => void;
  announcement: string;
};
const HeroContext = createContext<HeroState | null>(null);
function useHero() {
  const value = useContext(HeroContext);
  if (!value) throw new Error("Hero slides need JourneyHero");
  return value;
}

export function JourneyHero({ children }: { children: ReactNode }) {
  const [active, setActive] = useState(0);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [visible, setVisible] = useState(true);
  const [announcement, setAnnouncement] = useState("");
  const section = useRef<HTMLElement>(null);
  const goTo = (index: number) => {
    const next = (index + slides.length) % slides.length;
    setActive(next);
    setAnnouncement(
      `${slides[next].title}, slide ${next + 1} of ${slides.length}`,
    );
  };
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => setVisible(entry.isIntersecting),
      { threshold: 0 },
    );
    if (section.current) observer.observe(section.current);
    return () => observer.disconnect();
  }, []);
  useEffect(() => {
    const reduce = matchMedia("(prefers-reduced-motion: reduce)");
    const site = document.querySelector(".journey-site");
    let timer: ReturnType<typeof setInterval> | undefined;
    const sync = () => {
      clearInterval(timer);
      if (
        !hovered &&
        !focused &&
        visible &&
        !reduce.matches &&
        !document.hidden &&
        site?.getAttribute("data-motion-paused") !== "true"
      ) {
        timer = setInterval(
          () => setActive((value) => (value + 1) % slides.length),
          7000,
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
  }, [hovered, focused, visible]);

  return (
    <HeroContext.Provider
      value={{ active, goTo, setHovered, setFocused, announcement }}
    >
      <section
        ref={section}
        className="journey-hero journey-original-hero"
        aria-labelledby="journey-title"
        aria-roledescription="carousel"
        aria-label="AlMuallim travel services"
        onFocusCapture={() => setFocused(true)}
        onBlurCapture={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget))
            setFocused(false);
        }}
      >
        {children}
      </section>
    </HeroContext.Provider>
  );
}

export function JourneyHeroBackground() {
  const { active } = useHero();
  return (
    <div className="journey-hero-backgrounds" aria-hidden="true">
      {slides.map((slide, i) => (
        <picture
          key={slide.title}
          className="journey-hero-picture journey-hero-scene"
          data-service={slide.focalPoint}
          data-active={i === active}
        >
          <source media="(min-width: 1440px)" srcSet={slide.desktopImage} type="image/webp" />
          {slide.webp && <source srcSet={slide.webp} type="image/webp" />}
          <Image
            src={slide.image}
            alt={slide.alt}
            fill
            sizes="100vw"
            loading={i === 0 ? "eager" : "lazy"}
            fetchPriority={i === 0 ? "high" : "low"}
            className="journey-hero-image"
          />
        </picture>
      ))}
    </div>
  );
}

export function JourneyHeroTags() {
  const { active } = useHero();
  return (
    <div className="journey-tags">
      {slides[active].tags.map((tag) => (
        <span key={tag}>{tag}</span>
      ))}
    </div>
  );
}
export function JourneyHeroEyebrow() {
  const { active } = useHero();
  return <p className="journey-eyebrow">{slides[active].eyebrow}</p>;
}
export function JourneyHeroHeading() {
  const { active } = useHero();
  const [first, second] = slides[active].headline;
  return (
    <h1 id="journey-title">
      <span key={first} className="journey-headline-first">
        <span className="journey-word">{first}</span>
      </span>{" "}
      <span key={second} className="journey-headline-accent">
        <span className="journey-word" style={{ animationDelay: "0.12s" }}>{second}</span>
      </span>
    </h1>
  );
}

export function JourneyHeroDetails() {
  const { active } = useHero();
  return (
    <div className="journey-service-details">
      {slides.map((slide, i) => (
        <div
          key={slide.title}
          className="journey-service-copy"
          data-active={i === active}
          aria-hidden={i !== active}
          inert={i !== active}
        >
          <p className="journey-preserved-hero-title">{slide.description}</p>
          <div className="journey-actions">
            <Link
              href={i === 0 ? "/contact" : slide.href}
              className="journey-button"
            >
              {i === 0 ? "Book Your Consultation" : slide.action}
              <ArrowUpRight size={18} aria-hidden="true" />
            </Link>
            <Link href={slide.href} className="journey-text-link">
              {i === 0 ? "See Guided Umrah" : "Find Out More"}
              <ArrowRight size={17} aria-hidden="true" />
            </Link>
          </div>
        </div>
      ))}
    </div>
  );
}

export function JourneyFeatureSlider() {
  const { active, goTo, setHovered, setFocused, announcement } = useHero();
  return (
    <div
      className="journey-feature journey-original-family"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocusCapture={() => setFocused(true)}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget))
          setFocused(false);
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
            role="group"
            aria-roledescription="slide"
            aria-label={`${i + 1} of ${slides.length}: ${slide.title}`}
          >
            <div className="journey-feature-image">
              <Image
                src={slide.card}
                fill
                sizes="(max-width: 650px) 285px, 320px"
                alt={slide.alt}
                loading={i === 0 ? "eager" : "lazy"}
              />
            </div>
            {slide.photoCredit && (
              <p data-photo-credit className="mt-1.5 text-[10px] text-slate-300">
                Photo by <a href={slide.photoCredit.source} className="underline">{slide.photoCredit.name}</a>
                {" · "}
                <a href="https://creativecommons.org/licenses/by-sa/4.0/" className="underline">CC BY-SA 4.0</a>
                {" · Cropped"}
              </p>
            )}
            <p className="journey-feature-category">
              {String(i + 1).padStart(2, "0")} / 06 · {slide.title}
            </p>
            <div className="journey-feature-body">
              <div>
                <h2>{slide.cardTitle}</h2>
                <p>{slide.cardDescription}</p>
              </div>
              <Link
                href={slide.href}
                className="journey-circle"
                aria-label={slide.action}
                tabIndex={i === active ? 0 : -1}
              >
                <ArrowUpRight size={18} aria-hidden="true" />
              </Link>
            </div>
          </div>
        ))}
      </div>
      <div className="journey-six-slide-controls">
        <button
          className="journey-slide-arrow"
          onClick={() => goTo(active - 1)}
          aria-label="Previous hero slide"
        >
          <ArrowLeft size={14} aria-hidden="true" />
        </button>
        <div className="journey-slider-dots" aria-label="Choose a hero slide">
          {slides.map((slide, i) => (
            <button
              key={slide.title}
              onClick={() => goTo(i)}
              aria-label={`Show ${slide.title}`}
              aria-pressed={i === active}
            />
          ))}
        </div>
        <button
          className="journey-slide-arrow"
          onClick={() => goTo(active + 1)}
          aria-label="Next hero slide"
        >
          <ArrowRight size={14} aria-hidden="true" />
        </button>
      </div>
      <p className="sr-only" role="status" aria-live="polite">
        {announcement}
      </p>
    </div>
  );
}
