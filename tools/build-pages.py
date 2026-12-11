#!/usr/bin/env python3
"""Build the makhana guide (hub + articles) and the policy pages.

Content lives in tools/guide_content.py. The page shell (header, menu, footer,
cart) is taken from standards.html so every page stays in step with the site.
Run:  python3 tools/build-pages.py
"""
import html, json, os, re, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, os.path.join(ROOT, 'tools'))
import guide_content as C  # noqa: E402

SITE = 'https://www.swasnacks.com'
ORG = {'@id': f'{SITE}/#org'}


def text(s):
    return html.unescape(re.sub(r'<[^>]+>', '', s)).strip()


def shell():
    s = open(os.path.join(ROOT, 'standards.html'), encoding='utf-8').read()
    body_start = s.index('<div class="announce">')
    main_start, main_end = s.index('<main'), s.index('</main>') + len('</main>')
    return s[body_start:main_start], s[main_end:]


def head(title, desc, path, og_type='website', ld=()):
    url = f'{SITE}/{path}'
    t, d = html.escape(title), html.escape(desc)
    lds = ''.join(f'<script type="application/ld+json">{json.dumps(o, ensure_ascii=False, separators=(",", ":"))}</script>\n' for o in ld)
    return f'''<!DOCTYPE html>
<html lang="en-IN">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>{t}</title>
<meta name="description" content="{d}">
<meta name="theme-color" content="#F8F4EE">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Rozha+One&family=Hanken+Grotesk:ital,wght@0,300;0,400;0,500;0,600;0,800;1,300;1,400&display=swap" rel="stylesheet">
<link rel="stylesheet" href="styles.css">
<link rel="stylesheet" href="store.css">
<link rel="stylesheet" href="editorial.css">
<link rel="stylesheet" href="deck.css">
<link rel="stylesheet" href="pages.css">
<link rel="canonical" href="{url}">
<meta property="og:type" content="{og_type}">
<meta property="og:site_name" content="Swa Snacks">
<meta property="og:locale" content="en_IN">
<meta property="og:url" content="{url}">
<meta property="og:title" content="{t}">
<meta property="og:description" content="{d}">
<meta property="og:image" content="{SITE}/og/home.jpg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="{t}">
<meta name="twitter:description" content="{d}">
<meta name="twitter:image" content="{SITE}/og/home.jpg">
<link rel="icon" href="/favicon.ico" sizes="32x32">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<link rel="manifest" href="/site.webmanifest">
{lds}</head>
'''


def crumbs(items):
    return {'@context': 'https://schema.org', '@type': 'BreadcrumbList', 'itemListElement': [
        {'@type': 'ListItem', 'position': i + 1, 'name': n, 'item': f'{SITE}/{p}'} for i, (n, p) in enumerate(items)]}


def crumb_nav(items):
    parts = [f'<a href="/{p}">{html.escape(n)}</a>' for n, p in items[:-1]]
    return '<nav class="crumb gd-crumb" aria-label="Breadcrumb">' + ' / '.join(parts) + f' / <span>{html.escape(items[-1][0])}</span></nav>'


def page(title, desc, path, body_cls, main_html, ld, og_type='website'):
    top, bottom = shell()
    return head(title, desc, path, og_type, ld) + f'<body class="ed-body st pg pg--guide {body_cls} shop-closed">\n\n' + top + main_html + bottom


SHOP_CTA = '''<aside class="gd-cta">
  <p class="eyebrow">Taste the difference</p>
  <h2>Six flavours of 6-suta Mithila makhana, <em>roasted this week.</em></h2>
  <p>Roasted in A2 ghee or cold-pressed oil, never fried, never palm oil. From ₹349.</p>
  <a class="btn btn--dark" href="/collection">Shop the six flavours</a>
</aside>'''


