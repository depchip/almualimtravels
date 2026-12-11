# AlMuallim travel website redesign

The default homepage now uses a photo-led black, blue, and yellow design inspired by the supplied NestWild screenshot. The public navigation, cards, forms, footer, and existing destination pages share the new theme. Admin pages retain their existing presentation.

## Content and preservation

- Package details and pricing continue to come from `data/packages.json`.
- Contact details, social destinations, and review totals continue to come from `lib/site.ts`.
- Reviews and videos use the existing JSON collections. The journal uses the existing published-post query. Inquiry submissions retain the existing Formspree endpoint.
- `components/legacy/home-page.tsx` preserves the previous homepage composition. `components/legacy/root-layout.tsx.backup` preserves the previous layout source.
- Original components, media, routes, package data, and Firebase settings remain in the repository. New WebP photos are additional optimized copies.
- The December offer appears in the homepage itself. The existing promotion popup remains available on the other public pages.

## Main files

- `components/journey-home.tsx`: new homepage composition.
- `components/journey-nav.tsx`: desktop and mobile navigation.
- `components/journey-shell.tsx`: scopes the public theme away from admin pages.
- `app/journey.css`: responsive public theme, including reduced-motion support.
- `app/brand-theme.css`: shared yellow/blue/black palette and the final reference-inspired treatment across public pages, package details, buttons, forms, cards, navigation, and footer.

The previously empty `app/robots.ts` now exports a valid static robots route, allowing production builds to complete.

The existing Manrope and Cormorant Garamond fonts are bundled in `app/fonts` with their Open Font Licenses. Loading them through `next/font/local` avoids an external Google Fonts request and the locked Next.js font loader's URL-parsing failure during builds.

## Build and deployment

Run `npm ci` and `npm run build`. The static export is generated in `out/`. Retain the deployment environment's existing public Firebase and Cloudinary variables; `.env.example` lists the expected keys. Local environment values must not be committed.

Publish through the existing repository deployment pipeline. The source commit preceding this redesign is `049775a417c78ed3a0dbbb0791db586e9dbe1eac`. To restore the previous design, revert the redesign commit through Git and redeploy; no original asset recovery is needed.

Responsive layout and resource-priority choices follow Modern Web Guidance. Browser verification covers desktop and 390px layouts, public routes, navigation, FAQs, video controls, and an intercepted inquiry submission without sending a real inquiry.
## Original-content verification

The homepage now retains the complete original section sequence, including the Hajj and monthly Umrah posters, planning information, full featured-package cards, scholar-led Umrah video, training resources, blog, all six client review videos, all original testimonials, and consultation copy. Its original hero copy and both original hero photographs are preserved in the new photo-led layout.

The original Makkah and Madinah photo collections and Hajj training posters are also visible from the homepage. Public media, package data, and the content of the destination/detail pages remain unchanged. The prior template homepage source is preserved in `components/legacy/template-home-page.tsx.backup`.

Before publication, compare the rendered homepage against a temporary render of `components/legacy/home-page.tsx`: every original text block, image/video source, and destination link must remain represented. Remove that temporary audit route before the production build.

## Consistent yellow and blue theme

The supplied NestWild reference guides the photo-led hero, two-line headline, left-aligned pills, translucent feature card, rounded actions, and restrained dark surfaces. AlMuallim's own photos and content remain the source of truth. The full original hero headline and introduction remain visible below the short brand headline and in the adjoining introduction.

The public palette uses yellow (`#ffdb3b`) for primary actions and key labels, blue (`#2785ff`, with darker filled and lighter text variants) for supporting controls and details, and black/navy surfaces. Shared UI components expose styling hooks so every listing, package detail, article, contact form, and resource page follows the same palette. Fixed fallback text colors remain available in browsers without `contrast-color()`.
