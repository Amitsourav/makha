#!/usr/bin/env python3
"""Build one static, crawlable page per flavour from tools/product-template.html.

Product data is read from pdp.js (the PRODUCTS object), so pdp.js stays the
single source of truth. Each page gets its own title, description, canonical,
Open Graph tags, JSON-LD (Product + Offers, BreadcrumbList, FAQPage) and the
product name, price, story, notes, ingredients and hero photo written into
the HTML, so search engines and AI crawlers that do not run JavaScript still
see the product. pdp.js then only adds the interactive parts.

Run from the repo root:  python3 tools/build-products.py
Needs: node (to read pdp.js) and Pillow if available (for image sizes; falls
back to reading the WebP header).
"""
import html, json, os, re, struct, subprocess

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SITE = 'https://www.swasnacks.com'
BRAND = 'Swa Snacks'
# Flip to True the day checkout (Razorpay) goes live: schema availability follows it.
SHOP_OPEN = False
TITLES = {  # under 60 characters with the brand suffix
    'salt': 'Himalayan Salt & Ghee Makhana (Fox Nuts)', 'peri': 'Peri Peri Makhana: Roasted Fox Nuts',
    'bbq': 'BBQ Makhana: Smoked Paprika Fox Nuts', 'cheese': 'Cheese & Garlic Makhana (Roasted)',
    'choc': 'Dark Chocolate Makhana with Sea Salt', 'truffle': 'Black Truffle Makhana: Gourmet Fox Nuts'}
DESCS = {  # under 155 characters: product, fat, origin, price
    'salt': 'Himalayan salt makhana slow-roasted in A2 desi ghee. GI-tagged Mithila fox nuts, no palm oil. 80g tin ₹349. Ships across India.',
    'peri': 'Peri peri makhana roasted in cold-pressed groundnut oil with Guntur chilli. GI-tagged Mithila fox nuts, no palm oil. 80g tin ₹349.',
    'bbq': 'BBQ makhana with smoked paprika and Kashmiri chilli, roasted in cold-pressed groundnut oil. Mithila fox nuts, no palm oil. 80g tin ₹349.',
    'cheese': 'Cheese and garlic makhana roasted in A2 desi ghee with aged cheese and black pepper. GI-tagged Mithila fox nuts. 80g tin ₹379.',
    'choc': 'Dark chocolate makhana: Mithila fox nuts in 64% dark chocolate with a pinch of sea salt. No palm oil. 80g tin ₹399. Ships across India.',
    'truffle': 'Black truffle makhana roasted in cultured butter with Tellicherry pepper. GI-tagged Mithila fox nuts, no palm oil. 80g tin ₹499.'}
FLAVOUR_NAME = {'salt': 'Himalayan Salt & A2 Ghee Makhana', 'peri': 'Guntur Peri-Peri Makhana', 'bbq': 'Smoked Paprika BBQ Makhana',
    'cheese': 'Amber Cheese & Garlic Makhana', 'choc': 'Dark Chocolate & Sea Salt Makhana', 'truffle': 'Black Truffle & Pepper Makhana'}
PAGE = {'salt': 'himalayan-salt-ghee-makhana.html', 'peri': 'peri-peri-makhana.html', 'bbq': 'smoked-bbq-makhana.html',
        'cheese': 'cheese-garlic-makhana.html', 'choc': 'dark-chocolate-makhana.html', 'truffle': 'black-truffle-makhana.html'}
ORDER = ['salt', 'peri', 'bbq', 'cheese', 'choc', 'truffle']
FORMATS = [('tin', 'The Tin', '80g', 80), ('jar', 'The Glass Jar', '150g', 150), ('pouch', 'The Pouch', '200g', 200)]

def read_products():
    js = open(os.path.join(ROOT, 'pdp.js'), encoding='utf-8').read()
    src = js[js.index('const PRODUCTS = ') + len('const PRODUCTS = '): js.index('\nconst ORDER')].rstrip().rstrip(';')
    out = subprocess.run(['node', '-e', f'process.stdout.write(JSON.stringify(({src})))'], capture_output=True, text=True, check=True)
    return json.loads(out.stdout)

