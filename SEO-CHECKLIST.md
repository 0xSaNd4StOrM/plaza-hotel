# SEO Off-Page Checklist

Everything in the codebase (metadata, structured data, `llms.txt`, sitemap, robots.txt,
performance) is done and verified. Lighthouse currently scores 100/100/100/100
(Accessibility / Best Practices / SEO / Agentic Browsing), and Core Web Vitals are green
(LCP ~2.2s, CLS 0.00).

**None of that determines whether you rank #1.** For a competitive local query like "hotel
near the Pyramids of Giza," ranking depends far more on the items below than on anything
in this repository. This is the actual work, roughly in order of impact.

## 1. Before you do anything else: set the real domain

`siteUrl` in `src/lib/content/site.ts` is currently a placeholder
(`https://skylinepyramidsgemview.com`). Update that one constant to your real, deployed
domain — it flows into canonical URLs, the sitemap, robots.txt, structured data, and the
OG image URLs. Nothing else in the code needs to change.

## 2. Google Business Profile (highest impact, do this first)

This is arguably more important than the website itself for "hotel near X" searches —
it's what shows up in the map pack and in Google Maps directly.

- Create/claim the listing at [business.google.com](https://business.google.com)
- Category: Hotel (or the closest matching lodging category)
- Exact NAP (name/address/phone) matching the site: `Skyline Pyramids & GEM View`,
  `12 Ibrahim Khattab, Kafr Nassar, Al Haram, Giza Governorate 12511`, `+20 111 923 0492`
- Upload real photos (the same ones used on the site are a good start)
- Set hours, and enable messaging if you want WhatsApp-style contact through Google too
- Get the listing verified (Google mails/calls a verification code)

## 3. Real guest reviews

The website intentionally does **not** mark up the testimonials with review/rating
structured data, because they're placeholder text, not real reviews — using fake review
markup is a Google policy violation. The fix isn't code, it's guests:

- Ask checked-out guests directly (in person or via a WhatsApp follow-up) for a Google
  review — this is the single most repeatable lever a small property has
- Claim/build a profile on TripAdvisor and Booking.com and collect reviews there too;
  both carry real domain authority and often outrank single-property websites for
  "hotel near X" searches
- Once you have ~10+ genuine Google reviews, it's safe to add `AggregateRating` structured
  data back to the site pointing at the real, verifiable rating

## 4. List on OTAs (even if WhatsApp is your primary booking channel)

Booking.com, Expedia, Agoda, and Airbnb all have far more domain authority than a new
single-property site ever will. Being listed there:

- Gets you backlinks from very high-authority domains
- Gets you into "hotels near the Pyramids" comparison results you can't otherwise reach
- Doesn't require you to actually prefer bookings through them — you can still push
  WhatsApp as the primary channel on your own site

## 5. NAP consistency across the web

Every place your hotel is listed online (OTAs, directories, social profiles, Google Maps)
should use the *exact* same name, address format, and phone number as the website. Search
engines cross-check this for local trust signals; mismatches (e.g., a different phone
number on Facebook) quietly hurt local rank.

## 6. Real social profiles

`Footer.tsx` currently links to placeholder URLs (`instagram.com`, `facebook.com`,
`tripadvisor.com`) since no real accounts existed yet. Once you have real profiles, swap
the `href` values in `src/components/Footer.tsx` (the `socials` array) to the actual
account URLs.

## 7. Backlinks

- Local Giza/Cairo tourism directories and blogs
- Egyptian tourism board listings, if available
- Travel bloggers who cover Giza/pyramid-area stays (a single feature from a
  mid-size travel blog is worth more than dozens of low-quality directory links)
- Your own OTA listings (#4) count as backlinks too

## 8. Search engine submission (after the domain is live)

- [Google Search Console](https://search.google.com/search-console): verify the domain,
  submit `https://<your-domain>/sitemap.xml`, and request indexing for the homepage
- [Bing Webmaster Tools](https://www.bing.com/webmasters): same, Bing also powers
  ChatGPT's web search and some other AI answer engines
- Validate structured data with Google's
  [Rich Results Test](https://search.google.com/test/rich-results) once the domain is live,
  to confirm the `LodgingBusiness` and `FAQPage` markup are both eligible for rich results

## 9. Ongoing

- Keep the FAQ content current — it's the single highest-leverage piece of on-page SEO
  here since it's eligible for rich snippets directly in search results at effectively no
  extra cost
- If you ever want to seriously compete on broader terms ("Cairo hotel," "Giza hotel"),
  that requires expanding beyond a single page (dedicated content per topic/attraction,
  a blog, etc.) — see the earlier design discussion. Not needed for the local/landmark
  terms this site currently targets.
