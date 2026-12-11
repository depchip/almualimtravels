import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Maximize2 } from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";
import { getPackagesByType } from "@/lib/packages";
import { featuredUmrah } from "@/components/umrah-poster-banner";

export function UpcomingDepartures() {
  const packages = [
    ...getPackagesByType("Hajj").flatMap((pkg) => pkg.posterImage ? [{
      title: pkg.title,
      category: "Hajj 2027 Packages",
      duration: pkg.duration,
      description: pkg.subtitle,
      price: pkg.price,
      poster: pkg.posterImage,
      cover: pkg.id === "hajj-fixed-aziziya"
        ? "/assets/media/images/makkah/makkah-dawn.webp"
        : "/assets/media/images/makkah/makkah-1.jpg",
      href: `/packages/${pkg.id}`,
    }] : []),
    { ...featuredUmrah, cover: "/assets/media/images/madinah/madinah-journey.webp" },
  ];

  return (
    <section className="section-shell section-space" id="upcoming-departures" aria-labelledby="departures-title">
      <div id="departures-title">
        <SectionHeading eyebrow="Hajj & Umrah" title="Upcoming departures"
          description="Compare guided Hajj and Umrah packages, then open the package details or view the full poster." />
      </div>
      <div className="mt-8 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
        {packages.map((pkg) => (
          <article key={pkg.href} className="flex flex-col overflow-hidden rounded-3xl border border-[#263850] bg-[#101823]">
            <div className="relative h-56 bg-[#0b111b]">
              <Link href={pkg.href} aria-label={`Open ${pkg.title}`}
                    className="absolute inset-0 focus-visible:outline-offset-[-4px]">
                <Image src={pkg.cover} alt="" fill
                       sizes="(min-width: 1280px) 33vw, (min-width: 640px) 50vw, 100vw"
                       className="object-cover" />
              </Link>
              <a href={pkg.poster} target="_blank" rel="noreferrer"
                 aria-label={`Full poster for ${pkg.title} (opens in a new tab)`}
                 className="absolute bottom-3 right-3 flex min-h-10 items-center gap-2 rounded-full bg-[#0b111b] px-3 text-xs font-semibold text-white hover:text-yellow-300">
                <Maximize2 size={14} aria-hidden="true" /> Full poster
              </a>
            </div>
            <div className="flex flex-1 flex-col p-5 sm:p-6">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#83b6ff]">{pkg.category} · {pkg.duration}</p>
              <h3 className="mt-2 text-xl font-bold text-white">{pkg.title}</h3>
              <p className="mb-4 mt-2 text-sm leading-relaxed text-[#c7d2e0]">{pkg.description}</p>
              <p className="mt-auto text-lg font-bold text-[#ffdb3b]">{pkg.price}</p>
              <Link href={pkg.href} className="journey-button mt-4 self-start" aria-label={`View package details for ${pkg.title}`}>
                Package details <ArrowUpRight size={16} aria-hidden="true" />
              </Link>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