def webp_size(path):
    try:
        from PIL import Image
        with Image.open(path) as im: return im.size
    except Exception:
        b = open(path, 'rb').read(40)
        if b[12:16] == b'VP8X': return 1 + int.from_bytes(b[24:27], 'little'), 1 + int.from_bytes(b[27:30], 'little')
        if b[12:16] == b'VP8 ': w, h = struct.unpack('<HH', b[26:30]); return w & 0x3fff, h & 0x3fff
        if b[12:16] == b'VP8L':
            bits = int.from_bytes(b[21:25], 'little'); return (bits & 0x3fff) + 1, ((bits >> 14) & 0x3fff) + 1
        raise

def esc(s): return html.escape(s, quote=True)
def text(s): return re.sub(r'<[^>]+>', '', s)
def rupees(n): return '₹' + f'{round(n):,}'

def photo(entry):
    return {'src': entry} if isinstance(entry, str) else entry

def img_tag(entry, view, name, hero=False):
    e = photo(entry); w, h = webp_size(os.path.join(ROOT, e['src']))
    cls = 'gallery__img' + (' gallery__img--scene' if e.get('scene') else '')
    extra = ' fetchpriority="high"' if hero else ' loading="lazy"'
    return f'<img class="{cls}" src="{e["src"]}" alt="{esc(name)} roasted makhana — {view}" width="{w}" height="{h}"{extra}>'

