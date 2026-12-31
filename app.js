(() => {
  'use strict';

  const $ = s => document.querySelector(s);
  const $$ = s => [...document.querySelectorAll(s)];
  const D = document;
  const B = D.body;
  const RM = matchMedia('(prefers-reduced-motion:reduce)').matches;

  const fmtINR = n => '₹' + Math.round(n).toLocaleString('en-IN');

  /* ---------- Local Sprite Sheets ---------- */
  const SH = {
    ha: ['assets/vasana_hang_a.webp', 2800, 720],
    hb: ['assets/vasana_hang_b.webp', 2800, 720],
    hc: ['assets/vasana_hang_c.webp', 2800, 720],
    hd: ['assets/vasana_hang_d.webp', 2800, 720],
    he: ['assets/vasana_hang_e.webp', 2240, 720],
    bu: ['assets/vasana_bundles.webp', 1800, 440],
    bv: ['assets/vasana_bundles_v2.webp', 1800, 660],
    to: ['assets/to.webp', 2048, 1360],
  };

  /* ---------- Helper for hanger-trim clip box in 460px normalized coords ---------- */
  const clipFrac = (src, topFrac = 0.14) => {
    const [, x0, y0, x1, y1] = src;
    const h4 = ((y1 - y0) / (x1 - x0)) * 460;
    const ty = Math.round(h4 * topFrac);
    const by = Math.round(h4);
    return [[0, ty], [460, ty], [460, by], [0, by]];
  };

  /* ---------- 24 VASANA Collection Garments (INR Pricing) ---------- */
  // Note: indices 0..10 carry full transparent RGBA character looks in #looks.
  const G = [
    {
      n: 'Liquid Drip Tracksuit', cat: 'Sets', grp: 'Sets', featured: true,
      f: ['hc', 106, 104, 453, 565], b: ['hc', 106, 104, 453, 565], h: 274,
      c: clipFrac(['hc', 106, 104, 453, 565], 0.16),
      bu: ['bv', 65, 16, 295, 220],
      hanger: 'coat', p: 4299, who: 'HIM',
      look: 'assets/looks/look00.webp',
      lookAlt: 'Smiling Himalayan Asian male model with man bun in white and charcoal Liquid Drip Tracksuit',
      m: 'Heavy brushed cotton fleece, charcoal liquid drip<br>applique wave panels, twin zip pockets, matching pants',
      s: 'Featured drop set. Sculpted liquid-drip zip hoodie & wide sweatpants.',
      t: 'Our signature Drop 01 centerpiece pairing crisp optic-white<br>fleece with sculpted charcoal drip appliques across torso and cuffs.',
      k: '500gsm brushed loopback fleece', z: ['XS', 'S', 'M', 'L', 'XL'],
    },
    {
      n: 'Pine Piping Crew', cat: 'Tops', grp: 'Tops',
      f: ['ha', 12, 28, 548, 691], b: ['ha', 12, 28, 548, 691], h: 256,
      c: [[0, 102], [460, 102], [460, 569], [0, 569]],
      bu: ['bu', 32, 6, 327, 214],
      hanger: 'coat', p: 2199, who: 'HIM',
      look: 'assets/looks/look01.webp',
      lookAlt: 'Smiling Asian male model with man bun wearing Pine Piping Crew with dark charcoal trousers',
      m: 'Forest green layered jersey, curved white panels,<br>contrast raglan piping, double cuffs',
      s: 'Layered pine crewneck. Curved white panels & raglan piping.',
      t: 'A structured double-sleeve crew cut in deep<br>pine fleece with crisp architectural white piping.',
      k: '420gsm cotton jersey', z: ['XS', 'S', 'M', 'L', 'XL'],
    },
    {
      n: 'Glacier Wave Hoodie', cat: 'Hoodies', grp: 'Hoodies',
      f: ['ha', 572, 37, 1108, 682], b: ['ha', 572, 37, 1108, 682], h: 266,
      c: [[0, 64], [460, 64], [460, 554], [0, 554]],
      bu: ['bu', 388, 6, 691, 214],
      hanger: 'coat', p: 2949, who: 'HER',
      look: 'assets/looks/look02.webp',
      lookAlt: 'Smiling Asian female model in Glacier Wave Hoodie layered over charcoal tee with stone joggers',
      m: 'Sky-blue & cream heavyweight fleece, sculptural<br>cutout vents, wavy contrast hem & cuffs',
      s: 'Oversized wave-panel hoodie with sculptural cutout vents.',
      t: 'Boxy drop-shoulder fleece built with organic<br>cream wave appliques and raw-bound cutout openings.',
      k: '480gsm brushed fleece', z: ['XS', 'S', 'M', 'L', 'XL'],
    },
    {
      n: 'Sigil Box Hoodie', cat: 'Hoodies', grp: 'Hoodies',
      f: ['ha', 1133, 12, 1667, 708], b: ['ha', 1133, 12, 1667, 708], h: 270,
      c: [[0, 64], [460, 64], [460, 600], [0, 600]],
      bu: ['bu', 760, 6, 1039, 214],
      hanger: 'coat', p: 2699, who: 'HIM',
      look: 'assets/looks/look03.webp',
      lookAlt: 'Smiling Asian male model with man bun wearing Sigil Box Hoodie with faded black sweatpants',
      m: 'Washed charcoal boxy fleece, curved chest yoke,<br>embossed sleeve studs, silver sigil print',
      s: 'Washed charcoal hoodie. Curved yoke & embossed sleeve studs.',
      t: 'Garment-dyed heavyweight fleece cut short and<br>wide with raised sleeve dots and central cross-sigil.',
      k: '500gsm enzyme-washed cotton', z: ['XS', 'S', 'M', 'L', 'XL'],
    },
    {
      n: 'Crimson Web Polo', cat: 'Tops', grp: 'Tops',
      f: ['ha', 1692, 19, 2228, 701], b: ['ha', 1692, 19, 2228, 701], h: 262,
      c: [[0, 74], [460, 74], [460, 587], [0, 587]],
      bu: ['bu', 1117, 6, 1402, 214],
      hanger: 'coat', p: 1999, who: 'HER',
      look: 'assets/looks/look04.webp',
      lookAlt: 'Asian female model in Crimson Web Polo with dark navy trousers',
      m: 'Burgundy knit rugby polo, white knit collar,<br>silver star & spider web graphic, navy cuffs',
      s: 'Burgundy knit polo. White collar & graphic web panels.',
      t: 'A cropped rugby silhouette balancing deep oxblood<br>knit with contrast metallic bursts and navy gussets.',
      k: '100% heavy knit cotton', z: ['XS', 'S', 'M', 'L', 'XL'],
    },
    {
      n: 'Oxblood Wave Bomber', cat: 'Jackets', grp: 'Jackets',
      f: ['ha', 2263, 12, 2777, 708], b: ['ha', 2263, 12, 2777, 708], h: 274,
      c: [[0, 108], [460, 108], [460, 623], [0, 623]],
      bu: ['bu', 1485, 6, 1754, 214],
      hanger: 'coat', p: 3899, who: 'HIM',
      look: 'assets/looks/look05.webp',
      lookAlt: 'Asian male model in Oxblood Wave Bomber with cream wide-leg trousers',
      m: 'Deep oxblood bonded twill, sculpted cream sleeve<br>panels, white seam piping, full metal zip',
      s: 'Oxblood zip bomber. Sculpted cream sleeves & crisp piping.',
      t: 'Structured zip bomber pairing matte maroon<br>outerwear with sweeping ivory side-to-sleeve panels.',
      k: 'Bonded cotton & scuba knit', z: ['XS', 'S', 'M', 'L', 'XL'],
    },
    {
      n: 'Slate Funnel Track', cat: 'Jackets', grp: 'Jackets',
      f: ['hb', 12, 25, 548, 694], b: ['hb', 12, 25, 548, 694], h: 268,
      c: [[0, 99], [460, 99], [460, 614], [0, 614]],
      bu: ['bu', 34, 226, 326, 434],
      hanger: 'coat', p: 3299, who: 'HER',
      look: 'assets/looks/look06.webp',
      lookAlt: 'Asian female model in Slate Funnel Track jacket and matching track pants',
      m: 'Slate grey high-funnel neck, ice-grey chest<br>band, curved piping seams, welt pockets',
      s: 'High-neck slate track jacket with pale ice-grey panelling.',
      t: 'Architectural funnel-collar track shell with<br>continuous sleeve piping and cropped rib waist.',
      k: 'Brushed technical interlock', z: ['XS', 'S', 'M', 'L', 'XL'],
    },
    {
      n: 'Racing Leather Blouson', cat: 'Jackets', grp: 'Jackets',
      f: ['hb', 589, 12, 1090, 708], b: ['hb', 589, 12, 1090, 708], h: 274,
      c: [[0, 94], [460, 94], [460, 642], [0, 642]],
      bu: ['bu', 408, 226, 671, 434],
      hanger: 'coat', p: 4999, who: 'HIM',
      look: 'assets/looks/look07.webp',
      lookAlt: 'Asian male model in dark green Racing Leather Blouson with yellow ribbed trim',
      m: 'Dark pine matte faux-leather, point collar,<br>yellow striped rib trim, brushed zip closure',
      s: 'Dark green faux-leather blouson with yellow varsity rib.',
      t: 'Minimalist boxy blouson cut from supple matte<br>racing-green leatherette with contrast knit trim.',
      k: 'Matte vegan leather, satin lining', z: ['XS', 'S', 'M', 'L', 'XL'],
    },
    {
      n: 'Carbon Piped Tracksuit', cat: 'Sets', grp: 'Sets',
      f: ['hb', 1132, 47, 1668, 673], b: ['hb', 1132, 47, 1668, 673], h: 264,
      c: [[0, 58], [460, 58], [460, 542], [0, 542]],
      bu: ['bu', 744, 226, 1056, 434],
      hanger: 'coat', p: 4499, who: 'HIM',
      look: 'assets/looks/look08.webp',
      lookAlt: 'Asian male model wearing full Carbon Piped Tracksuit jacket and wide-leg pants',
      m: 'Charcoal ripstop shell, reflective ice-white<br>contour piping, matching wide-leg track set',
      s: 'Full charcoal contour-piped funnel jacket & track set.',
      t: 'Matching two-piece studio shell framed in sharp<br>reflective contour piping from collar to hem.',
      k: 'Water-repellent nylon shell', z: ['XS', 'S', 'M', 'L', 'XL'],
    },
    {
      n: 'Sand Cropped Zip Set', cat: 'Sets', grp: 'Sets',
      f: ['hb', 1756, 12, 2164, 708], b: ['hb', 1756, 12, 2164, 708], h: 270,
      c: [[0, 82], [460, 82], [460, 791], [0, 791]],
      bu: ['bu', 1161, 226, 1359, 434],
      hanger: 'coat', p: 3999, who: 'HER',
      look: 'assets/looks/look09.webp',
      lookAlt: 'Smiling Asian female model in Sand Cropped Zip Set with charcoal hood and sweatpants',
      m: 'Sand cropped zip bomber, contrast charcoal<br>hood liner, curved pocket trim, wide sweatpants',
      s: 'Sand cropped hooded jacket paired with charcoal lounge set.',
      t: 'Layered cropped outerwear contrasting warm<br>sand fleece with a deep charcoal hood and trim.',
      k: '440gsm loop-back cotton', z: ['XS', 'S', 'M', 'L', 'XL'],
    },
    {
      n: 'Cloud Blue Tracksuit', cat: 'Sets', grp: 'Sets',
      f: ['hb', 2252, 79, 2788, 640], b: ['hb', 2252, 79, 2788, 640], h: 256,
      c: [[0, 80], [460, 80], [460, 485], [0, 485]],
      bu: ['bu', 1450, 228, 1790, 432],
      hanger: 'coat', p: 4299, who: 'HER',
      look: 'assets/looks/look10.webp',
      lookAlt: 'Asian female model wearing Cream and Sky-Blue paneled Cloud Blue Tracksuit',
      m: 'Off-white cream & pastel sky-blue panels,<br>high zip collar, matching side-paneled pants',
      s: 'Cream & sky-blue paneled funnel jacket & wide track set.',
      t: 'Full two-piece studio tracksuit cut with clean<br>pastel blue geometric seams and deep welt pockets.',
      k: 'Heavy double-knit jersey', z: ['XS', 'S', 'M', 'L', 'XL'],
    },
    /* --- 13 New Transparent Product Additions (p01–p13) --- */
    {
      n: 'Contour Wave Tracksuit', cat: 'Sets', grp: 'Sets',
      f: ['hc', 643, 103, 1036, 552], b: ['hc', 643, 103, 1036, 552], h: 266,
      c: clipFrac(['hc', 643, 103, 1036, 552], 0.16),
      bu: ['bv', 403, 16, 676, 220],
      hanger: 'coat', p: 4199,
      m: 'Heather grey & charcoal curved dart seams,<br>drop-shoulder zip hoodie, boxy rib hem',
      s: 'Sculpted grey swirl zip hoodie & matching tracksuit set.',
      t: 'Voluminous double-layer fleece patterned with sweeping<br>charcoal contour arches across body and sleeves.',
      k: '480gsm heavy heather fleece', z: ['XS', 'S', 'M', 'L', 'XL'],
    },
    {
      n: 'Dusk Panel Tracksuit', cat: 'Sets', grp: 'Sets',
      f: ['hc', 1248, 115, 1552, 533], b: ['hc', 1248, 115, 1552, 533], h: 264,
      c: clipFrac(['hc', 1248, 115, 1552, 533], 0.16),
      bu: ['bv', 786, 16, 1013, 220],
      hanger: 'coat', p: 4299,
      m: 'Matte espresso black & dusty plum side panels,<br>structured hood collar, full metal zip',
      s: 'Charcoal & muted plum paneled zip hoodie & pants.',
      t: 'Minimalist contour-cut tracksuit balancing matte charcoal<br>body panels with muted plum side gussets and hood.',
      k: '460gsm compact cotton fleece', z: ['XS', 'S', 'M', 'L', 'XL'],
    },
    {
      n: 'Arctic Stride Tracksuit', cat: 'Sets', grp: 'Sets',
      f: ['hc', 1844, 112, 2079, 542], b: ['hc', 1844, 112, 2079, 542], h: 264,
      c: clipFrac(['hc', 1844, 112, 2079, 542], 0.17),
      bu: ['bv', 1185, 16, 1343, 220],
      hanger: 'coat', p: 4399,
      m: 'Glacier ice-blue & deep carbon sharp slashes,<br>structured scuba hood, ribbed storm cuffs',
      s: 'Ice-blue & charcoal angular colorblock zip set.',
      t: 'Dynamic colorblocked outerwear engineered with razor<br>diagonal panels in ice blue and carbon fleece.',
      k: '450gsm bonded scuba jersey', z: ['XS', 'S', 'M', 'L', 'XL'],
    },
    {
      n: 'Cloud Drip Tracksuit', cat: 'Sets', grp: 'Sets',
      f: ['hc', 2365, 106, 2674, 502], b: ['hc', 2365, 106, 2674, 502], h: 254,
      c: clipFrac(['hc', 2365, 106, 2674, 502], 0.16),
      bu: ['bv', 1504, 39, 1736, 220],
      hanger: 'coat', p: 4199,
      m: 'Pearl white & fog-grey raw drip appliques,<br>bound cutout vents, boxy crewneck silhouette',
      s: 'Pearl & mist-grey drip applique crewneck set.',
      t: 'Soft tonal crewneck & matching jogger set accented with<br>raised white liquid-wave overlays and subtle eyelets.',
      k: '470gsm brushed cotton terry', z: ['XS', 'S', 'M', 'L', 'XL'],
    },
    {
      n: 'Tactical Harness Shell', cat: 'Jackets', grp: 'Jackets',
      f: ['hd', 26, 115, 534, 564], b: ['hd', 26, 115, 534, 564], h: 268,
      c: clipFrac(['hd', 26, 115, 534, 564], 0.14),
      bu: ['bv', 45, 244, 318, 440],
      hanger: 'coat', p: 4499,
      m: 'Sand technical ripstop, matte black shoulder yoke,<br>utility chest bellows, signal-orange sleeve strap',
      s: 'Technical cropped shell with chest cargo pockets & strap.',
      t: 'Modular storm-hood shell combining sand weatherproof<br>twill, sculpted shoulder armor panels, and orange cuff tab.',
      k: '3L weatherproof nylon twill', z: ['XS', 'S', 'M', 'L', 'XL'],
    },
    {
      n: 'Moto-01 Utility Jacket', cat: 'Jackets', grp: 'Jackets',
      f: ['hd', 673, 65, 1006, 697], b: ['hd', 673, 65, 1006, 697], h: 274,
      c: clipFrac(['hd', 673, 65, 1006, 697], 0.14),
      bu: ['bv', 464, 236, 615, 440],
      hanger: 'coat', p: 4699,
      m: 'Silver-white technical shell, charcoal reinforcements,<br>acid-orange watertight zip, articulated sleeves',
      s: 'Cropped cyber-moto jacket with orange zip & B graphic.',
      t: 'Engineered short-cut moto shell tailored with mesh elbow<br>gussets, reflective grey paneling, and high storm hood.',
      k: 'Ripstop shell & perforated mesh', z: ['XS', 'S', 'M', 'L', 'XL'],
    },
    {
      n: 'Moto-01 Utility Trousers', cat: 'Bottoms', grp: 'Bottoms',
      f: ['hd', 1265, 28, 1535, 698], b: ['hd', 1265, 28, 1535, 698], h: 278,
      c: clipFrac(['hd', 1265, 28, 1535, 698], 0.17),
      bu: ['bv', 841, 236, 958, 440],
      hanger: 'pant', p: 2699,
      m: 'Stone olive twill, black articulated knee armor,<br>utility cargo zips, ankle stirrup hardware',
      s: 'Matching articulated technical cargo trousers.',
      t: 'Sculpted multi-panel moto trousers hung on our wooden<br>clip hanger, built with knee pleats and contrast seams.',
      k: 'Heavy stretch cotton-nylon', z: ['XS', 'S', 'M', 'L', 'XL'],
    },
    {
      n: 'Forest Cult Raglan Crew', cat: 'Tops', grp: 'Tops',
      f: ['hd', 1703, 24, 2217, 673], b: ['hd', 1703, 24, 2217, 673], h: 266,
      c: clipFrac(['hd', 1703, 24, 2217, 673], 0.15),
      bu: ['bv', 1137, 236, 1382, 440],
      hanger: 'coat', p: 1949,
      m: 'Pine forest & heather grey arched panels,<br>tonal chest applique wordmark, cropped raglan cut',
      s: 'Forest & grey curved raglan crew with tonal chest mark.',
      t: 'Heavyweight cropped sweatshirt paneled in deep pine and<br>ash jersey with embroidered triple-star chest detail.',
      k: '410gsm brushed cotton terry', z: ['XS', 'S', 'M', 'L', 'XL'],
    },
    {
      n: 'Mauve Cult Raglan Crew', cat: 'Tops', grp: 'Tops',
      f: ['hd', 2263, 24, 2777, 675], b: ['hd', 2263, 24, 2777, 675], h: 266,
      c: clipFrac(['hd', 2263, 24, 2777, 675], 0.15),
      bu: ['bv', 1498, 236, 1742, 440],
      hanger: 'coat', p: 1949,
      m: 'Dusty mauve & ash grey sculpted seams,<br>tonal chest applique wordmark, flared bell cuffs',
      s: 'Dusty mauve & grey curved raglan crew sweatshirt.',
      t: 'Companion colorway to our Forest raglan built in soft<br>muted rose fleece with clean arched athletic paneling.',
      k: '410gsm brushed cotton terry', z: ['XS', 'S', 'M', 'L', 'XL'],
    },
    {
      n: 'Vector Flame Long Sleeve', cat: 'Tees', grp: 'Tees',
      f: ['he', 22, 24, 537, 676], b: ['he', 22, 24, 537, 676], h: 262,
      c: clipFrac(['he', 22, 24, 537, 676], 0.15),
      bu: ['bv', 58, 456, 301, 660],
      hanger: 'coat', p: 1599,
      m: 'Optic white & silver-grey mesh jersey,<br>sharp black flame gussets, athletic mock-raglan fit',
      s: 'White & black flame-paneled athletic long-sleeve tee.',
      t: 'Breathable moto-inspired long-sleeve jersey sliced with<br>high-contrast flame darts and star chest embroidery.',
      k: '260gsm heavyweight jersey', z: ['XS', 'S', 'M', 'L', 'XL'],
    },
    {
      n: 'Private Racing Jersey', cat: 'Tees', grp: 'Tees',
      f: ['he', 582, 56, 1098, 558], b: ['he', 582, 56, 1098, 558], h: 256,
      c: clipFrac(['he', 582, 56, 1098, 558], 0.16),
      bu: ['bv', 380, 468, 700, 660],
      hanger: 'coat', p: 1749,
      m: 'Washed obsidian mesh knit, tribal matte appliques,<br>metallic racing wordmark, wide cropped sleeves',
      s: 'Charcoal tribal racing jersey long-sleeve tee.',
      t: 'Boxy motocross-cut long sleeve combining tonal washed<br>black tribal overlays with clean V-neck rib construction.',
      k: '290gsm breathable poly-cotton', z: ['XS', 'S', 'M', 'L', 'XL'],
    },
    {
      n: 'Cream Racing Bomber', cat: 'Jackets', grp: 'Jackets',
      f: ['he', 1144, 39, 1656, 608], b: ['he', 1144, 39, 1656, 608], h: 268,
      c: clipFrac(['he', 1144, 39, 1656, 608], 0.14),
      bu: ['bv', 755, 456, 1044, 660],
      hanger: 'coat', p: 3999,
      m: 'Bone-cream & jet-black paneled faux-leather,<br>point collar, bold sleeve emblems, full zip',
      s: 'Bone-cream & black motorsport zip jacket.',
      t: 'High-contrast trackside bomber built in matte ivory<br>and onyx panels with contoured piping down both sleeves.',
      k: 'Matte synthetic shell, satin lining', z: ['XS', 'S', 'M', 'L', 'XL'],
    },
    {
      n: 'Crimson Valley Half-Zip', cat: 'Jackets', grp: 'Jackets',
      f: ['he', 1704, 59, 2216, 546], b: ['he', 1704, 59, 2216, 546], h: 258,
      c: clipFrac(['he', 1704, 59, 2216, 546], 0.16),
      bu: ['bv', 1100, 474, 1420, 660],
      hanger: 'coat', p: 3599,
      m: 'Madder crimson nylon shell, crisp white seam piping,<br>bungee cinch hem, stand collar half-zip',
      s: 'Crimson red piped half-zip windbreaker jacket.',
      t: 'Vibrant crimson coastal windbreaker sculpted with white<br>contour seams, arched sleeve graphics, and toggle hem.',
      k: 'Crinkle nylon wind shell', z: ['XS', 'S', 'M', 'L', 'XL'],
    },
  ];

  const RAIL = [1, 2, 3, 4, 5, 18, 20, 21]; // 8 garments displayed on The Rail
  const railPos = gIdx => RAIL.indexOf(gIdx);
  const slotByG = gIdx => slots[railPos(gIdx)];
  const LOOKS = G.map((g, i) => (g.look ? i : -1)).filter(i => i >= 0); // 11 pure VASANA character looks

  /* ---------- Editorial Offers Side-Scroller Data (INR Bundles & Markdowns) ---------- */
  const OFFERS = [
    {
      id: 'off-crimson',
      tag: 'OFFER 01 · JACKET DROP',
      badge: '25% OFF',
      theme: 'theme-crimson',
      title: 'Crimson Valley Half-Zip',
      sub: 'Coastal wind shell with crisp contour piping. Flat ₹900 markdown.',
      imgs: ['assets/offers/off_crimson.webp'],
      tilt: -9,
      itemIds: [23],
      mrp: 3599,
      price: 2699,
      micro: 'VASANA STUDIO · SIKKIM INDIA · DROP 01',
    },
    {
      id: 'off-private',
      tag: 'OFFER 02 · TEE EDITION',
      badge: '20% OFF',
      theme: 'theme-obsidian',
      title: 'Private Racing Jersey',
      sub: 'Washed obsidian long-sleeve racing tee. Limited Northeast drop.',
      imgs: ['assets/offers/off_private.webp'],
      tilt: 8,
      itemIds: [21],
      mrp: 1749,
      price: 1399,
      micro: 'HEAVYWEIGHT KNIT · LIMITED UNITS',
    },
    {
      id: 'off-raglan-duo',
      tag: 'OFFER 03 · 2-PACK BUNDLE',
      badge: 'SAVE ₹899',
      theme: 'theme-pine',
      title: 'Cult Raglan Crew Duo',
      sub: 'Pair Forest & Mauve raglan crews together and save 23%.',
      imgs: ['assets/offers/off_cult_green.webp', 'assets/offers/off_cult_mauve.webp'],
      duo: true,
      tilt: -4,
      itemIds: [18, 19],
      mrp: 3898,
      price: 2999,
      micro: 'BUNDLE OFFER · 2 × 410GSM SWEATSHIRTS',
    },
    {
      id: 'off-vector',
      tag: 'OFFER 04 · LONG SLEEVE TEE',
      badge: '₹400 OFF',
      theme: 'theme-steel',
      title: 'Vector Flame Long Sleeve',
      sub: 'High-contrast optic white & black flame tee at intro pricing.',
      imgs: ['assets/offers/off_vector.webp'],
      tilt: -7,
      itemIds: [20],
      mrp: 1599,
      price: 1199,
      micro: 'INTRO PRICING · SHIPS PAN-INDIA',
    },
    {
      id: 'off-glacier',
      tag: 'OFFER 05 · HOODIE SPECIAL',
      badge: '22% OFF',
      theme: 'theme-slate',
      title: 'Glacier Wave Hoodie',
      sub: '480gsm sky-blue wave fleece with sculptural cutout vents.',
      imgs: ['assets/offers/off_glacier.webp'],
      tilt: 6,
      itemIds: [2],
      mrp: 2949,
      price: 2299,
      micro: 'BESTSELLER HOODIE · DROP 01',
    },
    {
      id: 'off-drip',
      tag: 'OFFER 06 · FEATURED SET',
      badge: '₹1,000 OFF',
      theme: 'theme-mauve',
      title: 'Liquid Drip Tracksuit',
      sub: 'Full signature hoodie & jogger set featured on Look 01.',
      imgs: ['assets/offers/off_drip.webp'],
      tilt: -8,
      itemIds: [0],
      mrp: 5299,
      price: 4299,
      micro: 'FEATURED DROP · TWO-PIECE SET',
    },
    {
      id: 'off-crew-hoodie',
      tag: 'OFFER 07 · STUDIO COMBO',
      badge: '28% OFF',
      theme: 'theme-oxblood',
      title: 'Pine Crew + Sigil Hoodie',
      sub: 'Two heavyweight icons bundled at one sharp studio price.',
      imgs: ['assets/offers/off_pine.webp', 'assets/offers/off_sigil.webp'],
      duo: true,
      tilt: 5,
      itemIds: [1, 3],
      mrp: 4898,
      price: 3499,
      micro: 'VASANA ARCHIVE COMBO · FREE TOTE PACK',
    },
  ];

  const HANG_COAT = ['to', 1092, 128, 1973, 659];
  const HANG_PANT = ['to', 1125, 820, 1942, 1239];
  const TB = [72, 16, 976, 1324];
  const RIM = 0.392;
  const HOLE = (() => {
    const P = a => a.map(([x, y]) => `${x / 9.04}% ${y / 13.08}%`).join();
    const o = '0% 0%';
    return `polygon(evenodd,${o},100% 0%,100% 100%,0% 100%,${o},${P([[0,425],[196,425],[191,514],[120,508],[60,497],[22,480],[0,462],[0,425]])},${o},${P([[276,510],[280,330],[288,230],[305,140],[345,75],[400,38],[452,28],[505,38],[560,75],[600,140],[622,230],[630,330],[638,510],[452,514],[276,510]])},${o},${P([[720,514],[716,425],[904,425],[904,462],[885,480],[840,497],[780,508],[720,514]])},${o})`;
  })();

  /* ---------- Math, Bezier & Global Ticker ---------- */
  const lerp = (a, b, t) => a + (b - a) * t;
  const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);
  const seg = (t, a, b) => clamp((t - a) / (b - a), 0, 1);

  const bez = (x1, y1, x2, y2) => x => {
    if (x <= 0) return 0;
    if (x >= 1) return 1;
    let a = 0, b = 1, t = x;
    for (let i = 0; i < 24; i++) {
      const v = 3 * (1 - t) * (1 - t) * t * x1 + 3 * (1 - t) * t * t * x2 + t * t * t;
      if (Math.abs(v - x) < 1e-5) break;
      if (v < x) a = t;
      else b = t;
      t = (a + b) / 2;
    }
    return 3 * (1 - t) * (1 - t) * t * y1 + 3 * (1 - t) * t * t * y2 + t * t * t;
  };

  const eMove = bez(0.36, 0, 0.1, 1);
  const eOut = bez(0.2, 0.6, 0.2, 1);
  const eIn = bez(0.5, 0, 0.9, 0.6);
  const eIO = bez(0.45, 0, 0.3, 1);
  const eRise = bez(0.32, 0.06, 0.3, 1.09);
  const eDrop = bez(0.34, 0.08, 0.22, 1);

  let timeScale = 1;
  let swayClock = 0;
  const springK = 62;
  const dampC = 6.2;

  const TW = new Set();
  const PH = new Set();
  let raf = 0;
  let last = 0;

  function tick(now) {
    raf = 0;
    const rawDt = Math.min(0.034, (now - last) / 1000 || 0.016);
    last = now;
    const dt = rawDt * timeScale;
    swayClock += dt;

    for (const w of [...TW]) {
      w.t += dt;
      const k = clamp((w.t - w.d) / w.s, 0, 1);
      if (w.t >= w.d) w.f(k);
      if (k >= 1) {
        TW.delete(w);
        w.e && w.e();
      }
    }
    let live = false;
    for (const p of PH) live = p(dt, rawDt) || live;
    if (TW.size || live || !RM) wake();
  }

  function wake() {
    if (!raf) {
      raf = requestAnimationFrame(tick);
      if (performance.now() - last > 100) last = performance.now();
    }
  }

  function tw(s, f, o = {}) {
    const w = {
      t: 0,
      d: RM ? 0 : (o.d || 0),
      s: RM ? 0.001 : Math.max(s, 0.001),
      f,
      e: o.e,
    };
    TW.add(w);
    wake();
    return w;
  }
  const kill = w => { w && TW.delete(w); };
  const announce = msg => { const el = $('#srAnnounce'); if (el) el.textContent = msg; };

  /* ---------- Sprite-Sheet Cutting Pipeline ---------- */
  const BM = new Map();
  const WAIT = new Map();
  const DPR = Math.min(devicePixelRatio || 1, 2);
  let U, C, W, H, firstCut;

  function paint(e, key) {
    const b = BM.get(key);
    if (!b) {
      WAIT.has(key) ? WAIT.get(key).push(e) : WAIT.set(key, [e]);
      return;
    }
    const c = e.getContext('2d');
    if (!c) return;
    c.imageSmoothingQuality = 'high';
    c.clearRect(0, 0, e.width, e.height);
    const p = (e.pad || 0) * DPR;
    if (p) {
      c.shadowColor = 'rgba(40,28,24,.22)';
      c.shadowBlur = 11 * U * DPR;
      c.shadowOffsetX = 3 * U * DPR;
      c.shadowOffsetY = 7 * U * DPR;
    }
    c.drawImage(b, p, p, e.width - 2 * p, e.height - 2 * p);
  }

  function sprite(src, h, pad = 0) {
    const [, x0, y0, x1, y1] = src;
    const w = (h / (y1 - y0)) * (x1 - x0);
    const e = D.createElement('canvas');
    e.className = 'sp';
    e.width = Math.max(1, Math.round((w + 2 * pad) * DPR));
    e.height = Math.max(1, Math.round((h + 2 * pad) * DPR));
    e.style.cssText = `width:${w + 2 * pad}px;height:${h + 2 * pad}px;margin:${-pad}px`;
    e.w = w;
    e.h = h;
    e.pad = pad;
    e.key = src.join();
    paint(e, e.key);
    return e;
  }

  async function cutSheetWorker(m, send) {
    const b = await createImageBitmap(await (m.file || fetch(m.url).then(r => r.blob())));
    const q = b.width / m.w;
    for (const [key, x0, y0, x1, y1, h] of m.cuts) {
      const sw = (x1 - x0) * q;
      const sh = (y1 - y0) * q;
      const th = Math.max(1, Math.round(Math.min(sh, h)));
      const twPx = Math.max(1, Math.round((sw * th) / sh));
      const c = new OffscreenCanvas(twPx, th);
      const g = c.getContext('2d', {willReadFrequently: true});
      g.imageSmoothingQuality = 'high';
      g.drawImage(b, x0 * q, y0 * q, sw, sh, 0, 0, twPx, th);
      send(key, c.transferToImageBitmap());
    }
    b.close();
  }

  async function cutSheetFallback(m, send) {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    await new Promise((res, rej) => {
      img.onload = res;
      img.onerror = rej;
      img.src = m.url;
    });
    const q = img.naturalWidth / m.w;
    for (const [key, x0, y0, x1, y1, h] of m.cuts) {
      const sw = (x1 - x0) * q;
      const sh = (y1 - y0) * q;
      const th = Math.max(1, Math.round(Math.min(sh, h)));
      const twPx = Math.max(1, Math.round((sw * th) / sh));
      const c = D.createElement('canvas');
      c.width = twPx;
      c.height = th;
      const g = c.getContext('2d');
      g.imageSmoothingQuality = 'high';
      g.drawImage(img, x0 * q, y0 * q, sw, sh, 0, 0, twPx, th);
      send(key, c);
    }
  }

  let wk = null;
  if (typeof OffscreenCanvas !== 'undefined' && typeof Worker !== 'undefined') {
    try {
      const blob = new Blob(
        [`${cutSheetWorker};let p=Promise.resolve();onmessage=e=>{const m=e.data;m.file=fetch(m.url).then(r=>r.blob());m.file.catch(()=>{});p=p.then(()=>cutSheetWorker(m,(k,b)=>postMessage([m.id,k,b],[b]))).then(()=>postMessage([m.id]),r=>postMessage([m.id,null,String(r)]))}`],
        {type: 'text/javascript'}
      );
      wk = new Worker(URL.createObjectURL(blob));
    } catch (e) {
      wk = null;
    }
  }

  const JOB = new Map();
  let jid = 0;

  const got = (key, b) => {
    const o = BM.get(key);
    BM.set(key, b);
    if (o) {
      D.querySelectorAll('.sp').forEach(e => {
        if (e.key === key && e.height > o.height * 1.1) paint(e, key);
      });
    }
    const w = WAIT.get(key);
    if (w) {
      WAIT.delete(key);
      w.forEach(e => paint(e, key));
    }
  };

  if (wk) {
    wk.onmessage = ({data: [id, k, b]}) => {
      if (k) got(k, b);
      else {
        JOB.get(id)?.r();
        JOB.delete(id);
      }
    };
    wk.onerror = () => {
      wk = null;
      for (const {m, r} of JOB.values()) cutSheetFallback(m, got).catch(() => {}).then(r);
      JOB.clear();
    };
  }

  const cut = (k, list) => {
    const cuts = list
      .filter(([s, h]) => {
        const o = BM.get(s.join());
        return !o || (o.want || 0) < h * DPR * 0.8;
      })
      .map(([s, h]) => [s.join(), ...s.slice(1), h * DPR]);
    if (!cuts.length) return Promise.resolve();
    const m = {id: ++jid, url: new URL(SH[k][0], D.baseURI).href, w: SH[k][1], cuts};
    const p = wk
      ? new Promise(r => { JOB.set(m.id, {m, r}); wk.postMessage(m); })
      : cutSheetFallback(m, got).catch(() => {});
    return p.then(() =>
      cuts.forEach(c => {
        const b = BM.get(c[0]);
        if (b) b.want = c[5];
      })
    );
  };

  function warm() {
    const T = 352 * U;
    const sheetKeys = ['ha', 'hb', 'hc', 'hd', 'he'];
    const first = Promise.all(
      sheetKeys.map(k =>
        cut(
          k,
          G.map((g, i) => [g, Math.max(g.h * (C ? U * 0.78 : U), HB(i).h, 420)])
            .filter(([g]) => g.f[0] === k)
            .map(([g, h]) => [g.f, h])
        )
      )
    );
    first.then(() =>
      Promise.all([
        cut('to', [[['to', ...TB], T], [HANG_COAT, T * 0.6], [HANG_PANT, T * 0.6]]),
        cut('bu', G.filter(g => g.bu[0] === 'bu').map(g => [g.bu, T * 0.55])),
        cut('bv', G.filter(g => g.bu[0] === 'bv').map(g => [g.bu, T * 0.55])),
      ]).then(() => {
        B.classList.add('warm');
        refreshDrawerThumbs();
      })
    );
    return first;
  }

  /* ---------- Hanger Removal & Pendulum Helpers ---------- */
  function noHanger(g) {
    const [, x0, y0, x1, y1] = g.f;
    const H4 = ((y1 - y0) / (x1 - x0)) * 460;
    const P = p => `${p[0] / 4.6}% ${(p[1] / H4) * 100}%`;
    return `polygon(${g.c.map(P).join()})`;
  }

  function slot(i, h) {
    const g = G[i];
    const e = D.createElement('button');
    const sp = Math.round(20 * U);
    const f = sprite(g.f, h, sp);
    const s = D.createElement('div');
    const hg = sprite(g.hanger === 'pant' ? HANG_PANT : HANG_COAT, h * (g.hanger === 'pant' ? 0.22 : 0.3));
    e.className = 'slot';
    e.type = 'button';
    e.setAttribute('aria-label', g.n);
    s.className = 'gs';
    hg.classList.add('hg');
    hg.style.left = (f.w - hg.w) / 2 + 'px';
    s.append(f);
    e.append(hg, s);
    e.style.width = f.w + 'px';
    e.style.height = h + 'px';
    Object.assign(e, {i, w: f.w, h, fr: f, gs: s, a: 0, v: 0, x: 0, y: 0, zs: 1, zy: 0, zoomed: false, phase: i * 0.72});
    return e;
  }

  const put = e => {
    const t = `translate(${e.x}px,${e.y}px) rotate(${e.a}deg)`;
    if (t !== e._t) e.style.transform = e._t = t;
  };

  function swing(e, push, dt, swayTarget = 0) {
    e.v += (-springK * (e.a - swayTarget) - dampC * e.v + push) * dt;
    e.a = clamp(e.a + e.v * dt, -16, 16);
    return Math.abs(e.a - swayTarget) > 0.02 || Math.abs(e.v) > 0.08;
  }

  /* ---------- Interactive Tote Bag State & Drawer (INR) ---------- */
  const nEl = $('#n');
  const pick = G.map(() => 2); // default size M

  const cart = [
    {type: 'garment', id: 1, size: 'M', qty: 1},
    {type: 'garment', id: 3, size: 'L', qty: 1},
  ];
  const totalCount = () => cart.reduce((acc, it) => acc + it.qty, 0);

  function addToCart(garmentIdx, sizeIdx) {
    const size = G[garmentIdx].z[sizeIdx != null ? sizeIdx : pick[garmentIdx]] ?? 'M';
    const existing = cart.find(x => x.type === 'garment' && x.id === garmentIdx && x.size === size);
    if (existing) existing.qty += 1;
    else cart.push({type: 'garment', id: garmentIdx, size, qty: 1});
    syncCartUI();
    announce(`Added ${G[garmentIdx].n}, size ${size} to tote.`);
  }

  function addOfferToCart(offerId) {
    const off = OFFERS.find(o => o.id === offerId);
    if (!off) return;
    const existing = cart.find(x => x.type === 'offer' && x.offerId === offerId);
    if (existing) existing.qty += 1;
    else cart.push({type: 'offer', offerId, size: 'M', qty: 1});
    syncCartUI();
    announce(`Added offer ${off.title} (${fmtINR(off.price)}) to tote.`);
  }

  function syncCartUI() {
    const cnt = totalCount();
    nEl.textContent = cnt;
    const list = $('#drawerList');
    const empty = $('#drawerEmpty');
    const foot = $('#drawerFoot');
    $('#checkoutMsg').hidden = true;

    if (!cart.length) {
      list.innerHTML = '';
      empty.hidden = false;
      foot.style.display = 'none';
      return;
    }
    empty.hidden = true;
    foot.style.display = 'flex';
    list.innerHTML = '';

    let regularSub = 0;
    let regularCnt = 0;
    let offerSub = 0;
    let offerSavings = 0;

    cart.forEach((item, idx) => {
      const row = D.createElement('div');
      row.className = 'd-item';
      const thumb = D.createElement('div');
      thumb.className = 'd-thumb';
      const info = D.createElement('div');
      info.className = 'd-info';

      if (item.type === 'offer') {
        const off = OFFERS.find(o => o.id === item.offerId);
        if (!off) return;
        offerSub += off.price * item.qty;
        offerSavings += (off.mrp - off.price) * item.qty;

        const img = D.createElement('img');
        img.src = off.imgs[0];
        img.alt = off.title;
        thumb.append(img);

        info.innerHTML = `
          <div class="d-top">
            <h3>${off.title}</h3>
            <span class="d-price">${fmtINR(off.price * item.qty)}<span class="d-mrp">${fmtINR(off.mrp * item.qty)}</span></span>
          </div>
          <p class="cap d-meta">${off.badge} &middot; Size ${item.size}</p>
          <div class="d-actions">
            <div class="qty-ctrl" aria-label="Quantity for ${off.title}">
              <button type="button" data-act="dec" aria-label="Decrease quantity">−</button>
              <span>${item.qty}</span>
              <button type="button" data-act="inc" aria-label="Increase quantity">+</button>
            </div>
            <button type="button" class="cap d-rm" data-act="rm">Remove</button>
          </div>
        `;
      } else {
        const g = G[item.id];
        regularSub += g.p * item.qty;
        regularCnt += item.qty;
        thumb.append(sprite(g.f, 70));

        info.innerHTML = `
          <div class="d-top">
            <h3>${g.n}</h3>
            <span class="d-price">${fmtINR(g.p * item.qty)}</span>
          </div>
          <p class="cap d-meta">${g.cat} &middot; Size ${item.size}</p>
          <div class="d-actions">
            <div class="qty-ctrl" aria-label="Quantity for ${g.n}">
              <button type="button" data-act="dec" aria-label="Decrease quantity">−</button>
              <span>${item.qty}</span>
              <button type="button" data-act="inc" aria-label="Increase quantity">+</button>
            </div>
            <button type="button" class="cap d-rm" data-act="rm">Remove</button>
          </div>
        `;
      }

      row.append(thumb, info);
      list.append(row);

      info.querySelector('[data-act="dec"]').onclick = () => {
        if (item.qty > 1) {
          item.qty -= 1;
          syncCartUI();
        } else {
          row.classList.add('removing');
          setTimeout(() => { cart.splice(idx, 1); syncCartUI(); }, RM ? 10 : 220);
        }
      };
      info.querySelector('[data-act="inc"]').onclick = () => { item.qty += 1; syncCartUI(); };
      info.querySelector('[data-act="rm"]').onclick = () => {
        row.classList.add('removing');
        setTimeout(() => { cart.splice(idx, 1); syncCartUI(); }, RM ? 10 : 220);
      };
    });

    const multiSaving = regularCnt >= 2 ? Math.round(regularSub * 0.07) : 0;
    const totalSaving = offerSavings + multiSaving;
    const finalTotal = regularSub - multiSaving + offerSub;
    $('#dItems').textContent = cnt;
    $('#dSaveRow').hidden = totalSaving <= 0;
    $('#dSave').textContent = `−${fmtINR(totalSaving)}`;
    $('#dTotal').textContent = fmtINR(finalTotal);
  }

  function refreshDrawerThumbs() {
    if ($('#drawer').classList.contains('on')) syncCartUI();
  }

  function setDrawer(on) {
    $('#drawer').classList.toggle('on', on);
    $('#drawerBackdrop').classList.toggle('on', on);
    $('#drawer').setAttribute('aria-hidden', String(!on));
    $('#drawerBackdrop').setAttribute('aria-hidden', String(!on));
    $('#toteBtn').setAttribute('aria-expanded', String(on));
    if (on) { syncCartUI(); setC(''); $('#drawerClose').focus(); }
    else { $('#toteBtn').focus({preventScroll: true}); }
  }

  $('#toteBtn').onclick = () => setDrawer(true);
  $('#drawerClose').onclick = () => setDrawer(false);
  $('#drawerBackdrop').onclick = () => setDrawer(false);
  $('#drawerBrowse').onclick = e => {
    e.preventDefault();
    setDrawer(false);
    $('#rail').scrollIntoView({behavior: RM ? 'auto' : 'smooth'});
  };
  $('#checkoutBtn').onclick = () => {
    const btn = $('#checkoutBtn');
    const msg = $('#checkoutMsg');
    btn.classList.add('on');
    btn.textContent = 'PACKING…';
    setTimeout(() => {
      const cnt = totalCount();
      btn.classList.remove('on');
      btn.textContent = 'DISPATCHED ✓';
      msg.textContent = `${cnt} item${cnt === 1 ? '' : 's'} packed · ships from Sikkim, India · demo checkout complete.`;
      msg.hidden = false;
      nEl.animate([{transform: 'scale(1.38)'}, {transform: 'none'}], {duration: 380, easing: 'ease-out'});
      setTimeout(() => { btn.textContent = 'PACK & DISPATCH'; }, 1900);
    }, 520);
  };

  /* ---------- Signature Tote-Drop Animation Engine ---------- */
  function Adder(layer, place) {
    const q = [];
    let homing = 0, state = 'idle', job = null, tote = null, hold = null;

    function build() {
      const p = place();
      const h = p.h;
      const e = D.createElement('div');
      e.className = 'tote';
      const back = sprite(['to', ...TB], h);
      const front = sprite(['to', ...TB], h);
      const bun = D.createElement('div');
      const word = D.createElement('div');
      front.style.clipPath = HOLE;
      word.className = 'word';
      const logoImg = D.createElement('img');
      logoImg.src = 'assets/vasana-logo.png';
      logoImg.alt = '';
      word.append(logoImg);
      e.append(back, bun, front, word);
      e.style.cssText = `left:${p.x - back.w / 2}px;top:${p.floor - h}px;width:${back.w}px;height:${h}px`;
      layer.append(e);
      return Object.assign(e, {back, front, bun, word, w: back.w, h, px: p.x, top: p.floor - h});
    }

    const pose = (e, x, y, r, s, o) => {
      e.style.transform = `translate(${x}px,${y}px) rotate(${r}deg) scale(${s})`;
      e.style.opacity = o;
    };

    function run() {
      job = q.shift();
      if (!job) { state = 'idle'; return; }
      state = 'in';
      job.got = 0;
      const t = (tote = build());
      const J = job;
      t.style.visibility = 'visible';
      pose(t, 0, t.h * 1.2, -13, 1, 1);

      tw(0.62, k => {
        pose(t, 0, lerp(t.h * 1.2, 0, eRise(k)), lerp(-13, 0, eOut(k)), 1, 1);
      }, {d: 0.12});

      J.items.forEach((it, n) =>
        fly(it, t, 0.38 + n * 0.5, () => {
          if (++J.got === J.items.length) {
            state = 'hold';
            J.btns.forEach(b => b.label('ADDED'));
            hold = tw(q.length ? 0.3 : 1.05, () => {}, {e: leave});
          }
        })
      );
    }

    function fly(it, t, d, done) {
      const g = G[it.i];
      let F, sx, sy, s1, ty, h, w;
      const rim = t.top + t.h * RIM;

      tw(0.56, k => {
        if (!F) {
          const s = it.src;
          const r0 = layer.getBoundingClientRect();
          const r = s.getBoundingClientRect();
          w = s.w; h = s.h;
          F = sprite(g.f, h);
          F.classList.add('flyer');
          F.style.clipPath = noHanger(g);
          sx = r.left + r.width / 2 - r0.left;
          sy = r.top - r0.top;
          s1 = Math.min(1, (t.w * 0.84) / w, (t.h * 1.05) / h);
          ty = rim + t.h * 0.03 - h * s1;
          F.style.left = -w / 2 + 'px';
          F.style.top = 0;
          layer.append(F);
          s.classList.add('empty');
        }
        const e = eIO(k);
        const dir = Math.sign(t.px - sx) || 1;
        const lift = Math.sin(Math.PI * k) * Math.min(70 * U, h * 0.16);
        F.style.transform = `translate(${lerp(sx, t.px, e)}px,${lerp(sy, ty, e) - lift}px) rotate(${dir * 15 * Math.sin(Math.PI * Math.pow(k, 0.85))}deg) scale(${lerp(1, s1, e)})`;
      }, {
        d,
        e: () => {
          t.insertBefore(F, t.front);
          F.style.left = t.w / 2 - w / 2 + 'px';
          const y0 = ty - t.top;
          const y1 = t.h * RIM - t.h * 0.02;
          const bot0 = y0 + h * s1;
          const bot1 = t.h * 0.86;
          const at = (y, sy2, o) => {
            F.style.transform = `translate(0,${y}px) scale(${s1},${s1 * sy2})`;
            F.style.opacity = o;
          };
          at(y0, 1, 1);

          const buSrc = g.bu;
          const b = sprite(buSrc, (t.w * 0.74 * (buSrc[4] - buSrc[2])) / (buSrc[3] - buSrc[1]));
          b.className = 'sp bun';
          b.style.cssText += `;left:${(t.w - b.w) / 2}px;top:${t.h * 0.535 - b.h}px;opacity:0;transform-origin:50% 100%`;
          t.insertBefore(b, F);
          const old = [...t.querySelectorAll('.bun.sp')].filter(x => x !== b);

          tw(0.4, k => {
            const e = eIn(k) * 0.35 + eIO(k) * 0.65;
            const y = lerp(y0, y1, e);
            const bo = Math.min(lerp(bot0, bot1, e * 1.4), bot1);
            at(y, (bo - y) / (h * s1), 1 - seg(k, 0.72, 1));
            const m = seg(k, 0.62, 1);
            b.style.opacity = m;
            b.style.transform = `scale(${lerp(0.86, 1, eOut(m))},${lerp(1.25, 1, eOut(m))})`;
            old.forEach(o => (o.style.opacity = 1 - m));
            t.front.style.transform = t.word.style.transform = `scaleY(${1 - 0.015 * Math.sin(Math.PI * seg(k, 0.5, 1))})`;
          }, {
            d: 0.26,
            e: () => { F.remove(); old.forEach(o => o.remove()); done(); },
          });
        },
      });
    }

    function leave() {
      if (state !== 'hold') return;
      state = 'out';
      const t = tote, J = job;
      const r0 = layer.getBoundingClientRect();
      const c = nEl.getBoundingClientRect();
      const dx = c.left + c.width / 2 - r0.left - t.px;
      const dy = c.top + c.height / 2 - r0.top - (t.top + t.h);

      tw(0.42, k => {
        const e = eIO(k);
        pose(t, lerp(0, dx, e), lerp(0, dy, e), 4 * Math.sin(Math.PI * k), lerp(1, 0.12, e), 1 - seg(k, 0.7, 1));
      }, {
        e: () => {
          t.remove();
          J.items.forEach(it => addToCart(it.i, it.sz));
          nEl.animate([{transform: 'scale(1.38)'}, {transform: 'none'}], {duration: 360, easing: 'ease-out'});
          home(J);
          run();
        },
      });
    }

    function home(J) {
      homing++;
      J.items.forEach((it, n) => {
        const s = it.src;
        tw(0.45, k => {
          if (!s.classList.contains('empty') && k === 0) return;
          s.classList.remove('empty');
          s.gs.style.opacity = seg(k, 0, 0.6);
          s.gs.style.transform = `translateY(${lerp(-26 * U, 0, eOut(k))}px)`;
        }, {
          d: q.length || n ? 0.1 * n : 0.25,
          e: () => {
            s.v += 38; wake();
            if (n === J.items.length - 1) {
              homing--;
              J.btns.forEach(b => b.done());
              if (layer.id === 'flyLooks') touch();
            }
          },
        });
      });
    }

    return {
      add(items, btns) {
        items = items
          .filter(it => !it.src.classList.contains('empty') && !q.concat(job && state !== 'idle' ? job : []).some(j => j.items.some(x => x.src === it.src && !(j === job && state === 'out'))))
          .map(it => ({...it, sz: pick[it.i]}));
        if (!items.length) return;
        btns.forEach(b => b.start());
        q.push({items, btns});
        if (state === 'idle') run();
        else if (state === 'hold') { kill(hold); leave(); }
      },
      get busy() { return state !== 'idle' || homing > 0; },
    };
  }

  function button(el, base) {
    const o = el.firstElementChild || el;
    return {
      start() { el.classList.add('on'); o.textContent = 'ADDING'; },
      label(t) { o.textContent = t; },
      done() { el.classList.remove('on'); o.textContent = base; },
    };
  }

  /* ---------- Layout & References ---------- */
  const railS = $('#rail'), box = $('#rackBig'), heroBox = $('#heroBox'), bar = $('#bar');
  const piece = $('#piece'), back = $('#back'), homes = $$('.home');
  const looksS = $('#looks'), stage = $('#stage'), rack = $('#rack'), cols = $('#cols');
  const railThumb = $('#railThumb');

  let slots = [], rx = 0, rxT = 0, rmin = 0, railY = 0, open = null, hero = null;
  let M = [], P = 0, geo = {}, rackS = [], activeFilter = 'All', pendingResize = false;

  const isVisibleInFilter = i => activeFilter === 'All' || G[i].grp === activeFilter;

  function layout() {
    W = D.documentElement.clientWidth;
    H = innerHeight;
    C = W < 820 || W / H < 1 || H < 520;
    B.classList.toggle('compact', C);
    U = C ? Math.max(0.86, Math.min(W / 390, H / 780)) : Math.min(W / 1440, H / 900);

    const S = C ? U * 0.84 : U * 1.06;
    railY = C ? (108 + clamp((Math.max(H / U, 700) - 700) * 0.28, 0, 56)) * U : 162 * U;
    bar.style.top = railY + 'px';

    box.textContent = '';
    slots = RAIL.map(gIdx => slot(gIdx, G[gIdx].h * S));
    slots.forEach(e => box.append(e));
    positionRailSlots(false);
    $('#hint').style.top = C ? railY + 322 * U + 'px' : '';

    if (open !== null) {
      const i = open;
      heroBox.textContent = '';
      hero = makeHero(i);
      hero.style.transform = `translate(${hero.x}px,${hero.y}px)`;
      const os = slotByG(i);
      if (os) os.style.visibility = 'hidden';
      slots.forEach(e => (e.style.opacity = dim(e, e.i)));
      grow();
    }

    // Transparent floating full-body character looks stage
    const sw = C ? W : W - (520 + 45 + 40) * U;
    const sh = C ? 470 * U : H;
    stage.style.width = sw + 'px';
    stage.style.height = sh + 'px';
    const cardH = C ? 420 * U : Math.min(690 * U, H - 180 * U);
    const cardW = cardH * 0.70;
    geo = C
      ? {fx: W / 2, dx: Math.min(W * 0.62, cardW * 1.05), fl: sh - 32 * U, h: cardH, w: cardW, s: 0.70, tx: W / 2 + Math.min(W * 0.26, 140 * U), th: 192 * U}
      : {fx: sw * 0.5, dx: Math.min(sw * 0.52, cardW * 0.94), fl: H - 102 * U, h: cardH, w: cardW, s: 0.66, tx: sw * 0.785, th: 294 * U};

    firstCut = warm();
    M.forEach(e => e.remove());
    M = LOOKS.map((gIdx, pos) => {
      const g = G[gIdx];
      const e = D.createElement('button');
      e.type = 'button';
      e.className = 'model';
      e.setAttribute('aria-label', g.lookAlt);
      e.style.width = geo.w + 'px';
      e.style.height = geo.h + 'px';
      const tagLabel = g.featured ? `FEATURED · ${g.who}` : `LOOK ${String(pos + 1).padStart(2, '0')} · ${g.who}`;
      e.innerHTML = `
        <div class="look-cutout">
          <img src="${g.look}" alt="${g.lookAlt}" loading="${pos < 3 ? 'eager' : 'lazy'}">
          <span class="cap look-tag${g.featured ? ' featured' : ''}">${tagLabel}</span>
        </div>
      `;
      stage.append(e);
      return Object.assign(e, {i: pos, gIdx, bw: geo.w});
    });

    drawLooks();
    fillRack(curLookG(), 0);
    buildLookDots();
    updateLookMeta();
  }

  function positionRailSlots(animate = true) {
    const m = (C ? 18 : 45) * U;
    const vis = slots.filter(e => isVisibleInFilter(e.i));
    const refCount = Math.min(vis.length, 6);
    const spanW = vis.slice(0, refCount).reduce((a, e) => a + e.w, 0);
    const gap =
      vis.length <= 4
        ? Math.max(24 * U, (W - 2 * m - spanW) / (vis.length + 1))
        : C ? 16 * U : Math.max(16 * U, (W - m - 48 * U - spanW) / Math.max(1, refCount));

    let x = vis.length <= 4 ? (W - (spanW + gap * (vis.length - 1))) / 2 : m;
    if (x < m) x = m;

    slots.forEach(e => {
      const i = e.i;
      const show = isVisibleInFilter(i);
      const targetY = railY - 4 * U;
      if (show) {
        const targetX = x;
        x += e.w + gap;
        if (animate && !RM) {
          const sx = e.x0, sy = e.y;
          const startOp = e.style.visibility === 'hidden' ? 0 : parseFloat(e.style.opacity || '1');
          e.style.pointerEvents = '';
          e.style.visibility = '';
          tw(0.48, k => {
            const p = eMove(k);
            e.x0 = lerp(sx, targetX, p);
            e.y = lerp(sy, targetY, p);
            e.style.opacity = lerp(startOp, open === null ? 1 : dim(e, i), p);
            put(e);
          }, {e: () => { e.v += 22; wake(); }});
        } else {
          e.x0 = targetX;
          e.y = targetY;
          e.style.opacity = open === null ? 1 : dim(e, i);
          e.style.pointerEvents = '';
          e.style.visibility = '';
        }
      } else {
        e.style.pointerEvents = 'none';
        if (animate && !RM) {
          const sy = e.y;
          tw(0.32, k => {
            e.y = lerp(sy, railY - 80 * U, eIn(k));
            e.style.opacity = 1 - k;
            put(e);
          }, {e: () => { e.style.visibility = 'hidden'; }});
        } else {
          e.style.opacity = 0;
          e.style.visibility = 'hidden';
        }
      }
    });

    const totalW = vis.length ? x - gap + m : W;
    rmin = Math.min(0, W - totalW);
    rxT = clamp(rxT, rmin, 0);
    if (!animate) rx = rxT;
    drawRail();
  }

  function updateRailThumb() {
    const track = $('#railTrack');
    if (!track || !railThumb) return;
    if (rmin >= -2) {
      railThumb.style.width = '100%';
      railThumb.style.transform = 'translateX(0)';
      track.style.opacity = '0.35';
      return;
    }
    track.style.opacity = '1';
    const frac = clamp(W / (W - rmin), 0.14, 1);
    const pct = clamp(-rx / -rmin, 0, 1);
    const twPx = track.clientWidth || 1;
    const thumbW = frac * twPx;
    railThumb.style.width = thumbW + 'px';
    railThumb.style.transform = `translateX(${pct * (twPx - thumbW)}px)`;
  }

  const HB = () =>
    C
      ? {h: 300 * U, x: W / 2, y: 112 * U}
      : {h: 590 * U, x: W * 0.292, y: 116 * U};

  function makeHero(i) {
    const g = HB(i);
    const e = slot(i, g.h);
    e.x = g.x - e.w / 2;
    e.y = g.y;
    e.setAttribute('aria-label', 'Zoom ' + G[i].n);
    heroBox.append(e);
    return e;
  }

  const dim = (e, j) => {
    if (!isVisibleInFilter(j)) return 0;
    if (open === null) return 1;
    if (j === open) return 1;
    if (!C && e.x0 + rx + e.w > W - 460 * U) return 0.07;
    return C ? 0.1 : 0.2;
  };

  function drawRail() {
    for (const e of slots) { e.x = e.x0 + rx; put(e); }
    updateRailThumb();
  }

  /* ---------- Category Filters & Breeze ---------- */
  $$('#filterBar button').forEach(btn => {
    btn.onclick = () => {
      if (open !== null || busy) return;
      const cat = btn.dataset.cat;
      if (cat === activeFilter) return;
      activeFilter = cat;
      $$('#filterBar button').forEach(b => {
        const on = b === btn;
        b.classList.toggle('on', on);
        b.setAttribute('aria-selected', String(on));
      });
      rxT = 0; vx = 0;
      positionRailSlots(true);
      announce(`Showing ${cat} pieces.`);
    };
  });

  function sendRailGust() {
    let idx = 0;
    slots.forEach(e => {
      if (!isVisibleInFilter(e.i)) return;
      const delay = idx * 0.05;
      idx++;
      tw(0.01, () => {}, {d: delay, e: () => { e.v += 64 + Math.random() * 26; wake(); }});
    });
  }
  $('#gustBtn').onclick = sendRailGust;

  /* ---------- Rail Physics (Ambient Sway + Drag & Cursor Momentum) ---------- */
  let vx = 0, drag = null;

  PH.add(dt => {
    let live = false;
    const o = rx;
    if (drag && drag.on) {
      rx += (rxT - rx) * (1 - Math.exp(-dt * 26));
    } else {
      if (Math.abs(vx) > 4) {
        rxT = clamp(rxT + vx * dt, rmin, 0);
        vx *= Math.exp(-dt * 3.4);
      }
      rx += (rxT - rx) * (1 - Math.exp(-dt * 14));
    }
    if (Math.abs(rxT - rx) < 0.05) rx = rxT;
    const v = dt > 0 ? (rx - o) / dt / U : 0;
    if (v) live = true;

    for (const e of slots) {
      const targetSway = RM ? 0 : Math.sin(swayClock * 1.1 + e.phase) * 1.3;
      live = swing(e, clamp(v * 0.65, -520, 520), dt, targetSway) || live;
    }
    if (hero && !hero.mov) {
      const heroSway = RM ? 0 : Math.sin(swayClock * 0.95) * 1.25;
      live = swing(hero, 0, dt, heroSway) || live;
      hero.style.transform = `translate(${hero.x}px,${hero.y + (hero.zy || 0)}px) rotate(${hero.a}deg) scale(${hero.zs || 1})`;
    }
    for (const e of rackS) {
      const rackSway = RM ? 0 : Math.sin(swayClock * 1.25 + e.phase) * 1.45;
      if (!e.mov && swing(e, 0, dt, rackSway)) { live = true; put(e); }
    }
    drawRail();
    return live || (drag && drag.on) || Math.abs(vx) > 4;
  });

  /* ---------- Take Down / Zoom / Step / Hang Back ---------- */
  let busy = false;
  const st = o => ({visibility: o > 0.001 ? 'visible' : 'hidden', opacity: o});

  function checkDeferredResize() {
    if (pendingResize && !busy && !addR.busy && !addL.busy && !mv) {
      pendingResize = false;
      layout();
    }
  }

  function grow() {
    railS.style.minHeight = C ? Math.max(H, piece.offsetTop + piece.offsetHeight + 24 * U) + 'px' : '';
  }

  function fill(i) {
    const g = G[i];
    const rp = railPos(i);
    $('#pCat').textContent = g.featured ? `${g.cat} · Featured` : g.cat;
    $('#pIdx').textContent = `${String((rp >= 0 ? rp : 0) + 1).padStart(2, '0')} / ${String(RAIL.length).padStart(2, '0')}`;
    $('#pName').textContent = g.n;
    $('#pMat').innerHTML = g.m;
    $('#pPrice').textContent = fmtINR(g.p);
    $('#pCopy').innerHTML = g.t;
    $('#pComp').textContent = g.k;
    $('#pTurn').textContent = 'DETAIL ZOOM';
    $('#pSeeLook').hidden = !g.look;
    sizes($('#pSizes'), i);
  }

  function sizes(el, i) {
    el.textContent = '';
    G[i].z.forEach((z, k) => {
      const b = D.createElement('button');
      b.type = 'button';
      b.textContent = z;
      b.setAttribute('aria-pressed', pick[i] === k);
      b.setAttribute('aria-label', 'Size ' + z);
      b.onclick = () => {
        pick[i] = k;
        [...el.children].forEach((c, j) => c.setAttribute('aria-pressed', j === k));
      };
      el.append(b);
    });
  }

  function takeDown(i) {
    if (busy || open !== null) return;
    const s = slotByG(i);
    if (!s) return;
    busy = true; vx = 0; rxT = rx; open = i;
    setC(''); fill(i);
    hero = makeHero(i);
    hero.mov = 1;
    grow();
    if (C && railS.getBoundingClientRect().top < 0) scrollTo({top: railS.offsetTop, behavior: 'smooth'});

    const k0 = s.h / hero.h, x0 = s.x + s.w / 2 - hero.w / 2, y0 = s.y, a0 = s.a;
    const pose = e => (hero.style.transform = `translate(${lerp(x0, hero.x, e)}px,${lerp(y0, hero.y, e)}px) rotate(${lerp(a0, 0, e) + 5 * Math.sin(Math.PI * e) * Math.sign(x0 - hero.x || 1)}deg) scale(${lerp(k0, 1, e)})`);
    pose(0);
    s.style.visibility = 'hidden';

    tw(0.34, k => homes.forEach(h => Object.assign(h.style, st(1 - eIO(k)))), {d: 0.02});
    tw(0.38, k => {
      const e = eIO(k);
      slots.forEach(q => { if (isVisibleInFilter(q.i)) q.style.opacity = lerp(1, dim(q, q.i), e); });
      bar.style.opacity = lerp(1, 0.35, e);
    });
    tw(0.32, k => {
      Object.assign(piece.style, st(eIO(k)));
      Object.assign(back.style, st(eIO(k)));
    }, {d: 0.1});
    tw(0.72, k => pose(eMove(k)), {
      d: 0.28,
      e: () => { hero.mov = 0; hero.v = 16; busy = false; wake(); checkDeferredResize(); },
    });
  }

  function switchHero(dir) {
    if (busy || open === null || addR.busy) return;
    busy = true;
    const prevIdx = open;
    const prevPos = Math.max(0, railPos(open));
    const nextIdx = RAIL[(prevPos + dir + RAIL.length) % RAIL.length];
    const prevS = slotByG(prevIdx);
    const nextS = slotByG(nextIdx);
    if (prevS) {
      prevS.style.visibility = isVisibleInFilter(prevIdx) ? '' : 'hidden';
      prevS.style.opacity = dim(prevS, prevIdx);
    }

    const oldHero = hero;
    kill(oldHero.ztw);
    oldHero.mov = 1;
    const nextHero = makeHero(nextIdx);
    nextHero.mov = 1;
    const shift = dir * 95 * U;

    open = nextIdx; fill(nextIdx); grow();
    if (nextS) nextS.style.visibility = 'hidden';

    tw(0.36, k => {
      const e = eIO(k);
      oldHero.style.opacity = 1 - e;
      oldHero.style.transform = `translate(${oldHero.x - shift * e}px,${oldHero.y + (oldHero.zy || 0)}px) rotate(${-dir * 5 * e}deg) scale(${oldHero.zs || 1})`;
      nextHero.style.opacity = e;
      nextHero.style.transform = `translate(${nextHero.x + shift * (1 - e)}px,${nextHero.y}px) rotate(${dir * 5 * (1 - e)}deg)`;
    }, {
      e: () => {
        oldHero.remove(); hero = nextHero; hero.mov = 0; hero.v = dir * 20;
        busy = false; wake(); checkDeferredResize();
      },
    });
  }

  function hangBack() {
    if (busy || open === null || addR.busy) return;
    busy = true;
    const i = open, s = slotByG(i), hr = hero;
    kill(hr.ztw);
    const z0 = hr.zs || 1, zy0 = hr.zy || 0;
    hr.zoomed = false; hr.zs = 1; hr.zy = 0; hr.mov = 1;
    const k1 = s ? s.h / hr.h : 0.4;

    tw(0.4, k => {
      const e = eIO(k);
      Object.assign(piece.style, st(1 - e));
      Object.assign(back.style, st(1 - e));
      slots.forEach(q => { if (isVisibleInFilter(q.i)) q.style.opacity = lerp(dim(q, q.i), 1, e); });
      bar.style.opacity = lerp(0.35, 1, e);
    });
    tw(0.6, k => {
      const e = eMove(k);
      const x1 = s ? s.x + s.w / 2 - hr.w / 2 : hr.x;
      const y1 = s ? s.y : hr.y;
      hr.style.transform = `translate(${lerp(hr.x, x1, e)}px,${lerp(hr.y + zy0, y1, e)}px) rotate(${-5 * Math.sin(Math.PI * e) * Math.sign(x1 - hr.x || 1)}deg) scale(${lerp(z0, k1, e)})`;
    }, {
      d: 0.3,
      e: () => {
        if (s) {
          s.style.visibility = isVisibleInFilter(i) ? '' : 'hidden';
          s.v = 26;
          s.focus({preventScroll: true}); if (!kb) s.blur();
        }
        hr.remove(); hero = null; open = null; railS.style.minHeight = '';
        busy = false; wake();
        checkDeferredResize();
      },
    });
    tw(0.3, k => homes.forEach(h => Object.assign(h.style, st(eIO(k)))), {d: 0.92});
  }

  const addR = Adder($('#flyRail'), () =>
    C ? {x: W / 2 + Math.min(W * 0.3, 130 * U), h: 176 * U, floor: 396 * U} : {x: W * 0.545, h: 348 * U, floor: H - 46 * U}
  );
  const zoomPiece = on => {
    if (!hero) return;
    kill(hero.ztw);
    hero.zoomed = on;
    const z0 = hero.zs || 1, z1 = on ? (C ? 1.4 : 1.56) : 1;
    const zy0 = hero.zy || 0, zy1 = on ? (C ? -58 * U : -118 * U) : 0;
    $('#pTurn').textContent = on ? 'FULL VIEW' : 'DETAIL ZOOM';
    hero.ztw = tw(0.45, k => {
      const e = eIO(k);
      hero.zs = lerp(z0, z1, e);
      hero.zy = lerp(zy0, zy1, e);
      hero.style.transform = `translate(${hero.x}px,${hero.y + hero.zy}px) rotate(${hero.a}deg) scale(${hero.zs})`;
      wake();
    });
  };
  const turnPiece = () => { if (hero && !busy && !hero.classList.contains('empty')) zoomPiece(!hero.zoomed); };
  const triggerPieceAdd = () => {
    if (!hero || busy) return;
    if (hero.zoomed) zoomPiece(false);
    addR.add([{i: open, src: hero}], [button($('#pAdd'), 'ADD TO TOTE')]);
  };

  $('#pAdd').onclick = triggerPieceAdd;
  $('#pBuyNow').onclick = () => {
    if (open === null) return;
    addToCart(open, pick[open]);
    setDrawer(true);
  };
  $('#pTurn').onclick = turnPiece;
  $('#pPrev').onclick = () => switchHero(-1);
  $('#pNext').onclick = () => switchHero(1);
  $('#pSeeLook').onclick = () => {
    if (open === null) return;
    const pos = LOOKS.indexOf(open);
    if (pos >= 0) jumpToLook(pos);
  };
  back.onclick = hangBack;

  /* ---------- Rail Input ---------- */
  let kb = false, skip = false;
  addEventListener('keydown', e => {
    kb = true;
    if (e.key === 'Escape') {
      if ($('#drawer').classList.contains('on')) setDrawer(false);
      else if ($('#menu').classList.contains('on')) menu(false);
      else hangBack();
      return;
    }
    if (open !== null && !$('#drawer').classList.contains('on')) {
      if (e.key === 'f' || e.key === 'F') turnPiece();
      if (e.key === 'a' || e.key === 'A') triggerPieceAdd();
      if (e.key === 'ArrowRight') switchHero(1);
      if (e.key === 'ArrowLeft') switchHero(-1);
    }
  }, true);
  addEventListener('pointerdown', () => (kb = false), true);

  railS.addEventListener('pointerdown', e => {
    if (e.button || e.target.closest('#piece,#back,#filterBar,#gustBtn')) return;
    drag = {x: e.clientX, y: e.clientY, r: rxT, t: e.timeStamp, lx: e.clientX, on: false, hero: hero && e.target === hero};
    vx = 0;
  });
  addEventListener('pointermove', e => {
    if (!drag) return;
    const dx = e.clientX - drag.x;
    if (!drag.on && Math.abs(dx) > 6) {
      drag.on = true;
      if (drag.hero || open !== null) {
        if (drag.hero) turnPiece();
        drag = null; skip = true; return;
      }
      railS.setPointerCapture?.(e.pointerId);
      $('#hint').style.opacity = 0;
      $('#hint').classList.remove('home');
    }
    if (drag.on) {
      rxT = clamp(drag.r + dx * 1.15, rmin, 0);
      const d = Math.max(1, e.timeStamp - drag.t);
      vx = lerp(vx, ((e.clientX - drag.lx) / d) * 1000, 0.5);
      drag.t = e.timeStamp; drag.lx = e.clientX; wake();
    }
  });
  const endDrag = e => {
    if (!drag) return;
    if (drag.on) { skip = true; if (e.timeStamp - drag.t > 90) vx = 0; setTimeout(() => (skip = false), 30); }
    drag = null; wake();
  };
  addEventListener('pointerup', endDrag);
  addEventListener('pointercancel', endDrag);

  railS.addEventListener('click', e => {
    if (skip) { skip = false; return; }
    if (e.target.closest('#filterBar,#gustBtn')) return;
    if (hero && e.target === hero) return turnPiece();
    const s = e.target.closest('#rackBig .slot');
    if (s && open === null && isVisibleInFilter(s.i)) takeDown(s.i);
    else if (open !== null && !e.target.closest('#piece,#back,#heroBox')) hangBack();
  });
  railS.addEventListener('focusin', e => {
    const s = e.target.closest('#rackBig .slot');
    if (s && kb && open === null && isVisibleInFilter(s.i)) {
      rxT = clamp(W / 2 - s.x0 - s.w / 2, rmin, 0);
      railS.scrollLeft = 0; wake();
    }
  });
  railS.addEventListener('wheel', e => {
    if (open === null && Math.abs(e.deltaX) > Math.abs(e.deltaY)) {
      e.preventDefault(); vx = 0; rxT = clamp(rxT - e.deltaX, rmin, 0); wake();
    }
  }, {passive: false});

  /* ---------- Section 2: The Looks (11 Transparent Asian Character Looks) ---------- */
  const N = LOOKS.length;
  const mod = i => ((i % N) + N) % N;
  const curPos = () => mod(Math.round(P));
  const curLookG = () => LOOKS[curPos()];
  let mv = null, queued = 0, shown = -1;
  let autoPlayOn = !RM, autoElapsed = 0, autoDelay = 4200;
  let seenLooks = false, overPanel = false, sd = null, skipL = false;

  function buildLookDots() {
    const d = $('#lkDots');
    d.textContent = '';
    for (let i = 0; i < N; i++) {
      const b = D.createElement('button');
      b.type = 'button';
      b.role = 'tab';
      b.textContent = String(i + 1).padStart(2, '0');
      b.setAttribute('aria-label', `Show look ${i + 1}: ${G[LOOKS[i]].n}`);
      b.onclick = () => {
        const diff = mod(i - curPos());
        if (diff === 0) return;
        touch();
        step(diff > N / 2 ? diff - N : diff);
      };
      d.append(b);
    }
  }

  function updateLookMeta() {
    const idx = curPos();
    $('#lkCount').textContent = `${String(idx + 1).padStart(2, '0')} / ${String(N).padStart(2, '0')}`;
    $$('#lkDots button').forEach((b, j) => {
      b.classList.toggle('on', j === idx);
      b.setAttribute('aria-selected', String(j === idx));
    });
    M.forEach((m, j) => m.classList.toggle('active', j === idx));
  }

  function jumpToLook(pos) {
    $('#looks').scrollIntoView({behavior: RM ? 'auto' : 'smooth'});
    setTimeout(() => {
      const diff = mod(pos - curPos());
      if (diff !== 0) step(diff > N / 2 ? diff - N : diff);
    }, 260);
  }

  const settle = () => {
    const q = queued; queued = 0;
    if (q) { step(q); return true; }
    return false;
  };

  function drawLooks() {
    for (const e of M) {
      let d = mod(e.i - P);
      if (d > N / 2) d -= N;
      const a = Math.abs(d);
      let x, s, o = 1, bl = 0;
      if (a <= 1) {
        x = geo.fx + d * geo.dx;
        s = lerp(1, geo.s, a);
      } else {
        x = geo.fx + Math.sign(d) * geo.dx;
        s = geo.s;
        o = 1 - seg(a, 1, 1.45);
      }
      if (a > 0.001 && a < 1) bl = Math.sin(Math.PI * a) * 4.5;
      else if (a > 1 && o > 0) bl = (1 - o) * 5;
      e.style.visibility = o > 0.002 ? 'visible' : 'hidden';
      e.style.opacity = o;
      e.style.transform = `translate(${x - e.bw / 2}px,${geo.fl - geo.h}px) scale(${s})`;
      const f = bl > 0.15 ? `blur(${bl * U}px)` : '';
      if (e._f !== f) e.style.filter = e._f = f;
      e.style.zIndex = 10 - Math.round(a * 4);
      e.d = d;
      e.tabIndex = a < 1.2 ? 0 : -1;
    }
  }

  function step(n) {
    if (mv) { queued = n; return; }
    const f = P, t = Math.round(P) + n;
    autoElapsed = 0;
    fillRack(LOOKS[mod(t)], Math.sign(n));
    mv = tw(0.8, k => {
      P = lerp(f, t, eMove(k) * 0.6 + eIO(k) * 0.4);
      drawLooks();
    }, {
      e: () => {
        P = mod(t); mv = null; drawLooks(); updateLookMeta(); checkDeferredResize(); settle();
      },
    });
  }

  function fillRack(gIdx, dir) {
    if (dir && shown === gIdx) return;
    shown = gIdx;
    const g = G[gIdx];
    const pos = LOOKS.indexOf(gIdx);
    const old = rackS;
    const rh = rack.clientHeight || 260 * U;
    const top = 14 * U;

    const text = () => {
      const label = g.featured ? `Featured Drop &middot; seen on ${g.who}` : `Character Look ${String(pos + 1).padStart(2, '0')} &middot; seen on ${g.who}`;
      $('#lcap').innerHTML = `${label}<br>${g.cat} &middot; Transparent Studio Cutout`;
      $('#lcap').classList.add('in');
      cols.style.gridTemplateColumns = '1fr';
      cols.textContent = '';
      const c = D.createElement('div');
      c.className = 'col';
      c.innerHTML = `<h3>${g.n}</h3><p class="copy">${g.s}</p><p class="price">${fmtINR(g.p)}</p><div class="sizes"></div>`;
      sizes(c.children[3], gIdx);
      cols.append(c);
      const h = c.firstChild;
      const e = rackS[0];
      c.onpointerenter = () => h.classList.add('hot');
      c.onpointerleave = () => h.classList.remove('hot');
      if (e) e.head = h;
      $('#sum').textContent = fmtINR(g.p);
    };

    const e = slot(gIdx, Math.min(g.h * (C ? 0.85 : 1.05) * U, rh - top - 16 * U));
    const pw = C ? W - 36 * U : 520 * U;
    e.x = pw / 2 - e.w / 2;
    e.y = top - 3 * U;
    e.mov = 1;
    e.onclick = () => { touch(); addL.add([{i: gIdx, src: e}], [button($('#all'), 'ADD TO TOTE')]); };
    e.onpointerenter = ev => { e.head && e.head.classList.add('hot'); e.v += clamp(ev.movementX || 4, -14, 14) * 3; wake(); };
    e.onpointerleave = () => e.head && e.head.classList.remove('hot');
    rack.append(e);
    rackS = [e];
    $('#rackbar').style.top = top + 'px';

    if (!dir || RM) {
      old.forEach(x => x.remove());
      text();
      rackS.forEach(x => { x.mov = 0; put(x); });
      cols.style.opacity = $('#lcap').style.opacity = 1;
      updateLookMeta();
      return;
    }

    const yFinal = e.y;
    e.y = -e.h - 30 * U;
    put(e);
    const y0 = e.y;
    tw(0.5, q => { e.y = lerp(y0, yFinal, eDrop(q)); put(e); }, {d: 0.22, e: () => { e.mov = 0; e.v = 20; wake(); }});

    old.forEach(x => {
      x.mov = 1;
      const ys = x.y;
      x.style.pointerEvents = 'none';
      tw(0.36, q => { x.y = lerp(ys, rh + 10, eIn(q)); put(x); }, {e: () => x.remove()});
    });

    let sw = false;
    const cap = $('#lcap');
    tw(0.36, k => {
      if (k >= 0.3 && !sw) { sw = true; text(); }
      cols.style.opacity = cap.style.opacity = k < 0.3 ? 1 - k / 0.3 : seg(k, 0.3, 1);
    });
  }

  const addL = Adder($('#flyLooks'), () => ({x: geo.tx, h: geo.th, floor: geo.fl + 4 * U}));

  $('#all').onclick = () => {
    touch();
    if (rackS[0]) addL.add([{i: rackS[0].i, src: rackS[0]}], [button($('#all'), 'ADD TO TOTE')]);
  };
  $('#lkBuyNow').onclick = () => {
    const gIdx = curLookG();
    addToCart(gIdx, pick[gIdx]);
    setDrawer(true);
  };
  $('#lkPrev').onclick = () => { touch(); step(-1); };
  $('#lkNext').onclick = () => { touch(); step(1); };
  $('#lkPlay').onclick = () => {
    autoPlayOn = !autoPlayOn; autoElapsed = 0;
    $('#lkPlay').textContent = autoPlayOn ? 'PAUSE' : 'PLAY';
    $('#lkPlay').setAttribute('aria-pressed', String(autoPlayOn));
    wake();
  };

  function touch() { autoElapsed = 0; wake(); }

  PH.add(dt => {
    const barEl = $('#lkProgress');
    if (!seenLooks || !autoPlayOn || overPanel || D.hidden || addL.busy || sd || mv || RM) return false;
    autoElapsed += dt * 1000;
    if (barEl) barEl.style.transform = `scaleX(${clamp(autoElapsed / autoDelay, 0, 1)})`;
    if (autoElapsed >= autoDelay) { autoElapsed = 0; step(1); }
    return true;
  });

  // Subtle cursor-momentum parallax sway on the active transparent character model
  if (matchMedia('(hover:hover)').matches) {
    stage.addEventListener('pointermove', e => {
      if (RM || sd) return;
      const activeM = M[curPos()];
      if (!activeM) return;
      const r = stage.getBoundingClientRect();
      const nx = clamp(((e.clientX - r.left) / r.width) * 2 - 1, -1, 1);
      const cut = activeM.querySelector('.look-cutout');
      if (cut) cut.style.transform = `rotate(${nx * 2.2}deg) translateX(${nx * 8}px)`;
    });
    stage.addEventListener('pointerleave', () => {
      M.forEach(m => {
        const cut = m.querySelector('.look-cutout');
        if (cut) cut.style.transform = '';
      });
    });
  }

  new IntersectionObserver(e => { seenLooks = e[0].isIntersecting; if (seenLooks) wake(); }, {threshold: 0.35}).observe(looksS);
  $('#panel').addEventListener('pointerenter', e => (overPanel = e.pointerType === 'mouse'));
  $('#panel').addEventListener('pointerleave', () => { overPanel = false; wake(); });
  $('#panel').addEventListener('pointerdown', touch);
  $('#panel').addEventListener('focusin', () => kb && touch());

  stage.addEventListener('pointerdown', e => {
    if (e.button) return;
    sd = {x: e.clientX, p: P, on: false, late: !!mv, dx: 0};
  });
  addEventListener('pointermove', e => {
    if (!sd) return;
    const dx = (sd.dx = e.clientX - sd.x);
    if (sd.late) return;
    if (!sd.on && Math.abs(dx) > 7) { sd.on = true; stage.setPointerCapture?.(e.pointerId); }
    if (sd.on) { P = sd.p - clamp(dx / (geo.dx * 1.15), -1, 1); drawLooks(); }
  });
  const endS = ev => {
    if (!sd) return;
    const s = sd; sd = null;
    if (s.late) {
      if (ev.type === 'pointerup' && Math.abs(s.dx) > 30) { skipL = true; setTimeout(() => (skipL = false), 30); touch(); step(-Math.sign(s.dx)); }
      return;
    }
    if (!s.on) return;
    skipL = true; setTimeout(() => (skipL = false), 30); touch();
    const f = P, dlt = P - s.p, n = Math.abs(dlt) > 0.16 ? Math.sign(dlt) : 0, t = s.p + n;
    if (n) fillRack(LOOKS[mod(t)], n);
    mv = tw(0.55, k => { P = lerp(f, t, eOut(k)); drawLooks(); }, {
      e: () => { P = mod(t); mv = null; drawLooks(); updateLookMeta(); checkDeferredResize(); settle(); },
    });
  };
  addEventListener('pointerup', endS);
  addEventListener('pointercancel', endS);

  stage.addEventListener('click', e => {
    if (skipL) return;
    const m = e.target.closest('.model');
    touch();
    if (!m) return;
    const d = Math.round(m.d);
    if (d) step(Math.sign(d));
  });

  let wx = 0, wt = 0;
  stage.addEventListener('wheel', e => {
    if (Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return;
    e.preventDefault();
    const now = e.timeStamp;
    if (now - wt > 180) wx = 0;
    wt = now; wx += e.deltaX;
    if (Math.abs(wx) > 40 && !mv) { touch(); step(Math.sign(wx)); wx = 0; }
  }, {passive: false});

  addEventListener('keydown', e => {
    if (open !== null || $('#drawer').classList.contains('on')) return;
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
    const d = e.key === 'ArrowRight' ? 1 : -1;
    if (seenLooks) { touch(); step(d); }
    else { rxT = clamp(rxT - d * 260 * U, rmin, 0); wake(); }
  });

  /* ---------- Section 3: Horizontal Offers Side-Scroller (Sway + Cursor Momentum) ---------- */
  const ofScroller = $('#ofScroller');
  const ofTrack = $('#ofTrack');
  const ofProgress = $('#ofProgress');
  const offerActors = [];

  function buildOffersSection() {
    ofTrack.textContent = '';
    offerActors.length = 0;
    $('#ofCount').textContent = `${String(OFFERS.length).padStart(2, '0')} OFFERS`;

    OFFERS.forEach((off, idx) => {
      const card = D.createElement('article');
      card.className = `of-card ${off.theme}`;
      const imgsHtml = off.imgs.map(src => `<img src="${src}" alt="${off.title}" loading="lazy">`).join('');
      card.innerHTML = `
        <div class="of-card-top cap">
          <span class="of-tag">${off.tag}</span>
          <span class="of-badge">${off.badge}</span>
        </div>
        <div class="of-stage">
          <div class="of-garment${off.duo ? ' duo' : ''}">${imgsHtml}</div>
        </div>
        <div class="of-card-foot">
          <h3>${off.title}</h3>
          <p class="of-sub">${off.sub}</p>
          <div class="of-price-row">
            <div class="of-prices">
              <span class="of-price-now">${fmtINR(off.price)}</span>
              <span class="of-price-mrp">${fmtINR(off.mrp)}</span>
            </div>
            <button type="button" class="of-buy" data-offer="${off.id}">BUY NOW</button>
          </div>
          <p class="of-micro">${off.micro}</p>
        </div>
      `;

      const actor = {
        el: card.querySelector('.of-garment'),
        base: off.tilt,
        a: off.tilt,
        v: 0,
        phase: idx * 0.95,
      };
      offerActors.push(actor);

      // Cursor momentum kick on mouse move across each offer poster
      card.addEventListener('pointermove', e => {
        if (RM || e.pointerType !== 'mouse') return;
        actor.v += clamp(e.movementX * 3.8, -110, 110);
        wake();
      });

      card.querySelector('.of-buy').onclick = () => {
        addOfferToCart(off.id);
        setDrawer(true);
      };

      ofTrack.append(card);
    });

    updateOffersProgress();
  }

  function updateOffersProgress() {
    if (!ofScroller || !ofProgress) return;
    const max = Math.max(1, ofScroller.scrollWidth - ofScroller.clientWidth);
    const frac = clamp((ofScroller.scrollLeft + ofScroller.clientWidth) / ofScroller.scrollWidth, 0.16, 1);
    ofProgress.style.transform = `scaleX(${ofScroller.scrollWidth <= ofScroller.clientWidth ? 1 : clamp(0.18 + (ofScroller.scrollLeft / max) * 0.82, 0.18, 1)})`;
  }

  // Smooth continuous sway + cursor-momentum ODE for all floating offer garments
  PH.add(dt => {
    if (RM || !offerActors.length) return false;
    for (const ac of offerActors) {
      const target = ac.base + Math.sin(swayClock * 1.45 + ac.phase) * 3.6;
      const lift = Math.cos(swayClock * 1.45 + ac.phase) * 5;
      swing(ac, 0, dt, target);
      ac.el.style.transform = `translateY(${lift.toFixed(2)}px) rotate(${ac.a.toFixed(2)}deg)`;
    }
    return true;
  });

  // Side-scroller controls & drag-to-scroll
  $('#ofPrev').onclick = () => ofScroller.scrollBy({left: -400, behavior: RM ? 'auto' : 'smooth'});
  $('#ofNext').onclick = () => ofScroller.scrollBy({left: 400, behavior: RM ? 'auto' : 'smooth'});
  ofScroller.addEventListener('scroll', updateOffersProgress, {passive: true});

  let ofDrag = null;
  ofScroller.addEventListener('pointerdown', e => {
    if (e.button || e.target.closest('button')) return;
    ofDrag = {x: e.clientX, sl: ofScroller.scrollLeft, moved: false};
  });
  addEventListener('pointermove', e => {
    if (!ofDrag) return;
    const dx = e.clientX - ofDrag.x;
    if (Math.abs(dx) > 5) {
      ofDrag.moved = true;
      ofScroller.scrollLeft = ofDrag.sl - dx;
      // Scrolling imparts sway kick to floating garments!
      for (const ac of offerActors) ac.v += clamp(dx * 0.08, -14, 14);
    }
  });
  const endOfDrag = () => { ofDrag = null; };
  addEventListener('pointerup', endOfDrag);
  addEventListener('pointercancel', endOfDrag);

  /* ---------- Global Slow-Mo, Scroll Progress & Menu ---------- */
  $('#speedBtn').onclick = () => {
    const slow = timeScale === 1;
    timeScale = slow ? 0.35 : 1;
    B.classList.toggle('slow', slow);
    $('#speedBtn').setAttribute('aria-pressed', String(slow));
    $('#speedLbl').textContent = slow ? '0.35×' : '1×';
    announce(`Animation speed set to ${slow ? '0.35x slow motion' : 'normal speed'}`);
  };

  const mb = $('#menuBtn');
  const menu = o => { $('#menu').classList.toggle('on', o); mb.setAttribute('aria-expanded', String(o)); };
  mb.onclick = e => { e.stopPropagation(); menu(!$('#menu').classList.contains('on')); };
  D.addEventListener('click', () => menu(false));

  $$('nav a, footer a').forEach(a => {
    const href = a.getAttribute('href');
    if (href && href.startsWith('#')) {
      a.onclick = e => { e.preventDefault(); D.querySelector(href)?.scrollIntoView({behavior: RM ? 'auto' : 'smooth'}); };
    }
  });
  $('#toTop').onclick = () => scrollTo({top: 0, behavior: RM ? 'auto' : 'smooth'});

  const scrollProg = $('#scrollProgress');
  addEventListener('scroll', () => {
    const maxScroll = Math.max(1, D.documentElement.scrollHeight - innerHeight);
    scrollProg.style.transform = `scaleX(${clamp(scrollY / maxScroll, 0, 1)})`;
  }, {passive: true});

  const navSpy = new IntersectionObserver(entries => {
    entries.forEach(en => {
      if (en.isIntersecting) {
        const id = en.target.id;
        $$('.nav-links a').forEach(a => a.classList.toggle('active', a.dataset.nav === id));
      }
    });
  }, {threshold: 0.35});
  ['rail', 'looks', 'offers'].forEach(id => { const el = D.getElementById(id); if (el) navSpy.observe(el); });

  const revObs = new IntersectionObserver(entries => {
    entries.forEach(en => { if (en.isIntersecting) en.target.classList.add('in'); });
  }, {threshold: 0.12});
  $$('.reveal').forEach(el => revObs.observe(el));

  /* ---------- Custom Cursor Label ---------- */
  const curEl = $('#cur');
  let cx = 0, cy = 0, mx = 0, my = 0, con = false, lab = '';
  const setC = (t, red) => {
    if (t === lab) return;
    lab = t; con = !!t;
    if (t) { curEl.textContent = t; curEl.style.backgroundColor = red ? 'var(--accent)' : 'var(--ink)'; }
    curEl.style.opacity = t ? 0.94 : 0;
    wake();
  };

  if (matchMedia('(hover:hover)').matches) {
    PH.add((dt, rawDt) => {
      if (!con && Math.hypot(mx - cx, my - cy) < 0.3) return false;
      const k = 1 - Math.exp(-rawDt * 13);
      cx += (mx - cx) * k; cy += (my - cy) * k;
      curEl.style.transform = `translate(${cx}px,${cy}px)`;
      return Math.hypot(mx - cx, my - cy) > 0.3;
    });
    const read = t => {
      if (!t || !t.closest) return setC('');
      if ($('#drawer').classList.contains('on')) return setC('');
      if (t.closest('nav,#piece,#back,#cols,#all,#lkBuyNow,#filterBar,#gustBtn,#lookControls,#siteFooter,#drawer,.of-buy,.of-head,.of-bar-row')) return setC('');
      if (t.closest('.of-card')) return setC('SWAY', 1);
      if (t.closest('#heroBox .slot')) return setC('ZOOM');
      if (t.closest('#rackBig .slot') && open === null) return setC('VIEW', 1);
      const m = t.closest('.model');
      if (m) return Math.abs(m.d) < 0.5 ? setC('') : setC('VIEW', 1);
      if (t.closest('#rack .slot')) return setC('ADD', 1);
      if (t.closest('#stage') || (t.closest('#rail') && open === null)) return setC('DRAG');
      setC('');
    };
    addEventListener('pointermove', e => {
      if (e.pointerType !== 'mouse') return;
      const dx = e.clientX - mx;
      if (!lab) { cx = e.clientX; cy = e.clientY; }
      mx = e.clientX; my = e.clientY; read(e.target);
      const s = e.target.closest && e.target.closest('#rackBig .slot');
      if (s && open === null && !drag) s.v += clamp(-dx, -28, 28) * 1.9;
      wake();
    });
    addEventListener('scroll', () => read(D.elementFromPoint(mx, my)), {passive: true});
    D.addEventListener('pointerleave', () => setC(''));
  }

  /* ---------- Resize & Start ---------- */
  let rs = 0, lw = 0, lh = 0;
  addEventListener('resize', () => {
    clearTimeout(rs);
    rs = setTimeout(() => {
      if (innerWidth === lw && Math.abs(innerHeight - lh) < (C ? 120 : 1)) return;
      lw = innerWidth; lh = innerHeight;
      if (busy || addR.busy || addL.busy || mv) { pendingResize = true; return; }
      layout();
      updateOffersProgress();
    }, 160);
  });

  function enter() {
    B.classList.remove('pre');
    if (RM) return;
    const y1 = slots[0].y;
    slots.forEach((e, k) => {
      const y0 = -e.h - 20 * U;
      e.y = y0;
      const f = q => { e.y = lerp(y0, y1, eDrop(q)); };
      f(0);
      tw(0.9, f, {d: 0.1 + Math.min(k, 10) * 0.06, e: () => { e.v = 20; wake(); }});
    });
    drawRail();
    homes.forEach(h => (h.style.opacity = 0));
    tw(0.6, k => homes.forEach(h => (h.style.opacity = eIO(k))), {d: 0.65});
  }

  const go = (() => { let done = false; return () => { if (!done) { done = true; enter(); } }; })();

  buildOffersSection();
  syncCartUI();
  layout();
  lw = innerWidth;
  lh = innerHeight;
  Promise.all([firstCut, D.fonts.load('700 40px Archivo').catch(() => {})]).then(go);
  setTimeout(go, 4500);
  D.fonts.ready.then(() => open === null && !mv && fillRack(curLookG(), 0));
  wake();
})();
