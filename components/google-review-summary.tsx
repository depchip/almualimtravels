"use client";

import Script from "next/script";
import { useEffect, useState } from "react";

const key = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY;
const placeId = process.env.NEXT_PUBLIC_GOOGLE_PLACE_ID;

type PlaceSummary = { rating?: number; userRatingCount?: number };
type PlaceInstance = PlaceSummary & {
  fetchFields(options: { fields: string[] }): Promise<unknown>;
};

export function GoogleReviewSummary() {
  const [ready, setReady] = useState(false);
  const [summary, setSummary] = useState<PlaceSummary>();

  useEffect(() => {
    if (!ready || !placeId) return;
    let mounted = true;
    const maps = (window as Window & {
      google?: { maps: {
        importLibrary(name: "places"): Promise<{
          Place: new (options: { id: string }) => PlaceInstance;
        }>;
      } };
    }).google?.maps;
    if (!maps) return;

    async function refresh() {
      try {
        const { Place } = await maps!.importLibrary("places");
        const place = new Place({ id: placeId! });
        await place.fetchFields({ fields: ["rating", "userRatingCount"] });
        if (mounted) setSummary(place);
      } catch {
        if (mounted) setSummary(undefined);
      }
    }

    void refresh();
    return () => { mounted = false; };
  }, [ready]);

  return (
    <>
      {key && placeId && (
        <Script
          src={`https://maps.googleapis.com/maps/api/js?key=${encodeURIComponent(key)}&v=weekly`}
          onReady={() => setReady(true)}
        />
      )}
      {summary?.rating != null && (
        <p className="font-display text-5xl font-semibold text-foreground">
          {summary.rating.toFixed(1)} <span aria-hidden="true" className="text-accent">★</span>
        </p>
      )}
      <p className="text-sm text-muted-foreground">
        {summary?.userRatingCount != null
          ? `${summary.userRatingCount.toLocaleString("en-PK")} reviews on Google Maps`
          : "See current reviews on Google Maps"}
      </p>
    </>
  );
}
