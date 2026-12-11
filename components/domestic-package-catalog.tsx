"use client";

import { useState } from "react";
import { PackageCard } from "@/components/package-card";
import tours from "@/data/domestic-tour-posters.json";
import { siteConfig } from "@/lib/site";

const pageSize = 12;
const posterDirectory = "/assets/media/posters/domestic";
const inquiryNumber = siteConfig.phoneNumbers[0].replace(/\D/g, "");

export function DomesticPackageCatalog() {
  const [search, setSearch] = useState("");
  const [limit, setLimit] = useState(pageSize);
  const query = search.trim().toLowerCase();
  const codeQuery = /^(?:pt\s*)?\d+$/.test(query)
    ? query.replace(/^pt\s*/, "").padStart(3, "0")
    : null;
  const matches = tours.filter(({ code, title, location, departure }) =>
    codeQuery
      ? code === codeQuery
      : [title, location, departure].some((value) => value?.toLowerCase().includes(query)),
  );
  const visible = matches.slice(0, limit);

  return (
    <div className="mt-8">
      <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
        <label className="grid w-full max-w-xs gap-2 text-sm font-medium">
          Find a tour by destination or code
          <input
            type="search"
            value={search}
            placeholder="e.g. Kashmir or PT 069"
            onChange={(event) => {
              setSearch(event.target.value);
              setLimit(pageSize);
            }}
            className="rounded-xl border border-border bg-card px-4 py-3 text-foreground"
          />
        </label>
        <p role="status" className="text-sm text-muted-foreground">
          Showing {visible.length} of {matches.length} packages
        </p>
      </div>

      {visible.length === 0 ? (
        <p className="rounded-xl border border-border p-5 text-muted-foreground">
          No matching tours. Try another destination or a code from PT 001 to PT 070.
        </p>
      ) : (
        <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">
          {visible.map((tour) => {
            const code = `PT ${tour.code}`;
            const poster = `${posterDirectory}/pt-${tour.code}`;
            const message = encodeURIComponent(`Hello, I'd like to ask about ${code} (${tour.title}). Please share the current price and available dates.`);
            return (
              <PackageCard
                key={tour.code}
                pkg={{
                  id: tour.code,
                  title: tour.title,
                  theme: "Domestic",
                  heroLabel: code,
                  duration: tour.duration,
                  location: tour.location ?? tour.title,
                  subtitle: tour.departure ? `Departs from ${tour.departure}` : undefined,
                  highlights: tour.highlights ?? [],
                  posterImage: `${poster}.webp`,
                }}
                posterPreview={`${poster}-thumb.webp`}
                action={{ href: `https://wa.me/${inquiryNumber}?text=${message}`, label: "Ask for price and dates" }}
              />
            );
          })}
        </div>
      )}

      {visible.length < matches.length ? (
        <button
          type="button"
          onClick={() => setLimit(limit + pageSize)}
          className="mt-6 rounded-full border border-primary px-6 py-3 text-sm font-semibold text-primary transition-colors hover:bg-primary hover:text-primary-foreground"
        >
          Show more packages
        </button>
      ) : null}
    </div>
  );
}
