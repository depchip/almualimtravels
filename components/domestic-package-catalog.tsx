"use client";

import Image from "next/image";
import { useState } from "react";
import { ArrowUpRight } from "lucide-react";

const packageCodes = Array.from({ length: 70 }, (_, index) =>
  String(index + 1).padStart(3, "0"),
);
const pageSize = 12;
const posterDirectory = "/assets/media/posters/domestic";

export function DomesticPackageCatalog() {
  const [search, setSearch] = useState("");
  const [limit, setLimit] = useState(pageSize);
  const query = search.trim().replace(/^pt\s*/i, "").replace(/^0+(?=\d)/, "");
  const matches = packageCodes.filter((code) => String(Number(code)).startsWith(query));
  const visible = matches.slice(0, limit);

  return (
    <div className="mt-8">
      <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
        <label className="grid w-full max-w-xs gap-2 text-sm font-medium">
          Find a package by code
          <input
            type="search"
            value={search}
            placeholder="e.g. PT 069"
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
          No matching package codes. Try a number from 001 to 070.
        </p>
      ) : (
        <ul className="grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-3 xl:grid-cols-4">
          {visible.map((code) => (
            <li key={code}>
              <a
                href={`${posterDirectory}/pt-${code}.webp`}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Open package PT ${code} poster in a new tab`}
                className="group block overflow-hidden rounded-2xl border border-border bg-card transition-colors hover:border-primary focus-visible:border-primary"
              >
                <div className="relative aspect-[4/5] bg-background">
                  <Image
                    src={`${posterDirectory}/pt-${code}-thumb.webp`}
                    alt=""
                    fill
                    unoptimized
                    className="object-contain"
                  />
                </div>
                <div className="flex items-center justify-between gap-2 p-3 text-sm font-semibold sm:p-4">
                  <span>PT {code}</span>
                  <ArrowUpRight aria-hidden="true" className="size-4 shrink-0 text-primary" />
                </div>
              </a>
            </li>
          ))}
        </ul>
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
