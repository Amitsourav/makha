# -*- coding: utf-8 -*-
"""Content for the guide articles and policy pages (built by tools/build-pages.py).

Rules for anything written here:
- Facts must come from the SOURCES listed on the page. No medical or cure claims
  (FSSAI Advertising & Claims Regulations, 2018). Ranges, not false precision.
- First paragraph under every question answers it directly (AEO).
- Our own nutrition panel is not published yet: say so, don't invent one.
"""

REVIEWED = '2026-12-10'
REVIEWED_H = '10 December 2026'

SRC = {
    'pib_gi': ('Press Information Bureau / Ministry of Commerce — Mithila Makhana GI registration (Aug 2022)', 'https://www.commerce.gov.in/files/d-m-y/12pib.pdf'),
    'apeda': ('APEDA — Makhana study report', 'https://apeda.gov.in/sites/default/files/study_reports/Makhana_Report_English.pdf'),
    'niftem': ('NIFTEM / PMFME — Makhana processing write-up (composition of raw and popped seed)', 'https://niftem.ac.in/newsite/pmfme/wp-content/uploads/2022/08/makhanawriteup.pdf'),
    'dte_board': ('Down To Earth — Budget 2025-26: Makhana Board for Bihar', 'https://www.downtoearth.org.in/governance/budget-2025-26-bihar-to-have-makhana-board-akin-to-government-initiatives-to-promote-tea-coffee'),
    'usda_pop': ('USDA FoodData Central — Snacks, popcorn, air-popped (FDC 167959)', 'https://fdc.nal.usda.gov/fdc-app.html#/food-details/167959/nutrients'),
    'ajdfr': ('Asian Journal of Dairy and Food Research — review of Euryale ferox nutrition and processing', 'https://arccjournals.com/journal/asian-journal-of-dairy-and-food-research/DR-1871'),
}

