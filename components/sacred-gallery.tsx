import { GalleryImageViewer } from "@/components/gallery-image-viewer";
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
                <GalleryImageViewer src={src} label={photo?.alt ?? `${title}, photo ${index + 1}`}>
                  <Image
                    src={src}
                    alt={photo?.alt ?? title}
                    fill
                    className="object-cover motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-105"
                    sizes="(max-width: 639px) 100vw, (max-width: 1279px) 50vw, 25vw"
                  />
                  <span className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-transparent" />
                </GalleryImageViewer>
              </div>
            </div>
          );
        })}
      </div>
      {images.map((image) => typeof image !== "string" && (
        <p key={image.src} data-photo-credit className="mt-4 text-xs text-muted-foreground xl:mt-10">
          Courtyard photo by <a className="underline" href={image.credit.source}>{image.credit.author}</a>
          {" · "}
          <a className="underline" href={image.credit.licenseUrl}>{image.credit.license}</a>
          {" · Cropped"}
        </p>
      ))}
    </section>
  );
}
