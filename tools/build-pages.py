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
        secs += f'<section class="gd-sec"><h2>{q}</h2>' + ''.join(p if p.startswith('<div') else f'<p>{p}</p>' for p in paras) + '</section>\n'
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
        {'@type': 'Question', 'name': text(q), 'acceptedAnswer': {'@type': 'Answer', 'text': text(' '.join(p for p in ps if not p.startswith('<div')))}}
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


def main():
    by_slug = {a['slug']: a for a in C.ARTICLES}
    out = {'makhana-guide': hub(C.ARTICLES)}
    out.update({a['slug']: article(a, by_slug) for a in C.ARTICLES})
    out.update({p['slug']: policy(p) for p in C.POLICIES})
    for slug, s in out.items():
        open(os.path.join(ROOT, slug + '.html'), 'w', encoding='utf-8').write(s)
        print('built', slug + '.html')


if __name__ == '__main__':
    main()
