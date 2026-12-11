import Image from "next/image";
import Link from "next/link";

import { AnimatedSection } from "@/components/animated-section";
import { SectionHeading } from "@/components/ui/section-heading";
import { getPackagesByType } from "@/lib/packages";

type HajjPosterBannerProps = {
  eyebrow?: string;
  title?: string;
  description?: string;
  compact?: boolean;
};

export function HajjPosterBanner({
  eyebrow = "Upcoming Departure",
  title = "Hajj 2027 Packages",
  description = "Choose between the Special 26-day Hajj Package and the Fixed Aziziya Package, both guided by Mufti Furqan Ahmed Majji.",
  compact = false,
}: HajjPosterBannerProps) {
  const hajjPackages = getPackagesByType("Hajj").filter((pkg) => pkg.posterImage);

  if (!hajjPackages.length) return null;

  const gallery = (
      <div className="mx-auto mt-10 grid max-w-4xl gap-6 sm:grid-cols-2">
        {hajjPackages.map((pkg, index) => (
          <AnimatedSection key={pkg.id} delay={index * 0.08}>
            <Link
              href={compact ? pkg.posterImage! : `/packages/${pkg.id}`}
              target={compact ? "_blank" : undefined}
              rel={compact ? "noreferrer" : undefined}
              aria-label={compact ? `Open full-size ${pkg.title} poster (opens in a new tab)` : undefined}
              className="group block overflow-hidden rounded-2xl shadow-lg transition-shadow hover:shadow-2xl"
            >
              <Image
                src={pkg.posterImage as string}
                alt={`${pkg.title} poster`}
                width={800}
                height={1000}
                className="h-auto w-full transition-transform duration-300 group-hover:scale-[1.02]"
              />
            </Link>
          </AnimatedSection>
        ))}
      </div>
  );

  if (compact) {
    return (
      <details className="mt-6 rounded-2xl border border-[#263850] bg-[#101823]">
        <summary className="cursor-pointer px-5 py-4 font-semibold text-[#ffdb3b]">{title}</summary>
        <div className="px-5 pb-5">
          <p className="text-sm text-muted-foreground">{description}</p>
          {gallery}
        </div>
      </details>
    );
  }

  return (
    <section className="section-shell section-space">
      <SectionHeading eyebrow={eyebrow} title={title} description={description} align="center" />
      {gallery}
    </section>
  );
}
