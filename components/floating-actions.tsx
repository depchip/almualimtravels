import Link from "next/link";
import { MessageCircle, Sparkles } from "lucide-react";

import { Button } from "@/components/ui/button";
import { siteConfig } from "@/lib/site";

const labelClass =
  "items-center gap-1.5 whitespace-nowrap rounded-full bg-white px-3 py-2 text-xs font-semibold text-foreground shadow-lg ring-1 ring-black/5 md:text-sm";

export function FloatingActions() {
  return (
    <>
      <a
        href={siteConfig.social.whatsapp}
        target="_blank"
        rel="noreferrer"
        className="journey-whatsapp group fixed bottom-24 right-4 z-40 inline-flex h-16 w-16 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_20px_50px_rgba(37,211,102,0.35)] ring-4 ring-white/85 transition-transform hover:scale-105 md:bottom-5 md:right-5"
        aria-label="Chat on WhatsApp"
      >
        <MessageCircle className="h-7 w-7 stroke-[2.4]" />
        <span className={`journey-floating-label ${labelClass} absolute right-full top-1/2 mr-3 flex -translate-y-1/2 group-hover:text-[#128C7E]`}>
          <span className="md:hidden">WhatsApp</span>
          <span className="hidden md:inline">Chat on WhatsApp</span>
        </span>
      </a>

      {/* Callout beside the AI chatbot launcher (third-party widget, bottom-left). Purely visual:
          the widget can't be opened from outside its iframe. Shown only while the widget is
          mounted and closed; see .chatbot-label in globals.css. */}
      <span
        aria-hidden="true"
        className={`chatbot-label ${labelClass} pointer-events-none fixed bottom-[112px] left-[88px] z-40 hidden md:bottom-[30px]`}
      >
        <Sparkles className="h-3.5 w-3.5 text-primary md:h-4 md:w-4" />
        <span className="md:hidden">Ask AI</span>
        <span className="hidden md:inline">Ask our AI assistant</span>
      </span>

      <div className="journey-mobile-inquiry fixed bottom-4 left-1/2 z-40 w-[calc(100%-1.5rem)] max-w-sm -translate-x-1/2 md:hidden">
        <Link href="/contact" className="block">
          <Button className="w-full shadow-glow" size="lg">
            Inquire Now
          </Button>
        </Link>
      </div>
    </>
  );
}