# ───────────────────────── GUIDE ARTICLES ─────────────────────────
# body: list of (question_heading, [paragraph html, ...]) ; extra html allowed in paragraphs
ARTICLES = [
{
 'slug': 'what-is-makhana',
 'title': 'What Is Makhana? Fox Nuts, Lotus Seeds & Mithila Makhana Explained',
 'h1': 'What is makhana?',
 'kicker': 'Makhana guide · The basics',
 'desc': 'Makhana (fox nut, Euryale ferox) is the popped seed of a water lily grown in the ponds of Mithila, Bihar. What it is, where it grows, the GI tag, grades and how to eat it.',
 'short': 'Makhana is the popped seed of <em>Euryale ferox</em>, a prickly water lily that grows in ponds. It is also called fox nut or gorgon nut, and is often (wrongly) sold as "lotus seed". Most of the world\'s makhana comes from the Mithila region of Bihar, where the seeds are dived from pond floors, roasted and hand-popped.',
 'body': [
  ('Is makhana the same as lotus seed?', [
    'No. Makhana comes from <em>Euryale ferox</em>, the prickly water lily (also called gorgon plant). True lotus seeds come from <em>Nelumbo nucifera</em>, a different plant. The two are often mixed up on packaging because both grow in water and both are eaten across India, but they are different seeds with a different texture.']),
  ('Where does makhana come from?', [
    'Makhana grows in still, shallow ponds and wetlands of eastern India. Bihar produces about 80–85% of India\'s makhana, most of it in the Mithila districts such as Darbhanga, Madhubani, Purnia and Katihar.',
    'In 2022 "Mithila Makhana" received a Geographical Indication (GI) tag, registered to the Mithilanchal Makhana Utpadak Sangh. A GI tag means the name can only be used for makhana grown and processed in that region. In the Union Budget 2025-26 the government also announced a dedicated Makhana Board for Bihar to support farmers and processing.']),
  ('How is makhana made?', [
    'The seeds are gathered by hand from the pond floor, cleaned, sun-dried and graded by size. They are then roasted in hot iron pans and struck with a wooden mallet, which pops the hard shell and puffs the kernel into the white, airy makhana you eat. The whole craft is done by hand by families who have worked the ponds for generations. Read the full process in <a href="/how-makhana-is-made">how makhana is harvested and popped</a>.']),
  ('What do makhana grades like "6-suta" mean?', [
    'Popped makhana is sorted by size. In Mithila the grade is counted in <em>suta</em>, a local size measure: the higher the suta, the bigger the seed. Bigger seeds pop lighter and crunchier and are rarer, so they cost more. Everything we sell is the largest grade, 6-suta, graded three times by hand.']),
  ('What does makhana taste like?', [
    'Plain makhana is very mild: lightly nutty, with a texture between popcorn and a rice cracker. That neutral taste is why it carries seasoning so well, from simple ghee and salt to peri-peri or dark chocolate.']),
  ('How do you eat makhana?', [
    'The most common way is roasted with a little ghee or oil and a pinch of salt, as a snack. Makhana is also cooked into kheer, curries (such as makhana matar), and eaten during fasts (vrat) in many households. Ready-roasted makhana, like ours, can be eaten straight from the tin.']),
  ('Is makhana healthy?', [
    'Plain popped makhana is low in fat and contains some protein, which is why many people choose it over fried snacks. How healthy a pack is depends mostly on what it is roasted in and seasoned with. See <a href="/makhana-nutrition">makhana nutrition facts</a> for the numbers and what they mean.']),
 ],
 'sources': ['pib_gi', 'apeda', 'dte_board'],
 'related': ['how-makhana-is-made', 'makhana-nutrition', 'makhana-vs-popcorn'],
},
{
 'slug': 'makhana-nutrition',
 'title': 'Makhana Nutrition Facts per 100g: Protein, Calories, Fat',
 'h1': 'Makhana nutrition facts',
 'kicker': 'Makhana guide · Nutrition',
 'desc': 'How much protein, fat and carbohydrate is in makhana (fox nuts)? Published figures per 100g for popped makhana, what changes when it is roasted and seasoned, and what we will print on our packs.',
 'short': 'Plain popped makhana is mostly carbohydrate (roughly 75–85 g per 100 g), with about 8–10 g of protein and well under 1 g of fat per 100 g, according to published analyses. That works out to roughly 350–370 kcal per 100 g. Roasting fat and seasoning add to these numbers, so check each pack.',
 'body': [
  ('How much protein is in makhana?', [
    'Published analyses of popped makhana report about 8.7–9.5 g of protein per 100 g. A typical snack portion of 30 g therefore has roughly 2.5–3 g of protein. Makhana is a useful source of some protein in a snack, but it is not a high-protein food on its own.']),
  ('Makhana nutrition per 100 g (plain, popped)', [
    '<div class="gd-table" role="region" aria-label="Makhana nutrition table" tabindex="0"><table><thead><tr><th>Per 100 g, plain popped makhana</th><th>Published range</th></tr></thead><tbody>'
    '<tr><td>Carbohydrate</td><td>about 75–85 g</td></tr>'
    '<tr><td>Protein</td><td>about 8.7–9.5 g</td></tr>'
    '<tr><td>Fat</td><td>about 0.5 g</td></tr>'
    '<tr><td>Moisture</td><td>about 4 g</td></tr>'
    '<tr><td>Energy</td><td>about 350–370 kcal (calculated from the above)</td></tr>'
    '</tbody></table></div>',
    'Values differ between studies because of seed variety, grade and how dry the seeds are. The figures above are for plain popped seed, not for seasoned snacks.']),
  ('How many calories are in a bowl of makhana?', [
    'A 30 g bowl of plain popped makhana has roughly 105–110 kcal. Makhana is very light, so 30 g is a generous bowl. Roasted, seasoned makhana will be higher, because of the ghee or oil it is roasted in.']),
  ('Does roasting in ghee or oil change the nutrition?', [
    'Yes. Plain makhana has almost no fat, so the roasting fat is where most of the fat in a flavoured pack comes from. That is why we name the fat on every pack (A2 ghee or cold-pressed oil) and never use palm oil. The nutrition panel on each pack is the number to trust for that flavour.']),
  ('Is makhana gluten-free?', [
    'Makhana itself is a seed, not a grain, and contains no gluten. Whether a flavoured pack is gluten-free depends on its seasonings and where it is processed, so check the ingredient list on each product page.']),
  ('Is makhana good for weight loss or diabetes?', [
    'Makhana is a low-fat snack, and many people use it in place of fried snacks. It is still mostly carbohydrate, so portion size matters. No single food causes weight loss or treats diabetes. If you are managing a health condition, ask your doctor or a registered dietitian how makhana fits your diet.']),
  ('Where is the nutrition panel for स्वsnacks makhana?', [
    'Each of our flavours is being lab-tested for a full per-100 g nutrition panel. We will publish it on every product page and print it on the pack, rather than copy a generic figure. Until then, the ingredient list on each product page is complete: makhana, a named fat and the seasonings, nothing else.']),
 ],
 'sources': ['niftem', 'ajdfr'],
 'related': ['what-is-makhana', 'makhana-vs-popcorn', 'how-makhana-is-made'],
},
{
 'slug': 'makhana-vs-popcorn',
 'title': 'Makhana vs Popcorn: Which Is the Better Snack?',
 'h1': 'Makhana vs popcorn',
 'kicker': 'Makhana guide · Comparisons',
 'desc': 'Makhana vs popcorn compared per 100g: calories, protein, fat and fibre from published data, plus taste, texture and how each is made.',
 'short': 'Per 100 g, plain makhana and air-popped popcorn have similar calories (about 350–390 kcal). Popcorn has more protein and much more fibre; makhana has far less fat (about 0.5 g versus about 4.5 g). Makhana is lighter and crunchier with no hulls, while popcorn is a whole grain.',
 'body': [
  ('Makhana vs popcorn per 100 g', [
    '<div class="gd-table" role="region" aria-label="Makhana vs popcorn table" tabindex="0"><table><thead><tr><th>Per 100 g, plain</th><th>Popped makhana</th><th>Air-popped popcorn</th></tr></thead><tbody>'
    '<tr><td>Energy</td><td>about 350–370 kcal</td><td>about 387 kcal</td></tr>'
    '<tr><td>Protein</td><td>about 9 g</td><td>about 13 g</td></tr>'
    '<tr><td>Fat</td><td>about 0.5 g</td><td>about 4.5 g</td></tr>'
    '<tr><td>Carbohydrate</td><td>about 75–85 g</td><td>about 78 g</td></tr>'
    '<tr><td>Fibre</td><td>varies by study</td><td>about 14.5 g</td></tr>'
    '</tbody></table></div>',
    'Makhana figures are published ranges for plain popped seed; popcorn figures are from USDA FoodData Central. Both change a lot once butter, oil, sugar or salt are added.']),
  ('Which has fewer calories, makhana or popcorn?', [
    'Weight for weight, they are close: plain makhana is slightly lower in calories than air-popped popcorn. In practice the bigger difference is what each is cooked in. Cinema popcorn with butter, or makhana fried in oil, will be far higher than either plain version.']),
  ('Which has more protein?', [
    'Air-popped popcorn has more protein per 100 g (about 13 g against about 9 g for makhana). Neither is a high-protein food, so treat both as snacks rather than a protein source.']),
  ('How are they different to eat?', [
    'Makhana has no hulls, so nothing gets stuck in your teeth, and it is lighter and more airy. Popcorn is a whole grain with a chewier bite and more fibre. Makhana takes seasoning evenly because of its open, porous texture.']),
  ('Which should you choose?', [
    'If you want the most fibre, choose plain popcorn. If you want a very low-fat, hull-free snack, choose makhana. For either, read the label: the roasting fat, sugar and salt matter more than the seed itself.']),
 ],
 'sources': ['niftem', 'usda_pop'],
 'related': ['makhana-nutrition', 'what-is-makhana', 'how-makhana-is-made'],
},
{
 'slug': 'how-makhana-is-made',
 'title': 'How Makhana Is Made: Harvesting and Popping Mithila Makhana',
 'h1': 'How makhana is harvested and popped',
 'kicker': 'Makhana guide · From pond to pack',
 'desc': 'How makhana (fox nuts) is made in Mithila, Bihar: diving the seeds from pond floors, sun-drying, size grading, roasting and hand-popping with a wooden mallet.',
 'short': 'Makhana is made by hand. Divers gather the seeds from the pond floor, the seeds are washed, sun-dried and graded by size, then roasted in iron pans and struck with a wooden mallet so the hard shell cracks and the kernel puffs into white makhana. It takes several days from pond to pack.',
 'body': [
  ('Step 1 — Growing in the ponds', [
    'The <em>Euryale ferox</em> water lily grows in still, shallow ponds in Mithila. Its large, spiny leaves float on the water; after flowering, the seed pods ripen underwater and burst, and the seeds sink to the pond floor.']),
  ('Step 2 — Diving for the seeds', [
    'The seeds are collected by hand from the mud at the bottom of the pond. In Mithila this work is traditionally done by families of the Mallah community, who dive and sweep the pond floor and sieve the seeds out of the mud.']),
  ('Step 3 — Cleaning and sun-drying', [
    'The seeds are washed and dried in the sun for several days. Drying sets how well the seeds will pop later, so it cannot be rushed.']),
  ('Step 4 — Grading by size', [
    'Dried seeds are sorted through sieves into size grades. Bigger seeds give bigger, lighter makhana. The grade is counted in <em>suta</em>; we use only the largest grade, 6-suta.']),
  ('Step 5 — Roasting and popping', [
    'The graded seeds are roasted in hot iron pans, then struck by hand with a wooden mallet while still hot. The shell cracks and the kernel expands into the white makhana you know. This "pop" is the oldest sound of the makhana harvest, and it is still done by hand.']),
  ('Step 6 — Sorting, seasoning and packing', [
    'Popped makhana is sorted again to remove broken pieces. At स्वsnacks we then roast it in small batches with A2 ghee or cold-pressed oil, season it, and nitrogen-seal it the same week. Every order ships from that week\'s roast. Read <a href="/standards">our standards</a> for the full rules.']),
  ('Why is Mithila makhana special?', [
    'Mithila\'s ponds, climate and generations of hand-popping skill are why the region produces most of India\'s makhana, and why "Mithila Makhana" carries a GI tag. The name can only be used for makhana from this region.']),
 ],
 'sources': ['pib_gi', 'apeda', 'niftem'],
 'related': ['what-is-makhana', 'makhana-nutrition', 'makhana-vs-popcorn'],
},
]

