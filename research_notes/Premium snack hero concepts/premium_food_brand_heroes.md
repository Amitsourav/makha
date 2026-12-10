# Premium food & drink homepage heroes (2025–2026): what they actually do

Method note: Homepages were fetched live on 2026-12-09 (a mobile Safari user agent via curl, plus WebFetch). Where a live fetch hit a bot wall (Shopify "Verifying your connection", Cloudflare "Just a moment", or 403), I used Wayback Machine snapshots from Dec 2025 to Jan 2026. **Seasonal bias:** every live fetch fell in early December, so many heroes are running holiday campaigns. That is itself a finding (see Q2, "seasonal/drop-led"), but it means the "evergreen" hero is often hidden. Everything below marked "observed" comes from page HTML/text. HTML shows the structure (video tag vs image, headline, CTA, alt text). It does **not** show the visual composition, so I flag image-content descriptions that come from filenames as inference. I found almost no agency case studies for these specific sites (see Gaps).

## What do the named brands actually put in their homepage hero?

### Takeaway
Most premium DTC food brands run a **single static image (or a muted autoplay loop video with a poster) + one short headline + one CTA**. No carousel. On many of them the visible hero copy is a seasonal campaign rather than the brand promise. The brands whose heroes carry the brand's premium-ness on their own state a concrete quality claim in the headline: Diaspora's "freshest spices… world's best farms", Dandelion's "Single-origin chocolate made with just two ingredients", Sey's "Drink beautiful coffee". They then put proof in a thin trust strip directly beneath.

