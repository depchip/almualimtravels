"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, ChevronDown, Menu, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { siteConfig } from "@/lib/site";

const primaryLinks = [
  ["Hajj Packages", "/hajj-packages"],
  ["Domestic Tours", "/domestic-tours"],
  ["International Tours", "/international-tours"],
  ["Training", "/training-resources"],
  ["Blog", "/blog"],
  ["About", "/about"],
];
const umrahLinks = [
  ["Umrah with Guidance", "/umrah-with-guidance"],
  ["Umrah Packages", "/umrah-packages"],
];

export function JourneyNav() {
  const [open, setOpen] = useState(false);
  const [umrahOpen, setUmrahOpen] = useState(false);
  const [wide, setWide] = useState(false);
  const [nativePopover, setNativePopover] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const submenu = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const pathname = usePathname();
  const floating = wide && nativePopover;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 32);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const media = window.matchMedia("(min-width: 1251px)");
    const update = () => {
      setWide(media.matches);
      setOpen(false);
      setUmrahOpen(false);
    };
    setNativePopover(Object.hasOwn(HTMLElement.prototype, "popover"));
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);

  function closeNavigation() {
    setOpen(false);
    setUmrahOpen(false);
    if (floating) submenu.current?.hidePopover();
  }

  function syncPopover() {
    const menu = submenu.current;
    const button = trigger.current;
    if (!menu || !button) return;
    const isOpen = menu.matches(":popover-open");
    setUmrahOpen(isOpen);
    if (isOpen && !CSS.supports("position-anchor", "--journey-umrah")) {
      const rect = button.getBoundingClientRect();
      menu.style.top = `${rect.bottom + 8}px`;
      menu.style.left = `${Math.max(12, Math.min(rect.left, window.innerWidth - menu.offsetWidth - 12))}px`;
    }
  }

  function navLink(label: string, href: string) {
    return (
      <Link
        key={href}
        href={href}
        onClick={closeNavigation}
        aria-current={pathname === href ? "page" : undefined}
      >
        {label}
      </Link>
    );
  }

  return (
    <header
      className="journey-header"
      data-scrolled={scrolled}
      data-home={pathname === "/"}
    >
      <div className="journey-nav">
        <Link href="/" className="journey-brand" onClick={closeNavigation}>
          <span className="journey-logo">
            <Image
              src={siteConfig.assets.branding.orgLogo}
              width={46}
              height={46}
              alt=""
            />
          </span>
          <span>
            AlMuallim Travels
            <span className="journey-brand-sub">HAJJ, UMRAH &amp; TOURS</span>
          </span>
        </Link>
        <nav
          id="journey-primary-nav"
          aria-label="Main navigation"
          className="journey-restored-nav"
          data-open={open}
        >
          {navLink("Home", "/")}
          <div className="journey-umrah">
            <button
              ref={trigger}
              type="button"
              className="journey-umrah-trigger"
              aria-expanded={umrahOpen}
              aria-controls="journey-umrah-menu"
              data-current={pathname.startsWith("/umrah-")}
              popoverTarget={floating ? "journey-umrah-menu" : undefined}
              onClick={floating ? undefined : () => setUmrahOpen(!umrahOpen)}
            >
              Umrah <ChevronDown size={13} aria-hidden="true" />
            </button>
            <div
              ref={submenu}
              id="journey-umrah-menu"
              className="journey-umrah-menu"
              popover={floating ? "auto" : undefined}
              hidden={!floating && !umrahOpen}
              onToggle={floating ? syncPopover : undefined}
            >
              {umrahLinks.map(([label, href]) => navLink(label, href))}
            </div>
          </div>
          {primaryLinks.map(([label, href]) => navLink(label, href))}
          <Link
            href="/contact"
            className="journey-nav-mobile-contact"
            onClick={closeNavigation}
          >
            Inquire Now <ArrowUpRight size={16} aria-hidden="true" />
          </Link>
        </nav>
        <Link href="/contact" className="journey-button journey-book">
          Inquire Now <ArrowUpRight size={16} aria-hidden="true" />
        </Link>
        <button
          type="button"
          className="journey-menu-toggle"
          aria-label={open ? "Close navigation" : "Open navigation"}
          aria-expanded={open}
          aria-controls="journey-primary-nav"
          onClick={() => {
            setOpen(!open);
            setUmrahOpen(false);
          }}
        >
          {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </button>
      </div>
    </header>
  );
}