def build(slug, P, tpl):
    name, url = P['name'], f'{SITE}/{PAGE[slug][:-5]}'   # clean URL, no .html
    ings = [i[0] for i in P['ingredients']]
    proper = ('A2', 'Himalayan', 'Guntur', 'Kashmiri', 'Tellicherry')
    mid = [i if i.split()[0] in proper else i[0].lower() + i[1:] for i in ings]
    pr = P['prices']
    title = f'{TITLES[slug]} | {BRAND}'
    desc = DESCS[slug]
    hero_img = f'{SITE}/{photo(P["photos"]["tin"])["src"]}'
    s = tpl

    def rep(a, b):
        nonlocal s
        assert s.count(a) == 1, (slug, a[:70], s.count(a))
        s = s.replace(a, b)

    # ── head ──
    rep('<title>स्वsnacks — The Makhana Library</title>', f'<title>{esc(title)}</title>')
    s = s.replace('content="Hand-graded 6-suta lawa makhana from the GI-tagged ponds of Mithila. Volume-numbered flavours, roasted weekly."', f'content="{esc(desc)}"')
    s = s.replace('content="स्वsnacks — The Makhana Library"', f'content="{esc(title)}"')
    rep('<link rel="canonical" href="https://www.swasnacks.com/product.html">', f'<link rel="canonical" href="{url}">')
    rep('<meta property="og:url" content="https://www.swasnacks.com/product.html">', f'<meta property="og:url" content="{url}">')
    rep('<meta property="og:type" content="website">', '<meta property="og:type" content="product">')
    s = s.replace('https://www.swasnacks.com/og/product.jpg', hero_img)
    rep('<meta property="og:image:width" content="1200">\n<meta property="og:image:height" content="630">\n', '')
    s = s.replace('content="स्वsnacks — SVA, Makhana House of Mithila"', f'content="{esc(name)} roasted makhana in the {BRAND} tin"')
    rep('<body class="pdp-body', f'<body data-slug="{slug}" class="pdp-body')

    # ── visible content, written into the HTML ──
    rep('<b id="crumbName">—</b>', f'<b id="crumbName">{esc(name)}</b>')
    rep('<p class="buybox__vol" id="volLine">Vol. No.— · —</p>', f'<p class="buybox__vol" id="volLine">Vol. {P["vol"]} · {esc(P["colorName"])} · Shelf I</p>')
    rep('<h1 class="buybox__name" id="prodName">—</h1>', f'<h1 class="buybox__name" id="prodName">{esc(name)} <span class="buybox__kind">Roasted Makhana</span></h1>')
    rep('<p class="buybox__mood" id="prodMood">—</p>', f'<p class="buybox__mood" id="prodMood">{esc(P["mood"])}</p>')
    rep('<p class="buybox__amount" id="priceNow">₹—</p>', f'<p class="buybox__amount" id="priceNow">{rupees(pr["tin"])}</p>')
    rep('<p class="buybox__per" id="pricePer">—</p>', f'<p class="buybox__per" id="pricePer">{rupees(pr["tin"] / 80 * 100)} / 100g · 80g</p>')
    rep('<h2 class="section-title reveal d-1" id="tasteTitle">—</h2>', f'<h2 class="section-title reveal d-1" id="tasteTitle">{P["tasteTitle"]}</h2>')
    rep('<p class="taste__story reveal d-2" id="tasteStory">—</p>', f'<p class="taste__story reveal d-2" id="tasteStory">{esc(P["story"])}</p>')
    rep('<p class="taste__serve reveal d-3" id="tasteServe">—</p>', f'<p class="taste__serve reveal d-3" id="tasteServe">{esc(P["serve"])}</p>')
    notes = ''.join(f'<div class="note__row"><div class="note__head"><span>{esc(l)}</span><span>{v}/100</span></div><div class="note__bar"><i style="--val:{v}%"></i></div></div>' for l, v in P['notes'])
    rep('<div class="notes reveal d-2" id="notesWrap" aria-label="Tasting notes"></div>', f'<div class="notes reveal d-2" id="notesWrap" aria-label="Tasting notes">{notes}</div>')
    lis = ''.join(f'<li class="reveal"><b>{esc(n)}</b><span>{esc(src)}</span></li>' for n, src in P['ingredients'])
    rep('<ol class="ings__list" id="ingList"></ol>', f'<ol class="ings__list" id="ingList">{lis}</ol>')
    rep('<b id="stickyName">—</b>', f'<b id="stickyName">{esc(name)}</b>')

    # ── gallery: real photos in the HTML, the tin (default format) first ──
    ph = P['photos']
    a = s.index('<div class="gallery__view is-active" data-view="front">')
    b = s.index('<div class="gallery__view" data-view="back">')
    s = s[:a] + (f'<div class="gallery__view is-active" data-view="tin">{img_tag(ph["tin"], "80g tin", name, hero=True)}</div>\n'
                 f'            <div class="gallery__view" data-view="front">{img_tag(ph["front"], "200g pouch", name)}</div>\n            ') + s[b:]
    a = s.index('<div class="gallery__view" data-view="jar">'); b = s.index('</div>', s.index('</svg>', a)) + len('</div>')
    s = s[:a] + f'<div class="gallery__view" data-view="jar">{img_tag(ph["jar"], "150g glass jar", name)}</div>' + s[b:]
    rep('<button class="gallery__thumb is-active" data-view="front" aria-label="Front of pack">Front</button>',
        '<button class="gallery__thumb is-active" data-view="tin" aria-label="The tin">The tin</button>\n'
        '            <button class="gallery__thumb" data-view="front" aria-label="The pouch">The pouch</button>')
    rep('<p class="gallery__note">Rendered from the locked packaging system · photography arrives with the launch batch</p>',
        '<p class="gallery__note">Shot on the locked packaging system · this is the pack that ships</p>')

    others = ''.join(f'<li><a href="/{PAGE[o][:-5]}">{FLAVOUR_NAME[o]}</a></li>' for o in ORDER if o != slug)
    rep('  <section class="pdp-faq">', f'''  <nav class="pdp-more container" aria-label="Other flavours"><h2>Other flavours of roasted makhana</h2><ul>{others}</ul>
    <p><a href="/collection">Compare all six flavours →</a> · <a href="/what-is-makhana">What is makhana?</a></p></nav>
  <section class="pdp-faq">''')

    # ── structured data ──
    faqs = re.findall(r'<details class="faq__item[^"]*"[^>]*><summary>(.*?)</summary><p>(.*?)</p></details>', s)
    images = [f'{SITE}/{photo(ph[k])["src"]}' for k in ('tin', 'jar', 'front')]
    product = {
        '@context': 'https://schema.org', '@type': 'Product', '@id': url + '#product',
        'name': f'{name} Roasted Makhana', 'sku': f'SVA-{P["vol"][3:]}', 'url': url, 'image': images,
        'description': desc,
        'brand': {'@type': 'Brand', 'name': BRAND, 'alternateName': 'स्वsnacks'},
        'manufacturer': {'@id': f'{SITE}/#org'},
        'category': 'Snacks > Roasted makhana (fox nuts)',
        'countryOfOrigin': 'IN',
        'material': ', '.join(ings),
        'additionalProperty': [
            {'@type': 'PropertyValue', 'name': 'Origin', 'value': 'GI-tagged Mithila Makhana, Bihar, India'},
            {'@type': 'PropertyValue', 'name': 'Grade', 'value': '6-suta lawa (over 24 mm), hand-graded'},
            {'@type': 'PropertyValue', 'name': 'Cooking', 'value': 'Roasted weekly in small batches, never fried'}],
        'offers': [{
            '@type': 'Offer', 'name': f'{label} {wt}', 'sku': f'SVA-{P["vol"][3:]}-{key.upper()}',
            'price': str(pr[key]), 'priceCurrency': 'INR', 'url': url,
            'availability': 'https://schema.org/' + ('InStock' if SHOP_OPEN else 'OutOfStock'), 'itemCondition': 'https://schema.org/NewCondition',
            'seller': {'@id': f'{SITE}/#org'},
            'shippingDetails': {'@type': 'OfferShippingDetails', 'shippingDestination': {'@type': 'DefinedRegion', 'addressCountry': 'IN'},
                'deliveryTime': {'@type': 'ShippingDeliveryTime',
                    'handlingTime': {'@type': 'QuantitativeValue', 'minValue': 0, 'maxValue': 7, 'unitCode': 'DAY'},
                    'transitTime': {'@type': 'QuantitativeValue', 'minValue': 2, 'maxValue': 5, 'unitCode': 'DAY'}}},
            'hasMerchantReturnPolicy': {'@type': 'MerchantReturnPolicy', 'applicableCountry': 'IN',
                'returnPolicyCategory': 'https://schema.org/MerchantReturnFiniteReturnWindow', 'merchantReturnDays': 30,
                'returnFees': 'https://schema.org/FreeReturn', 'returnMethod': 'https://schema.org/ReturnByMail', 'url': f'{SITE}/shipping-returns'}} for key, label, wt, _ in FORMATS]}
    crumbs = {'@context': 'https://schema.org', '@type': 'BreadcrumbList', 'itemListElement': [
        {'@type': 'ListItem', 'position': 1, 'name': 'Home', 'item': f'{SITE}/'},
        {'@type': 'ListItem', 'position': 2, 'name': 'Makhana', 'item': f'{SITE}/collection'},
        {'@type': 'ListItem', 'position': 3, 'name': name, 'item': url}]}
    faq = {'@context': 'https://schema.org', '@type': 'FAQPage', 'mainEntity': [
        {'@type': 'Question', 'name': html.unescape(text(q)), 'acceptedAnswer': {'@type': 'Answer', 'text': html.unescape(text(a))}} for q, a in faqs]}
    ld = ''.join(f'<script type="application/ld+json">{json.dumps(o, ensure_ascii=False, separators=(",", ":"))}</script>\n' for o in (product, crumbs, faq))
    rep('</head>', ld + '</head>')
    return s

def main():
    products = read_products()
    tpl = open(os.path.join(ROOT, 'tools', 'product-template.html'), encoding='utf-8').read()
    for slug in ORDER:
        out = build(slug, products[slug], tpl)
        open(os.path.join(ROOT, PAGE[slug]), 'w', encoding='utf-8').write(out)
        print('built', PAGE[slug])

if __name__ == '__main__':
    main()