def article(a, by_slug):
    path = a['slug']
    trail = [('Home', ''), ('Makhana guide', 'makhana-guide'), (a['h1'][0].upper() + a['h1'][1:], path)]
    secs = ''
    for q, paras in a['body']:
        secs += f'<section class="gd-sec"><h2>{q}</h2>' + ''.join(p if p.startswith(('<div', '<ol', '<ul')) else f'<p>{p}</p>' for p in paras) + '</section>\n'
    srcs = ''.join(f'<li><a href="{C.SRC[k][1]}" rel="noopener" target="_blank">{html.escape(C.SRC[k][0])}</a></li>' for k in a['sources'])
    rel = ''.join(f'<li><a href="/{r}">{html.escape(by_slug[r]["h1"][0].upper() + by_slug[r]["h1"][1:])} →</a></li>' for r in a['related'])
    main = f'''<main id="main" class="gd">
  <article class="container gd-wrap">
    {crumb_nav(trail)}
    <p class="eyebrow">{html.escape(a['kicker'])}</p>
    <h1 class="gd-title">{html.escape(a['h1'][0].upper() + a['h1'][1:])}</h1>
    <p class="gd-meta">By the Swa Snacks roastery, Mithila · Last reviewed <time datetime="{C.REVIEWED}">{C.REVIEWED_H}</time></p>
    <div class="gd-short"><p class="gd-short__label">Short answer</p><p>{a['short']}</p></div>
    {secs}
    {SHOP_CTA}
    <section class="gd-sources"><h2>Sources</h2><ul>{srcs}</ul></section>
    <nav class="gd-related" aria-label="Related guides"><h2>Keep reading</h2><ul>{rel}</ul></nav>
  </article>
</main>'''
    faq = {'@context': 'https://schema.org', '@type': 'FAQPage', 'mainEntity': [
        {'@type': 'Question', 'name': text(q), 'acceptedAnswer': {'@type': 'Answer', 'text': text(' '.join(p for p in ps if not p.startswith(('<div', '<ol', '<ul'))))}}
        for q, ps in a['body'] if q.endswith('?')]}
    art = {'@context': 'https://schema.org', '@type': 'Article', 'headline': a['title'][:110], 'description': a['desc'],
           'mainEntityOfPage': f'{SITE}/{path}', 'datePublished': C.REVIEWED, 'dateModified': C.REVIEWED,
           'author': ORG, 'publisher': ORG, 'image': f'{SITE}/og/home.jpg', 'inLanguage': 'en-IN',
           'citation': [C.SRC[k][1] for k in a['sources']]}
    return page(f'{a["title"]} | Swa Snacks', a['desc'], path, f'gd--{path}', main, (art, crumbs(trail), faq), 'article')


def hub(arts):
    trail = [('Home', ''), ('Makhana guide', 'makhana-guide')]
    cards = ''.join(f'''<li class="gd-card"><a href="/{a['slug']}"><p class="eyebrow">{html.escape(a['kicker'].split('·')[-1].strip())}</p>
      <h2>{html.escape(a['h1'][0].upper() + a['h1'][1:])}</h2><p>{text(a['short'])}</p><span class="link-arrow">Read →</span></a></li>''' for a in arts)
    main = f'''<main id="main" class="gd">
  <div class="container gd-wrap">
    {crumb_nav(trail)}
    <p class="eyebrow">From the ponds of Mithila</p>
    <h1 class="gd-title">The makhana guide</h1>
    <p class="gd-lede">Plain answers about makhana (fox nuts): what it is, how it is made, and what is in it. Written by the people who roast it, with sources on every page.</p>
    <ul class="gd-cards">{cards}</ul>
    {SHOP_CTA}
  </div>
</main>'''
    lst = {'@context': 'https://schema.org', '@type': 'ItemList', 'name': 'The makhana guide', 'itemListElement': [
        {'@type': 'ListItem', 'position': i + 1, 'url': f'{SITE}/{a["slug"]}', 'name': a['h1']} for i, a in enumerate(arts)]}
    return page('Makhana Guide: Nutrition, Facts & Making | Swa Snacks',
                'Plain, sourced answers about makhana (fox nuts): what it is, nutrition per 100g, makhana vs popcorn, and how Mithila makhana is harvested and popped.',
                'makhana-guide', 'gd--hub', main, (crumbs(trail), lst))


def policy(p):
    trail = [('Home', ''), (p['title'], p['slug'])]
    secs = ''.join(f'<section class="gd-sec"><h2>{q}</h2>' + ''.join(f'<p>{x}</p>' for x in ps) + '</section>\n' for q, ps in p['body'])
    main = f'''<main id="main" class="gd">
  <article class="container gd-wrap">
    {crumb_nav(trail)}
    <h1 class="gd-title">{html.escape(p['h1'][0].upper() + p['h1'][1:])}</h1>
    <p class="gd-meta">Last updated <time datetime="{C.REVIEWED}">{C.REVIEWED_H}</time> · Questions: <a href="mailto:namaste@svasnacks.in">namaste@svasnacks.in</a></p>
    {secs}
  </article>
</main>'''
    ld = [crumbs(trail)]
    if p['slug'] == 'shipping-returns':
        ld.append({'@context': 'https://schema.org', '@type': 'FAQPage', 'mainEntity': [
            {'@type': 'Question', 'name': text(q), 'acceptedAnswer': {'@type': 'Answer', 'text': text(' '.join(ps))}} for q, ps in p['body']]})
    return page(f'{p["title"]} | Swa Snacks', p['desc'], p['slug'], f'gd--policy gd--{p["slug"]}', main, ld)


