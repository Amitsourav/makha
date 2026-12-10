# Award-winning food / drink / CPG websites (2024–2026): hero interaction and storytelling patterns

Research date: 2026-12-09. Method: Awwwards Food & Drink category listing (pages 1–5, 7, 9 fetched), individual Awwwards site pages (award, date, jury score, Dev Award breakdown, tech tags, "highlighted elements"), Webby winners pages, a studio case study (Tubik / SPYLT), an Awwwards case study (More Nutrition), a Codrops build write-up (Horeca), and text fetches of two live sites.

**Observed vs claimed, read this first.** The fetch tool returns page text and markup, not rendered motion. So "observed" below means the live homepage's text and section order were read directly. Every statement about what *moves* comes from (a) Awwwards' "highlighted elements" labels and tech tags, which the submitting studio supplies, or (b) the studio's own write-up. Those are marked **[claimed]**. I watched no hero animation, and I measured no asset weight. No source gave a numeric page-weight or frame budget for any food site.

**Awwwards scoring context:** the SOTD score weights Design at 40%, Usability 30%, Creativity 20% and Content 10%. The Dev Award scores Semantics/SEO, Animations, Accessibility, WPO (performance), Responsive design and Markup. These sub-scores are the closest thing to a published "why judges rewarded it". Accessibility is the lowest or joint-lowest Dev sub-score on almost every page fetched.

## Which food/drink/CPG sites won Awwwards SOTD/SOTM/SOTY, FWA, CSSDA, or Webbys in 2024–2026, and what do their heroes do?

