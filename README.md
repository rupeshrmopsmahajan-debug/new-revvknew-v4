root/
├── app/
│ ├── [locale]/
│ │ ├── layout.jsx # current layout (Header, Footer, Lenis, providers)
│ │ ├── page.jsx # Home
│ │ ├── not-found.jsx
│ │ ├── loading.jsx
│ │ ├── error.jsx
│ │ │
│ │ ├── (marketing)/ # route group: shares layout, not in URL
│ │ │ ├── expertise/
│ │ │ │ ├── page.jsx # /expertise (listing)
│ │ │ │ └── [slug]/page.jsx # /expertise/ui-ux (detail)
│ │ │ ├── methodologies/
│ │ │ │ ├── page.jsx
│ │ │ │ └── [slug]/page.jsx
│ │ │ ├── verticals/
│ │ │ │ ├── page.jsx
│ │ │ │ └── [slug]/page.jsx
│ │ │ ├── impact/ # case studies
│ │ │ │ ├── page.jsx
│ │ │ │ └── [slug]/page.jsx
│ │ │ ├── studio/page.jsx # about
│ │ │ ├── careers/
│ │ │ │ ├── page.jsx
│ │ │ │ └── [slug]/page.jsx
│ │ │ ├── blog/
│ │ │ │ ├── page.jsx
│ │ │ │ └── [slug]/page.jsx
│ │ │ └── contact/page.jsx # "Book a call"
│ │ │
│ │ ├── (legal)/
│ │ │ ├── layout.jsx # narrow prose layout
│ │ │ ├── privacy/page.jsx
│ │ │ └── terms/page.jsx
│ │ │
│ │ └── [...rest]/page.jsx # catch-all → notFound()
│ │
│ ├── api/
│ │ └── contact/route.js # form submit
│ ├── sitemap.js
│ ├── robots.js
│ └── styles/
│ ├── index.css
│ ├── header.css
│ ├── hero.css
│ └── button.css
│
├── src/
│ ├── components/
│ │ ├── layout/
│ │ │ ├── header/
│ │ │ │ ├── Header.jsx
│ │ │ │ └── panels/ # ExpertisePanel, MethodologiesPanel…
│ │ │ └── footer/Footer.jsx
│ │ │
│ │ ├── sections/ # reusable blocks, used by many pages
│ │ │ ├── PageHero.jsx # simple hero for inner pages
│ │ │ ├── FeatureGrid.jsx
│ │ │ ├── CaseStudyGrid.jsx
│ │ │ ├── Testimonials.jsx
│ │ │ ├── LogoCloud.jsx
│ │ │ ├── ProcessSteps.jsx
│ │ │ ├── Faq.jsx
│ │ │ └── CtaBanner.jsx
│ │ │
│ │ ├── home/ # home-only sections (rename Section_2… by purpose)
│ │ │ ├── Hero.jsx
│ │ │ ├── ServicesOverview.jsx # was Section_2
│ │ │ ├── FeaturedWork.jsx # was Section_7
│ │ │ └── …
│ │ │
│ │ ├── expertise/ # page-specific pieces, one folder per page
│ │ ├── impact/
│ │ ├── contact/
│ │ │ └── ContactForm.jsx
│ │ │
│ │ └── ui/ # primitives
│ │ ├── Button.jsx
│ │ ├── CompanyLogo.jsx
│ │ ├── LenisScroll.jsx
│ │ ├── Container.jsx
│ │ ├── Section.jsx
│ │ ├── Card.jsx
│ │ ├── Tag.jsx
│ │ └── Breadcrumbs.jsx
│ │
│ ├── content/ # data for [slug] pages (or swap for a CMS later)
│ │ ├── expertise.js
│ │ ├── methodologies.js
│ │ ├── verticals.js
│ │ ├── case-studies/
│ │ │ ├── index.js
│ │ │ └── _.mdx
│ │ ├── blog/_.mdx
│ │ └── navigation.js # header items + footer links, single source
│ │
│ ├── features/
│ │ ├── i18n/
│ │ │ ├── routing.js
│ │ │ ├── request.js
│ │ │ ├── navigation.js # locale-aware Link, redirect, usePathname
│ │ │ └── language-switcher.jsx
│ │ ├── theme/
│ │ │ ├── providers.jsx
│ │ │ └── theme-toggle.jsx
│ │ └── seo/
│ │ └── metadata.js # buildMetadata({ title, description, path })
│ │
│ ├── hooks/ # useReducedMotion, useMediaQuery…
│ └── lib/ # utils, cn(), constants, fetchers
│
├── messages/ # next-intl translations
│ ├── en.json
│ └── hi.json
│
├── public/
│ ├── fonts/supreme/
│ ├── images/
│ │ ├── case-studies/
│ │ └── og/
│ └── videos/
│
├── middleware.js # next-intl locale routing
├── jsconfig.json # "@/_": ["./src/_"] → no more ../../
└── next.config.mjs

/* ---------- Shared typography (use in every section) ---------- */
.section-head {
@apply mb-10 lg:mb-14;
}

.section-eyebrow {
@apply mb-4 text-xs font-medium tracking-[0.14em] text-primary uppercase;
}

.section-title {
@apply max-w-[26ch] leading-[1.02] font-medium tracking-tight text-balance text-foreground;
font-size: clamp(30px, 4vw, 60px);
}

.section-lead {
@apply mt-4 max-w-[50ch] text-base leading-relaxed text-muted-foreground md:text-lg;
}

.card-title {
@apply text-xl leading-snug font-medium tracking-tight text-foreground;
}

.card-text {
@apply leading-relaxed text-muted-foreground;
}

.tag {
@apply rounded-md border border-border bg-card px-2.5 py-1 text-[0.6875rem] font-semibold tracking-wider text-muted-foreground uppercase;
}
onWheel={(e) => e.stopPropagation()}
onTouchMove={(e) => e.stopPropagation()}