# ───────────────────────── POLICY PAGES ─────────────────────────
POLICIES = [
{
 'slug': 'shipping-returns',
 'title': 'Shipping, Returns & Refunds',
 'h1': 'Shipping, returns & refunds',
 'desc': 'How स्वsnacks ships makhana across India, delivery times, free shipping over ₹999, the 30-day taste guarantee, damaged orders and refunds.',
 'body': [
  ('Where do you deliver?', ['We deliver across India to every PIN code our courier partners serve. You will see if your PIN code is serviceable at checkout.']),
  ('When will my order ship?', ['Every order ships from the current week\'s roast — we roast weekly and do not keep warehouse stock. Most orders are dispatched within 2 working days of the roast, and you get a tracking link by email when your parcel leaves.']),
  ('How long does delivery take?', ['Most deliveries arrive 2–5 working days after dispatch, depending on your city. Remote PIN codes can take longer.']),
  ('How much is shipping?', ['Shipping is free on orders of ₹999 or more. Below that, the delivery fee is shown at checkout before you pay. Standing Orders always ship free.']),
  ('What is the 30-day taste guarantee?', ['If you don\'t love your first order, tell us within 30 days of delivery and we refund it in full. No return shipping and no questionnaire — just email <a href="mailto:namaste@svasnacks.in">namaste@svasnacks.in</a> with your order number.']),
  ('What if my order arrives damaged?', ['If a tin, jar or pouch arrives dented, broken or open, email us a photo within 7 days of delivery and we will send a replacement or refund it — your choice.']),
  ('Can I return makhana for other reasons?', ['Because makhana is food, we can\'t take back opened packs for resale. Outside the taste guarantee and damaged items, please write to us and a person will help.']),
  ('How are refunds paid?', ['Refunds go back to the original payment method. Once approved, your bank or card provider usually shows the refund within 5–7 working days.']),
  ('Can I cancel an order?', ['You can cancel any order until it is dispatched — email us with your order number. Standing Orders can be paused, swapped or cancelled at any time, in two taps.']),
 ],
},
{
 'slug': 'privacy',
 'title': 'Privacy Policy',
 'h1': 'Privacy policy',
 'desc': 'What personal data स्वsnacks collects, why, how long we keep it and your rights under India\'s Digital Personal Data Protection Act, 2023.',
 'body': [
  ('The short version', ['We collect only what we need to deliver your makhana and reply to you. We don\'t sell your data, and this website has no advertising trackers. Your data is not a product. We sell snacks.']),
  ('What we collect', ['When you order: your name, delivery address, phone number and email. When you subscribe to our letter: your email. When you write to us: whatever you choose to tell us.']),
  ('What we don\'t collect', ['We never see or store your full card or UPI details — payments are handled by our payment partner. Your cart is saved only in your own browser (local storage) so it is still there when you come back; it is not sent to us until you check out.']),
  ('Why we use it', ['To process and deliver orders, send order and delivery updates, run Standing Orders, reply to your messages, and — only if you subscribed — send our monthly letter.']),
  ('Who we share it with', ['Only the partners needed to complete your order: our payment partner, our courier partners (name, address and phone for delivery) and our email provider. They may use it only for that purpose.']),
  ('How long we keep it', ['Order records are kept as long as Indian tax and accounting law requires. Newsletter emails are deleted when you unsubscribe.']),
  ('Your rights', ['Under the Digital Personal Data Protection Act, 2023 you can ask to see, correct or delete your personal data, and withdraw consent at any time. Write to <a href="mailto:namaste@svasnacks.in">namaste@svasnacks.in</a> and we will reply within one working day.']),
  ('Changes', ['If we change this policy we will update the date at the top of this page.']),
 ],
},
{
 'slug': 'terms',
 'title': 'Terms of Sale',
 'h1': 'Terms of sale',
 'desc': 'The terms for buying स्वsnacks makhana online: orders, prices, payment, delivery, Standing Orders, the taste guarantee and how to reach us.',
 'body': [
  ('About these terms', ['These terms apply when you buy from www.swasnacks.com. By placing an order you agree to them. They sit alongside our <a href="/shipping-returns">shipping & returns</a> and <a href="/privacy">privacy</a> pages.']),
  ('Prices', ['All prices are in Indian rupees and include GST. The price you pay is the one shown at checkout.']),
  ('Orders', ['Your order is confirmed when you receive our confirmation email. If we cannot fulfil an order (for example, a flavour is not in this week\'s roast) we will tell you and refund you in full.']),
  ('Payment', ['Payment is taken at checkout through our payment partner. We do not store your card or UPI details.']),
  ('Standing Orders', ['A Standing Order delivers the volumes you choose every 4 weeks at 15% off. You can pause, swap or cancel at any time before the next dispatch; there is no minimum term.']),
  ('Food information', ['Every product page lists all ingredients. Some flavours contain milk products (A2 ghee, cultured butter, cheese), so please check the ingredients if you have an allergy. Store in a cool, dry place and reseal after opening.']),
  ('Gift orders', ['For gift orders, prices are never printed inside the box unless you ask. You are responsible for the recipient\'s address being correct.']),
  ('Contact', ['Questions about an order: <a href="mailto:namaste@svasnacks.in">namaste@svasnacks.in</a>. A person replies within one working day.']),
 ],
},
]