### Takeaway
Awwwards gives Food & Drink a steady stream of SOTDs: at least 25 between 2024 and Nov 2026 were confirmed for this note, and no SOTY in the category surfaced. The winners split roughly in half:
- **WebGL/3D spectacles** (Santioni, Agrumea, SŌM, Planetoño, Son Daven, Ruinart, ActiveHop, More Nutrition's 3D).
- **Non-WebGL builds** carried by typography, photography, video, colour and scroll choreography: SPYLT, Escape Coffee, Palmer, Aupale, Savor, Hungry Tiger, Delta Cafés.

The Webby Food & Drink website winners in 2025 and 2026 were Gelato La Boca (2025) and Savor (2026). This research found no FWA or CSSDA food winners.

### Cited Findings

**Catalogue.** H = hero/opening behaviour; T = trigger; Cost = WebGL vs not. Dates are Awwwards unless noted.

1. **SPYLT Milk** (chocolate/flavoured milk, CPG). Tubik. Awwwards E-commerce Honors Feb 2025 and SOTD 14 Mar 2025 — [Tubik case study](https://tubikstudio.com/blog/spylt-case-study/); [Awwwards element page](https://www.awwwards.com/inspiration/home-page-spylt-milk)
   - H [claimed]: a giant saturated "Freaking Delicious" headline. Headlines scale and sections shift with scroll. Full-screen background colour changes per flavour (brown for Chocolate, pink for Strawberry, beige), used "like a palette cleanser between sections".
   - A circular video reveal ("a scaling animation layered over a radial mask, precisely tied to scroll speed"), review flashcards with "controlled inertia", and a swipeable flavour carousel. A hover drip on the CTA is a Lottie. The product is shown with pre-rendered 3D milk-splash videos (WebM/HEVC with alpha) — [Tubik](https://tubikstudio.com/blog/spylt-case-study/)
   - T: scroll ("the scroll *is* the navigation"). Cost: no WebGL. GSAP plus alpha video plus Lottie on Webflow.
   - Mobile [claimed]: scroll-synced motion was "hard to keep predictable on mobile", so they used modular animation blocks, limited JS transitions, moved effects to CSS, benchmarked frame rates, converted images to WebP, and preloaded media by scroll depth — [Tubik](https://tubikstudio.com/blog/spylt-case-study/)
2. **Escape Coffee** (coffee e-com). Tux Creative House / Louis Paquet. SOTD 15 May 2024, score 7.45. Dev Award with Accessibility 7.40 and WPO 7.40 — [Awwwards](https://www.awwwards.com/sites/escape-coffee)
   - H [claimed]: "Landing Page Intro with Text Animation", big background images, parallax, vertical menu. Palette #F5F4F2 / #151515. Brand mission: "slowing down to enjoy life".
   - Cost: Shopify, no WebGL tag. **The closest calm-luxury analogue in the set.**
3. **Moooor** (vegan superfoods, CPG). ET Studio. SOTD 29 Jan 2025, score 7.51. Dev Animations 8.0, Accessibility 6.8 — [Awwwards](https://www.awwwards.com/sites/moooor)
   - Tags: Minimal, Typography, Graphic design, 3D, Shopify. Palette #FCF7EB / #363636. Hero = homepage video showcase; motion not described.
   - [moooor.com](https://www.moooor.com/)
4. **EASY TOMORROW** (brand site). does interactive. SOTD and Dev Award 4 Jul 2025 — [Awwwards listing p9](https://www.awwwards.com/websites/food-drink/?page=9). Hero not researched.
5. **Duroc**. BONHOMME. SOTD 6 Jul 2025 — [listing p9](https://www.awwwards.com/websites/food-drink/?page=9). Hero not researched.
6. **Palmer** (tableware for chefs, food-adjacent). UNCOMMON, Dylan Brouwer and others. SOTD 30 Jul 2025, score 7.46. **Dev 7.97: Animations 8.6, WPO 8.4**, Accessibility 7.2 — [Awwwards](https://www.awwwards.com/sites/palmer)
   - H [claimed]: a draggable canvas product gallery with a zoom-in transition on load, a canvas-to-grid view switch, a canvas product filter, and a horizontal-scroll product page.
   - T: load plus drag. Cost: tags show no WebGL ("Filters and Effects", canvas).
   - [palmer-dinnerware.com](https://www.palmer-dinnerware.com/)
7. **Hungry Tiger** (Indian tikka masala sauce, CPG, **Indian-food relevant**). Artemii Lebedev. SOTD 9 Aug 2025, score 7.24. Dev 7.3: Animations 7.6, Accessibility 7.2, WPO 7.4 — [Awwwards](https://www.awwwards.com/sites/hungry-tiger)
   - H (observed text): eyebrow "FIRE ROASTED INDIAN SAUCE", then "bold flavor", then "tikka masala". Copy: "Bold flavors from the kitchens of India. Crafted for those who crave more." One "buy now" CTA.
   - Section order (observed): "A New Angle of Flavor", "Unwrap the Adventure", "A New Perspective on Taste", "tradition & creation", "why the jar matters", "unlock the magic inside the jar", recipes, newsletter.
   - Tags [claimed]: Colorful, Fullscreen, Scrolling, Typography, 3D. Assets come from a Webflow CDN path. The text fetch found no video, canvas or Three.js references — [eathungrytiger.com](https://www.eathungrytiger.com/)
   - The section titles ("New Angle", "Unwrap", "New Perspective") suggest the jar rotates or is revealed on scroll. That is an inference, not something I saw.
8. **Savor** (sustainable fats, food-tech CPG). Resn. SOTD 10 Sep 2025, score 7.56. **Dev 7.67 with WPO 8.0**, Accessibility 7.4 — [Awwwards](https://www.awwwards.com/sites/savor). Also **Webby Winner 2026, Food & Drink website** — [Webby](https://winners.webbyawards.com/2026/websites-and-mobile-sites/general-desktop-mobile-sites/food-drink/360412/savor)
   - H (observed text): headline "Pure, versatile, sustainably-made fats". Subhead "Reviving an elemental process…". A row of about 11 images and a "Watch Episode" link. Then a manifesto in stacked lines: "From butter / to palm oil / We craft delicious fats / Without depleting Earth's resources" — [savor.it](https://savor.it/)
   - Tags [claimed]: Graphic design, Scrolling, Storytelling, Photo & Video, HTML5/JS. **No WebGL tag.** The image alt text was empty, an accessibility gap I observed.
9. **ActiveHop** (functional drinks). Six Socks Studio. SOTD 1 Oct 2025, score 7.24. Dev 7.05: Accessibility 6.6, Responsive 6.8 — [Awwwards](https://www.awwwards.com/sites/activehop)
   - H [claimed]: a "Rotating Bottle" product element and morphing navigation, with infinite scroll. Cost: 3D tag, React, Shopify.
10. **More Nutrition: Iced Matcha Latte** (CPG, self-initiated concept). FUTURE THREE and Somefolk. SOTD 3 Nov 2025, score 7.39. Dev 7.5: Animations 8.2, Responsive 8.0, Accessibility 7.0 — [Awwwards](https://www.awwwards.com/sites/more-nutrition)
    - H [claimed]: an intro loading animation (with a separate mobile version) and a "3D Product Animation (Scroll)" (with a separate mobile version). Also blob animation, momentum hover, a sound speaker, and a bouncy slider.
    - **Build [claimed by studio]:** "we didn't use a video. Instead, we created a scroll-driven, frame-by-frame animation". They first swapped img src per frame, but "it got laggy when scrolling fast", so they moved to drawing frames on a Canvas 2D context, which "runs much smoother". Stack: GSAP, CSS, Canvas API, Swiper, Lenis — [Awwwards case study](https://www.awwwards.com/more-nutrition-you-deserve-more.html)
    - Frame count, format and weight were not disclosed.
11. **Amrit Palace** (Indian restaurant/brand). Artemii Lebedev. SOTD and Dev 15 Nov 2025 — [listing p7](https://www.awwwards.com/websites/food-drink/?page=7). Hero not researched. Second Indian-cuisine SOTD by the same designer.
12. **Planetoño** (fictional space-themed food menu, concept). Tubik. SOTD 14 Mar 2026, plus Typography Honors Feb 2026. Dev 7.17 with Accessibility 6.8 — [Awwwards](https://www.awwwards.com/sites/planetono)
    - H [claimed]: "Hero Slider", preloader, hover logo animation. Blender, Rive and three.js, plus sound. Cost: WebGL.
13. **Aupale Vodka** (spirits, **calm luxury**). Locomotive. SOTD 17 Mar 2026, score 7.5. Dev 7.39: Accessibility 7.0 — [Awwwards](https://www.awwwards.com/sites/aupale-vodka)
    - Tagline: "From the silence of Canada's northern valleys, a clarity emerges."
    - Tags [claimed]: Animation, Parallax, Video, Microinteractions, Astro. Highlights: editorial layout, background video (on "the bottle" section), microcopy, titles, mobile layout. **No WebGL tag.**
    - [aupalevodka.com](https://www.aupalevodka.com/en/)
14. **SŌM** (focus/energy drink). .RAW. SOTD 4 Apr 2026, score 7.36. Dev 7.03: Accessibility 6.8, Markup 6.6 — [Awwwards](https://www.awwwards.com/sites/som)
    - H [claimed]: a preloader, a 3D mouse interaction, a "Product Details Scroll Experience", section reveals, and a contextual page indicator. Cost: WebGL and GSAP.
15. **Ruinart: Digital Fresco** (champagne, luxury). makemepulse. SOTD 21 Apr 2026, score 7.32. **Usability 6.67; Dev Accessibility 6.2**, the lowest seen — [Awwwards](https://www.awwwards.com/sites/ruinart-digital-fresco)
    - H [claimed]: an illustrated fresco to explore, with WebAR auto-detection and scan. Cost: WebGL and WebVR.
16. **Don Molinico** (AUGE EXPERIENCE, SOTD and Dev 25 Apr 2026); **La Revoltosa** (Waka, SOTD and Dev 21 May 2026); **Crav Burgers** (Vasav Prajapati, SOTD and Dev 13 Jun 2026); **sakazuki** (Shun_Kudo, SOTD 14 Jun 2026) — [listing p4](https://www.awwwards.com/websites/food-drink/?page=4). Heroes not researched.
17. **Son Daven** (Carpathian venue/restaurant, hospitality). The First The Last. SOTD 5 Jun 2026 per the site page; the listing shows **Site of the Month Jun 2026**. Score 7.62, Creativity 8.15. **Dev 8.09, the highest in this set: Responsive 8.4, WPO 8.0** — [Awwwards](https://www.awwwards.com/sites/son-daven); SOTM per [listing p4](https://www.awwwards.com/websites/food-drink/?page=4)
    - H [claimed]: a preloader (video), homepage scroll, scroll animation, an illustration layout, microinteractions. Tags: WebGL, GSAP, Webflow. Muted palette #A89474 / #2C2824 (calm/earthy).
18. **Bucks Sauce** (Buzzworthy, SOTD 3 Jul 2026); **CIAO ENERGY launch** (Skaald, SOTD 30 Jul 2026); **/zeroz brand site** (SHIFTBRAIN, SOTD 24 Aug 2026) — [listing p3](https://www.awwwards.com/websites/food-drink/?page=3). Heroes not researched.
19. **Santioni Spirits: "Notturno Experience"** (spirits). Active Theory and plan8. SOTD 5 Oct 2026, score **8.09 (the highest SOTD score seen)**. The listing also shows Site of the Month Oct 2026 and Business & Services Honors Aug 2026 — [Awwwards](https://www.awwwards.com/sites/santioni-spirits); [listing p2](https://www.awwwards.com/websites/food-drink/?page=2)
    - H [claimed]: a comic-book-inspired opening, flavour selection, a pour-the-beverage mouse interaction, a hand animation, story transitions, a "vortex", and sound.
    - **Dev: Animations 9.4 but Accessibility 6.6, WPO 7.0.** Cost: heavy WebGL.
20. **Agrumea Farm** (Sicilian citrus/agri-food). Studio K95. SOTD 5 Nov 2026, Product Honors Oct 2026. Dev 7.58: Accessibility 7.6 — [Awwwards](https://www.awwwards.com/sites/agrumea-farm)
    - H [claimed]: "Hero – Home (Scroll)", loading, hover. Three.js, Nuxt, GSAP, Lenis. Cost: WebGL.
21. **Delta Cafés** (Portuguese coffee, 60-year heritage). Bürocratik. SOTD 13 Nov 2026. Dev 7.79: Animations 8.2, Accessibility 7.6 — [Awwwards](https://www.awwwards.com/sites/delta-cafes)
    - H [claimed]: "Header video zooming", a scroll-led History Introduction, scroll-led "Coffee Cycle Chapters" (bean to cup), animated illustration, a coffee quiz, and sound.
    - Stack: Vue, Sanity, Blender (pre-rendered). No WebGL tag.
22. **Gelato La Boca** (gelato). Matchbox Studio with Cos.Codes. **Webby Winner 2025, Food & Drink websites** — [Webby](https://winners.webbyawards.com/2025/websites-and-mobile-sites/general-desktop-mobile-sites/food-drink/322326/gelato-la-boca-website)
    - The Webby page gives no description. Hero not researched — [gelatolaboca.com](https://gelatolaboca.com/)
23. **Din Tai Fung** (restaurant). Planetary. **Webby People's Voice 2025, Food & Drink websites** — [Webby](https://winners.webbyawards.com/2025/websites-and-mobile-sites/general-desktop-mobile-sites/food-drink/321436/din-tai-fung)
24. **Calm-aesthetic Honorable Mentions** (lower tier, useful tonal references):
    - Coffee Collective HM, 26 Sep 2025: "high-end, calm and minimalistic aesthetic" — [Awwwards](https://www.awwwards.com/sites/coffee-collective)
    - Also from the [listing pages](https://www.awwwards.com/websites/food-drink/?page=7): WatchHouse (WIRO, HM 28 Jul 2025; and Dash, HM 8 May 2026), Two Leaves and a Bud (HM 25 Apr 2026), Theobroma (HM 16 Oct 2026), FIX Dessert Chocolatier (HM 13 Oct 2026), Hozon "The art of keeping" (HM 31 Oct 2026), Gourou Indian Food (13G., HM 17 Feb 2026)

### Inferences
- Even the Awwwards juries reward non-WebGL food sites that score high on performance. Savor (WPO 8.0), Palmer (WPO 8.4) and Escape Coffee were carried by typography, photography and choreography, not 3D.
- The very top scores (Santioni 8.09, Son Daven 7.62) do go to WebGL work, but Santioni pays for it with Accessibility 6.6.
- Two 2025 Indian-food SOTDs by one designer (Hungry Tiger, Amrit Palace) show Indian-food branding can win. Hungry Tiger's tone is "bold/loud", the opposite of the target.

### Gaps
- **FWA:** no 2024–26 FWA food/drink winners were retrieved. The search returned only beverage-industry product awards, and thefwa.com was not fetched.
- **CSS Design Awards:** not searched successfully. No CSSDA food winners are listed here.
- **Awwwards SOTY:** none found in Food & Drink.
- Pages 6 and 8 of the listing (roughly Dec 2025–Feb 2026 and Aug–Sep 2025) and pages 10 and beyond (2024 and the first half of 2025) were not fetched. The 2024 coverage in particular is thin (Escape Coffee only).
- No hero animation was watched, and no asset weight was measured. Concrete motion descriptions exist only for SPYLT and More Nutrition, from studio write-ups.
- Date conflicts:
  - Son Daven: SOTD 5 Jun 2026 on its page vs SOTM Jun 2026 on the listing. Both may hold.
  - Santioni: SOTD 5 Oct 2026 vs SOTM Oct 2026. Same.

## What are the distinct hero patterns, why were they rewarded, how do they behave on mobile, and what are the criticisms?

### Takeaway
Eight recurring patterns appear. Five of them need no WebGL:
- scroll-scrubbed frame sequence on canvas
- colour-world flavour switch
- kinetic or scaling typography over a pinned section
- mask/clip reveal of photo or video
- editorial "manifesto" stacking with parallax photography

The WebGL-only patterns are real-time 3D product rotation, mouse-driven 3D/pour interactions, and explorable 3D/AR worlds. These score highest on Animations and lowest on Accessibility.

### Cited Findings

**A. Scroll-scrubbed product frame sequence (pre-rendered 3D drawn to canvas). NO WebGL needed.**
- Example: More Nutrition. Rendered frames are tied to scroll with GSAP. Swapping img src lagged when scrolling fast; drawing to Canvas 2D was smoother — [Awwwards case study](https://www.awwwards.com/more-nutrition-you-deserve-more.html)
- They also built a separate mobile version of the 3D product animation [claimed] — [Awwwards](https://www.awwwards.com/sites/more-nutrition)
- Feasibility for the makhana brand:
  - **Yes**, using Canvas 2D or a stacked image sequence.
  - Cost is asset weight: N frames × image size. Use AVIF/WebP, around 60–120 frames, and a smaller set on mobile.
  - Strictly, drawing frames isn't "transform/opacity" motion. But you can get the same effect with a short sequence of crossfaded stills (opacity only), or with transform-only rotation of a keyed pack PNG.
  - A pre-rendered pack turn or a makhana "pop" sequence fits.

**B. Colour-world flavour switcher (full-bleed background changes per variant). NO WebGL.**
- Example: SPYLT's full-screen brown/pink/beige per flavour, "like a palette cleanser between sections" — [Tubik](https://tubikstudio.com/blog/spylt-case-study/)
- Related: Santioni's "Flavor Selection" (WebGL) — [Awwwards](https://www.awwwards.com/sites/santioni-spirits)
- Feasibility:
  - Background-colour transitions aren't transform/opacity. Get the same effect with stacked full-bleed layers and opacity crossfades, or the View Transitions API.
  - **Constraint conflict:** the brand rule "never change colours" limits this to colours already in the brand system. Use per-flavour tints only if they are already defined.

**C. Kinetic / scaling typography hero, pinned with sticky. NO WebGL.**
- SPYLT: headlines scale with scroll — [Tubik](https://tubikstudio.com/blog/spylt-case-study/)
- Escape Coffee: "Landing Page Intro with Text Animation" — [Awwwards](https://www.awwwards.com/sites/escape-coffee)
- Horeca build (agency site, not food, used for technique): one word scales to fill the viewport.
  - Transform and opacity only, `position: sticky` pinning, `gsap.set` in onUpdate.
  - Lenis disabled on mobile ("don't run Lenis on mobile at all"), `scrub: 1` on mobile vs `true` on desktop.
  - A fixed-height wrapper to avoid iOS address-bar jitter.
  - "Performance is mostly about not animating things."
  - [Codrops](https://tympanus.net/codrops/2026/06/10/building-horeca-advanced-motion-design-in-webflow-without-the-performance-trade-offs/)
- Feasibility: **yes**. It maps to CSS scroll-driven animations (`animation-timeline: view()`) with a JS fallback.

**D. Mask/clip reveal of video or photo tied to scroll. NO WebGL.**
- SPYLT's circular video reveal: "a scaling animation layered over a radial mask, precisely tied to scroll speed" — [Tubik](https://tubikstudio.com/blog/spylt-case-study/)
- Delta Cafés' "Header video zooming" [claimed] — [Awwwards](https://www.awwwards.com/sites/delta-cafes)
- Feasibility:
  - **Yes, with a caveat.** Animating `clip-path` is not compositor-only. A transform-only version scales an image inside an `overflow:hidden` frame, which gives a "window opening" effect.
  - Video autoplay costs bandwidth on mobile. A poster still is safer.

**E. Editorial manifesto plus photographic parallax (calm). NO WebGL.**
- Savor: stacked short lines ("From butter / to palm oil / …"), image rows, storytelling and scrolling tags; Dev WPO 8.0; Webby 2026 — [savor.it](https://savor.it/); [Awwwards](https://www.awwwards.com/sites/savor)
- Aupale: "From the silence of Canada's northern valleys…", editorial layout, parallax, background video, microcopy — [Awwwards](https://www.awwwards.com/sites/aupale-vodka)
- Escape Coffee: big background images and parallax, mission "slowing down" — [Awwwards](https://www.awwwards.com/sites/escape-coffee)
- Feasibility: **yes, the best fit.** It uses translateY parallax at low ratios plus line-by-line opacity/translate reveals.

**F. Draggable product canvas / gallery with load zoom. Canvas 2D or DOM, NO WebGL.**
- Palmer: a draggable canvas gallery, a zoom-in on load, a canvas-to-grid switch; Animations 8.6, WPO 8.4 — [Awwwards](https://www.awwwards.com/sites/palmer)
- Feasibility:
  - Achievable with transform-based drag.
  - **Questionable on mobile**: a drag surface fights page scroll, and it reads as a "gimmick" under the brand's no-gimmick rule. Better below the hero than as the hero.

**G. Real-time 3D product (rotating bottle / mouse-driven 3D). NEEDS WebGL.**
- ActiveHop "Rotating Bottle" (Accessibility 6.6) — [Awwwards](https://www.awwwards.com/sites/activehop)
- SŌM "3D Mouse Interaction" (Accessibility 6.8) — [Awwwards](https://www.awwwards.com/sites/som)
- Agrumea Three.js hero — [Awwwards](https://www.awwwards.com/sites/agrumea-farm)
- Feasibility: **excluded** by the brand constraints. Pattern A is the static substitute.

**H. Immersive narrative world / game / AR with sound. NEEDS WebGL.**
- Santioni comic-book "Notturno": pour interaction, vortex, sound; Animations 9.4 / Accessibility 6.6 / WPO 7.0 — [Awwwards](https://www.awwwards.com/sites/santioni-spirits)
- Ruinart WebAR fresco: Usability 6.67, Accessibility 6.2 — [Awwwards](https://www.awwwards.com/sites/ruinart-digital-fresco)
- Planetoño: three.js, Rive, sound — [Awwwards](https://www.awwwards.com/sites/planetono)
- Feasibility: **excluded.**

**Secondary devices seen across winners [claimed]:**
- Preloaders/intro animations: SŌM, Son Daven, Planetoño, Agrumea, More Nutrition.
- Sound toggles: Santioni, More Nutrition, Planetoño, Delta.
- Scroll-chaptered journeys: Delta "Coffee Cycle Chapters", SPYLT "one continuous pour".
- Quizzes: Delta.
- Hover drips/Lottie: SPYLT.
- Sources: the Awwwards pages cited above.

### Inferences
- **Why judges reward these:** across the fetched Dev Award breakdowns, Animations/Transitions is consistently the highest sub-score (7.2–9.4). Accessibility is consistently the lowest (6.2–7.6). Juries reward motion craft and tolerate weak accessibility. A site that does calm motion well and keeps accessibility high (Agrumea 7.6, Delta 7.6, Savor 7.4, Escape 7.4) still wins SOTD.
- **Mobile:** the studios that documented mobile work (SPYLT, More Nutrition, Horeca) all simplified it:
  - separate mobile animations
  - no smooth-scroll library
  - looser scrub
  - CSS over JS

  Expect the WebGL winners to degrade on mobile, though that wasn't verified.
- **Preloaders and sound** are common in winners. Both conflict with a fast, calm, mobile-first static site, so treat them as optional, not required.

### Gaps
- No source gave the frame count, KB weight, LCP or INP for any food hero.
- No published jury critiques beyond numeric scores were found. "Why rewarded" is inferred from sub-scores.
- No accessibility audits (reduced-motion handling, alt text) were found beyond my own observation of Savor's empty alt text.

## Which award-winning patterns read as "luxury/calm" versus "playful/loud"?

### Takeaway
Calm/luxury winners use restraint:
- muted two-tone palettes
- editorial typography and short poetic lines
- slow parallax and background video
- text-reveal intros

Examples: Escape Coffee, Aupale, Savor, Son Daven, Moooor, Coffee Collective.

Loud/playful winners use the opposite:
- saturated colour-world switches
- giant kinetic headlines
- 3D bottles reacting to the mouse
- comics, sound, Lottie gags

Examples: SPYLT, Hungry Tiger, ActiveHop, SŌM, Santioni, Planetoño.

### Cited Findings
**Calm signals:**
- Escape Coffee: palette #F5F4F2 / #151515, "Clean" tag, mission about slowing down — [Awwwards](https://www.awwwards.com/sites/escape-coffee)
- Moooor: #FCF7EB / #363636, "Minimal" tag — [Awwwards](https://www.awwwards.com/sites/moooor)
- Son Daven: #A89474 / #2C2824 — [Awwwards](https://www.awwwards.com/sites/son-daven)
- Aupale: "From the silence of Canada's northern valleys, a clarity emerges", editorial layout plus microcopy — [Awwwards](https://www.awwwards.com/sites/aupale-vodka)
- Coffee Collective: "high-end, calm and minimalistic aesthetic" — [Awwwards](https://www.awwwards.com/sites/coffee-collective)

**Loud signals:**
- SPYLT: "Freaking Delicious" full-size saturated header, pink/brown full-screen colour swaps, chocolate-drip Lottie — [Tubik](https://tubikstudio.com/blog/spylt-case-study/)
- Hungry Tiger: "bold flavor… for those who crave more", Colorful/Fullscreen tags — [eathungrytiger.com](https://www.eathungrytiger.com/); [Awwwards](https://www.awwwards.com/sites/hungry-tiger)
- Santioni: comic-book, vortex, sound — [Awwwards](https://www.awwwards.com/sites/santioni-spirits)
- More Nutrition: blob animation, wiggle icons, bouncy slider — [Awwwards](https://www.awwwards.com/sites/more-nutrition)

### Inferences
- **Calm-luxury hero recipe (all feasible under the makhana constraints):**
  1. A short, poetic headline set line by line with opacity/translate reveals (pattern C/E).
  2. One large still or keyed product image with slow, low-ratio parallax or a slight scale-on-scroll (transform only).
  3. Optionally, a short pre-rendered frame sequence (A), such as a pack rotation or seeds settling, scrubbed by scroll.
  4. A restrained palette drawn only from existing brand colours.
  5. No preloader, no sound, no cursor effects.
- **Patterns to avoid for the brand:** B (full colour-world swaps) unless they use only existing brand tones; F (drag canvas) as the hero; G and H (WebGL); bouncy/blob/wiggle micro-animations.
- Hungry Tiger shows Indian flavour storytelling ("tradition & creation", "why the jar matters") works structurally. Borrow its chapter structure, not its tone.

### Gaps
- Tone classification is my judgement from palettes, tags and copy. No source classifies these sites as "luxury" vs "playful".

## Are there developer write-ups or case studies explaining how heroes were built and their performance budgets?

### Takeaway
Three useful write-ups were found:
- Tubik's SPYLT case study (GSAP scroll sync, radial-mask video reveal, alpha video, mobile simplification).
- The Awwwards More Nutrition case study (Canvas 2D frame sequence beats img-swap).
- Codrops' Horeca build (transform/opacity only, sticky pinning, no Lenis on mobile; agency site, not food).

None publishes a numeric performance budget.

### Cited Findings
- SPYLT:
  - "One continuous pour, no hard stops, no disjointed clicks."
  - GSAP ScrollTrigger, Lottie, WebM/HEVC alpha video, Webflow.
  - WebP images, preload by scroll depth, frame-rate benchmarking, effects moved to CSS for mobile; "performance isn't optional".
  - [Tubik](https://tubikstudio.com/blog/spylt-case-study/)
- More Nutrition:
  - Frame sequence on canvas instead of video or img-swap.
  - Stack: GSAP, Canvas API, Lenis, Swiper.
  - "The goal wasn't 'make it move'."
  - [Awwwards case study](https://www.awwwards.com/more-nutrition-you-deserve-more.html)
- Horeca (non-food):
  - About 2,000 lines of animation code.
  - Scrub 0.3 vs 0.1 "looks identical" but costs less CPU.
  - Mobile-specific scale and scrub values, Lenis off on mobile, an iOS fixed-height wrapper.
  - [Codrops](https://tympanus.net/codrops/2026/06/10/building-horeca-advanced-motion-design-in-webflow-without-the-performance-trade-offs/)
- A community clone of SPYLT (React, Tailwind, GSAP) exists. It's unofficial — [GitHub](https://github.com/adrianhajdin/award-winning-website)

### Inferences
- The consistent engineering lesson for a mobile-first static site:
  - Use native scroll on mobile.
  - Animate only transform and opacity.
  - Prefer CSS (scroll-driven animations) and use JS only where needed.
  - Pre-render any "3D" into stills or frame sequences drawn to canvas.
  - Preload media by scroll position.
- These lessons match the makhana constraints exactly.

### Gaps
- No case study for a calm-luxury food winner (Escape, Aupale, Savor, Son Daven, Delta) was found. Locomotive and Resn write-ups may exist but were not located.
- No published KB, LCP or frame-budget figures for any food hero.
