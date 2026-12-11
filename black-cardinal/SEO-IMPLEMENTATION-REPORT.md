# Black Cardinal SEO Implementation Report

Date: 2026-12-11

## Summary

Black Cardinal is now prepared for local organic search around digital marketing services in Morena, Madhya Pradesh. The implementation keeps the existing App Router, visual system, animations, enquiry flow and service-page layout intact while adding canonical service URLs, local content, page-specific metadata, structured data and crawl guidance.

## Files modified

- `src/app/layout.tsx`
- `src/app/page.tsx`
- `src/app/robots.ts`
- `src/app/services/[slug]/page.tsx`
- `src/app/services/page.tsx`
- `src/app/sitemap.ts`
- `src/components/home/HeroSection.tsx`
- `src/components/home/LocalSeoSection.tsx`
- `src/components/home/ServicesSection.tsx`
- `src/components/layout/header.tsx`
- `src/components/services/ServicesPageClient.tsx`
- `src/config/services.ts`
- `src/config/site.ts`

## SEO improvements implemented

- Homepage title: `Digital Marketing Agency in Morena | Black Cardinal`.
- Homepage description, keyword set and canonical URL updated.
- Homepage H1: `Digital Marketing Agency in Morena That Helps Businesses Grow`.
- Homepage hero copy now includes the tagline `Lead Without Following` and the primary service themes.
- Added a dedicated local-growth section explaining why Black Cardinal supports businesses in Morena.
- Added contextual links from the homepage and service pages to services and contact.
- Added useful local context, benefits, process steps, FAQs and contact CTAs to service pages.
- Added related-service links to each service detail page.
- Removed the placeholder Google Search Console verification value.
- Kept visible FAQs but removed FAQPage JSON-LD because this business does not qualify for Google’s restricted FAQ rich-result treatment.

## Primary keyword mapping

| Page | Primary keyword |
| --- | --- |
| `/` | Digital Marketing Agency in Morena |
| `/services/seo` | SEO Services in Morena |
| `/services/social-media-marketing` | Social Media Marketing Agency in Morena |
| `/services/google-ads` | Google Ads Agency in Morena |
| `/services/web-development` | Website Development Company in Morena |
| `/services/branding` | Branding Agency in Morena |
| `/services/lead-generation` | Lead Generation Agency in Morena |
| `/services/digital-marketing` | Digital Marketing Services in Morena |
| `/services/influencer-marketing` | Influencer Marketing Agency in Morena |
| `/services/google-business-profile` | Google Business Profile Services in Morena |
| `/services/nfc-google-review-solutions` | NFC Google Review Solutions in Morena |

## Metadata and canonical URLs

Every service record now contains a unique SEO title, description, primary keyword and secondary keywords. Service pages emit:

- Unique title and meta description.
- Canonical URL.
- Open Graph metadata.
- Twitter/X card metadata.
- `en-IN` locale metadata inherited from the site shell.

The requested URLs are canonical. The older URLs `/services/website-development` and `/services/branding-graphic-design` permanently redirect with HTTP 308 to `/services/web-development` and `/services/branding` respectively.

## Structured data

- Global `ProfessionalService`, `Organization` and `WebSite` JSON-LD are retained and aligned to the configured production domain.
- Each service page emits `Service` and `BreadcrumbList` JSON-LD.
- No invented ratings, reviews, opening hours, postal code or social profiles were added.
- JSON-LD was parsed successfully for the tested service page.

## Technical SEO

- Sitemap uses the configured site URL and includes all canonical service routes, including Google Ads and lead generation.
- `robots.txt` references the sitemap and blocks `/admin/` and `/api/` from search crawling.
- Favicon, manifest, logo and Open Graph image references remain configured.
- Hero image remains a priority-loaded Next.js image; decorative artwork uses empty alt text where appropriate.
- Existing 404 handling remains noindex/follow false.
- No duplicate city doorway pages were created.

## Validation results

- `npm run typecheck` — passed.
- `npm run lint` — passed with 0 errors and 3 existing warnings:
  - Google font stylesheet warning in `src/app/layout.tsx`.
  - Google font stylesheet warning in `src/app/not-found.tsx`.
  - Existing raw `<img>` warning in `src/app/opengraph-image.tsx`.
- `npm run build` — passed; all 28 static pages generated successfully.
- Route smoke test — homepage plus all six requested routes returned HTTP 200.
- Metadata smoke test — 7 checked pages had unique titles and correct canonicals.
- Redirect smoke test — both legacy service URLs returned HTTP 308.
- Sitemap smoke test — new Google Ads and lead-generation URLs present.
- Robots smoke test — sitemap reference and admin/API disallows present.
- JSON-LD smoke test — 4 tested blocks parsed successfully.

## Remaining manual actions

### Google Search Console

1. Verify `blackcardinal.in` using a Search Console property, preferably DNS verification.
2. Submit `https://blackcardinal.in/sitemap.xml`.
3. Inspect the homepage and each canonical service URL.
4. Request indexing only after production deployment is live.
5. Review Core Web Vitals and mobile usability reports after Google collects field data.

### Google Business Profile

1. Confirm that the verified business name, phone numbers, email and location shown on the website match the profile.
2. Select the most accurate primary category and add only services the business actually provides.
3. Add the production website URL to the profile.
4. Keep hours, address details, photos and service descriptions current.
5. Use honest, voluntary customer reviews; no review or ranking claims were added to the site.

No Search Console submission, domain verification or Google Business Profile change was performed because those require account access.
