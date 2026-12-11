import { FAQSection } from "@/components/faq-section";
import { HajjPosterBanner } from "@/components/hajj-poster-banner";
import { HajjTrainingPosters } from "@/components/hajj-training-posters";
import { PackageGrid } from "@/components/page-grid";
import { SacredGallery } from "@/components/sacred-gallery";
import { InquiryCTA } from "@/components/site-sections";
import { PageHero } from "@/components/ui/page-hero";
import { SectionHeading } from "@/components/ui/section-heading";
import { buildMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/site";

export const metadata = buildMetadata({
  title: "Private Hajj 2027 Packages from Pakistan | Al Muallim Travels",
  description:
    "Explore private Hajj 2027 packages from Pakistan with hotel accommodation, guided Hajj preparation and travel support. Contact Al Muallim Travels for details.",
  path: "/hajj-packages",
});

export default function HajjPackagesPage() {
  return (
    <>
      <PageHero
        eyebrow="Hajj Packages"
        title="Hajj journeys designed for clarity, care, and confidence"
        description="Our Hajj planning combines responsible travel arrangements with preparation sessions to help pilgrims focus on the sacred responsibility ahead."
      />
      <section className="section-shell section-space">
        <SectionHeading
          eyebrow="Packages"
          title="Current Hajj offerings"
          description="Speak with us for the latest departures, accommodation options, and guidance schedule."
        />
        <div className="mt-12">
          <PackageGrid type="Hajj" />
        </div>
        <HajjPosterBanner
          compact
          title="See the official Hajj package posters"
          description="Review the printed posters for full pricing tiers and itinerary details before you book."
        />
      </section>
      <SacredGallery
        eyebrow="Sacred Journey"
        title="Visuals from the Haramain"
        description="A visual reflection of the sacred places that inspire preparation, reverence, and anticipation before Hajj and Umrah."
        images={[
          siteConfig.assets.media.makkahImages[0],
          siteConfig.assets.media.makkahImages[3],
          {
            src: "/assets/media/images/madinah/madinah-courtyard-gallery.webp",
            alt: "Open umbrellas over the courtyard of Al-Masjid an-Nabawi in Madinah",
            credit: {
              author: "King Eliot",
              source: "https://commons.wikimedia.org/wiki/File:Masjid_e_Nabawi_Courtyard_Umbrellas.jpg",
              license: "CC BY-SA 4.0",
              licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
            },
          },
          siteConfig.assets.media.madinahImages[3],
        ]}
      />
      <HajjTrainingPosters
        title="Upcoming Hajj training sessions for pilgrims who want to prepare properly"
        description="Before travel, we help pilgrims understand the journey ahead through training that covers rituals, logistics, and practical expectations."
      />
      <section className="section-shell section-space">
        <SectionHeading eyebrow="FAQs" title="Planning for Hajj" description="Helpful information for travelers preparing early." />
        <div className="mt-10">
          <FAQSection
            items={[
              {
                question: "Do you provide Hajj preparation sessions?",
                answer: "Yes. Preparation is a core part of our offering so pilgrims understand logistics, rituals, and expectations before travel.",
              },
              {
                question: "Can families inquire together?",
                answer: "Absolutely. We can guide families and small groups through package planning, documentation, and travel preferences.",
              },
            ]}
          />
        </div>
      </section>
      <InquiryCTA />
    </>
  );
}
