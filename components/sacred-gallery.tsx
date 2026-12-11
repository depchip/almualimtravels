import { Maximize2 } from "lucide-react";
import Image from "next/image";

import { SectionHeading } from "@/components/ui/section-heading";

type GalleryPhoto = {
  src: string;
  alt: string;
  credit: { author: string; source: string; license: string; licenseUrl: string };
};

export const madinahCourtyardPhoto: GalleryPhoto = {
  src: "/assets/media/images/madinah/madinah-courtyard-gallery.webp",
  alt: "Open umbrellas over the courtyard of Al-Masjid an-Nabawi in Madinah",
  credit: {
    author: "King Eliot",
    source: "https://commons.wikimedia.org/wiki/File:Masjid_e_Nabawi_Courtyard_Umbrellas.jpg",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
  },
};

type SacredGalleryProps = {
  eyebrow: string;
  title: string;
  description: string;
  images: (string | GalleryPhoto)[];
};

export function SacredGallery({ eyebrow, title, description, images }: SacredGalleryProps) {
  return (
    <section className="section-shell section-space">
      <SectionHeading eyebrow={eyebrow} title={title} description={description} />
      <div className="mt-12 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {images.map((image, index) => {
          const photo = typeof image === "string" ? undefined : image;
          const src = typeof image === "string" ? image : image.src;

          return (
            <div
              key={src}
              className={`gold-ring group relative overflow-hidden rounded-[1.75rem] bg-white ${
                index === 0 || index === 3 ? "xl:translate-y-6" : ""
              }`}
            >
              <div className="relative aspect-[4/5]">
                <a
                  href={src}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`Open full image: ${photo?.alt ?? `${title}, photo ${index + 1}`} (opens in a new tab)`}
                  className="absolute inset-0 block focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-[#ffda39]"
                >
                  <Image
                    src={src}
                    alt={photo?.alt ?? title}
                    fill
                    className="object-cover motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-105"
                    sizes="(max-width: 639px) 100vw, (max-width: 1279px) 50vw, 25vw"
                  />
                  <span className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-transparent" />
                  <span className="absolute right-3 top-3 grid size-10 place-items-center rounded-full bg-black/70 text-white">
                    <Maximize2 size={17} aria-hidden="true" />
                  </span>
                </a>
                {photo && (
                  <p className="absolute bottom-2 right-2 rounded bg-black/75 px-2 py-1 text-[10px] text-white">
                    <a className="underline" href={photo.credit.source}>{photo.credit.author}</a>
                    {" · "}
                    <a className="underline" href={photo.credit.licenseUrl}>{photo.credit.license}</a>
                    {" · Cropped"}
                  </p>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
