"use client";

import { usePathname } from "next/navigation";

// Hides public-site chrome (navbar, footer, floating buttons, popups) on admin pages.
export function SiteChrome({ children, hideOnHome = false }: { children: React.ReactNode; hideOnHome?: boolean }) {
  const pathname = usePathname();

  if (pathname === "/admin" || pathname.startsWith("/admin/") || (hideOnHome && pathname === "/")) {
    return null;
  }

  return <>{children}</>;
}