### Cited Findings (observed, live unless noted)
**Spice / pantry**
- **Diaspora Co.** (live, Dec 2026). Announcement bar: "FREE SHIPPING FOR DOMESTIC ORDERS $75+". The hero is a single full-width image (not a slideshow or video) with headline "The freshest spices, grown for flavor on the world's best farms", subhead "We work with 140+ farms to source spices that will transform your cooking!" and a single CTA "SHOP". The image filename suggests a Pahadi Pink Garlic farm photo (inference from the filename; alt text is just "Diaspora Spice Co."). Directly below is a 4-item strip: "Single Origin / Fair Wages / Freshest Harvest / Highest Quality". Then press quotes ("Diaspora keeps it fresh…") and an "Also seen on" logo row, then the product grid — [diasporaco.com](https://www.diasporaco.com/). The Jan 2026 Wayback snapshot shows the same headline with "Trusted by 150k+ customers" above it — [Wayback 2026-01-02](https://web.archive.org/web/20260102000756/https://www.diasporaco.com/)
- **Burlap & Barrel** (live). Slideshow controls exist, but one slide is visible: an illustrated poster with red curtains and a marquee reading "Holiday Spice-Tacular" / "Twelve Days of Spice Surprises", "Starts November 15", "launches, limited restocks & spicy surprises." Under it: "Single origin spices sourced directly from farmers around the world." CTA "SHOP NOW". Below: promo tiles, then NYT / America's Test Kitchen / SAVEUR quotes — [burlapandbarrel.com](https://www.burlapandbarrel.com/)
- **Fly By Jing** (live). A promo-heavy holiday hero: announcement "GET 20% OFF ALL HOLIDAY BUNDLES… SPEND $100, GET $25", headline "Give the gift of Flavor", CTA "SHOP NOW", "Holiday Shipping cutoff 12/16". It then goes into a shop-by-budget section — [flybyjing.com](https://www.flybyjing.com/)
- **Graza** (Wayback, Jan 2026; live DNS failed). The hero is an **autoplay, muted, looping, playsinline `<video>` with a static poster** ("Holiday_hero_static"). Headline "The perfect gift for someone with great taste!", CTA "SHOP THE GRAZA GIFT SHOP". The next blocks are "HAPPY OLIVES, HAPPY OIL" and "FRESH IS BEST… we put the harvest date right on the bottle", then playful fact cards ("It takes about 5,000 (!) olives just to make one bottle of 'Drizzle'"). Product cards use hover-only videos (`opacity-0 lg:group-hover:opacity-100`), so they only appear on desktop — [Wayback 2026-01-03](https://web.archive.org/web/20260103053511/https://www.graza.co/)
- **Brightland** (Wayback, Dec 2025; live DNS failed). The hero is a "featured product banner": "INTRODUCING — Our bestselling Pizza Night Set gets a new look in this limited-edition collaboration with Peanuts", CTA "Shop Now". It leads straight into "The Gift List" carousel with star ratings — [Wayback 2025-12-30](https://web.archive.org/web/20251230031635/https://brightland.co/)
- **Fishwife** (live). Separate desktop and mobile banner images (filenames "DESKTOP_BANNER_1" / "MOBILE_BANNER"), which is **art direction per breakpoint, not just a crop**. Headline "Meet The Ultimate Tinned Fish Gift Pack!", CTA "Shop Fishwife" — [eatfishwife.com](https://www.eatfishwife.com/)
- **Kettle & Fire** (live). A static banner with headline "Slow Food For Fast Lives", subhead "Slow-simmered bone & cooking broths and slow-rendered beef tallow…", CTA "Shop Now". Next comes a bestseller row with review counts (e.g. 8,346 reviews) — [kettleandfire.com](https://www.kettleandfire.com/)
- **Laird Superfood** (Wayback, Jan 2026). Headline "CLEAN ENERGY, EVERY DAY." then "From sunrise to sunset…", proof line "44k+ Five Star Reviews · Real Ingredients · No Artificial Fillers", CTAs "SHOP ALL" / "EXPLORE NEW LIQUID CREAMER". A quiz entry follows, then a benefit **marquee** ("FOCUS SUSTAINED ENERGY IMMUNE SUPPORT…" repeated) — [Wayback 2026-01-01](https://web.archive.org/web/20260101131041/https://lairdsuperfood.com/)

**Chocolate / pâtisserie**
- **Dandelion Chocolate** (live). A static image (filename "Fal2026_HomeepageHero_Desktop"). Headline "SINGLE-ORIGIN CHOCOLATE", subhead "MADE WITH JUST TWO INGREDIENTS", CTA "BROWSE STORE". Directly below is a badge strip: "ETHICALLY SOURCED, BEAN-TO-BAR, DIRECT TRADE, KOSHER, SOY FREE, VEGAN". Next section: "JUST TWO INGREDIENTS: cocoa and sugar", which explains no vanilla, lecithin or added cocoa butter — [dandelionchocolate.com](https://www.dandelionchocolate.com/)
- **Pump Street Chocolate** (live). A static image with "CHRISTMAS HAS LANDED AT PUMP STREET", CTA "Shop The Winter Collection now". The 3rd section is a provenance block: "Single Farm Sourced Ethical Chocolate, Made from Bean to Bar in the UK" with CTA "Discover The Cocoa Farms". Mince pies are pitched as "BAKED AND DISPATCHED ON THE SAME DAY", a freshness claim stated as process, not a countdown — [pumpstreetchocolate.com](https://pumpstreetchocolate.com/)
- **Mast** (live). An **image-only hero with no headline**, just one CTA "SHOP CHOCOLATE" (filename "cafe_chocolate.jpg"; alt text empty). Then 3 category tiles and a store-opening note — [mastmarket.com](https://www.mastmarket.com/)
- **Original Beans** (live). An owl-carousel slideshow whose slides carry h1s "Discover the Rare", "Out now: Our Chocolate Foodprint 2025", "Pure ingredients", "Chocolate Scorecard 2026". CTAs include "Discover the Rare", "DISCOVER OUR IMPACT", "Taste the Rare". Impact reports sit in the hero itself — [originalbeans.com](https://www.originalbeans.com/)
- **Valrhona** (live, B2B/pro). A muted autoplay loop `<video>` plus h1 "Professional chocolate Valrhona". The first editorial module is "INSPIRATION MATCHA — Elevated flavor, Emotion defined" in an inspiration slider. News follows (e.g. "OROZEA, our new blonde couverture…") — [valrhona.com](https://www.valrhona.com/)
- **Pierre Hermé** (live). A `widget-hero-image video` module (autoplay, muted, loop, playsinline, width 100%) under the header, with h1 "Découvrez l'univers de la Maison Pierre Hermé Paris". It goes straight into a category slider (MACARONS, CHOCOLATS, BÛCHES…), each with "Je commande" — [pierreherme.com](https://www.pierreherme.com/)
- **Ladurée** (live, FR). A single large background image (1920×1080), kicker "En édition limitée", headline "Nos bûches de Noël", subhead "Un Noël d'exception", CTA "Découvrir la collection". The announcement bar rotates five messages — [laduree.com](https://www.laduree.com/)
- **Tony's Chocolonely** (live root). The root domain is a **country-selector gate** ("Visit our sites" with a tile per market), not a brand hero — [tonyschocolonely.com](https://tonyschocolonely.com/)

**Coffee / tea**
- **Sey Coffee** (live). A static photo, alt "Cupping from above.", h1 "DRINK BEAUTIFUL COFFEE", subhead "Explore a brilliant spectrum of flavors, aromatics, and acidities nurtured into existence by the dedicated craftsmanship of our extraordinary producing partners around the world", CTA "Shop coffees". It then runs "OUR APPROACH" and a "SPOTLIGHT:" for one lot, "2026 Halo Hartume; 2nd Selection – Ethiopia", with tasting notes (melon, plum, lemon verbena). **The current lot is the content** — [seycoffee.com](https://www.seycoffee.com/)
- **Onyx Coffee Lab** (live). `<section class="hero">` holds a full-bleed `<video preload="auto" autoplay loop muted playsinline poster="…webp">` (Shopify-hosted MP4) under an SVG wordmark. There is no h1 or h2 text in the hero, so it is purely a mood video — [onyxcoffeelab.com](https://onyxcoffeelab.com/)
- **La Colombe** (live). A `hero-v2` full-bleed with text bottom-left. h1 "25% Off The Holiday Shop", CTA "Build Your Bundle". Image alts: "A hand reaching into coffee beans and pulling some out", "Frothy coffee spilling over a glass". Product cards carry lazy hover videos — [lacolombe.com](https://www.lacolombe.com/)
- **Kurasu (Kyoto)** (live). h1 "Kurasu". The first imagery is product packshots (alt: "Kurasu Matcha Kurasu Blend (No Sugar), Kyoto matcha powder pouches in different sizes"), so the hero is commerce-first — [kurasu.kyoto](https://kurasu.kyoto/)

**Beverage (non-alc / functional)**
- **Ghia** (live). No single hero. Two stacked static banners: "GHIA X ANTHROPOLOGIE — Shop the collection" and "THE HOLIDAY GIFT SHOP IS OPEN — Shop gifts", with separate mobile and desktop images. The announcement bar rotates **shipping-cutoff dates** ("order by Dec 16 to arrive by Christmas"). Below is a claims strip: "0% ALCOHOL / No artificial flavors / No caffeine / No added sugar / Vegan" — [drinkghia.com](https://www.drinkghia.com/)
- **Recess** (Wayback, Jan 2026). A "landing-splash" hero framed by **CSS marquees** (top and bottom, reversed). h1 "start dry january with Recess", "get up to 30% off… now through 1/11", CTA "SHOP NOW". Then "why we made Recess: we all have too many tabs open…" — [Wayback 2026-01-01](https://web.archive.org/web/20260101090308/https://takearecess.com/)
- **Olipop** (Wayback, Jan 2026). The top of the page is dominated by an auto-applied discount-code banner system and "Last chance for limited-edition holiday cans". The first visual is a flavour can slider (keen-slider; alts "Vintage Cola", "Crisp Apple"…) and "Shop All Flavors" — [Wayback 2026-01-01](https://web.archive.org/web/20260101022223/https://drinkolipop.com/)
- **Haus**: **defunct**. drinkhaus.com is now a HugeDomains for-sale page in the Wayback capture of Jul 2025 ([Wayback](https://web.archive.org/web/20250711070743/https://www.hugedomains.com/domain_profile.cfm?d=drinkhaus.com)). The SF Chronicle reported that the company was ceasing operations after Constellation pulled a $10M offer (article undated in my fetch) — [SF Chronicle](https://preview-prod.w.sfchronicle.com/food/wine/article/This-Sonoma-drinks-company-appeared-to-be-the-17360369.php)

### Inferences
- A **single hero with no carousel** is the dominant premium choice: Diaspora, Dandelion, Sey, Mast, Kettle & Fire, Ladurée, Pump Street. Carousels survive at heritage or impact brands (Original Beans) and at the more promo-led ones (Burlap, Olipop).
- Brands that read as most "premium" keep promo mechanics **out of the hero** and in the announcement bar (Diaspora, Dandelion, Mast). The more mass-DTC brands (Fly By Jing, Olipop, Recess, La Colombe) put the discount in the h1.
- The **strip directly below the hero** does the proof work that the hero image cannot (Diaspora 4 pillars, Dandelion badges, Ghia claims, Laird review count). That makes the hero plus the strip the real "first screen" on mobile.

### Gaps
- Live/Wayback content was not retrievable for: Aesop (403; Wayback redirected to shop.aesop.com, 310-byte stub), Blue Bottle (403 live; the Wayback page is JS-rendered with no text), Mariage Frères (403; Wayback had no text), Fortnum & Mason (timeout; Wayback JS shell), Omsom (JS-rendered shell both live and in Wayback; I could not confirm the brand's current trading status), and Torres (torrescrisps.com doesn't resolve; I did not find the correct domain).
- HTML cannot show the composition, crop, or which image appears on mobile versus desktop, except where filenames say so.

## Which hero patterns recur, with examples, mobile behaviour and cost?

### Takeaway
Seven patterns are observable. The ones that are cheapest and most compatible with a static, mobile-first, transform/opacity-only build are **claim-led single image + proof strip**, **"current lot" spotlight**, **image-only/quiet product still**, and **typographic marquee band**. Autoplay video is common at heritage pâtisserie and coffee brands but is the most expensive pattern.

### Cited Findings
1. **Claim-led single still + proof strip.** Examples: Diaspora ("freshest spices… 140+ farms" + "Single Origin / Fair Wages / Freshest Harvest / Highest Quality") [diasporaco.com](https://www.diasporaco.com/); Dandelion ("Single-origin chocolate made with just two ingredients" + badges) [dandelionchocolate.com](https://www.dandelionchocolate.com/); Kettle & Fire ("Slow Food For Fast Lives") [kettleandfire.com](https://www.kettleandfire.com/). Cost: one responsive image. **Feasible.**
2. **Autoplay muted loop video with poster.** Examples: Onyx (no text, wordmark only) [onyxcoffeelab.com](https://onyxcoffeelab.com/); Graza (poster is a static holiday image) [Wayback](https://web.archive.org/web/20260103053511/https://www.graza.co/); Pierre Hermé [pierreherme.com](https://www.pierreherme.com/); Valrhona [valrhona.com](https://www.valrhona.com/). All use `muted autoplay loop playsinline`, which is required for iOS inline autoplay. Onyx uses `preload="auto"`, the heaviest option. Cost: a multi-MB MP4 plus decode. LCP falls back to the poster. **Feasible technically, but heavy for mobile.**
3. **Seasonal / drop-led campaign hero.** Examples: Ladurée "En édition limitée — Nos bûches de Noël" [laduree.com](https://www.laduree.com/); Pump Street "CHRISTMAS HAS LANDED" [pumpstreetchocolate.com](https://pumpstreetchocolate.com/); Burlap & Barrel "Holiday Spice-Tacular" (illustrated poster) [burlapandbarrel.com](https://www.burlapandbarrel.com/); Brightland × Peanuts collab [Wayback](https://web.archive.org/web/20251230031635/https://brightland.co/); Ghia × Anthropologie [drinkghia.com](https://www.drinkghia.com/). Cost: only the content swap. **Feasible.**
4. **"Current lot / today's selection" as content.** Examples: Sey spotlights "2026 Halo Hartume; 2nd Selection – Ethiopia" with tasting notes [seycoffee.com](https://www.seycoffee.com/); Graza's "we put the harvest date right on the bottle" [Wayback](https://web.archive.org/web/20260103053511/https://www.graza.co/); Pump Street's "baked and dispatched on the same day" [pumpstreetchocolate.com](https://pumpstreetchocolate.com/). Cost: text. **Highly feasible.**
5. **Image-only quiet hero (no headline).** Examples: Mast (photo + one CTA) [mastmarket.com](https://www.mastmarket.com/); Onyx (video + wordmark) [onyxcoffeelab.com](https://onyxcoffeelab.com/). **Feasible.** The risk is that the value proposition is invisible on a small screen.
6. **Typographic marquee band.** Examples: Recess frames its splash with reversed CSS marquees [Wayback](https://web.archive.org/web/20260101090308/https://takearecess.com/); Laird uses a benefit-word marquee below the hero [Wayback](https://web.archive.org/web/20260101131041/https://lairdsuperfood.com/). Motion uses `transform: translateX` only. **Feasible**, but needs `prefers-reduced-motion`.
7. **Impact/provenance carousel.** Example: Original Beans puts its "Chocolate Foodprint 2025" and "Chocolate Scorecard 2026" reports into hero slides [originalbeans.com](https://www.originalbeans.com/). **Feasible**, but carousels dilute the single message.
- **Art-directed mobile images, not cropped desktop.** Fishwife ships "MOBILE_BANNER" and "DESKTOP_BANNER_1" [eatfishwife.com](https://www.eatfishwife.com/). Ghia also uses separate mobile and desktop images [drinkghia.com](https://www.drinkghia.com/).
- **Hover video degrades to static on mobile.** Graza's and La Colombe's product cards have hover-revealed videos that are inert on touch [Wayback Graza](https://web.archive.org/web/20260103053511/https://www.graza.co/); [lacolombe.com](https://www.lacolombe.com/).

### Inferences
- I did **not** observe the following on any of these live homepages: scroll-driven product reveals, interactive flavour pickers in the hero (Laird's quiz sits *below* the hero), origin maps in the hero, or WebGL. Those patterns appear to be rarer in production than in award galleries.
- For a makhana brand, the strongest compatible combination is pattern 1 + pattern 4: a single art-directed still (mobile-specific crop), a concrete claim headline, a 3–4 item proof strip, and a "this harvest / this batch" line stated factually.
- Video's job (sensory motion) can be approximated with a short opacity/transform reveal on a still, at a fraction of the cost.

### Gaps
- I found no published performance numbers (LCP, weight) for these heroes. Costs above are inferred from markup (`preload="auto"`, MP4 sources).
- I did not observe live interactive flavour-picker heroes, so I have no examples to give for that pattern.

## Which heroes communicate provenance, craft, grading or freshness without fake urgency, and how?

### Takeaway
They state verifiable specifics: counts, ingredients, origin names, harvest or lot identifiers, process timing. They state them as **facts in the headline or the strip directly under it**, never as timers.

### Cited Findings
- Diaspora: "140+ farms", "Freshest Harvest", "Single Origin", "Fair Wages" — [diasporaco.com](https://www.diasporaco.com/)
- Dandelion: "just two ingredients", then "cocoa and sugar" with an explicit list of what is excluded — [dandelionchocolate.com](https://www.dandelionchocolate.com/)
- Sey: a named lot plus year plus "2nd Selection" plus tasting notes; producer partners are credited in the hero subhead — [seycoffee.com](https://www.seycoffee.com/)
- Graza: "picked, pressed, bottled, and shipped all in the same season… harvest date right on the bottle" — [Wayback](https://web.archive.org/web/20260103053511/https://www.graza.co/)
- Pump Street: "Single Farm Sourced… Bean to Bar in the UK", "Discover The Cocoa Farms", "baked and dispatched on the same day" — [pumpstreetchocolate.com](https://pumpstreetchocolate.com/)
- Original Beans: publishes impact reports (Foodprint 2025, Scorecard 2026) as hero slides — [originalbeans.com](https://www.originalbeans.com/)
- Ladurée frames scarcity as "En édition limitée" plus a dated availability ("Disponible à partir du 16 décembre"). That is factual and dated, not a ticking clock — [laduree.com](https://www.laduree.com/)
- Ghia's shipping cutoffs are real logistics dates in the announcement bar, not in the hero — [drinkghia.com](https://www.drinkghia.com/)

### Inferences
- The "honest urgency" pattern is: **real dates for real constraints** (harvest, dispatch, shipping cutoff, edition availability), placed in the bar or the strip. Not one premium brand observed used a countdown timer in the hero.
- For makhana: "Popped [month] · [Bihar/Mithila origin] · [grade, e.g. 6-sut/large-size]" reads like Sey's lot line. That is credible only if it's true and kept updated.

### Gaps
- I couldn't verify whether any of these brands show *live* batch data (e.g. a roast date that updates automatically) on the homepage. Sey's lot is updated editorially.

## What do these brands deliberately avoid in heroes?

### Takeaway
The top tier avoids discount-led h1s, multi-slide carousels, dense copy and countdowns. The more mass-DTC brands in the sample do the opposite, which is a useful contrast.

### Cited Findings
- No promo in the hero at Diaspora, Dandelion, Sey, Mast or Onyx. Offers sit in the announcement bar ("FREE SHIPPING… $75+") — [diasporaco.com](https://www.diasporaco.com/), [dandelionchocolate.com](https://www.dandelionchocolate.com/), [mastmarket.com](https://www.mastmarket.com/)
- Contrast, discount as headline: La Colombe h1 "25% Off The Holiday Shop" [lacolombe.com](https://www.lacolombe.com/); Recess "get up to 30% off… through 1/11" [Wayback](https://web.archive.org/web/20260101090308/https://takearecess.com/); Fly By Jing "Spend $100, get $25" [flybyjing.com](https://www.flybyjing.com/); Olipop's stack of auto-apply discount-code banners [Wayback](https://web.archive.org/web/20260101022223/https://drinkolipop.com/)
- Single CTA heroes: Diaspora "SHOP", Mast "SHOP CHOCOLATE", Dandelion "BROWSE STORE", Sey "Shop coffees" — URLs above
- Accessibility gap, even at premium brands: hero images frequently have empty or meaningless alt text (Diaspora "Diaspora Spice Co.", Mast empty, Pump Street empty, Ladurée empty, Fly By Jing empty). Kettle & Fire's alt text is raw HTML (`<p>Slow Food For</p>…`) — [kettleandfire.com](https://www.kettleandfire.com/)

### Inferences
- Premium restraint means one message, one action, and quiet commerce mechanics in a separate band.
- Empty hero alt text is a common flaw that is easy to beat.

### Gaps
- I couldn't find design-press or agency case studies (It's Nice That, Dieline, Brand New, Pentagram/Koto/Gander) that document these brands' *web* heroes for 2024–2026. Searches for Graza, Diaspora, Fishwife, Ghia, Mast and Brightland returned none. Brightland's identity is by SDCO Partners (2018, older) — [Dieline](https://thedieline.com/sdco-changes-the-olive-oil-game-with-brightland). Graza's Awwwards listing credits "Dmitry" and has no description (thumbnail path suggests 2022, older) — [Awwwards](https://www.awwwards.com/inspiration/graza). So the "why it works" reasoning above is my analysis, not quoted from designers.
