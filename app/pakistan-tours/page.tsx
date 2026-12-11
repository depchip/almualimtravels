import { TourHighlightVideo } from "@/components/tour-highlight-video";
import { DomesticPackageCatalog } from "@/components/domestic-package-catalog";
import { InquiryCTA } from "@/components/site-sections";
import { PageHero } from "@/components/ui/page-hero";
import { SectionHeading } from "@/components/ui/section-heading";
import { buildMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/site";

export const metadata = buildMetadata({
  title: "Pakistan Tours",
  description:
    "Explore Pakistan tours with curated itineraries, seasonal departures, and trusted coordination from AlMuallim Travels and Tours.",
  path: "/pakistan-tours",
});

const tourHighlights = [
  { title: "A boat ride in northern Pakistan", poster: "lake-boat" },
  { title: "Boats on turquoise waters", poster: "lake-overlook" },
  { title: "The road to Passu Cones", poster: "passu-cones" },
] as const;

export default function PakistanToursPage() {
  return (
    <>
      <PageHero
        eyebrow="Domestic Tours"
        title="Curated domestic journeys across the beauty of Pakistan"
        description="Discover scenic escapes, family adventures, and group tours arranged with dependable planning and warm service."
      />
      <section id="package-catalog" className="section-shell section-space scroll-mt-28">
        <SectionHeading
          eyebrow="Featured Tours"
          title="Explore our domestic tour packages"
          description="Compare routes and trip lengths, view the official posters, and ask us for current prices and departure dates."
        />
        <DomesticPackageCatalog />
      </section>
      <section className="section-shell section-space">
        <SectionHeading
          eyebrow="Tour Highlights"
          title="A glimpse of the road ahead"
          description="Watch short clips from our Pakistan tours."
        />
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {tourHighlights.map(({ title, poster }, index) => (
            <TourHighlightVideo
              key={poster}
              src={siteConfig.assets.media.pakistanTourVideos[index]}
              poster={`/assets/media/images/pakistan/${poster}.webp`}
              title={title}
            />
          ))}
        </div>
      </section>
      <InquiryCTA />
    </>
  );
}
