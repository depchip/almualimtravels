import type { CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowRight, ArrowUpRight, Check } from "lucide-react";
import { JourneyFeatureSlider } from "@/components/journey-feature-slider";
import { JourneyMarquee, JourneyParticles } from "@/components/journey-motion";
import { siteConfig } from "@/lib/site";
import { LatestPosts } from "@/components/blog/latest-posts";
import { HajjPosterBanner } from "@/components/hajj-poster-banner";
import { UmrahPosterBanner } from "@/components/umrah-poster-banner";
import { HajjTrainingPosters } from "@/components/hajj-training-posters";
import { SacredGallery } from "@/components/sacred-gallery";
import {
  ClientVideoReviewsSection,
  FinalCTASection,
  FeaturedPackages,
  GoogleReviewsSection,
  GuidedUmrahHighlight,
  HomeTrainingSection,
  ProblemSection,
  ServicesOverview,
  SolutionSection,
  TestimonialsSection,
  TrustBand,
  WhyChooseUsSection,
} from "@/components/site-sections";

const trustPoints = [
  "Clear preparation before you leave",
  "Support during the sacred journey",
  "Packages for Umrah, Hajj, and tours",
];

export function JourneyHome() {
  return (
    <div className="journey-home journey-content-restored">
      <section
        className="journey-hero journey-original-hero"
        aria-labelledby="journey-title"
      >
        <picture className="journey-hero-picture">
          <source
            srcSet="/assets/media/images/makkah/makkah-hero.webp"
            type="image/webp"
          />
          <Image
            src={siteConfig.assets.media.makkahImages[3]}
            alt="Makkah view"
            fill
            loading="eager"
            fetchPriority="high"
            sizes="100vw"
            className="journey-hero-image"
          />
        </picture>
        <div className="journey-hero-shade" />
        <JourneyParticles />
        <div className="journey-hero-top">
          <span className="journey-kicker">
            <span className="journey-status" /> YOUR JOURNEY. OUR
            RESPONSIBILITY.
          </span>
          <div className="journey-tags">
            <span>Scholar-led guidance</span>
            <span>Thoughtfully planned</span>
            <span>Family-ready journeys</span>
          </div>
        </div>
        <div className="journey-hero-bottom">
          <div className="journey-hero-copy">
            <p className="journey-eyebrow">Sacred Travel, Guided Properly</p>
            <h1 id="journey-title">
              <span className="journey-headline-first">
                <span
                  className="journey-word"
                  style={{ animationDelay: "0.35s" }}
                >
                  Your
                </span>{" "}
                <span
                  className="journey-word"
                  style={{ animationDelay: "0.47s" }}
                >
                  Journey.
                </span>
              </span>
              <span className="journey-headline-accent">
                <span
                  className="journey-word"
                  style={{ animationDelay: "0.65s" }}
                >
                  Our
                </span>{" "}
                <span
                  className="journey-word"
                  style={{ animationDelay: "0.77s" }}
                >
                  Responsibility.
                </span>
              </span>
            </h1>
            <p className="journey-preserved-hero-title">
              Plan your Hajj, Umrah, or tour with clarity, trust, and real
              guidance.
            </p>
            <div className="journey-actions">
              <Link href="/contact" className="journey-button">
                Book Your Consultation{" "}
                <ArrowUpRight size={18} aria-hidden="true" />
              </Link>
              <Link href="/umrah-with-guidance" className="journey-text-link">
                See Guided Umrah <ArrowRight size={17} aria-hidden="true" />
              </Link>
            </div>
          </div>
          <JourneyFeatureSlider />
        </div>
        <div className="journey-hero-foot">
          <a href="#journeys">
            <ArrowDown size={14} aria-hidden="true" /> SCROLL TO EXPLORE
          </a>
          <span>BASED IN KARACHI. TRAVELING WITH PURPOSE.</span>
        </div>
      </section>
      <JourneyMarquee />
      <section
        className="journey-wrap journey-original-promises"
        aria-labelledby="journey-promises-title"
      >
        <div className="journey-preserved-introduction">
          <p>
            {"AlMuallim Travels helps pilgrims, families, and travelers book with confidence through scholar-led support, practical preparation, and carefully managed journeys from start to finish."
              .split(" ")
              .map((word, index, words) => (
                <span
                  key={index}
                  className="journey-reading-word"
                  style={
                    {
                      "--word-start": `${(index / words.length) * 75}%`,
                      "--word-end": `${((index + 1) / words.length) * 75 + 25}%`,
                    } as CSSProperties
                  }
                >
                  {word}{" "}
                </span>
              ))}
          </p>
          <p>
            Speak with us about Hajj, Umrah, domestic tours, international
            tours, or training sessions.
          </p>
        </div>
        <div>
          <h2 id="journey-promises-title">What You Get</h2>
          <ul>
            {trustPoints.map((point) => (
              <li key={point}>
                <Check size={18} aria-hidden="true" />
                {point}
              </li>
            ))}
          </ul>
        </div>
      </section>
      {/* Keep the complete original homepage content and its original data sources. */}
      <div className="journey-original-content">
        <div data-home-section="trust">
          <TrustBand />
        </div>
        <div data-home-section="hajj-posters">
          <HajjPosterBanner />
        </div>
        <div data-home-section="umrah-poster">
          <UmrahPosterBanner />
        </div>
        <div data-home-section="planning-concerns">
          <ProblemSection />
        </div>
        <div data-home-section="planning-support">
          <SolutionSection />
        </div>
        <div data-home-section="services" id="journeys">
          <ServicesOverview />
        </div>
        <div data-home-section="featured-packages">
          <FeaturedPackages />
        </div>
        <div data-home-section="why-almuallim">
          <WhyChooseUsSection />
        </div>
        <div data-home-section="guided-umrah">
          <GuidedUmrahHighlight />
        </div>
        <div data-home-section="makkah-gallery">
          <SacredGallery
            eyebrow="Sacred Places"
            title="Moments from Makkah"
            description="A glimpse of the sacred surroundings that make the Umrah journey deeply memorable and spiritually uplifting."
            images={[...siteConfig.assets.media.makkahImages]}
          />
        </div>
        <div data-home-section="madinah-gallery">
          <SacredGallery
            eyebrow="Sacred Places"
            title="Moments from Madinah"
            description="A visual reflection of the sacred places that inspire preparation, reverence, and anticipation before Hajj and Umrah."
            images={[...siteConfig.assets.media.madinahImages]}
          />
        </div>
        <div data-home-section="training">
          <HomeTrainingSection />
        </div>
        <div data-home-section="training-posters">
          <HajjTrainingPosters />
        </div>
        <div data-home-section="blog">
          <LatestPosts />
        </div>
        <div data-home-section="google-reviews">
          <GoogleReviewsSection />
        </div>
        <div data-home-section="client-videos">
          <ClientVideoReviewsSection />
        </div>
        <div data-home-section="testimonials">
          <TestimonialsSection />
        </div>
        <div data-home-section="consultation">
          <FinalCTASection />
        </div>
      </div>
    </div>
  );
}