SHOP_OPEN = 'SHOP_OPEN = True' in open(os.path.join(ROOT, 'tools', 'build-products.py'), encoding='utf-8').read()
SOON = '<p class="shop-soon"><b>Orders open soon.</b> We are setting up secure payments. Prices shown are the launch prices.</p>'
FLAVOURS = [('himalayan-salt-ghee-makhana', 'Himalayan Salt & A2 Ghee', 349), ('peri-peri-makhana', 'Guntur Peri-Peri', 349),
            ('smoked-bbq-makhana', 'Smoked Paprika BBQ', 349), ('cheese-garlic-makhana', 'Amber Cheese & Garlic', 379),
            ('dark-chocolate-makhana', 'Dark Chocolate & Sea Salt', 399), ('black-truffle-makhana', 'Black Truffle & Pepper', 499)]


def qid(q):
    return 'q-' + re.sub(r'[^a-z0-9]+', '-', text(q).lower()).strip('-')[:48]


def qa_block(pairs):
    return ''.join(f'<section class="gd-sec gd-qa" id="{qid(q)}"><h3>{q}</h3><p>{a}</p></section>\n' for q, a in pairs)


def faq_page():
    home = re.findall(r'<summary><h3 class="qa-q">(.*?)</h3></summary><p>(.*?)</p>', open(os.path.join(ROOT, 'index.html'), encoding='utf-8').read())
    gift = re.findall(r'<summary><h3 class="qa-q">(.*?)</h3></summary><p>(.*?)</p>', open(os.path.join(ROOT, 'gifting.html'), encoding='utf-8').read())
    ship = [(q, ' '.join(ps)) for q, ps in C.POLICIES[0]['body']]
    about_q = {'What is makhana?', 'How much protein is in makhana?', 'Can I eat it during a fast (vrat)?'}
    groups = [
        ('About makhana', [x for x in home if text(x[0]) in about_q] + [
            ('How many calories are in makhana?', 'Plain popped makhana has roughly 350–370 kcal per 100 g, about 105–110 kcal in a 30 g bowl. Roasting fat adds to that. <a href="/makhana-calories">Calories guide</a>.'),
            ('What do makhana grades like 6 suta mean?', 'Suta is the trade size grade: one suta is about 3.2 mm, so 6-suta makhana is roughly 19 mm or larger — the biggest grade. <a href="/makhana-grades">Grades guide</a>.')]),
        ('Our makhana', [x for x in home if text(x[0]) not in about_q and not text(x[0]).startswith(('Do you deliver', 'What if I'))]),
        ('Orders, delivery & refunds', [x for x in ship if not text(x[0]).startswith('Can I return')]),
        ('Gifting', gift + [('Do you take corporate orders?', 'Yes — from 25 boxes, with a GST invoice, co-branded cards and dispatch to multiple addresses. <a href="/corporate-gifting">Corporate gifting</a>.')]),
    ]
    trail = [('Home', ''), ('FAQ', 'faq')]
    body = ''.join(f'<h2 class="gd-group">{g}</h2>\n' + qa_block(qs) for g, qs in groups)
    main = f"""<main id="main" class="gd">
  <article class="container gd-wrap">
    {crumb_nav(trail)}
    <p class="eyebrow">Questions, answered</p>
    <h1 class="gd-title">Makhana FAQ</h1>
    <p class="gd-lede">Straight answers about makhana, our flavours, delivery, refunds and gifting. Anything else: <a href="mailto:namaste@svasnacks.in">namaste@svasnacks.in</a>.</p>
    {body}
    {SHOP_CTA}
  </article>
</main>"""
    allq = [x for _, qs in groups for x in qs]
    faq = {'@context': 'https://schema.org', '@type': 'FAQPage', 'mainEntity': [
        {'@type': 'Question', 'name': text(q), 'acceptedAnswer': {'@type': 'Answer', 'text': text(a)}} for q, a in allq]}
    return page('Makhana FAQ: Flavours, Delivery, Refunds | Swa Snacks',
                'Answers about makhana and Swa Snacks: what makhana is, protein and calories, grades, ingredients, delivery across India, refunds and gifting.',
                'faq', 'gd--faq', main, (crumbs(trail), faq))


