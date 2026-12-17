// Single source of truth for brand identity, contact info, and third-party IDs.
// Update values here — never hardcode brand/contact/ID strings anywhere else
// in the codebase.
//
// None of this is secret: every NEXT_PUBLIC_* var Next.js reads gets inlined
// into the browser bundle, so it's visible to any visitor regardless of
// where the value comes from. The fallback given to each publicEnv() call
// below IS the real, current answerandbook.ca value — the env var only
// exists so this same codebase can be redeployed as a different client site
// (own domain, contact info, GHL forms, analytics IDs) without touching
// source. A missing/misconfigured env var (e.g. not set in Netlify) falls
// back to the correct value here instead of silently breaking.
//
// The two genuinely secret values — SUPABASE_SERVICE_ROLE_KEY and
// BLOG_PREVIEW_TOKEN — are NOT here. They stay server-only env vars with no
// fallback and no NEXT_PUBLIC_ prefix (see lib/supabase-admin.ts and
// app/blog/preview/[id]/page.tsx) and must never be added to this file.
//
// NEXT_PUBLIC_* values below MUST be written as static `process.env.NEXT_PUBLIC_X`
// member accesses (not a dynamic `process.env[key]` helper) — Next.js can only
// inline env vars into the client bundle when it can statically see the exact
// reference at build time. A dynamic lookup silently resolves to `undefined`
// in the browser, which broke client-side analytics event firing here before.
const publicEnv = (value: string | undefined, fallback = "") => value ?? fallback;

export const siteConfig = {
  brandName: "answer&book",
  shortName: "answer&book",
  tagline: "Book More Jobs — Automated",
  domain: publicEnv(process.env.NEXT_PUBLIC_SITE_DOMAIN, "answerandbook.ca"),
  url: publicEnv(process.env.NEXT_PUBLIC_SITE_URL, "https://answerandbook.ca"),

  contact: {
    phone: publicEnv(process.env.NEXT_PUBLIC_CONTACT_PHONE, "(437) 777-8844"),
    email: publicEnv(process.env.NEXT_PUBLIC_CONTACT_EMAIL, "connect@answerandbook.ca"),
    // Full single-line address, used for display (footer, contact cards,
    // legal pages).
    addressLine: publicEnv(
      process.env.NEXT_PUBLIC_BUSINESS_ADDRESS,
      "40 Anglerock Drive, Cambridge, Ontario N1T 1L8, Canada",
    ),
    // Split out for LocalBusiness structured data, which expects each part
    // of a PostalAddress as its own field rather than one combined string.
    addressStreet: publicEnv(process.env.NEXT_PUBLIC_BUSINESS_STREET, "40 Anglerock Drive"),
    addressCity: publicEnv(process.env.NEXT_PUBLIC_BUSINESS_CITY, "Cambridge"),
    addressPostalCode: publicEnv(process.env.NEXT_PUBLIC_BUSINESS_POSTAL_CODE, "N1T 1L8"),
  },

  social: {
    facebook: publicEnv(process.env.NEXT_PUBLIC_FACEBOOK_URL),
    instagram: publicEnv(process.env.NEXT_PUBLIC_INSTAGRAM_URL),
    linkedin: publicEnv(process.env.NEXT_PUBLIC_LINKEDIN_URL),
    youtube: publicEnv(process.env.NEXT_PUBLIC_YOUTUBE_URL, "https://www.youtube.com/@AnswerAndBook"),
  },

  pricing: {
    tierName: "Growth Tier",
    price: 397,
    billingPeriod: "month",
    priceLabel: "$397/month",
  },

  ghl: {
    formIds: {
      home: publicEnv(
        process.env.NEXT_PUBLIC_GHL_FORM_ID_HOME,
        "https://link.dvrealty.ca/widget/form/aUc3VfflbbkIC8yQZuC7",
      ),
      // Not yet set up in GoHighLevel — these pages fall back to the home
      // form embed until a per-vertical form exists.
      hvac: publicEnv(process.env.NEXT_PUBLIC_GHL_FORM_ID_HVAC),
      applianceRepair: publicEnv(process.env.NEXT_PUBLIC_GHL_FORM_ID_APPLIANCE),
      plumbing: publicEnv(process.env.NEXT_PUBLIC_GHL_FORM_ID_PLUMBING),
    },
  },

  analytics: {
    // Google Tag Manager container ID (starts with GTM-). When set, the GTM
    // container loads and you configure GA4/Ads/Pixel tags inside GTM itself —
    // independent of the ga4Id/googleAdsId/metaPixelId scripts below, which
    // load their gtag/fbq snippets directly. Set one path or the other, not
    // both, to avoid double-counting.
    gtmId: publicEnv(process.env.NEXT_PUBLIC_GTM_ID, "GTM-TJ9KVDZQ"),
    ga4Id: publicEnv(process.env.NEXT_PUBLIC_GA4_ID, "G-PD0H935LS3"),
    metaPixelId: publicEnv(process.env.NEXT_PUBLIC_META_PIXEL_ID),
    googleAdsId: publicEnv(process.env.NEXT_PUBLIC_GOOGLE_ADS_ID),
    // Conversion action label from Google Ads (Tools > Conversions), distinct
    // from the account-level googleAdsId above — required to fire an actual
    // conversion event rather than just base pageview tracking.
    googleAdsConversionLabel: publicEnv(process.env.NEXT_PUBLIC_GOOGLE_ADS_CONVERSION_LABEL),
    // Separate conversion action for phone-click events — a click-to-call is
    // a different conversion type than a form submit, so it needs its own
    // label in Google Ads rather than reusing the one above. Optional: the
    // click-to-call event still fires in GA4/Meta without it, just not as a
    // Google Ads conversion until this is set.
    googleAdsCallConversionLabel: publicEnv(
      process.env.NEXT_PUBLIC_GOOGLE_ADS_CALL_CONVERSION_LABEL,
    ),
  },

  search: {
    // Google Search Console domain-verification meta tag (Settings >
    // Ownership verification > HTML tag > copy just the content value).
    googleSiteVerification: publicEnv(
      process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION,
      "37QoOOc47Jd5we8nIAZknyP6w8WzI48S9ClZciLp-Kk",
    ),
  },

  // Blog storage — populated by the n8n AI pipeline (keyword queue lives in
  // a Google Sheet, generated posts land here as drafts). The anon key is a
  // public, client-safe credential: Supabase Row Level Security restricts
  // what it can read to status = 'published' rows only (see
  // supabase/schema.sql), so it's safe to ship in the client bundle.
  supabase: {
    url: publicEnv(process.env.NEXT_PUBLIC_SUPABASE_URL, "https://dhygebnbfeuyxzagkntp.supabase.co"),
    anonKey: publicEnv(
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
      "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImRoeWdlYm5iZmV1eXh6YWdrbnRwIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODc4Nzc1NzUsImV4cCI6MjEwMzQ1MzU3NX0._sVsiaDb7l8f7xxx9nkqsxYVoqwdHayhcPQYsGbaN1Y",
    ),
  },
} as const;

export type SiteConfig = typeof siteConfig;
