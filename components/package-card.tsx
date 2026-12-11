import { GalleryImageViewer } from "@/components/gallery-image-viewer";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Building2, Hotel, MapPin, Plane, Timer } from "lucide-react";

import { buttonVariants } from "@/components/ui/button";
import type { TravelPackage } from "@/lib/packages";
import { siteConfig } from "@/lib/site";

const themeStyles: Record<TravelPackage["theme"], string> = {
  Hajj: "from-slate-950 via-slate-800 to-amber-700",
  Umrah: "from-sky-100 via-white to-amber-100",
  Domestic: "from-blue-950 via-blue-700 to-cyan-400",
  International: "from-indigo-950 via-blue-700 to-sky-400",
};

type CardPackage = Pick<TravelPackage, "id" | "theme" | "title" | "heroLabel" | "duration" | "location" | "highlights" | "posterImage" | "pricingTiers" | "cardImage" | "cardImageAlt"> &
  Partial<Pick<TravelPackage, "subtitle" | "price" | "summary">>;

function getPackageImage(pkg: CardPackage) {
  if (pkg.theme === "Hajj") {
    return pkg.id.includes("fixed-aziziya")
      ? siteConfig.assets.media.madinahImages[0]
      : siteConfig.assets.media.makkahImages[0];
  }

  if (pkg.theme === "Umrah") {
    if (pkg.id.includes("premium")) return siteConfig.assets.media.makkahImages[3];
    if (pkg.id.includes("executive")) return siteConfig.assets.media.madinahImages[3];
    return siteConfig.assets.media.makkahImages[1];
  }

  return null;
}

export function PackageCard({
  pkg,
  posterPreview,
  action = { href: `/packages/${pkg.id}#book-now`, label: "Book Now" },
}: {
  pkg: CardPackage;
  posterPreview?: string;
  action?: { href: string; label: string };
}) {
  const packageImage = pkg.cardImage ?? getPackageImage(pkg);
  const isSacredPackage = pkg.theme === "Hajj" || pkg.theme === "Umrah";

  return (
    <div data-ui="package-card" className="mesh-panel gold-ring flex h-full flex-col overflow-hidden rounded-[2rem] border border-primary/10">
      {posterPreview ? (
        <div className="relative aspect-[4/5] overflow-hidden">
          <Image src={posterPreview} alt="" fill unoptimized className="object-contain" />
        </div>
      ) : (
        <div data-motion-tilt-surface className={`relative overflow-hidden aspect-[5/3] ${isSacredPackage ? "p-0" : `bg-gradient-to-br ${themeStyles[pkg.theme]} p-6`}`}>
          {packageImage ? (
            <>
              <div data-motion-tilt-layer className="absolute inset-0">
              <Image
                src={packageImage}
                alt={pkg.cardImageAlt ?? pkg.location}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
              />
              </div>
              <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(5,12,30,0.18),rgba(8,15,30,0.48),rgba(8,15,30,0.78))]" />
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.18),transparent_34%)]" />
            </>
          ) : (
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.28),transparent_34%)]" />
          )}
          <div className="relative flex h-full flex-col justify-between">
            <span className="m-6 w-fit rounded-full bg-white/90 px-4 py-2 text-xs font-semibold uppercase tracking-[0.24em] text-primary">
              {pkg.heroLabel}
            </span>
            <div className="max-w-xs px-6 pb-6">
              <p className={`text-sm uppercase tracking-[0.24em] ${isSacredPackage ? "text-white/80" : pkg.theme === "Umrah" ? "text-primary/70" : "text-white/80"}`}>
                {pkg.duration}
              </p>
              <p className={`mt-2 text-lg font-semibold ${isSacredPackage ? "text-white" : pkg.theme === "Umrah" ? "text-foreground" : "text-white"}`}>{pkg.location}</p>
            </div>
          </div>
        </div>
      )}

      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-start justify-between gap-4">
          <div>
            {posterPreview && <p className="mb-2 text-xs font-semibold tracking-wide text-[#83b6ff]">{pkg.heroLabel}</p>}
            <h3 className="font-display text-3xl font-semibold leading-tight">{pkg.title}</h3>
            {pkg.subtitle && <p className="mt-2 text-sm leading-6 text-muted-foreground">{pkg.subtitle}</p>}
          </div>
        </div>

        {pkg.price && <p className="mt-5 text-2xl font-bold text-foreground">{pkg.price}</p>}
        {pkg.pricingTiers && pkg.pricingTiers.length > 1 ? (
          <p className="mt-1 text-xs font-medium uppercase tracking-[0.14em] text-primary/70">
            {pkg.pricingTiers.length} sharing options available
          </p>
        ) : null}
        {pkg.summary && <p className="mt-4 text-sm leading-7 text-muted-foreground">{pkg.summary}</p>}

        <div className="mt-6 grid gap-3 text-sm text-foreground/90">
          <div className="flex items-center gap-3 border-b border-primary/10 pb-3">
            <Timer className="h-4 w-4 text-primary" />
            <span>{pkg.duration}</span>
          </div>
          <div className="flex items-center gap-3 border-b border-primary/10 pb-3">
            <MapPin className="h-4 w-4 text-primary" />
            <span>{pkg.location}</span>
          </div>
          {pkg.highlights.slice(0, 2).map((item, index) => (
            <div key={item} className="flex items-center gap-3 border-b border-primary/10 pb-3">
              {index === 0 ? <Hotel className="h-4 w-4 text-primary" /> : <Plane className="h-4 w-4 text-primary" />}
              <span>{item}</span>
            </div>
          ))}
          {pkg.highlights[2] ? (
            <div className="flex items-center gap-3 pb-1">
              <Building2 className="h-4 w-4 text-primary" />
              <span>{pkg.highlights[2]}</span>
            </div>
          ) : null}
        </div>

        <div className="mt-auto pt-8" data-ui="package-card-actions">
          {pkg.posterImage && (
            <GalleryImageViewer src={pkg.posterImage}
               label={`Full poster for ${posterPreview ? pkg.heroLabel + " " : ""}${pkg.title}`}
               className="mb-3 inline-flex min-h-10 items-center text-sm font-semibold text-[#83b6ff] hover:underline" showExpandIcon={false}>
              Full poster <ArrowRight size={16} className="ml-2" aria-hidden="true" />
            </GalleryImageViewer>
          )}
          <Link
            href={action.href}
            data-ui="button"
            data-variant="default"
            className={buttonVariants({ size: "lg", className: "w-full rounded-xl" })}
          >
            {action.label}
            <ArrowRight aria-hidden="true" className="ml-2 h-4 w-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}