def tasting_box():
    T = C.TASTING
    trail = [('Home', ''), ('Makhana', 'collection'), ('The Tasting Library', 'makhana-tasting-box')]
    rows = ''.join(f'<tr><td><a href="/{u}">{html.escape(n)} Makhana</a></td><td>80g tin</td><td>₹{p}</td></tr>' for u, n, p in FLAVOURS)
    qa = [('What is in the Tasting Library?', 'All six Swa Snacks makhana flavours, one 80g tin of each (480 g in total), standing spine-out in a letterpressed box with a library card.'),
          ('How much do I save?', f'The six tins cost ₹{T["separately"]:,} bought separately; the box is ₹{T["price"]:,}, a saving of ₹{T["separately"]-T["price"]}.'),
          ('Is it good as a gift?', 'It was designed as one. You can add a hand-set, letterpressed note of up to 140 characters, and prices are never shown inside the box unless you ask. See <a href="/gifting">gifting</a>.'),
          ('Can I order it for a company?', 'Yes. Corporate orders start at 25 boxes, with co-branded cards and a GST invoice. See <a href="/corporate-gifting">corporate gifting</a>.')]
    main = f"""<main id="main" class="gd">
  <article class="container gd-wrap">
    {crumb_nav(trail)}
    <p class="eyebrow">Makhana gift box · All six flavours</p>
    <h1 class="gd-title">The Tasting Library: makhana tasting box</h1>
    <img class="gd-hero" src="assets/gift-box.webp" alt="Swa Snacks letterpressed makhana gift box" width="1100" height="964" fetchpriority="high">
    <p class="gd-price"><b>₹{T['price']:,}</b> <s>₹{T['separately']:,}</s> <span>Save ₹{T['separately']-T['price']} · six 80g tins</span></p>
    {SOON}
    <div class="gd-short"><p class="gd-short__label">In one line</p><p>Every Swa Snacks flavour — from the quiet Himalayan salt and ghee to the black truffle flagship — in six 80g tins, boxed spine-out like a shelf of first editions. The easiest way to find your favourite, and the gift we are asked for most.</p></div>
    <section class="gd-sec"><h2>What's in the box</h2>
      <div class="gd-table" role="region" aria-label="Tasting Library contents" tabindex="0"><table><thead><tr><th>Flavour</th><th>Size</th><th>Bought alone</th></tr></thead><tbody>{rows}</tbody></table></div>
      <p>All six are 6-suta Mithila makhana, roasted weekly in A2 ghee, cultured butter or cold-pressed oil. No palm oil, no maltodextrin.</p></section>
    {qa_block(qa)}
  </article>
</main>"""
    product = {'@context': 'https://schema.org', '@type': 'Product', '@id': f'{SITE}/makhana-tasting-box#product',
        'name': 'The Tasting Library — Makhana Tasting Box (6 x 80g)', 'description': T['desc'], 'sku': 'SVA-LIB-6',
        'image': [f'{SITE}/assets/gift-box.webp'], 'brand': {'@type': 'Brand', 'name': 'Swa Snacks', 'alternateName': 'स्वsnacks'},
        'url': f'{SITE}/makhana-tasting-box', 'countryOfOrigin': 'IN',
        'offers': {'@type': 'Offer', 'price': str(T['price']), 'priceCurrency': 'INR', 'url': f'{SITE}/makhana-tasting-box',
                   'availability': 'https://schema.org/' + ('InStock' if SHOP_OPEN else 'OutOfStock'), 'itemCondition': 'https://schema.org/NewCondition',
                   'seller': ORG, 'shippingDetails': {'@type': 'OfferShippingDetails', 'shippingDestination': {'@type': 'DefinedRegion', 'addressCountry': 'IN'}},
                   'hasMerchantReturnPolicy': {'@type': 'MerchantReturnPolicy', 'applicableCountry': 'IN', 'returnPolicyCategory': 'https://schema.org/MerchantReturnFiniteReturnWindow',
                                               'merchantReturnDays': 30, 'returnFees': 'https://schema.org/FreeReturn', 'url': f'{SITE}/shipping-returns'}}}
    faq = {'@context': 'https://schema.org', '@type': 'FAQPage', 'mainEntity': [
        {'@type': 'Question', 'name': text(q), 'acceptedAnswer': {'@type': 'Answer', 'text': text(a)}} for q, a in qa]}
    return page('Makhana Tasting Box: All 6 Flavours | Swa Snacks', T['desc'], 'makhana-tasting-box', 'gd--box', main,
                (product, crumbs(trail), faq), 'product')


