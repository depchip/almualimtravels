"use client";
import { JourneyMotion } from "@/components/journey-motion";
import { usePathname } from "next/navigation";
export function JourneyShell({ children }: { children: React.ReactNode }) {
  const path = usePathname();
  return path === "/admin" || path.startsWith("/admin/") ? (
    <>{children}</>
  ) : (
    <div className="journey-site">
      <JourneyMotion />
      {children}
    </div>
  );
}
