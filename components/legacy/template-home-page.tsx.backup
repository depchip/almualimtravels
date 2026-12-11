import Image from "next/image";
import Link from "next/link";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Check,
  Compass,
  HeartHandshake,
  MapPin,
  ShieldCheck,
  Star,
} from "lucide-react";
import { allPackages } from "@/lib/packages";
import { siteConfig } from "@/lib/site";
import testimonials from "@/data/testimonials.json";
import videos from "@/data/videos.json";
import { VideoCard } from "@/components/video-card";
import { InquiryForm } from "@/components/inquiry-form";
import { LatestPosts } from "@/components/blog/latest-posts";
const media = {
  ...siteConfig.assets.media,
  makkahImages: [
    ...siteConfig.assets.media.makkahImages.slice(0, 3),
    "/assets/media/images/makkah/makkah-hero.webp",
  ],
  madinahImages: [
    ...siteConfig.assets.media.madinahImages.slice(0, 3),
    "/assets/media/images/madinah/madinah-journey.webp",
  ],
};
const services = [
  ["Umrah", "A journey closer to your faith", "/umrah-packages"],
  ["Hajj", "The journey of a lifetime", "/hajj-packages"],
  [
    "Explore Pakistan",
    "Extraordinary places, closer to home",
    "/domestic-tours",
  ],
  ["Beyond borders", "Discover your next destination", "/international-tours"],
];
const faqs = [
  [
    "Can you help me choose the right package?",
    "Yes. Tell our team your travel dates, departure city, group size, and preferred comfort level. We’ll help you compare suitable Hajj, Umrah, and tour options.",
  ],
  [
    "Is guidance available for first-time pilgrims?",
    "Our guided journeys include preparation and scholar-led support. Explore Umrah with Guidance for details about Mufti Furqan Mamji’s guidance and pre-travel training.",
  ],
  [
    "Can I book for my family or a group?",
    "Yes. Contact us with your group size and requirements so we can discuss accommodation, transport, and a suitable itinerary.",
  ],
  [
    "How do I confirm availability and pricing?",
    "Open a package to view its details, then submit an inquiry or contact our team on WhatsApp. Our team will confirm current availability and the final arrangements before you book.",
  ],
];
export function JourneyHome() {
  return (
    <div className="journey-home">
      <section className="journey-hero" aria-labelledby="journey-title">
        <Image
          src={media.makkahImages[3]}
          alt="The Holy Kaaba and Masjid al-Haram in Makkah"
          fill
          priority
          sizes="100vw"
          className="journey-hero-image"
        />
        <div className="journey-hero-shade" />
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
            <p className="journey-eyebrow">MORE THAN A DESTINATION</p>
            <h1 id="journey-title">
              A journey that
              <br />
              stays <span>with you.</span>
            </h1>
            <p>
              From the sacred cities to places yet to be discovered. Travel with
              clarity, care, and a Muallim by your side.
            </p>
            <div className="journey-actions">
              <Link href="/umrah-packages" className="journey-button">
                Discover your journey <ArrowUpRight size={18} />
              </Link>
              <Link href="/umrah-with-guidance" className="journey-text-link">
                Explore guided Umrah <ArrowRight size={17} />
              </Link>
            </div>
          </div>
          <Link href="/hajj-packages" className="journey-feature">
            <div className="journey-feature-image">
              <Image
                src={media.madinahImages[3]}
                fill
                sizes="320px"
                alt="Masjid an-Nabawi in Madinah"
              />
              <span>HAJJ 2027</span>
            </div>
            <div className="journey-feature-body">
              <div>
                <h2>Your sacred journey, guided.</h2>
                <p>Explore our Hajj packages</p>
              </div>
              <span className="journey-circle">
                <ArrowUpRight size={20} />
              </span>
            </div>
            <span className="journey-feature-line" />
          </Link>
        </div>
        <div className="journey-hero-foot">
          <a href="#journeys">
            <ArrowDown size={14} /> SCROLL TO EXPLORE
          </a>
          <span>BASED IN KARACHI. TRAVELING WITH PURPOSE.</span>
        </div>
      </section>
      <div className="journey-trust journey-wrap">
        <a href={siteConfig.googleRating.url} target="_blank" rel="noreferrer">
          <span className="journey-stars" aria-label="5 out of 5 stars">
            ★★★★★
          </span>
          <strong>{siteConfig.googleRating.score.toFixed(1)}</strong>
          <span>
            {siteConfig.googleRating.totalReviews} Google reviews{" "}
            <ArrowUpRight size={14} />
          </span>
        </a>
        <span>
          <ShieldCheck /> Scholar-led journeys
        </span>
        <span>
          <BookOpen /> Preparation before departure
        </span>
        <span>
          <HeartHandshake /> Care at every step
        </span>
      </div>
      <section id="journeys" className="journey-wrap journey-section">
        <div className="journey-section-heading">
          <div>
            <p className="journey-eyebrow">FIND YOUR NEXT CHAPTER</p>
            <h2>
              Different journeys.
              <br />
              <span>The same thoughtful care.</span>
            </h2>
          </div>
          <p>
            Sacred travel, family adventures, and new discoveries. Wherever
            you’re headed, we take care of the details.
          </p>
        </div>
        <div className="journey-services">
          {services.map(([name, caption, href], index) => (
            <Link href={href} className="journey-service" key={name}>
              <span className="journey-service-number">0{index + 1}</span>
              <Compass size={28} />
              <h3>{name}</h3>
              <p>{caption}</p>
              <span className="journey-service-bottom">
                Explore journeys <ArrowUpRight size={19} />
              </span>
            </Link>
          ))}
        </div>
      </section>
      <section className="journey-wrap journey-section" id="packages">
        <div className="journey-section-heading">
          <div>
            <p className="journey-eyebrow">CHOSEN WITH YOU IN MIND</p>
            <h2>
              Journeys worth
              <br />
              <span>looking forward to.</span>
            </h2>
          </div>
          <Link className="journey-outline" href="/umrah-packages">
            View Umrah packages <ArrowUpRight size={16} />
          </Link>
        </div>
        <div className="journey-packages">
          {allPackages.slice(0, 3).map((pkg, index) => (
            <article className="journey-package" key={pkg.id}>
              <Link
                href={`/packages/${pkg.id}`}
                className="journey-package-image"
              >
                <Image
                  src={
                    index === 1
                      ? media.madinahImages[3]
                      : media.makkahImages[index === 0 ? 3 : 1]
                  }
                  fill
                  sizes="(max-width: 650px) 100vw, 33vw"
                  alt={pkg.location}
                />
                <span>{pkg.heroLabel}</span>
                <span className="journey-duration">{pkg.duration}</span>
              </Link>
              <div className="journey-package-content">
                <p className="journey-location">
                  <MapPin size={13} />
                  {pkg.location}
                </p>
                <h3>
                  <Link href={`/packages/${pkg.id}`}>{pkg.title}</Link>
                </h3>
                <p>{pkg.subtitle}</p>
                <div className="journey-package-footer">
                  <span>
                    <small>PACKAGE PRICE</small>
                    <strong>{pkg.price}</strong>
                  </span>
                  <Link
                    href={`/packages/${pkg.id}`}
                    className="journey-circle"
                    aria-label={`View ${pkg.title}`}
                  >
                    <ArrowUpRight size={20} />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
      <section className="journey-wrap journey-section">
        <div className="journey-guidance">
          <div className="journey-guidance-photo">
            <Image
              src={media.madinahImages[3]}
              alt="The courtyard and minarets of Masjid an-Nabawi"
              fill
              sizes="(max-width: 800px) 100vw, 50vw"
            />
            <span className="journey-photo-note">
              <ShieldCheck size={20} /> Guidance that brings peace of mind.
            </span>
          </div>
          <div className="journey-guidance-copy">
            <p className="journey-eyebrow">THE ALMUALLIM DIFFERENCE</p>
            <h2>
              Travel with purpose.
              <br />
              <span>Never feel alone.</span>
            </h2>
            <p>
              A sacred journey deserves more than a booking. With scholar-led
              guidance from Mufti Furqan Mamji, you can prepare properly and
              travel with confidence.
            </p>
            <ul>
              {[
                "Practical training before you leave",
                "Guidance through your Hajj and Umrah rituals",
                "Thoughtful planning for families and groups",
                "Personal support throughout your journey",
              ].map((point) => (
                <li key={point}>
                  <Check size={17} />
                  {point}
                </li>
              ))}
            </ul>
            <Link href="/umrah-with-guidance" className="journey-button">
              Meet your guided journey <ArrowUpRight size={17} />
            </Link>
          </div>
        </div>
      </section>
      <section className="journey-wrap journey-section">
        <div className="journey-departure">
          <div>
            <p className="journey-eyebrow">THE NEXT DEPARTURE</p>
            <h2>
              December Umrah.
              <br />
              <span>A meaningful end to the year.</span>
            </h2>
            <p>
              21 days with Muallim guidance. Departing 19 December 2026 via
              Saudia. Explore the package and speak to our team about
              availability.
            </p>
            <Link href="/umrah-packages" className="journey-button">
              Explore December Umrah <ArrowUpRight size={17} />
            </Link>
          </div>
          <Link href="/umrah-packages" className="journey-poster">
            <Image
              src="/UmrahPkgDec.jpeg"
              alt="December 2026 Umrah package: 21 days starting from Rs. 258,500"
              width={800}
              height={1000}
            />
          </Link>
        </div>
      </section>
      <section className="journey-wrap journey-section">
        <div className="journey-section-heading">
          <div>
            <p className="journey-eyebrow">PREPARE WITH CONFIDENCE</p>
            <h2>
              A little preparation.
              <br />
              <span>A more peaceful journey.</span>
            </h2>
          </div>
          <Link className="journey-outline" href="/training-resources">
            All training & resources <ArrowUpRight size={16} />
          </Link>
        </div>
        <div className="journey-video-grid">
          {videos
            .filter((v) => v.category !== "Client Reviews")
            .slice(0, 3)
            .map((video) => (
              <VideoCard key={video.id} video={video} />
            ))}
        </div>
      </section>
      <section className="journey-wrap journey-section">
        <div className="journey-section-heading">
          <div>
            <p className="journey-eyebrow">STORIES FROM OUR TRAVELERS</p>
            <h2>
              The places are special.
              <br />
              <span>The people make it matter.</span>
            </h2>
          </div>
          <a
            className="journey-outline"
            href={siteConfig.googleRating.url}
            target="_blank"
            rel="noreferrer"
          >
            Read Google reviews <ArrowUpRight size={16} />
          </a>
        </div>
        <div className="journey-reviews">
          {testimonials.slice(0, 3).map((review) => (
            <figure key={review.name}>
              <span
                className="journey-stars"
                aria-label={`${review.rating} out of 5 stars`}
              >
                ★★★★★
              </span>
              <blockquote>{review.quote}</blockquote>
              <figcaption>
                <span className="journey-avatar">
                  {review.name
                    .split(" ")
                    .map((n) => n[0])
                    .slice(0, 2)
                    .join("")}
                </span>
                <span>
                  <strong>{review.name}</strong>
                  <small>{review.service}</small>
                </span>
                <Star size={20} />
              </figcaption>
            </figure>
          ))}
        </div>
        <div className="journey-video-grid journey-client-videos">
          {videos
            .filter((v) => v.category === "Client Reviews")
            .slice(0, 3)
            .map((video) => (
              <VideoCard key={video.id} video={video} />
            ))}
        </div>
        <Link href="/training-resources" className="journey-text-link">
          Watch more traveler stories <ArrowRight size={16} />
        </Link>
      </section>
      <div className="journey-journal">
        <LatestPosts />
      </div>
      <section className="journey-wrap journey-section journey-faq">
        <div>
          <p className="journey-eyebrow">BEFORE YOU GO</p>
          <h2>
            A few things
            <br />
            <span>you may be wondering.</span>
          </h2>
          <Link href="/contact" className="journey-text-link">
            Ask our team <ArrowUpRight size={17} />
          </Link>
        </div>
        <div>
          {faqs.map(([question, answer]) => (
            <details key={question} name="travel-faq">
              <summary>
                {question}
                <span aria-hidden="true">+</span>
              </summary>
              <p>{answer}</p>
            </details>
          ))}
        </div>
      </section>
      <section className="journey-wrap journey-section" id="inquiry">
        <div className="journey-contact">
          <div>
            <p className="journey-eyebrow">LET’S START WITH A CONVERSATION</p>
            <h2>
              Your next chapter
              <br />
              starts <span>right here.</span>
            </h2>
            <p>
              Tell us where you’d like to go. We’ll help you find the right
              journey, with clear advice and care from the very beginning.
            </p>
            <a
              href={siteConfig.social.whatsapp}
              target="_blank"
              rel="noreferrer"
              className="journey-outline"
            >
              Let’s talk on WhatsApp <ArrowUpRight size={17} />
            </a>
            <p className="journey-contact-note">
              Prefer a call?{" "}
              <a
                href={`tel:${siteConfig.phoneNumbers[0].replace(/[^+\d]/g, "")}`}
              >
                {siteConfig.phoneNumbers[0]}
              </a>
            </p>
          </div>
          <div className="journey-inquiry">
            <h3>Let’s plan your journey</h3>
            <p>Share a few details and our team will be in touch.</p>
            <InquiryForm />
          </div>
        </div>
      </section>
    </div>
  );
}
