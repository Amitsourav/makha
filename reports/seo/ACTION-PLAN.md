# स्वsnacks — SEO / AEO / GEO Action Plan
Audit date 2026-12-10 · branch redesign-deck · site not live yet (svasnacks.in)
**SEO Health Score: 44 / 100** (Technical 52 · Content 52 · On-page ~45 · Schema 0 · Performance ~55 · AI readiness 37 · Images ~45)

## CRITICAL — fix before launch
1. **Six static product pages** (e.g. `/makhana/salt-ghee`, `/makhana/peri-peri` …). Today `product.html?v=` is one template filled by JS: raw HTML has "—" as the H1/price, all six canonicalise to `/product.html`, and AI crawlers (GPTBot, ClaudeBot, PerplexityBot — no JS) see six blank pages. Each page needs its own title, description, canonical, og tags, H1, price, ingredients and hero `<img>` in the HTML. pdp.js then only adds interactivity. Unknown `?v=` values must stop returning truffle with a 200.
2. **Clean URLs everywhere.** `vercel.json` has `cleanUrls:true`, so every `.html` URL 308-redirects. Change canonicals, og:url, sitemap `<loc>` and internal links to `/collection`, `/gifting`, …
3. **Remove unverifiable claims:** named review quotes (index #reviews, pdp.js) and "Fewer than 1 in 200 customers ever ask" (product.html). They contradict standards.html rule 6.2 and carry CCPA/ASCI risk. Bring them back only when the reviews are real.
4. **Real FSSAI licence number** (the footer has the placeholder 10424999000123). Write it as "FSSAI Lic. No. …", not "FSSAI certified".
5. **Structured data (JSON-LD, written into the HTML):** Organization + WebSite on home; Product + one Offer per format (INR, PreOrder → InStock at launch) + BreadcrumbList on each product; ItemList on collection; FAQPage on the FAQ blocks. **No aggregateRating or Review** until the reviews are real.

## HIGH — within a week of launch
6. **Titles and descriptions with real keywords** (makhana, fox nuts, roasted, flavoured, gift box, buy online). The home meta mentions popcorn and millets, which aren't on sale.
   - Home: `Flavoured Roasted Makhana Online | GI-Tagged Mithila Fox Nuts – स्वsnacks`
   - Collection: `Buy Flavoured Makhana Online – 6 Flavours | स्वsnacks`
   - Product: `{Flavour} Roasted Makhana – 80g Tin, 150g Jar, 200g Pouch | स्वsnacks`
   - Gifting: `Makhana Gift Box & Corporate Gift Hampers | स्वsnacks`
   - Story: `Mithila Makhana: GI-Tagged Fox Nuts from Darbhanga | स्वsnacks`
7. **Keyword H1/H2s** next to the poetic ones (e.g. "The Makhana Library: flavoured fox nuts").
8. **Trust / E-E-A-T:**
   - legal entity name, city/address, phone/WhatsApp, GSTIN
   - founder or "who we are" line
   - Privacy, Terms, Shipping and Refund pages
   - real Instagram/WhatsApp links (they are `#` today)
   - GI registration reference
9. **Nutrition panel + allergens + veg mark + best-before** on every product (per 100g, from a lab report).
10. **Images:**
    - resize to ~800w, WebP q70 or AVIF, add `srcset`/`sizes`, aim for under 80 KB each (assets total 5.3 MB, home downloads 2.6 MB)
    - add `width`/`height` (69 of 116 missing on home)
    - preload the product hero with `fetchpriority="high"` (product LCP is 9.9 s today)
    - write descriptive alt text on product shots
11. **Fonts:**
    - self-host or preload Rozha One; cut Hanken to 3 weights
    - fixes CLS 0.18 on home caused by the late font swap
12. **Hide internal folders:** `.vercelignore` for `brand/ prototypes/ reports/ research_notes/ packaging-board.html` (all served with a 200 today).
13. **`llms.txt`** at the root (draft in FULL-AUDIT-REPORT.md) and robots.txt allowing AI search bots explicitly.

## MEDIUM — first month
14. **Content hub (AEO/GEO magnets)**, each with a dated "reviewed by" line:
    - **What is makhana?**: *Euryale ferox*, GI 2022, the suta grading table, nutrition per 30g (the page most likely to be cited)
    - **Makhana nutrition & benefits**: factual only; no cure claims (FSSAI Advertising & Claims Regs 2018)
    - **Makhana vs popcorn / chips**
    - **Is makhana good for weight loss / diabetes?**: nutrition facts + "consult your doctor"
    - **How Mithila makhana is harvested and popped**
    - **Makhana price per kg**: state ₹/100g plainly
    - **Corporate & Diwali gift hampers** landing page: MOQ, GST invoice, tiers
15. **FAQ rewrite:** first sentence answers the question directly, 40–60 words in total. Add about 12 questions: nutrition, gluten-free/vegan per flavour, vrat, storage, shelf life, COD, shipping time, GST corporate orders.
16. **One name per product everywhere** ("Smoked Paprika BBQ" vs "Smoked BBQ", "Amber Cheese & Garlic" vs "Cheese & Garlic").
17. **CSS:** merge into one stylesheet per page and extend the vercel.json cache rule to `store.css`, `deck.css`, `pages.css`, `deck.js`, `chrome.js`.
18. **Sitemap:** real `lastmod` dates; drop `changefreq`/`priority`.
19. **Small text and tap targets:** 8–10px labels → at least 11px; links at least 44px tall.
20. **Security headers:** add a Content-Security-Policy; remove `interest-cohort` from Permissions-Policy; redirect www → apex.

## LOW / ongoing (off-site GEO)
21. **Week 1:**
    - Google Business Profile
    - Instagram and YouTube handles matching the brand name; add them to `sameAs`
    - IndexNow key
22. **Week 2:** Amazon.in and Flipkart listings with the same product names.
23. **Week 3:**
    - 3–5 YouTube shorts: pond harvest, sand popping, suta grading
    - honest, disclosed Quora answers
24. **Week 4:**
    - disclosed posts on r/IndianFood
    - samples to 10–15 food bloggers and "best makhana brands" lists
    - pitch YourStory, Inc42 and ET Retail on the GI / Bihar story
    - no Wikipedia page until independent press coverage exists

---
## Done on 2026-12-10 (branch redesign-deck)
- **#1 Product pages.** Six static flavour pages (`himalayan-salt-ghee-makhana.html`, `peri-peri-makhana.html`, `smoked-bbq-makhana.html`, `cheese-garlic-makhana.html`, `dark-chocolate-makhana.html`, `black-truffle-makhana.html`).
  - Built by `tools/build-products.py` from `tools/product-template.html` and the data in pdp.js.
  - Each page carries its own title, description, canonical and og tags. The H1, price, story, notes, ingredients and photos are in the HTML.
  - Each page has Product + Offer, BreadcrumbList and FAQPage JSON-LD.
  - `product.html?v=` now redirects: 301 in vercel.json, plus a JS fallback for local use.
- **#2 URLs.** `cleanUrls` is off, so `.html` URLs are canonical and serve 200 with no redirects. Sitemap rebuilt with real dates and the new product URLs.
- **#3 Claims.** Named sample reviews removed from the homepage and product pages, and so is "1 in 200".
- **#5 Structured data.** Organization + WebSite + FAQPage on home; BreadcrumbList + ItemList on collection; BreadcrumbList + FAQPage on gifting; BreadcrumbList on story and standards. No ratings anywhere.
- **#6 Titles and descriptions** rewritten on every page. `lang="en-IN"`.
- **#10 Images:**
  - re-encoded 5.0 MB → 2.5 MB, plus 480px versions for thumbnails
  - real width/height on all static images
  - product hero in HTML with `fetchpriority="high"`
  - product alt text
- **Measured** (mobile, slow 4G, 4× CPU):
  - product LCP 9.9 s → about 1.7–2.0 s
  - homepage CLS 0.18 → 0 (hero copy positioned with transform)
- **#12** `.vercelignore` hides brand/, prototypes/, reports/, research_notes/ and tools/. packaging-board gets an `X-Robots-Tag: noindex` header and is no longer blocked in robots.txt.
- **#13** `llms.txt` published. robots.txt explicitly allows the AI search crawlers.
- **#20 (partly)** Removed `interest-cohort` from vercel.json; the cache rule now covers store/deck/pages CSS and JS.

**Still open (needs owner input or later work):**
- FSSAI number, address/entity, founder, social links (#4, #8)
- legal pages (#8)
- nutrition panel (#9)
- fonts (#11)
- content hub and FAQ rewrite (#14, #15)
- CSP header (#20)
- off-site plan (#21–24)

## Done on 2026-12-10, round 2 (live on www.swasnacks.com)
- **#2 Clean URLs:** cleanUrls on, and every link, canonical, sitemap entry and JSON-LD URL is extensionless (`/peri-peri-makhana`). Old `.html` URLs 308-redirect to the new ones.
- **#14 Content hub:** `/makhana-guide` plus four articles:
  - `/what-is-makhana`
  - `/makhana-nutrition`
  - `/makhana-vs-popcorn`
  - `/how-makhana-is-made`

  Each has a short answer box, question-style H2s, a sources list, a "last reviewed" date, Article + FAQPage + BreadcrumbList JSON-LD, and no medical claims. Built by `tools/build-pages.py`; the content lives in `tools/guide_content.py`.
- **#8 (partly) Policy pages:** `/shipping-returns`, `/privacy` (DPDP Act 2023) and `/terms`, linked from every footer. The dead `#` WhatsApp/Instagram links are removed until the real ones exist.
- **#15 FAQ rewrite:** the homepage FAQ now has 10 questions, each opening with a direct answer and linking into the guide. The FAQPage JSON-LD was regenerated to match.
- **Product schema:** delivery times (handling 0–7 days, transit 2–5 days) and a return-policy URL.
- **Sitemap:** 19 URLs. llms.txt lists the guide and policies.

**Owner to confirm:**
- delivery fee below ₹999
- the "7 days to report damage" window
- the "5–7 working days" refund timing
- legal review of the privacy and terms pages

## Done on 2026-12-11 (from the external audit "Swasnacks SEO, AEO and GEO audit")
- **One Latin brand name, "Swa Snacks":** titles, og:site_name, Organization/WebSite/Brand schema (other spellings as alternateName), footer and llms.txt. The Hindi logo स्वsnacks stays as the design.
- **Titles under 60 characters** on every page, and product descriptions under 155.
- **Keyword line inside the poetic H1s** (collection, gifting, story, standards).
- **Shop closed honestly:**
  - `body.shop-closed` hides the cart, Add to cart and the gift builder button
  - "Orders open soon" notes, and the announcement bar says so
  - "Secure checkout" badge removed
  - Product schema availability is OutOfStock (`SHOP_OPEN` flag in build-products.py)
- **Fake roast data removed:** the code-generated "Roasted <Tue>" / "Lot <week>" and "Roast No. 29".
- **"Lotus seeds"** became "Makhana (fox nuts)" in ingredients and schema, and the pack art says "Roasted fox nuts".
- **Internal links:** the homepage links all six flavour pages in its HTML, and each product page has an "Other flavours" block plus links to the guide.
- **FAQ questions are h3s with anchor ids** (home, product, gifting).
- **Alt text** written for 109 product images. The decorative seed images stay empty.

**Still open:**
- email on swasnacks.com (owner said wait)
- checkout and analytics
- legal and contact details
- /about, /contact, /faq
- tasting-box and corporate pages
- P1 guides (calories, grades, how to roast)
- visible breadcrumbs on 4 pages
- CSS merge and self-hosted fonts
- Bing Webmaster Tools and IndexNow
- Merchant Center
- off-site work

## Done on 2026-12-11, round 2: new pages
- /faq: every question on one page, grouped; h3 questions with ids; FAQPage JSON-LD. Menus and footers now link /faq instead of /#faq.
- /makhana-tasting-box: Product + Offer (OutOfStock until checkout) and FAQ. "Tasting Library" links now point here.
- /corporate-gifting: price tiers, how it works, FAQ. "Corporate orders" links now point here.
- New guides:
  - /makhana-calories (per 10/30/100 g, what ghee adds)
  - /makhana-grades (suta sizes; the Agmark Special/Standard quality grades, sourced from the WDRA Schedule II PDF)
  - /how-to-roast-makhana (numbered steps)
- /about 301-redirects to /house-of-mithila. Sitemap is now 25 URLs; llms.txt updated.

**Owner to check:**
- The site claims "6-suta, over 24 mm". Trade suta is about 3.2 mm, so 6 suta ≈ 19 mm+. Confirm whether 24 mm is the popped size, or correct the claim.
- gift-box.webp shows 3 jars; the Tasting Library is 6 tins. It needs a real photo.
