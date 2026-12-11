"use client";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { useState } from "react";
import { usePathname } from "next/navigation";
import { siteConfig } from "@/lib/site";
const links = [
  ["Umrah", "/umrah-packages"],
  ["Hajj", "/hajj-packages"],
  ["Pakistan", "/domestic-tours"],
  ["International", "/international-tours"],
  ["Our story", "/about"],
  ["Resources", "/training-resources"],
  ["Journal", "/blog"],
];
export function JourneyNav() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  return (
    <header className="journey-header">
      <div className="journey-nav">
        <Link href="/" className="journey-brand" onClick={() => setOpen(false)}>
          <span className="journey-logo">
            <Image
              src={siteConfig.assets.branding.orgLogo}
              width={46}
              height={46}
              alt=""
            />
          </span>
          <span>
            AlMuallim<span className="journey-brand-sub">TRAVELS & TOURS</span>
          </span>
        </Link>
        <nav aria-label="Main navigation" className="journey-desktop-nav">
          {links.map(([label, href]) => (
            <Link
              key={href}
              href={href}
              aria-current={pathname === href ? "page" : undefined}
            >
              {label}
            </Link>
          ))}
        </nav>
        <Link href="/contact" className="journey-button journey-book">
          Plan your journey <ArrowUpRight size={16} />
        </Link>
        <button
          type="button"
          className="journey-menu-toggle"
          aria-label={open ? "Close navigation" : "Open navigation"}
          aria-expanded={open}
          aria-controls="journey-mobile-nav"
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>
      {open && (
        <nav
          id="journey-mobile-nav"
          className="journey-mobile-nav"
          aria-label="Mobile navigation"
        >
          {[
            ...links,
            ["Scholar-led Umrah", "/umrah-with-guidance"],
            ["Plan your journey", "/contact"],
          ].map(([label, href]) => (
            <Link key={href} href={href} onClick={() => setOpen(false)}>
              {label}
              <ArrowUpRight size={16} />
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}