def corporate():
    trail = [('Home', ''), ('Gifting', 'gifting'), ('Corporate gifting', 'corporate-gifting')]
    rows = ''.join(f'<tr><td>{a}</td><td>{b}</td><td>{c}</td></tr>' for a, b, c in C.CORPORATE_TIERS)
    qa = [('What is the minimum corporate order?', '25 boxes. Below that, order from the <a href="/gifting">gifting page</a> once orders open.'),
          ('Do you give a GST invoice?', 'Yes. Every corporate order gets a GST invoice in your company\'s name.'),
          ('Can you deliver to many addresses?', 'Yes. Send us one list of names and addresses; we dispatch to each and track every parcel.'),
          ('Can the card carry our logo?', 'Yes. From 25 boxes the note card is co-branded; from 100 boxes the box sleeve also carries your logo in foil.'),
          ('When should we order for Diwali?', 'Ten days before Diwali week guarantees delivery anywhere in India. For 100+ boxes, write to us three to four weeks ahead so cards and foil can be made.'),
          ('Do recipients see prices?', 'Never. No invoice, price tag or barcode goes inside the box; the paperwork comes to you.')]
    main = f"""<main id="main" class="gd">
  <article class="container gd-wrap">
    {crumb_nav(trail)}
    <p class="eyebrow">For companies · From 25 boxes</p>
    <h1 class="gd-title">Corporate makhana gift hampers</h1>
    <p class="gd-lede">Healthy Diwali and year-end gifts your team will actually open: six flavours of GI-tagged Mithila makhana in a letterpressed box, with a co-branded card, a GST invoice and dispatch to every address on your list.</p>
    <img class="gd-hero" src="assets/gift-box.webp" alt="Swa Snacks makhana gift box for corporate gifting" width="1100" height="964" loading="lazy">
    <section class="gd-sec"><h2>Corporate pricing</h2>
      <div class="gd-table" role="region" aria-label="Corporate gifting prices" tabindex="0"><table><thead><tr><th>Quantity</th><th>Price</th><th>Includes</th></tr></thead><tbody>{rows}</tbody></table></div>
      <p>Prices are for the <a href="/makhana-tasting-box">Tasting Library</a> box (six 80g tins). The final quote includes GST.</p></section>
    <section class="gd-sec"><h2>How it works</h2><ol class="gd-steps">
      <li><b>Write to the gifting desk</b> with your quantity, date and city list.</li>
      <li><b>Get a quote with GST</b> within one working day, from one person who owns your order.</li>
      <li><b>Approve the card</b> — we send a proof of the co-branded note.</li>
      <li><b>We dispatch in 5 working days</b>, insured, to one office or many homes.</li></ol></section>
    <section class="gd-sec"><h2>What every box includes</h2><ul class="gd-list">
      <li>Six 80g tins of 6-suta makhana, one of each flavour</li><li>Letterpressed box and ribbon, built to be kept</li>
      <li>A co-branded note card with your message</li><li>A provenance card naming the pond and the roast week</li><li>No prices anywhere inside</li></ul></section>
    <p class="gd-mail"><a class="btn btn--dark" href="mailto:gifting@svasnacks.in?subject=Corporate%20gifting%20enquiry">Write to the gifting desk</a></p>
    {qa_block(qa)}
  </article>
</main>"""
    faq = {'@context': 'https://schema.org', '@type': 'FAQPage', 'mainEntity': [
        {'@type': 'Question', 'name': text(q), 'acceptedAnswer': {'@type': 'Answer', 'text': text(a)}} for q, a in qa]}
    return page('Corporate Makhana Gift Hampers | Swa Snacks',
                'Corporate Diwali and year-end gift hampers of GI-tagged Mithila makhana: from 25 boxes, ₹1,899 per box, co-branded cards, GST invoice, multi-address dispatch.',
                'corporate-gifting', 'gd--corporate', main, (crumbs(trail), faq))


def main():
    by_slug = {a['slug']: a for a in C.ARTICLES}
    out = {'makhana-guide': hub(C.ARTICLES)}
    out.update({a['slug']: article(a, by_slug) for a in C.ARTICLES})
    out.update({p['slug']: policy(p) for p in C.POLICIES})
    out.update({'faq': faq_page(), 'makhana-tasting-box': tasting_box(), 'corporate-gifting': corporate()})
    for slug, s in out.items():
        open(os.path.join(ROOT, slug + '.html'), 'w', encoding='utf-8').write(s)
        print('built', slug + '.html')


if __name__ == '__main__':
    main()
