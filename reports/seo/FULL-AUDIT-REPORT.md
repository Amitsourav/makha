# स्वsnacks — Full SEO / AEO / GEO Audit
2026-12-10 · local build (redesign-deck) · production domain svasnacks.in (not live, so there is no ranking or mention data)

**SEO Health Score: 44/100.** Business type: D2C e-commerce, packaged food, India, national shipping (not a local business).
The prioritised fix list is in ACTION-PLAN.md.

## Scores
| Area | Weight | Score |
|---|---|---|
| Technical SEO | 22% | 52 |
| Content quality (E-E-A-T 48) | 23% | 52 |
| On-page | 20% | ~45 |
| Schema | 10% | 0 (none on any page) |
| Performance | 10% | ~55 |
| AI search readiness (GEO) | 10% | 37 |
| Images | 5% | ~45 |

## Measured performance
Mobile 390×844, 4× CPU throttle, slow network.

| Page | LCP | CLS | Transfer |
|---|---|---|---|
| index | 2.46 s | 0.18 | 2.87 MB |
| collection | 3.25 s | 0.06 | 1.64 MB |
| product?v=truffle | 9.9 s | 0.002 | 1.81 MB |

## Technical
- **Product canonical.** All six `?v=` URLs canonicalise to `/product.html`. pdp.js changes only `document.title`.
- **JS-only content.** Raw product HTML contains "truffle" 0 times.
- **`.html` URLs vs cleanUrls.** Every canonical and sitemap URL redirects.
- **Indexing.** robots.txt allows everything. `packaging-board` is both Disallowed and noindexed, so Google can't see the noindex.
- **Internal folders are publicly served.**
- **Security headers.** nosniff, X-Frame-Options, Referrer-Policy and HSTS are set. A CSP is missing.
- **Render-blocking CSS.** 5–6 stylesheets (114–149 KB) plus 7 font weights.

## Content and E-E-A-T
- **Strengths.** A distinctive voice and a real sourcing story: Mallah divers, December–March season, sand popping, 6-suta grading.
- **Weaknesses:**
  - headings with no keywords
  - no nutrition or allergen data
  - no founder, address or legal entity
  - footer social and shipping links are `#`
  - unsourced statistics
  - pre-launch named review quotes
  - inconsistent product names

**Strongest passages for citation:**
- the 6-suta / 24 mm / "one seed in fourteen" grading
- the price FAQ
- the formats FAQ
- the ingredients FAQ
- "The dive" harvest passage

**Weakest:** brand-voice lines such as "Some foods are invented…", "Six moods, one seed" and "Made for every kind of evening".

## AEO
FAQ answers are 15–50 words and some open with brand voice. Answer engines prefer the direct answer in the first sentence, then 40–60 words. Google's FAQ rich result is limited to government and health sites, so the value of FAQPage markup is that AI engines can parse it.

## GEO (estimated)
Google AIO 35 · ChatGPT 30 · Perplexity 35 · Copilot 30.
- No `llms.txt`.
- No `sameAs` profiles.
- The brand name appears in three forms. Add one plain line: "स्वsnacks (pronounced 'Sva Snacks')".

### llms.txt draft
Update the URLs once the static product pages exist.

```
# स्वsnacks (Svasnacks)

> स्वsnacks ("Sva Snacks") is a direct-to-consumer snack brand from Bihar, India, selling premium roasted makhana (fox nut, Euryale ferox) made from GI-tagged Mithila Makhana. Seeds are hand-graded to the 6-suta lawa grade (over 24 mm), roasted weekly in A2 ghee or cold-pressed oil, never fried, with no palm oil or maltodextrin. Ships across India; free shipping over ₹999.

## Products (six flavours; Tin 80g, Glass jar 150g, Pouch 200g)
- [No.01 Himalayan Salt & A2 Ghee](https://svasnacks.in/product?v=salt): ₹349 / ₹649 / ₹749
- [No.02 Guntur Peri-Peri](https://svasnacks.in/product?v=peri): ₹349 / ₹649 / ₹749
- [No.03 Smoked BBQ](https://svasnacks.in/product?v=bbq): ₹349 / ₹649 / ₹749
- [No.04 Cheese & Garlic](https://svasnacks.in/product?v=cheese): ₹379 / ₹699 / ₹819
- [No.05 Dark Chocolate & Sea Salt](https://svasnacks.in/product?v=choc): ₹399 / ₹749 / ₹859
- [No.06 Black Truffle & Pepper](https://svasnacks.in/product?v=truffle): ₹499 / ₹949 / ₹1,099
- The Tasting Library: all six 80g tins, boxed, ₹1,999

## Gifting
- [Gifting](https://svasnacks.in/gifting): Trio ₹1,149; Tasting Library ₹1,999; Reserve Hamper ₹3,499; corporate orders with GST invoice

## About
- [The House of Mithila](https://svasnacks.in/house-of-mithila): origin, Mallah harvest Dec–Mar, sand popping
- [Our Standards](https://svasnacks.in/standards): ingredient, roasting, packaging and honesty rules

## Policies
- 30-day refund on first order; ships from the current week's roast
- Contact: namaste@svasnacks.in
```

## Ready-to-use JSON-LD (Organization)
```json
{"@context":"https://schema.org","@type":"Organization","@id":"https://svasnacks.in/#org",
"name":"स्वsnacks","alternateName":["Sva Snacks","Svasnacks"],"url":"https://svasnacks.in/",
"logo":"https://svasnacks.in/icon-512.png","email":"namaste@svasnacks.in",
"description":"Premium flavoured roasted makhana (fox nuts) made from GI-tagged Mithila makhana, Bihar.",
"address":{"@type":"PostalAddress","addressLocality":"REPLACE","addressRegion":"Bihar","addressCountry":"IN"},
"sameAs":["REPLACE-instagram","REPLACE-youtube"]}
```
