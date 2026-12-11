import { GalleryImageViewer } from "@/components/gallery-image-viewer";
import Image from "next/image";
import Link from "next/link";

import { AnimatedSection } from "@/components/animated-section";
import { SectionHeading } from "@/components/ui/section-heading";

export const featuredUmrah = {
  title: "December 2026 Umrah Package",
  category: "Umrah",
  duration: "21 days",
  description: "21-day Umrah journey with Muallim guidance, departing 19 December 2026 via Saudia. Multiple packages available.",
  price: "From Rs. 258,500",
  poster: "/UmrahPkgDec.jpeg",
  alt: "December 2026 Umrah Package - 21 Days starting from Rs. 258,500",
  href: "/umrah-packages",
};

type UmrahPosterBannerProps = {
  eyebrow?: string;
  title?: string;
  description?: string;
  href?: string;
};

export function UmrahPosterBanner({
  eyebrow = "Upcoming Departure",
  title = featuredUmrah.title,
  description = featuredUmrah.description,
  href = featuredUmrah.href,
}: UmrahPosterBannerProps) {
  return (
    <section className="section-shell section-space">
      <SectionHeading eyebrow={eyebrow} title={title} description={description} align="center" />
      <div className="mx-auto mt-10 max-w-2xl">
        <AnimatedSection>
          <GalleryImageViewer src={featuredUmrah.poster} label={featuredUmrah.alt} showExpandIcon={false} className="group block overflow-hidden rounded-2xl shadow-lg transition-shadow hover:shadow-2xl">
            <Image
              src={featuredUmrah.poster}
              alt={featuredUmrah.alt}
              width={800}
              height={1000}
              className="h-auto w-full transition-transform duration-300 group-hover:scale-[1.02]"
            />
          </GalleryImageViewer>
          <div className="mt-4 text-center">
            <Link href={href} className="text-sm font-semibold text-[#83b6ff] hover:underline">
              {href === "/contact" ? "Ask about this package" : "View Umrah packages"}
            </Link>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}
