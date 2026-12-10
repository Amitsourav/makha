# Hero techniques and conversion evidence for mobile-first premium D2C food sites (static HTML/CSS/JS), 2024–2026

Researched 2026-12-09. Scope: hero formats and conversion, no-framework animation techniques and browser support, Core Web Vitals impact, accessibility. Older studies are marked with their year.

## 1. What the research says about hero carousels, autoplay, video heroes and product-led heroes

### Takeaway
On mobile, the evidence is against auto-rotating carousels. Baymard says not to autorotate on mobile and recommends static content sections instead, and the older click data shows nearly all carousel clicks go to slide 1. Video heroes give mixed A/B results. They help when they show the product being used and hurt when they are decorative or feature the wrong product. In a CPG tea test, replacing the video with the best-seller plus benefit copy gave +52%. A static hero that leads with the best-selling product is the lowest-risk default.

### Cited Findings
**Carousels (Baymard, updated 2025-04-03)**
- 33% of top US/EU ecommerce desktop sites have a homepage carousel. 46% of homepage carousels have UX performance issues. Article first published 2019-04-30 and updated 2025-04-03 — [Baymard: Homepage carousel](https://baymard.com/blog/homepage-carousel)
- On mobile, avoid autorotation. In testing, slides changed while users were reading or just as they tapped, which caused confusion and accidental detours. Mobile carousels must support swipe; next/previous buttons and dots are fine as extras but must not be the only controls — [Baymard](https://baymard.com/blog/homepage-carousel); see also [Baymard guideline 957: carousel implementations on mobile](https://baymard.com/guidelines/957-carousel-implementations-on-mobile)
- On desktop, autorotate every 5–7 seconds (up to about 10 seconds for text-heavy slides). Pause on hover and stop permanently after any manual slide change — [Baymard](https://baymard.com/blog/homepage-carousel)
- Slide 1 gets far more exposure than the rest, so put broadly relevant content there. Don't make carousel slides the only route to key content — [Baymard](https://baymard.com/blog/homepage-carousel)
- Put slide text in HTML, not baked into the image (desktop images reused on mobile are often illegible). Content that takes more than about 1 second to load frustrates mobile users — [Baymard](https://baymard.com/blog/homepage-carousel)
- Baymard's recommended alternative, especially for mobile, is static content sections. They "perform as well" with users and are much simpler to get right — [Baymard](https://baymard.com/blog/homepage-carousel)
- Search snippets of other Baymard pages give conflicting figures (36% of sites using carousels and "nearly 75%" implemented incorrectly; 41% vs 46% problematic). Older and newer versions disagree, so use the 2025 page figures — [Baymard research article](https://baymard.com/research-articles/homepage-carousel)

**Carousel click data (older, 2013)**
- Notre Dame (Erik Runyon, 2013): about 1% of roughly 29,000 homepage clicks went to the carousel, and 84% of those went to slide 1. Other sites in his data had overall carousel CTRs of 1.7–2.3%, with one outlier at 8.8% — summarised by [Orbit Media](https://www.orbitmedia.com/blog/rotating-sliders-hurt-website/) and [Smashing Magazine (2016)](https://smashingmagazine.com/2016/07/ten-requirements-for-making-home-page-carousels-work-for-end-users). One Medium post gives 89% instead of 84%, but it is an outlier.
- NN/g's usability findings (2013, via secondary sources): users miss content in auto-rotating carousels and ignore anything that looks like an ad ("banner blindness"). Auto-forwarding takes control away from users — [NN/g video: carousels on websites and mobile apps](https://www.nngroup.com/videos/carousels-websites-mobile-apps/); summarised by [Queensland Health design system](https://www.design-system.health.qld.gov.au/about/exploring-our-decisions/carousels) and [Yale Usability](https://usability.yale.edu/usability-best-practices/hero-imagescarousels). I could not fetch the original NN/g article.

**Video vs static product hero (agency A/B write-ups; directional, mostly without sample sizes)**
- CPG brand selling immune-boosting teas: replaced the homepage hero video with an image of the best-selling product plus benefit copy and saw +52% conversions. The video had featured a product making up only 1.8% of revenue. No sample size, duration or device split; page dated ©2024 — [Blue Stout](https://bluestout.com/cro-wins/cpg-brand-replaces-video-with-best-selling-product-image-for-a-52-percent-lift-in-conversions/)
- A CPG hero video that showed the product "ritual" (not decorative footage) lifted conversions 18.8% — [Blue Stout](https://bluestout.com/cro-wins/why-this-hero-video-lifted-conversions-18-8/)
- DiamondBack Covers: a benefit-led hero video replaced a lifestyle video, +26% conversions — [Conversion Rate Experts](https://conversion-rate-experts.com/diamondback-covers-new-homepage-hero-video-win-report/)
- An apparel client removed the homepage video and conversions rose 41.8% — [Blue Stout](https://bluestout.com/cro-wins/improve-conversions-we-removed-this-popular-feature-for-a-boost/)
- In a Shopify above-the-fold test, a hero redesign lifted desktop conversion but lowered mobile conversion rate and revenue per user. The variant was shipped on desktop only — [Blend Commerce](https://blendcommerce.com/blogs/ab-tests-shopify/above-the-fold-homepage-optimisations)
- A scandiweb case study tested the homepage value proposition for click-through — [scandiweb](https://scandiweb.com/blog/case-study-homepage-value-proposition-a-b-test-to-improve-homepage-ctr/) (I did not open the details)

### Inferences
- For a single-hero D2C snack brand on mobile, the evidence favours a static product hero: best-seller pack, benefit headline in HTML, one primary CTA to the product. If there is motion, it should be decorative and must not gate content. Never use an auto-advancing slider on mobile.
- Video helps only when it shows the product being eaten or used (the "ritual"). Even then the Blend test suggests mobile can lose while desktop gains, so A/B test by device.
- Users click slide 1 almost exclusively, so the "first frame" of any hero sequence is what most users act on. Put the CTA and product there, not at the end of a scroll story.

### Gaps
- I found no 2024–2026 peer-reviewed or Baymard/NN/g quantitative study comparing type-led, interactive or scroll-story heroes with static product heroes. The A/B evidence comes from agency case studies without samples or confidence intervals.
- I found no India-specific hero A/B data.
- I could not fetch CXL or Shopify primary studies on heroes in this pass.

## 2. Browser support and performance of no-framework hero techniques (status as of late 2026)

### Takeaway
By 2026 the core toolkit is cross-browser, including iOS Safari:
- scroll-driven animations: Safari 26, Firefox 159+
- same-document View Transitions: Baseline since Firefox 144 (Oct 2025)
- @starting-style and text-wrap: balance: Baseline 2024, Safari 17.5
- cross-document View Transitions: Chrome 126 and Safari 18.2; Firefox still partial

The big performance caveat is Safari. WebKit has said scroll-driven animations run on the main thread there without hardware acceleration, so on iPhones they are not "free" the way they are in Chrome.

### Cited Findings
**CSS scroll-driven animations (`animation-timeline: scroll()/view()`)**
- caniuse lists Chrome 115+, Chrome Android (current), Safari 26.0+ and iOS Safari 26.0+ (not supported through 18.7), Firefox 159+, Firefox Android (current), and Samsung Internet 23+. Global usage is about 90% — [caniuse: scroll-driven animations](https://caniuse.com/wf-scroll-driven-animations)
- Safari 26.0 (released 2025-09-15) ships scroll-driven animations — [WebKit: Safari 26.0 features](https://webkit.org/blog/17333/webkit-features-in-safari-26-0/); [WebKit guide to scroll-driven animations with CSS](https://www.webkit.org/blog/17101/a-guide-to-scroll-driven-animations-with-just-css/)
- Gotcha: `animation-timeline` must be declared after the `animation` shorthand, or the shorthand resets it — [WebKit guide](https://www.webkit.org/blog/17101/a-guide-to-scroll-driven-animations-with-just-css/)
- Chrome's case study: the API uses as few main-thread resources as possible and stays smooth under heavy main-thread load, while the JS scroll-handler version becomes janky — [Chrome: scroll animation performance case study](https://developer.chrome.com/blog/scroll-animation-performance-case-study)
- WebKit 2025 bug comments say scroll-driven animations are "main thread only" in Safari, with no acceleration support, pending threaded-animation work (bug 250970) — [WebKit Bugzilla 288402](https://bugs.webkit.org/show_bug.cgi?id=288402); [WebKit Bugzilla 222295](https://www2.webkit.org/show_bug.cgi?id=222295). I could not confirm whether this has changed by late 2026.
- Ecommerce case studies:
  - Tokopedia: sticky bar driven by `scroll()`. Up to 80% fewer lines of code than JS, and average CPU during scroll fell from 50% to 2%.
  - redBus "Things To Do": mobile gallery image reveal using opacity plus `clip-path` on a named view timeline, and card fly-ins.
  - Policybazaar: compare-plans header shrinks over 0–150px of scroll.
  - Sources: [Chrome: scroll-driven animations case studies](https://developer.chrome.com/blog/css-ui-ecommerce-sda); redBus page [redbus.my/things-to-do](https://www.redbus.my/things-to-do)

**View Transitions API**
- Same-document: Chrome/Edge 111, Safari 18, Firefox 144. It became Baseline Newly available in Oct 2025. Interop 2025 covered `startViewTransition()`, `view-transition-class`, `match-element` and `:active-view-transition` — [web.dev: same-document view transitions are Baseline](https://web.dev/blog/same-document-view-transitions-are-now-baseline-newly-available); [Chrome: view transitions in 2025](https://developer.chrome.com/blog/view-transitions-in-2025)
- View transition *types* were not in Firefox's initial implementation; use progressive enhancement — [Chrome: view transitions in 2025](https://developer.chrome.com/blog/view-transitions-in-2025)
- Cross-document (MPA) transitions use `@view-transition { navigation: auto; }` on both pages and work for same-origin navigations only. Supported in Chrome/Edge 126 and Safari 18.2 (which also added `pageswap`/`pagereveal`) — [WebKit: Safari 18.2](https://webkit.org/blog/16301/webkit-features-in-safari-18-2/); [WebKit: two lines of cross-document VT code](https://webkit.org/blog/16967/two-lines-of-cross-document-view-transitions-code-you-can-use-on-every-website-today/); [Chrome docs: cross-document VT](https://developer.chrome.com/docs/web-platform/view-transitions/cross-document)
- Chrome skips the transition if navigation takes more than 4 seconds (TimeoutError) — [Chrome docs](https://developer.chrome.com/docs/web-platform/view-transitions/cross-document)
- Firefox cross-document support is partial (caniuse lists partial support from 144); Baseline has been blocked by Firefox since Dec 2024 — [caniuse: cross-document VT](https://caniuse.com/cross-document-view-transitions); [web-features explorer](https://web-platform-dx.github.io/web-features-explorer/features/cross-document-view-transitions)

**@starting-style and text-wrap: balance**
- `@starting-style` (entry animations from `display:none` or first render): Baseline Newly available on 2024-08-06, Safari 17.5 — [web.dev: Now in Baseline, animating entry effects](https://web.dev/blog/baseline-entry-animations)
- `text-wrap: balance`: Safari 17.5, Baseline since 2024-05-13. Safari does not balance text that wraps around floats or initial letters — [web-features: text-wrap-balance](https://web-platform-dx.github.io/web-features-explorer/features/text-wrap-balance); [WebKit Safari 17.5](https://webkit.org/?p=15383); [Chrome: text-wrap balance](https://developer.chrome.com/docs/css-ui/css-text-wrap-balance)

**clip-path / mask reveals**
- Chrome's own guidance still lists animating clip-path as a "bad" choice compared with transform-based animation, which runs on the compositor — [Chrome: performant expand & collapse](https://developer.chrome.com/blog/performant-expand-and-collapse)
- Chromium has discussed moving clip-path animation to the compositor; today it is composited only incidentally — [Chromium paint-dev](https://groups.google.com/a/chromium.org/g/paint-dev/c/3bXUo0X3C5I); [Chrome: hardware-accelerated animations update](https://developer.chrome.com/blog/hardware-accelerated-animations)
- WebKit's request for compositor clip-path is still open (filed 2018). Firefox falls back to the main thread — [WebKit 185816](https://bugs.webkit.org/show_bug.cgi?id=185816); [Mozilla 1728483](https://bugzilla.mozilla.org/show_bug.cgi?id=1728483)

**Image-sequence scrubbing (Apple-style) on canvas**
- The technique maps scroll progress to a frame index and calls `drawImage` on a canvas — [CSS-Tricks: Apple-style scrolling animation (2020)](https://css-tricks.com/?p=308477); [GSAP demo](https://codepen.io/GreenSock/embed/VwgevYW)
- A Frontend Masters course describes canvas as the simplest and most performant approach. Image sequences can also run backward, which video handles poorly — [Frontend Masters](https://frontendmasters.com/courses/winning-websites/display-images-on-a-canvas)
- Apple reportedly shows a static image on small screens and slower devices. Builder.io advises compressing frames as JPEG/AVIF, serving from a CDN and caching aggressively — [Builder.io: 3D with GSAP](https://builder.io/blog/3d-gsap)
- Frame count and size: one community tool suggests about 60–150 WebP frames at around 1920px wide. This is a community tip, not a benchmark — [Framer Sequencer](https://framer.com/marketplace/components/sequencer/)
- Pre-decode frames with `createImageBitmap` (off main thread), because decode-on-draw is the main source of canvas jank — [skills.sh: image-sequence scrubbing](https://www.skills.sh/avnehsbhatia/ultraui/image-sequence-scrubbing) (low-authority source). A WebKit bug discusses `createImageBitmap` main-thread cost — [WebKit 234920](https://bugs.webkit.org/show_bug.cgi?id=234920)

**Single video with scroll-linked `currentTime`**
- Normal encodes have keyframes every few seconds, so seeks snap to the nearest keyframe and scrubbing updates about once a second. The fix is an all-intra or short-GOP encode (`-g 1`), at a large file-size cost — [hontran.dev](https://www.hontran.dev/blog/scroll-scrubbed-video-stutters-fix); [scrolly-video README](https://app.unpkg.com/scrolly-video@0.0.24/files/README.md)
- Contradiction: Maglr says modern browsers scrub smoothly without tuned keyframe intervals — [Maglr](https://help.maglr.com/en/article/preparing-your-video-for-scrub-on-scroll-1o5jbvr/)
- iOS caveat: ScrollyVideo does not work on iOS in Low Power (battery saver) mode — [socket.dev: scrolly-video](https://socket.dev/npm/package/scrolly-video)
- Safari handles scrubbing comparatively well on mobile but was less smooth on a small iPhone — [muffinman.io](https://muffinman.io/blog/scrubbing-videos-using-javascript/)

### Inferences
- For a Lighthouse 90+ and "transform/opacity only" budget, the safest creative hero has three parts:
  - static LCP image
  - `@starting-style` or CSS keyframe entrance on transform/opacity
  - optional `animation-timeline: view()` parallax or reveal wrapped in `@supports (animation-timeline: view())` and `prefers-reduced-motion: no-preference`
- That runs off the main thread in Chrome (most Indian Android traffic). On iOS 26+ it works but runs on the main thread, and older iOS gets a static state.
- Prefer transform-based reveals (scale or translate on a wrapper with `overflow: hidden`) over animating `clip-path`, which is not composited in any engine.
- Cross-document View Transitions (homepage hero pack to PDP pack) are a cheap progressive enhancement: two lines of CSS plus a `view-transition-name`. They do nothing in Firefox and are harmless there.
- Image-sequence scrubbing is the most expensive option. 60–150 frames at even about 30–60 KB each is 2–9 MB, which conflicts with a 4G, mid-range Android budget. That cost is my arithmetic, not a sourced benchmark. If used, it should sit below the fold, load lazily after LCP, use smaller mobile frames, and fall back to a single image.

### Gaps
- No authoritative source found on SVG `stroke-dashoffset` line-drawing performance, variable-font axis animation cost, or CSS 3D transforms on mobile in 2024–2026. General knowledge: `stroke-dashoffset` and `font-variation-settings` animate on the main thread and trigger paint or layout, which is fine for small elements. This is unverified here.
- Scroll-snap support was not separately verified in this pass (widely supported since about 2019–2020).
- No measured mobile benchmarks (memory, battery) for canvas image sequences on mid-range Android.
- I could not confirm whether WebKit has accelerated scroll-driven animations by late 2026.

## 3. LCP/CLS/INP implications of each hero type and how to keep the hero LCP fast

### Takeaway
A static `<img>` hero with `fetchpriority="high"`, no lazy-loading, and explicit dimensions is the fastest and most predictable LCP. Video heroes need a preloaded, high-priority poster, because the first painted video frame or the poster becomes the LCP candidate. Avoid JS-rendered or canvas heroes as the LCP element.

### Cited Findings
- `fetchpriority="high"` on the hero:
  - Google Flights LCP dropped 0.7 s — [web.dev: Fetch Priority](https://web.dev/articles/fetch-priority)
  - Etsy LCP improved 4%, with some lab tests showing 20–30% — [Addy Osmani](https://addyosmani.com/blog/fetch-priority/)
  - WordPress core benchmarks show a typical 5–10% LCP improvement — [WordPress core proposal (2023)](https://make.wordpress.org/core/2023/05/02/proposal-for-enhancing-lcp-image-performance-with-fetchpriority/)
- Use `fetchpriority="high"` on at most 1–2 resources — [Chrome: optimize image priority](https://developer.chrome.com/docs/modern-web-guidance/guides/performance/optimize-image-priority). Shopify says one per page, only on the LCP image, and never combined with `loading="lazy"` — [Shopify theme performance](https://shopify.dev/docs/storefronts/themes/best-practices/performance/set-fetchpriority-high-on-lcp-image)
- Video can be the LCP candidate: the first painted frame counts. Use a poster and preload it with `fetchpriority="high"`. Do not lazy-load an LCP video — [web.dev: lazy loading video](https://web.dev/articles/lazy-loading-video); [web.dev: video performance](https://web.dev/learn/performance/video-performance)
- DebugBear demo: adding a poster improved LCP from 1.55 s to 1.23 s — [DebugBear: optimize video LCP](https://www.debugbear.com/blog/optimize-video-lcp)
- Mobile Core Web Vitals pass rate was 36% (2023), 44% (2024) and 48% (2025) — [HTTP Archive Web Almanac 2025: Performance](https://almanac.httparchive.org/en/2025/performance)
- India ranked at the bottom for aggregate FCP and TTFB among 23 geographies (older forum analysis) — [HTTP Archive discuss](https://discuss.httparchive.org/t/why-is-india-at-the-bottom-of-aggr-performance-by-geo/1808). CrUX added LCP image sub-parts and RTT data in Feb 2025 — [Chrome: CrUX 2025-02](https://developer.chrome.com/blog/crux-2025-02)
- Lab tools that test from non-Indian regions can miss the slow TTFB Indian users see — [dev.to (low-authority)](https://dev.to/krishna_singh_16a22fbb50e/why-wordpress-websites-feel-slow-in-india-and-the-fix-most-devs-ignore-3flc)
- JS scroll handlers on the main thread cause jank under load, while CSS scroll timelines avoid most main-thread work in Chrome (relevant to INP and smoothness) — [Chrome case study](https://developer.chrome.com/blog/scroll-animation-performance-case-study). Tokopedia's CPU during scroll fell from 50% to 2% — [Chrome ecommerce SDA case studies](https://developer.chrome.com/blog/css-ui-ecommerce-sda)

### Inferences, by hero type

| Hero type | LCP | CLS | INP / jank | Fit for LCP < 2.0 s on 4G Android |
|---|---|---|---|---|
| Static product image | Best (`<img>`, AVIF/WebP, srcset, `fetchpriority="high"`) | 0 with width/height or aspect-ratio | None | Best |
| Type-led | LCP may be a text block, which is fast if fonts use `font-display` and a preloaded subset font; web fonts can delay or swap text | Font swap can shift layout unless metric-matched fallbacks (`size-adjust`) are used | None | Good |
| Carousel | Only slide 1 counts | JS init often shifts layout | Timers and swipe JS hurt INP | Weak |
| Video | Gated on poster | 0 with aspect-ratio | Decoding uses CPU and battery | Weak |
| Canvas image sequence | Worst if the canvas is the hero: canvas paints are not an LCP-eligible image, so LCP falls to something else or is delayed | Can be 0 | Main-thread decode | Worst as the hero element |

- Type-led text LCP is fast if fonts use `font-display` and a preloaded subset font. The general mechanism is supported by [web.dev Fetch Priority](https://web.dev/articles/fetch-priority), but no sourced numbers.
- How top sites keep the hero LCP fast:
  - one LCP image in the initial HTML (not JS- or CSS-background-injected)
  - `fetchpriority="high"` and `decoding="async"` on it
  - no `loading="lazy"` on it
  - responsive srcset sized for about 400–430 CSS px at 2–3x DPR
  - explicit dimensions
  - all motion added after LCP via CSS only

### Gaps
- I did not find India-specific CrUX LCP distributions for 2025–2026. The 80%-mobile and mid-range-Android-on-4G claims are unsourced in what I found.
- I did not verify Chrome's handling of canvas as an LCP candidate against the LCP spec (my inference above); check the [web.dev LCP article](https://web.dev/articles/lcp) before relying on it.

## 4. Accessibility requirements for animated heroes

### Takeaway
Any hero motion that starts automatically, lasts more than 5 seconds and runs alongside other content needs a visible pause/stop control (WCAG 2.2.2, Level A). Auto-advancing slides count as "auto-updating" and get no 5-second exemption. Scroll-linked parallax, zoom and large slide-ins are known vestibular triggers and should be removed under `prefers-reduced-motion: reduce`.

### Cited Findings
- SC 2.2.2 Pause, Stop, Hide (Level A):
  - Moving, blinking or scrolling content that starts automatically, lasts more than 5 seconds and runs in parallel with other content needs a pause, stop or hide mechanism, unless essential.
  - Auto-updating content, including "auto-advancing presentations", needs a control with no 5-second exception.
  - "Starts automatically" includes content triggered by scrolling into view.
  - Pausing only while focus is on the element does not count.
  - Sufficient techniques include G4 (pause and restart from where it stopped) and G186 (a control that stops moving content).
  - Source: [W3C Understanding SC 2.2.2](https://www.w3.org/WAI/WCAG22/Understanding/pause-stop-hide.html)
- SC 2.3.3 Animation from Interactions (AAA): motion triggered by interaction must be disableable unless essential. `prefers-reduced-motion` is the sufficient technique (C39) — [W3C Understanding SC 2.3.3](https://w3.org/WAI/WCAG21/Understanding/animation-from-interactions)
- Parallax, zooming transitions and long slide-ins can trigger nausea and dizziness. Direct-manipulation effects (pinch-zoom) are acceptable to keep — [WebKit: Responsive design for motion](https://webkit.org/blog/7551/responsive-design-for-motion/); [web.dev Learn Accessibility: motion](https://web.dev/learn/accessibility/motion); [web.dev prefers-reduced-motion](https://web.dev/prefers-reduced-motion)
- Baymard: on mobile, autorotating slides changed mid-read or mid-tap and caused accidental detours. This is a usability failure on top of accessibility — [Baymard](https://baymard.com/blog/homepage-carousel)

### Inferences
- Compliant pattern for a static site:
  - wrap all decorative motion in `@media (prefers-reduced-motion: no-preference)`
  - loop only finite or short ambient motion (under 5 s), or provide a visible pause button (essential for any looping background video)
  - no auto-advance on mobile
  - scroll-linked effects are user-driven, but zoom and parallax should still be removed under `reduce`
  - for View Transitions, disable or shorten `::view-transition-group(*)` animations under `reduce`
- Focus management: ensure the hero CTA is a real `<a>` or `<button>` early in the DOM order, and that canvas or video elements are `aria-hidden` with HTML text carrying the message. This is general practice; no specific source was fetched.

### Gaps
- I did not find documented audits of how named leading D2C or food sites comply with 2.2.2 on their heroes.

## 5. Real examples (URLs)

### Takeaway
Verified examples are few. The cited ones are Chrome's ecommerce case studies (scroll-driven animations in production on mobile) and Apple's product pages (image-sequence scrubbing).

### Cited Findings
- redBus "Things To Do": mobile gallery reveal using a CSS view timeline with clip-path plus opacity, and product-card fly-ins — [redbus.my/things-to-do](https://www.redbus.my/things-to-do), via [Chrome case studies](https://developer.chrome.com/blog/css-ui-ecommerce-sda)
- Tokopedia and Policybazaar (both large Asian mobile-first ecommerce or fintech sites) use CSS scroll timelines in production — [Chrome case studies](https://developer.chrome.com/blog/css-ui-ecommerce-sda)
- Apple AirPods Pro product pages popularised canvas image-sequence scrubbing; Apple swaps in a static image on small or slow devices — [CSS-Tricks (2020)](https://css-tricks.com/?p=308477); [Builder.io](https://builder.io/blog/3d-gsap)

### Inferences
- Both the Indian production example (Policybazaar) and the SE-Asian ones (Tokopedia, redBus) use only modest, UI-level scroll effects rather than cinematic heroes. That suggests the efficient frontier on mid-range Android is small, compositor-friendly motion.

### Gaps
- I did not verify specific premium D2C food brand sites (for example Indian snack brands, Graza, Fly By Jing or Omsom) using these techniques on mobile; this needs manual inspection.
