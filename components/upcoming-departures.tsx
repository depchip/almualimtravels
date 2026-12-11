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
      alt: `${pkg.title} poster`,
      href: `/packages/${pkg.id}`,
    }] : []),
    featuredUmrah,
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
            <a href={pkg.poster} target="_blank" rel="noreferrer"
               aria-label={`View full poster for ${pkg.title} (opens in a new tab)`}
               className="group relative grid h-64 place-items-center bg-[#0b111b] p-3 focus-visible:outline-offset-[-4px]">
              <Image src={pkg.poster} alt={pkg.alt} width={800} height={1000}
                     className="h-full min-h-0 max-h-56 w-auto max-w-full rounded-lg object-contain" />
              <span aria-hidden="true" className="absolute bottom-3 right-3 flex items-center gap-2 rounded-full bg-[#0b111b] px-3 py-2 text-xs font-semibold text-white group-hover:text-yellow-300">
                <Maximize2 size={14} /> Full poster
              </span>
            </a>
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
