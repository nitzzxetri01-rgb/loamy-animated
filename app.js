(() => {
  'use strict';

  const $ = s => document.querySelector(s);
  const $$ = s => [...document.querySelectorAll(s)];
  const D = document;
  const B = D.body;
  const RM = matchMedia('(prefers-reduced-motion:reduce)').matches;

  /* ---------- Local Sprite Sheets ---------- */
  const HALF = {
    ga: 'assets/ga_half.webp',
    gb: 'assets/gb_half.webp',
    ba: 'assets/ba_half.webp',
    bb: 'assets/bb_half.webp',
  };
  const SM = Math.min(innerWidth, innerHeight) * Math.min(devicePixelRatio || 1, 3) < 1100 && innerWidth < 820;
  const SH = {
    ga: ['assets/ga.webp', 3504, 2336],
    gb: ['assets/gb.webp', 3504, 2336],
    ba: ['assets/ba.webp', 3504, 2336],
    bb: ['assets/bb.webp', 3504, 2336],
    fa: ['assets/fa.webp', 2048, 1360],
    fb: ['assets/fb.webp', 2048, 1360],
    ka: ['assets/ka.webp', 2048, 1360],
    kb: ['assets/kb.webp', 2048, 1360],
    to: ['assets/to.webp', 2048, 1360],
    bu: ['assets/bu.webp', 2048, 1360],
    ct: ['assets/custom_track.webp', 1440, 1020],
  };

  /* ---------- Garment, Bundle & Look Catalog ---------- */
  const G = [
    {n:'Chore Coat',cat:'Coats',grp:'Coats',f:['ga',196,44,972,1080],b:['ba',192,28,968,1080],h:252,c:[191,268,108,92],p:290,m:'Olive cotton canvas, roomy cut,<br>three patch pockets, horn buttons',s:'Durable cotton canvas. Roomy fit, working pockets.',t:'A hardwearing coat for wet mornings,<br>in a canvas that softens with use.',k:'100% cotton',z:['XS','S','M','L']},
    {n:'Clay Overshirt',cat:'Shirts',grp:'Shirts',f:['ga',1388,44,2112,1080],b:['ba',1376,28,2124,1092],h:252,c:[191,270,117,96],p:165,m:'Brushed cotton twill, straight cut,<br>chest pocket, curved hem',s:'Brushed cotton twill. Straight cut, curved hem.',t:'An easy layer for cool evenings,<br>dyed the colour of a flowerpot.',k:'100% cotton',z:['S','M','L','XL']},
    {n:'Allotment Dungaree',cat:'Dungarees',grp:'Utility',f:['ga',2736,20,3104,1128],b:['ba',2728,12,3112,1132],h:405,big:1,c:[[88,167],[121,152],[152,230],[183,300],[273,300],[300,235],[333,152],[367,165],[362,215],[330,300],[460,300],[460,1385],[0,1385],[0,300],[122,300],[98,215]],p:245,m:'Washed denim twill, relaxed cut,<br>utility pockets, adjustable straps',s:'Washed denim twill. Relaxed, with utility pockets.',t:'A hardwearing dungaree for garden work,<br>in a washed denim that softens with use.',k:'100% cotton',z:['XS','S','M','L']},
    {n:'Bench Apron',cat:'Aprons',grp:'Utility',f:['ga',360,1200,812,2296],b:['ba',352,1196,816,2300],h:330,big:1,c:[[0,300],[20,270],[60,225],[135,232],[140,200],[175,138],[181,165],[163,268],[306,268],[306,225],[287,140],[318,185],[342,270],[460,300],[460,1116],[0,1116]],p:95,m:'Heavy cream canvas, leather strap,<br>two deep pockets, long ties',s:'Heavy cream canvas. Leather strap, deep pockets.',t:'A long apron for potting and pruning,<br>with room for twine and a trowel.',k:'100% cotton',z:['ONE','TALL']},
    {n:'Striped Shirt',cat:'Shirts',grp:'Shirts',f:['ga',1388,1204,2116,2276],b:['ba',1384,1196,2116,2284],h:257,c:[187,271,118,90],p:115,m:'Striped cotton poplin, easy cut,<br>button-down collar, one pocket',s:'Cotton poplin. Breathable, easy movement.',t:'A light shirt for hot greenhouses,<br>cut long enough to stay tucked in.',k:'100% cotton',z:['XS','S','M','L']},
    {n:'Moss Trouser',cat:'Trousers',grp:'Trousers',f:['ga',2664,1180,3176,2296],b:['ba',2656,1176,3184,2300],h:345,big:1,c:[113],p:185,m:'Dense cotton drill, wide leg,<br>double pleats, side pockets',s:'Dense cotton drill. Pleated, with a wide leg.',t:'A wide trouser that bends when you do,<br>pleated at the waist for easy kneeling.',k:'100% cotton',z:['34','36','38','40']},
    {n:'Quilted Vest',cat:'Vests',grp:'Utility',f:['gb',392,20,1020,1056],b:['bb',388,20,1020,1056],h:232,c:[165,297,150,116],p:175,m:'Diamond quilted cotton, light fill,<br>corduroy binding, two pockets',s:'Diamond quilted cotton. Light, with a warm fill.',t:'A warm layer that leaves arms free,<br>for digging on a frosty morning.',k:'Cotton, wool fill',z:['XS','S','M','L']},
    {n:'Cream Jumper',cat:'Knitwear',grp:'Knitwear',f:['gb',1360,20,2136,1072],b:['bb',1360,20,2144,1068],h:254,c:[183,280,117,93],p:160,m:'Undyed lambswool, relaxed cut,<br>ribbed collar, cuffs and hem',s:'Undyed lambswool. Relaxed, with ribbed cuffs.',t:'A soft jumper in its natural colour,<br>knitted thick enough for March.',k:'100% lambswool',z:['S','M','L','XL']},
    {n:'Canvas Trouser',cat:'Trousers',grp:'Trousers',f:['gb',2540,28,3068,1120],b:['bb',2532,20,3072,1124],h:340,big:1,c:[121],p:195,m:'Sturdy cotton canvas, wide leg,<br>front pleats, turn-up length',s:'Sturdy cotton canvas. Relaxed, wide leg.',t:'A sturdy trouser for muddy borders,<br>long enough to turn up twice.',k:'100% cotton',z:['34','36','38','40']},
    {n:'Field Jacket',cat:'Coats',grp:'Coats',f:['gb',232,1156,1152,2244],b:['bb',236,1148,1156,2244],h:264,c:[203,266,92,78],p:320,m:'Waxed navy cotton, corduroy collar,<br>four flap pockets, storm cuffs',s:'Waxed navy cotton. Four pockets, cord collar.',t:'A waxed jacket for all-day drizzle,<br>and it gets better every season.',k:'Waxed cotton',z:['S','M','L','XL']},
    {n:'Ochre Cardigan',cat:'Knitwear',grp:'Knitwear',f:['gb',1336,1156,2160,2232],b:['bb',1328,1148,2168,2232],h:260,c:[183,276,118,92],p:210,m:'Chunky lambswool rib, easy cut,<br>two pockets, horn buttons',s:'Chunky lambswool rib. Easy, with two pockets.',t:'A chunky cardigan for the last light,<br>with pockets for seed packets.',k:'100% lambswool',z:['XS','S','M','L']},
    {n:'Kneeler Trouser',cat:'Trousers',grp:'Trousers',f:['gb',2544,1156,3068,2296],b:['bb',2540,1148,3072,2296],h:350,big:1,c:[119],p:190,m:'Charcoal moleskin, straight leg,<br>patch pockets, doubled knees',s:'Charcoal moleskin. Straight, with doubled knees.',t:'A tough trouser with doubled knees,<br>made for time spent on the ground.',k:'Cotton moleskin',z:['30','32','34','36']},
    {n:'Track Jacket',cat:'Coats',grp:'Coats',f:['ct',20,20,824,974],b:['ct',20,20,824,974],bu:['ct',880,380,1400,690],h:258,c:[[0,50],[460,50],[460,546],[0,546]],hanger:'coat',frontOnly:true,p:260,m:'Black mesh & twill, red inner collar,<br>moulded shoulder caps, chevron sleeves',s:'Structured track jacket. Red collar, mesh panels.',t:'A racing-cut jacket with red stand collar,<br>chevron sleeves and stitched chest badges.',k:'Technical twill & mesh',z:['XS','S','M','L','XL']},
  ];
  // Visual rail order puts the newly added Track Jacket first while preserving G[0..11] indices for Looks & Motion Lab
  const RAIL_ORDER = [12, 0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11];

  const BU = [
    [12,124,504,420],[520,120,1016,416],[1032,124,1528,416],[1544,120,2036,428],
    [12,560,504,852],[524,588,1012,856],[1032,556,1524,852],[1544,572,2040,852],
    [12,1020,504,1280],[524,988,1016,1280],[1032,996,1528,1280],[1544,1028,2036,1284],
  ];

  const L = [
    {f:['fa',72,40,632,1320],b:['ka',140,32,720,1332],cx:[405,372],g:[0,4,8],w:'HER',a:'Woman in a chore coat, striped shirt and canvas trousers, carrying a watering can'},
    {f:['fa',1412,52,1916,1316],b:['ka',1384,32,1892,1332],cx:[1650,1652],g:[1,3],w:'HIM',a:'Man in a clay overshirt and canvas apron, carrying a trowel'},
    {f:['fb',48,20,608,1340],b:['kb',132,16,668,1340],cx:[398,356],g:[6,7,5],w:'HER',a:'Woman in a quilted vest, cream jumper and moss trousers, carrying a basket'},
    {f:['fb',752,8,1272,1340],b:['kb',744,8,1284,1340],cx:[1030,1000],g:[9,7,11],w:'HIM',a:'Man in a waxed field jacket, cream jumper and kneeler trousers, with a garden fork'},
    {f:['fb',1440,32,1928,1340],b:['kb',1412,28,1916,1340],cx:[1675,1676],g:[10,4,5],w:'HER',a:'Woman in an ochre cardigan, striped shirt and moss trousers, carrying a potted herb'},
    {f:['fa',796,40,1248,1316],b:['ka',784,28,1240,1332],cx:[1024,1012],g:[2,7],w:'HIM',a:'Man in denim dungarees and a cream jumper, carrying seedlings'},
  ];

  const NUM = {2:'TWO', 3:'THREE'};
  const HANG = ['to',1092,128,1976,660];
  const CLIP = ['to',1124,820,1944,1240];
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

  const CURVES = {
    eMove: {pts:[0.36, 0, 0.1, 1], fn: bez(0.36, 0, 0.1, 1), desc:'Lifts a garment from its hook onto center stage and hangs it back.'},
    eOut:  {pts:[0.2, 0.6, 0.2, 1], fn: bez(0.2, 0.6, 0.2, 1), desc:'Snaps a dragged look carousel into place and settles tote angles.'},
    eIn:   {pts:[0.5, 0, 0.9, 0.6], fn: bez(0.5, 0, 0.9, 0.6), desc:'Drops outgoing mini-rack garments off screen with gravity feel.'},
    eIO:   {pts:[0.45, 0, 0.3, 1], fn: bez(0.45, 0, 0.3, 1), desc:'Coordinates cross-fades, front/back garment flips, and panel reveals.'},
    eRise: {pts:[0.32, 0.06, 0.3, 1.09], fn: bez(0.32, 0.06, 0.3, 1.09), desc:'Overshoots the canvas tote upward above the floor line (y2 = 1.09).'},
    eDrop: {pts:[0.34, 0.08, 0.22, 1], fn: bez(0.34, 0.08, 0.22, 1), desc:'Staggers garments descending onto the steel rail on load and look change.'},
  };
  const eMove = CURVES.eMove.fn;
  const eOut = CURVES.eOut.fn;
  const eIn = CURVES.eIn.fn;
  const eIO = CURVES.eIO.fn;
  const eRise = CURVES.eRise.fn;
  const eDrop = CURVES.eDrop.fn;

  let timeScale = 1;
  let springK = 68;
  let dampC = 7.2;

  const TW = new Set();
  const PH = new Set();
  let raf = 0;
  let last = 0;

  function tick(now) {
    raf = 0;
    const rawDt = Math.min(0.034, (now - last) / 1000 || 0.016);
    last = now;
    const dt = rawDt * timeScale;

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
    if (TW.size || live) wake();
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

  function announce(msg) {
    const el = $('#srAnnounce');
    if (el) el.textContent = msg;
  }

  /* ---------- Sprite-Sheet Cutting Pipeline (Worker + Fallback) ---------- */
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
      c.shadowColor = 'rgba(40,28,24,.26)';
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

  const cut = (k, list, half) => {
    const cuts = list
      .filter(([s, h]) => {
        const o = BM.get(s.join());
        return !o || (o.want || 0) < h * DPR * 0.8;
      })
      .map(([s, h]) => [s.join(), ...s.slice(1), h * DPR]);
    if (!cuts.length) return Promise.resolve();
    const m = {
      id: ++jid,
      url: new URL(HALF[k] && (half || SM) ? HALF[k] : SH[k][0], D.baseURI).href,
      w: SH[k][1],
      cuts,
    };
    const p = wk
      ? new Promise(r => {
          JOB.set(m.id, {m, r});
          wk.postMessage(m);
        })
      : cutSheetFallback(m, got).catch(() => {});
    return p.then(() =>
      cuts.forEach(c => {
        const b = BM.get(c[0]);
        if (b) b.want = c[5];
      })
    );
  };

  function warm() {
    const by = k =>
      G.map((g, i) => [g, HB(i).h])
        .filter(([g]) => g.f[0] === k || g.b[0] === k)
        .map(([g, h]) => [g.f[0] === k ? g.f : g.b, h]);
    const lk = k =>
      L.filter(l => l.f[0] === k || l.b[0] === k).map(l => [l.f[0] === k ? l.f : l.b, geo.h]);
    const T = 352 * U;
    const S = C ? U * 0.78 : U;
    const first = Promise.all([
      ...['ga', 'gb'].map(k =>
        cut(
          k,
          G.filter(g => g.f[0] === k).map(g => [g.f, g.h * S]),
          true
        )
      ),
      cut('ct', [[G[12].f, Math.max(G[12].h * S, HB(12).h)], [G[12].bu, T * 0.55]]),
    ]);
    first.then(() =>
      Promise.all([
        cut('fa', lk('fa')),
        cut('fb', lk('fb')),
        cut('to', [[['to', ...TB], T], [HANG, T * 0.6], [CLIP, T * 0.4]]),
        cut('bu', BU.map(b => [['bu', ...b], T * 0.5])),
        ...['ga', 'gb', 'ba', 'bb'].map(k => cut(k, by(k))),
        cut('ka', lk('ka')),
        cut('kb', lk('kb')),
      ]).then(() => {
        B.classList.add('warm');
        refreshDrawerThumbs();
        buildLabSprites();
      })
    );
    return first;
  }

  /* ---------- Hanger Removal & Pendulum Helpers ---------- */
  function noHanger(g) {
    const [, x0, y0, x1, y1] = g.f;
    const H4 = ((y1 - y0) / (x1 - x0)) * 460;
    const P = p => `${p[0] / 4.6}% ${(p[1] / H4) * 100}%`;
    const c = g.c;
    if (Array.isArray(c[0])) return `polygon(${c.map(P).join()})`;
    if (c.length === 1) return `inset(${(c[0] / H4) * 100}% 0 0 0)`;
    const [l, r, lo, mid] = c;
    const m = (l + r) / 2;
    const q = (r - l) / 4;
    return `polygon(${[
      [0, 0], [l, 0], [l, lo - 22], [l + 3, lo],
      [l + q, mid + (lo - mid) * 0.4], [m, mid], [r - q, mid + (lo - mid) * 0.4],
      [r - 3, lo], [r, lo - 22], [r, 0], [460, 0], [460, H4], [0, H4],
    ].map(P).join()})`;
  }

  function slot(i, h, both) {
    const g = G[i];
    const e = D.createElement('button');
    const sp = Math.round(20 * U);
    const f = sprite(g.f, h, sp);
    const bh = (h * (g.b[4] - g.b[2])) / (g.f[4] - g.f[2]);
    const b = both && !g.frontOnly ? sprite(g.b, bh, sp) : Object.assign(D.createElement('i'), {w: f.w});
    const s = D.createElement('div');
    const clip = g.hanger !== 'coat' && g.c.length === 1;
    const strap = g.hanger !== 'coat' && Array.isArray(g.c[0]);
    const hg = sprite(
      clip ? CLIP : HANG,
      clip ? f.w * (i === 5 ? 0.72 : 0.775) * 0.512 : strap ? f.w * 0.86 * 0.602 : h * 0.3
    );
    e.className = 'slot';
    e.type = 'button';
    e.setAttribute('aria-label', g.n);
    s.className = 'gs';
    hg.classList.add('hg');
    hg.style.left = (f.w - hg.w) / 2 + 'px';
    b.style.left = (f.w - b.w) / 2 + 'px';
    b.style.opacity = 0;
    s.append(f, b);
    e.append(hg, s);
    e.style.width = f.w + 'px';
    e.style.height = h + 'px';
    Object.assign(e, {i, w: f.w, h, fr: f, bk: b, gs: s, a: 0, v: 0, x: 0, y: 0, flip: 0});
    return e;
  }

  const put = e => {
    const t = `translate(${e.x}px,${e.y}px) rotate(${e.a}deg)`;
    if (t !== e._t) e.style.transform = e._t = t;
  };

  function swing(e, push, dt) {
    e.v += (-springK * e.a - dampC * e.v + push) * dt;
    e.a = clamp(e.a + e.v * dt, -14, 14);
    return Math.abs(e.a) > 0.02 || Math.abs(e.v) > 0.1;
  }

  function flipTo(o, on) {
    if (o.flip === on) return;
    o.flip = on;
    kill(o.ftw);
    const a0 = +o.bk.style.opacity;
    const a1 = on ? 1 : 0;
    o.ftw = tw(0.24, k => {
      const q = lerp(a0, a1, eIO(k));
      const bl = Math.sin(Math.PI * k) * 5;
      o.bk.style.opacity = q;
      o.fr.style.opacity = 1 - (q > 0.5 ? (q - 0.5) * 2 : 0);
      (o.fx || o.gs).style.filter = k < 1 ? `blur(${bl * U}px)` : '';
    });
  }

  /* ---------- Interactive Tote Bag State & Drawer ---------- */
  const nEl = $('#n');
  const pick = G.map((g, i) => (g.z.length > 2 ? ([2, 1, 2, 0, 1, 2, 1, 1, 2, 1, 2, 1, 2][i] ?? 0) : 0));

  // Initial tote contents match badge count honestly (2 pieces)
  const cart = [
    {id: 0, size: 'M', qty: 1},
    {id: 8, size: '38', qty: 1},
  ];

  const totalCount = () => cart.reduce((acc, it) => acc + it.qty, 0);

  function addToCart(garmentIdx, sizeIdx) {
    const size = G[garmentIdx].z[sizeIdx != null ? sizeIdx : pick[garmentIdx]];
    const existing = cart.find(x => x.id === garmentIdx && x.size === size);
    if (existing) existing.qty += 1;
    else cart.push({id: garmentIdx, size, qty: 1});
    syncCartUI();
    announce(`Added ${G[garmentIdx].n}, size ${size} to tote.`);
  }

  function syncCartUI() {
    const cnt = totalCount();
    nEl.textContent = cnt;
    const list = $('#drawerList');
    const empty = $('#drawerEmpty');
    const foot = $('#drawerFoot');
    const checkoutMsg = $('#checkoutMsg');
    checkoutMsg.hidden = true;

    if (!cart.length) {
      list.innerHTML = '';
      empty.hidden = false;
      foot.style.display = 'none';
      return;
    }

    empty.hidden = true;
    foot.style.display = 'flex';
    list.innerHTML = '';

    let subtotal = 0;
    cart.forEach((item, idx) => {
      const g = G[item.id];
      subtotal += g.p * item.qty;

      const row = D.createElement('div');
      row.className = 'd-item';

      const thumb = D.createElement('div');
      thumb.className = 'd-thumb';
      const cv = sprite(g.f, 70);
      thumb.append(cv);

      const info = D.createElement('div');
      info.className = 'd-info';
      info.innerHTML = `
        <div class="d-top">
          <h3>${g.n}</h3>
          <span class="d-price">€${g.p * item.qty}</span>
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

      row.append(thumb, info);
      list.append(row);

      info.querySelector('[data-act="dec"]').onclick = () => {
        if (item.qty > 1) {
          item.qty -= 1;
          syncCartUI();
        } else {
          row.classList.add('removing');
          setTimeout(() => {
            cart.splice(idx, 1);
            syncCartUI();
          }, RM ? 10 : 220);
        }
      };
      info.querySelector('[data-act="inc"]').onclick = () => {
        item.qty += 1;
        syncCartUI();
      };
      info.querySelector('[data-act="rm"]').onclick = () => {
        row.classList.add('removing');
        setTimeout(() => {
          cart.splice(idx, 1);
          syncCartUI();
        }, RM ? 10 : 220);
      };
    });

    const hasSaving = cnt >= 2;
    const finalTotal = hasSaving ? Math.round((subtotal * 0.93) / 5) * 5 : subtotal;
    const saving = subtotal - finalTotal;

    $('#dItems').textContent = cnt;
    $('#dSaveRow').hidden = !hasSaving;
    $('#dSave').textContent = `−€${saving}`;
    $('#dTotal').textContent = `€${finalTotal}`;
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
    if (on) {
      syncCartUI();
      setC('');
      $('#drawerClose').focus();
    } else {
      $('#toteBtn').focus({preventScroll: true});
    }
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
      msg.textContent = `${cnt} piece${cnt === 1 ? '' : 's'} packed in canvas tote · demo complete.`;
      msg.hidden = false;
      nEl.animate([{transform: 'scale(1.38)'}, {transform: 'none'}], {duration: 380, easing: 'ease-out'});
      setTimeout(() => {
        btn.textContent = 'PACK & DISPATCH';
      }, 1900);
    }, 520);
  };

  /* ---------- Signature Tote-Drop Animation Engine ---------- */
  function Adder(layer, place) {
    const q = [];
    let homing = 0;
    let state = 'idle';
    let job = null;
    let tote = null;
    let hold = null;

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
      if (!job) {
        state = 'idle';
        return;
      }
      state = 'in';
      job.got = 0;
      const t = (tote = build());
      const J = job;
      t.style.visibility = 'visible';
      pose(t, 0, t.h * 1.2, -13, 1, 1);

      tw(
        0.62,
        k => {
          const y = eRise(k);
          pose(t, 0, lerp(t.h * 1.2, 0, y), lerp(-13, 0, eOut(k)), 1, 1);
        },
        {d: 0.12}
      );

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

      tw(
        0.56,
        k => {
          if (!F) {
            const s = it.src;
            const r0 = layer.getBoundingClientRect();
            const r = s.getBoundingClientRect();
            w = s.w;
            h = s.h;
            F = sprite(s.flip ? g.b : g.f, h);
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
            F.r0 = it.src;
          }
          const e = eIO(k);
          const dir = Math.sign(t.px - sx) || 1;
          const lift = Math.sin(Math.PI * k) * Math.min(70 * U, h * 0.16);
          F.style.transform = `translate(${lerp(sx, t.px, e)}px,${lerp(sy, ty, e) - lift}px) rotate(${dir * 15 * Math.sin(Math.PI * Math.pow(k, 0.85))}deg) scale(${lerp(1, s1, e)})`;
        },
        {
          d,
          e: () => {
            // Slip visually between rear and front tote layers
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

            const buSrc = g.bu || ['bu', ...BU[it.i]];
            const b = sprite(
              buSrc,
              (t.w * 0.74 * (buSrc[4] - buSrc[2])) / (buSrc[3] - buSrc[1])
            );
            b.className = 'sp bun';
            b.style.cssText += `;left:${(t.w - b.w) / 2}px;top:${t.h * 0.535 - b.h}px;opacity:0;transform-origin:50% 100%`;
            t.insertBefore(b, F);
            const old = [...t.querySelectorAll('.bun.sp')].filter(x => x !== b);

            tw(
              0.4,
              k => {
                const e = eIn(k) * 0.35 + eIO(k) * 0.65;
                const y = lerp(y0, y1, e);
                const bo = Math.min(lerp(bot0, bot1, e * 1.4), bot1);
                at(y, (bo - y) / (h * s1), 1 - seg(k, 0.72, 1));
                const m = seg(k, 0.62, 1);
                b.style.opacity = m;
                b.style.transform = `scale(${lerp(0.86, 1, eOut(m))},${lerp(1.25, 1, eOut(m))})`;
                old.forEach(o => (o.style.opacity = 1 - m));
                t.front.style.transform = t.word.style.transform = `scaleY(${1 - 0.015 * Math.sin(Math.PI * seg(k, 0.5, 1))})`;
              },
              {
                d: 0.26,
                e: () => {
                  F.remove();
                  old.forEach(o => o.remove());
                  done();
                },
              }
            );
          },
        }
      );
    }

    function leave() {
      if (state !== 'hold') return;
      state = 'out';
      const t = tote;
      const J = job;
      const r0 = layer.getBoundingClientRect();
      const c = nEl.getBoundingClientRect();
      const dx = c.left + c.width / 2 - r0.left - t.px;
      const dy = c.top + c.height / 2 - r0.top - (t.top + t.h);

      tw(
        0.42,
        k => {
          const e = eIO(k);
          pose(t, lerp(0, dx, e), lerp(0, dy, e), 4 * Math.sin(Math.PI * k), lerp(1, 0.12, e), 1 - seg(k, 0.7, 1));
        },
        {
          e: () => {
            t.remove();
            J.items.forEach(it => addToCart(it.i, it.sz));
            nEl.animate([{transform: 'scale(1.38)'}, {transform: 'none'}], {duration: 360, easing: 'ease-out'});
            home(J);
            run();
          },
        }
      );
    }

    function home(J) {
      homing++;
      J.items.forEach((it, n) => {
        const s = it.src;
        tw(
          0.45,
          k => {
            if (!s.classList.contains('empty') && k === 0) return;
            s.classList.remove('empty');
            s.gs.style.opacity = seg(k, 0, 0.6);
            s.gs.style.transform = `translateY(${lerp(-26 * U, 0, eOut(k))}px)`;
          },
          {
            d: q.length || n ? 0.1 * n : 0.25,
            e: () => {
              s.v += 38;
              wake();
              if (n === J.items.length - 1) {
                homing--;
                J.btns.forEach(b => b.done());
                if (layer.id === 'flyLooks') touch();
              }
            },
          }
        );
      });
    }

    return {
      add(items, btns) {
        items = items
          .filter(
            it =>
              !it.src.classList.contains('empty') &&
              !q
                .concat(job && state !== 'idle' ? job : [])
                .some(j => j.items.some(x => x.src === it.src && !(j === job && state === 'out')))
          )
          .map(it => ({...it, sz: pick[it.i]}));
        if (!items.length) return;
        btns.forEach(b => b.start());
        q.push({items, btns});
        if (state === 'idle') run();
        else if (state === 'hold') {
          kill(hold);
          leave();
        }
      },
      get busy() {
        return state !== 'idle' || homing > 0;
      },
    };
  }

  function button(el, base) {
    const o = el.firstElementChild || el;
    return {
      start() {
        el.classList.add('on');
        o.textContent = 'ADDING';
      },
      label(t) {
        o.textContent = t;
      },
      done() {
        el.classList.remove('on');
        o.textContent = base;
      },
    };
  }

  /* ---------- Layout & Shared References ---------- */
  const railS = $('#rail');
  const box = $('#rackBig');
  const heroBox = $('#heroBox');
  const bar = $('#bar');
  const piece = $('#piece');
  const back = $('#back');
  const homes = $$('.home');
  const looksS = $('#looks');
  const stage = $('#stage');
  const rack = $('#rack');
  const cols = $('#cols');
  const railThumb = $('#railThumb');

  let slots = [];
  let rx = 0;
  let rxT = 0;
  let rmin = 0;
  let railY = 0;
  let open = null;
  let hero = null;
  let M = [];
  let P = 0;
  let geo = {};
  let rackS = [];
  let activeFilter = 'All';
  let pendingResize = false;

  const isVisibleInFilter = i => activeFilter === 'All' || G[i].grp === activeFilter;

  function layout() {
    W = D.documentElement.clientWidth;
    H = innerHeight;
    C = W < 820 || W / H < 1 || H < 520;
    B.classList.toggle('compact', C);
    U = C ? Math.max(0.86, Math.min(W / 390, H / 780)) : Math.min(W / 1440, H / 900);

    const S = C ? U * 0.78 : U;
    const m = (C ? 18 : 45) * U;
    railY = C ? (108 + clamp((Math.max(H / U, 700) - 700) * 0.28, 0, 56)) * U : 158 * U;
    bar.style.top = railY + 'px';

    box.textContent = '';
    slots = G.map((g, i) => slot(i, g.h * S));
    RAIL_ORDER.forEach(i => box.append(slots[i]));
    positionRailSlots(false);

    $('#hint').style.top = C ? railY + 322 * U + 'px' : '';

    if (open !== null) {
      const i = open;
      heroBox.textContent = '';
      hero = makeHero(i);
      hero.style.transform = `translate(${hero.x}px,${hero.y}px)`;
      slots[i].style.visibility = 'hidden';
      slots.forEach((e, j) => (e.style.opacity = dim(e, j)));
      grow();
    }

    // Looks stage
    const sw = C ? W : W - (550 + 45 + 40) * U;
    const sh = C ? 450 * U : H;
    stage.style.width = sw + 'px';
    stage.style.height = sh + 'px';
    geo = C
      ? {fx: W / 2, dx: Math.min(W * 0.345, 190 * U), fl: 438 * U, h: 368 * U, s: 0.56, tx: W / 2 + Math.min(W * 0.26, 140 * U), th: 192 * U}
      : {fx: sw * 0.485, dx: sw * 0.336, fl: H - 96 * U, h: 706 * U, s: 0.56, tx: sw * 0.785, th: 294 * U};

    firstCut = warm();
    M.forEach(e => e.remove());
    M = L.map((l, i) => {
      const e = D.createElement('button');
      const full = geo.h;
      const f = sprite(l.f, full);
      const b = sprite(l.b, full * 1.012);
      const r = full / (l.f[4] - l.f[2]);
      const rb = (full * 1.012) / (l.b[4] - l.b[2]);
      const fx = D.createElement('div');
      e.type = 'button';
      e.className = 'model';
      e.setAttribute('aria-label', l.a);
      const bw = 330 * r;
      e.style.width = bw + 'px';
      e.style.height = full + 'px';
      f.style.left = bw / 2 - (l.cx[0] - l.f[1]) * r + 'px';
      b.style.left = bw / 2 - (l.cx[1] - l.b[1]) * rb + 'px';
      b.classList.add('bk');
      fx.style.cssText = 'position:absolute;inset:0;pointer-events:none';
      fx.append(f, b);
      e.append(fx);
      stage.append(e);
      return Object.assign(e, {i, bw, fr: f, bk: b, fx, flip: 0});
    });

    drawLooks();
    fillRack(cur(), 0);
    buildLookDots();
    updateLookMeta();
  }

  function positionRailSlots(animate = true) {
    const m = (C ? 18 : 45) * U;
    const vis = RAIL_ORDER.map(i => slots[i]).filter(e => isVisibleInFilter(e.i));
    const refCount = Math.min(vis.length, 8);
    const spanW = vis.slice(0, refCount).reduce((a, e) => a + e.w, 0);
    const gap =
      vis.length <= 4
        ? Math.max(24 * U, (W - 2 * m - spanW) / (vis.length + 1))
        : C
        ? 12 * U
        : Math.max(8 * U, (W - m - 48 * U - spanW) / Math.max(1, refCount));

    let x = vis.length <= 4 ? (W - (spanW + gap * (vis.length - 1))) / 2 : m;
    if (x < m) x = m;

    RAIL_ORDER.forEach(i => {
      const e = slots[i];
      const show = isVisibleInFilter(i);
      const targetY = railY - 4 * U;
      if (show) {
        const targetX = x;
        x += e.w + gap;
        if (animate && !RM) {
          const sx = e.x0;
          const sy = e.y;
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
    const frac = clamp(W / (W - rmin), 0.16, 1);
    const pct = clamp(-rx / -rmin, 0, 1);
    const twPx = track.clientWidth || 1;
    const thumbW = frac * twPx;
    railThumb.style.width = thumbW + 'px';
    railThumb.style.transform = `translateX(${pct * (twPx - thumbW)}px)`;
  }

  const HB = i =>
    C
      ? {h: (G[i].big ? 332 : 300) * U, x: W / 2, y: (G[i].big ? 98 : 112) * U}
      : {h: (G[i].big ? 710 : 606) * U, x: W * 0.292, y: (G[i].big ? 104 : 116) * U};

  function makeHero(i) {
    const g = HB(i);
    const e = slot(i, g.h, true);
    e.x = g.x - e.w / 2;
    e.y = g.y;
    e.setAttribute('aria-label', 'Turn the ' + G[i].n);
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
    for (const e of slots) {
      e.x = e.x0 + rx;
      put(e);
    }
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
      rxT = 0;
      vx = 0;
      positionRailSlots(true);
      announce(`Showing ${cat} pieces.`);
    };
  });

  function sendRailGust() {
    let idx = 0;
    RAIL_ORDER.forEach(i => {
      const e = slots[i];
      if (!isVisibleInFilter(i)) return;
      const delay = idx * 0.055;
      idx++;
      tw(0.01, () => {}, {
        d: delay,
        e: () => {
          e.v += 58 + Math.random() * 24;
          wake();
        },
      });
    });
  }
  $('#gustBtn').onclick = sendRailGust;

  /* ---------- Rail Physics ---------- */
  let vx = 0;
  let drag = null;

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
    if (!RM) {
      for (const e of slots) {
        live = swing(e, clamp(v * 0.62, -520, 520), dt) || live;
      }
    }
    if (hero && !hero.mov) {
      live = swing(hero, 0, dt) || live;
      const zs = hero.zs || 1;
      const zy = hero.zy || 0;
      hero.style.transform = `translate(${hero.x}px,${hero.y + zy}px) rotate(${hero.a}deg) scale(${zs})`;
    }
    for (const e of rackS) {
      if (!e.mov && swing(e, 0, dt)) {
        live = true;
        put(e);
      }
    }
    drawRail();
    return live || (drag && drag.on) || Math.abs(vx) > 4;
  });

  /* ---------- Take Down / Step / Hang Back ---------- */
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
    const pos = RAIL_ORDER.indexOf(i);
    $('#pCat').textContent = g.cat;
    $('#pIdx').textContent = `${String((pos >= 0 ? pos : i) + 1).padStart(2, '0')} / ${G.length}`;
    $('#pName').textContent = g.n;
    $('#pMat').innerHTML = g.m;
    $('#pPrice').textContent = '€' + g.p;
    $('#pCopy').innerHTML = g.t;
    $('#pComp').textContent = g.k;
    $('#pTurn').textContent = g.frontOnly ? 'DETAIL ZOOM' : 'SEE THE BACK';
    $('#pHint').innerHTML = g.frontOnly
      ? 'Front photo supplied. Press F for detail zoom.<br>A adds to tote. Esc hangs it back.'
      : 'Drag sideways or press F to flip. &larr;/&rarr; to step.<br>A adds to tote. Esc hangs it back.';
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
    busy = true;
    vx = 0;
    rxT = rx;
    open = i;
    setC('');
    fill(i);
    const s = slots[i];
    hero = makeHero(i);
    hero.mov = 1;
    hero.zs = 1;
    hero.zy = 0;
    grow();
    if (C && railS.getBoundingClientRect().top < 0) scrollTo({top: railS.offsetTop, behavior: 'smooth'});

    const k0 = s.h / hero.h;
    const x0 = s.x + s.w / 2 - hero.w / 2;
    const y0 = s.y;
    const a0 = s.a;
    const pose = e =>
      (hero.style.transform = `translate(${lerp(x0, hero.x, e)}px,${lerp(y0, hero.y, e)}px) rotate(${lerp(a0, 0, e) + 5 * Math.sin(Math.PI * e) * Math.sign(x0 - hero.x || 1)}deg) scale(${lerp(k0, 1, e)})`);
    pose(0);
    s.style.visibility = 'hidden';

    tw(0.34, k => homes.forEach(h => Object.assign(h.style, st(1 - eIO(k)))), {d: 0.02});
    tw(0.38, k => {
      const e = eIO(k);
      slots.forEach((q, j) => {
        if (isVisibleInFilter(j)) q.style.opacity = lerp(1, dim(q, j), e);
      });
      bar.style.opacity = lerp(1, 0.35, e);
    });
    tw(0.32, k => {
      Object.assign(piece.style, st(eIO(k)));
      Object.assign(back.style, st(eIO(k)));
    }, {d: 0.1});
    tw(0.72, k => pose(eMove(k)), {
      d: 0.28,
      e: () => {
        hero.mov = 0;
        hero.v = 14;
        busy = false;
        $('#pTurn').textContent = G[i].frontOnly ? 'DETAIL ZOOM' : 'SEE THE BACK';
        wake();
        checkDeferredResize();
      },
    });
  }

  function switchHero(dir) {
    if (busy || open === null || addR.busy) return;
    busy = true;
    const prevIdx = open;
    const curPos = Math.max(0, RAIL_ORDER.indexOf(open));
    const nextIdx = RAIL_ORDER[(curPos + dir + RAIL_ORDER.length) % RAIL_ORDER.length];
    slots[prevIdx].style.visibility = isVisibleInFilter(prevIdx) ? '' : 'hidden';
    slots[prevIdx].style.opacity = dim(slots[prevIdx], prevIdx);

    const oldHero = hero;
    oldHero.mov = 1;
    const nextHero = makeHero(nextIdx);
    nextHero.mov = 1;
    nextHero.zs = 1;
    nextHero.zy = 0;
    const shift = dir * 95 * U;

    open = nextIdx;
    fill(nextIdx);
    grow();
    slots[nextIdx].style.visibility = 'hidden';

    tw(0.36, k => {
      const e = eIO(k);
      oldHero.style.opacity = 1 - e;
      oldHero.style.transform = `translate(${oldHero.x - shift * e}px,${oldHero.y + (oldHero.zy || 0)}px) rotate(${-dir * 5 * e}deg) scale(${oldHero.zs || 1})`;
      nextHero.style.opacity = e;
      nextHero.style.transform = `translate(${nextHero.x + shift * (1 - e)}px,${nextHero.y}px) rotate(${dir * 5 * (1 - e)}deg)`;
    }, {
      e: () => {
        oldHero.remove();
        hero = nextHero;
        hero.mov = 0;
        hero.v = dir * 20;
        $('#pTurn').textContent = G[nextIdx].frontOnly ? 'DETAIL ZOOM' : 'SEE THE BACK';
        busy = false;
        wake();
        checkDeferredResize();
      },
    });
  }

  function hangBack() {
    if (busy || open === null || addR.busy) return;
    busy = true;
    const i = open;
    const s = slots[i];
    const hr = hero;
    if (hr.flip) flipTo(hr, 0);
    kill(hr.ztw);
    const z0 = hr.zs || 1;
    const zy0 = hr.zy || 0;
    hr.zoomed = false;
    hr.zs = 1;
    hr.zy = 0;
    hr.mov = 1;
    const k1 = s.h / hr.h;

    tw(0.4, k => {
      const e = eIO(k);
      Object.assign(piece.style, st(1 - e));
      Object.assign(back.style, st(1 - e));
      slots.forEach((q, j) => {
        if (isVisibleInFilter(j)) q.style.opacity = lerp(dim(q, j), 1, e);
      });
      bar.style.opacity = lerp(0.35, 1, e);
    });
    tw(0.6, k => {
      const e = eMove(k);
      const x1 = s.x + s.w / 2 - hr.w / 2;
      hr.style.transform = `translate(${lerp(hr.x, x1, e)}px,${lerp(hr.y + zy0, s.y, e)}px) rotate(${-5 * Math.sin(Math.PI * e) * Math.sign(x1 - hr.x || 1)}deg) scale(${lerp(z0, k1, e)})`;
    }, {
      d: 0.3,
      e: () => {
        s.style.visibility = isVisibleInFilter(i) ? '' : 'hidden';
        hr.remove();
        hero = null;
        open = null;
        railS.style.minHeight = '';
        s.v = 26;
        busy = false;
        wake();
        s.focus({preventScroll: true});
        if (!kb) s.blur();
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
    const z0 = hero.zs || 1;
    const z1 = on ? (C ? 1.4 : 1.56) : 1;
    const zy0 = hero.zy || 0;
    const zy1 = on ? (C ? -58 * U : -118 * U) : 0;
    $('#pTurn').textContent = on ? 'FULL VIEW' : 'DETAIL ZOOM';
    hero.ztw = tw(0.45, k => {
      const e = eIO(k);
      hero.zs = lerp(z0, z1, e);
      hero.zy = lerp(zy0, zy1, e);
      hero.style.transform = `translate(${hero.x}px,${hero.y + hero.zy}px) rotate(${hero.a}deg) scale(${hero.zs})`;
      wake();
    });
  };
  const turnPiece = () => {
    if (!hero || busy || hero.classList.contains('empty')) return;
    if (G[open].frontOnly) {
      zoomPiece(!hero.zoomed);
      return;
    }
    flipTo(hero, hero.flip ? 0 : 1);
    $('#pTurn').textContent = hero.flip ? 'SEE THE FRONT' : 'SEE THE BACK';
  };
  const triggerPieceAdd = () => {
    if (!hero || busy) return;
    if (hero.zoomed) zoomPiece(false);
    addR.add([{i: open, src: hero}], [button($('#pAdd'), 'ADD TO TOTE')]);
  };

  $('#pAdd').onclick = triggerPieceAdd;
  $('#pTurn').onclick = turnPiece;
  $('#pPrev').onclick = () => switchHero(-1);
  $('#pNext').onclick = () => switchHero(1);
  back.onclick = hangBack;

  /* ---------- Rail Input ---------- */
  let kb = false;
  let skip = false;

  addEventListener(
    'keydown',
    e => {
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
    },
    true
  );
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
        drag = null;
        skip = true;
        return;
      }
      railS.setPointerCapture?.(e.pointerId);
      $('#hint').style.opacity = 0;
      $('#hint').classList.remove('home');
    }
    if (drag.on) {
      rxT = clamp(drag.r + dx * 1.15, rmin, 0);
      const d = Math.max(1, e.timeStamp - drag.t);
      vx = lerp(vx, ((e.clientX - drag.lx) / d) * 1000, 0.5);
      drag.t = e.timeStamp;
      drag.lx = e.clientX;
      wake();
    }
  });

  const endDrag = e => {
    if (!drag) return;
    if (drag.on) {
      skip = true;
      if (e.timeStamp - drag.t > 90) vx = 0;
      setTimeout(() => (skip = false), 30);
    }
    drag = null;
    wake();
  };
  addEventListener('pointerup', endDrag);
  addEventListener('pointercancel', endDrag);

  railS.addEventListener('click', e => {
    if (skip) {
      skip = false;
      return;
    }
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
      railS.scrollLeft = 0;
      wake();
    }
  });

  railS.addEventListener(
    'wheel',
    e => {
      if (open === null && Math.abs(e.deltaX) > Math.abs(e.deltaY)) {
        e.preventDefault();
        vx = 0;
        rxT = clamp(rxT - e.deltaX, rmin, 0);
        wake();
      }
    },
    {passive: false}
  );

  /* ---------- Section 2: The Looks Carousel ---------- */
  const N = L.length;
  const mod = i => ((i % N) + N) % N;
  const cur = () => mod(Math.round(P));
  let mv = null;
  let queued = 0;
  let shown = -1;
  let turnQ = null;
  let autoPlayOn = !RM;
  let autoElapsed = 0;
  let autoDelay = 3400;
  let seenLooks = false;
  let overPanel = false;
  let sd = null;
  let skipL = false;

  function buildLookDots() {
    const d = $('#lkDots');
    d.textContent = '';
    for (let i = 0; i < N; i++) {
      const b = D.createElement('button');
      b.type = 'button';
      b.role = 'tab';
      b.textContent = String(i + 1).padStart(2, '0');
      b.setAttribute('aria-label', `Show look ${i + 1}`);
      b.onclick = () => {
        const diff = mod(i - cur());
        if (diff === 0) return;
        touch();
        step(diff > N / 2 ? diff - N : diff);
      };
      d.append(b);
    }
  }

  function updateLookMeta() {
    const idx = cur();
    $('#lkCount').textContent = `${String(idx + 1).padStart(2, '0')} / ${String(N).padStart(2, '0')}`;
    $$('#lkDots button').forEach((b, j) => {
      b.classList.toggle('on', j === idx);
      b.setAttribute('aria-selected', String(j === idx));
    });
  }

  const settle = () => {
    const q = queued;
    const m = turnQ;
    queued = 0;
    turnQ = null;
    if (q) {
      step(q);
      return true;
    }
    if (m && Math.abs(m.d) < 0.01) flipTo(m, 1);
    return false;
  };

  function drawLooks() {
    for (const e of M) {
      let d = mod(e.i - P);
      if (d > N / 2) d -= N;
      const a = Math.abs(d);
      let x, s, o = 1, bl = 0;
      if (a <= 1) {
        x = geo.fx + d * geo.dx * (d > 0 ? 0.98 : 1.02);
        s = lerp(1, geo.s, a);
      } else {
        x = geo.fx + Math.sign(d) * geo.dx * (d > 0 ? 0.98 : 1.02);
        s = geo.s;
        o = d < 0 ? 1 - seg(a, 1, 1.42) : 1 - seg(a, 1, 1.55);
      }
      if (a > 0.001 && a < 1) bl = Math.sin(Math.PI * a) * (d > 0 ? 7 : 2.4);
      else if (a > 1 && o > 0) bl = (1 - o) * 6;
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
    if (mv) {
      queued = n;
      return;
    }
    const f = P;
    const t = Math.round(P) + n;
    autoElapsed = 0;
    M.forEach(e => e.flip && flipTo(e, 0));
    fillRack(mod(t), Math.sign(n));
    mv = tw(
      0.8,
      k => {
        P = lerp(f, t, eMove(k) * 0.6 + eIO(k) * 0.4);
        drawLooks();
      },
      {
        e: () => {
          P = mod(t);
          mv = null;
          drawLooks();
          updateLookMeta();
          checkDeferredResize();
          settle();
        },
      }
    );
  }

  function fillRack(i, dir) {
    const same = shown === i;
    if (dir && same) return;
    shown = i;
    const l = L[i];
    const old = rackS;
    const S = C ? U * 0.82 : U;
    const w = C ? W - 36 * U : 550 * U;
    const n = l.g.length;
    const rh = rack.clientHeight || 260 * U;
    const top = 14 * U;

    const text = () => {
      $('#lcap').innerHTML = `On this plot<br>${NUM[n]} pieces &middot; seen on ${l.w}`;
      $('#lcap').classList.add('in');
      cols.style.gridTemplateColumns = `repeat(${n},minmax(0,1fr))`;
      cols.textContent = '';
      l.g.forEach((g, k) => {
        const c = D.createElement('div');
        c.className = 'col';
        c.innerHTML = `<h3>${G[g].n}</h3><p class="copy">${G[g].s}</p><p class="price">€${G[g].p}</p><div class="sizes"></div><button class="btn" type="button">ADD</button>`;
        sizes(c.children[3], g);
        const h = c.firstChild;
        const e = rackS[k];
        c.onpointerenter = () => h.classList.add('hot');
        c.onpointerleave = () => h.classList.remove('hot');
        c.lastChild.onclick = () => {
          touch();
          addL.add([{i: g, src: e}], [button(c.lastChild, 'ADD')]);
        };
        e.head = h;
        e.btn = c.lastChild;
        cols.append(c);
      });
      const s = l.g.reduce((a, g) => a + G[g].p, 0);
      $('#sum').innerHTML = `<s>€${s}</s>€${Math.round((s * 0.93) / 5) * 5}`;
    };

    const cw = w / n;
    rackS = l.g.map((g, k) => {
      const e = slot(
        g,
        Math.min(G[g].h * 0.9 * S, rh - top - 14 * U, (cw * 0.95 * (G[g].f[4] - G[g].f[2])) / (G[g].f[3] - G[g].f[1]))
      );
      e.x = cw * k + cw / 2 - e.w / 2;
      e.y = top - 3 * U;
      e.mov = 1;
      e.onclick = () => e.btn && !skipL && e.btn.click();
      e.onpointerenter = ev => {
        e.head && e.head.classList.add('hot');
        e.v += clamp(ev.movementX || 4, -14, 14) * 3;
        wake();
      };
      e.onpointerleave = () => e.head && e.head.classList.remove('hot');
      rack.append(e);
      return e;
    });

    $('#rackbar').style.top = top + 'px';
    if (!dir || RM) {
      old.forEach(e => e.remove());
      text();
      rackS.forEach(e => {
        e.mov = 0;
        put(e);
      });
      cols.style.opacity = $('#lcap').style.opacity = 1;
      updateLookMeta();
      return;
    }

    rackS.forEach((e, k) => {
      const y = e.y;
      e.y = -e.h - 30 * U;
      put(e);
      const y0 = e.y;
      tw(0.5, q => {
        e.y = lerp(y0, y, eDrop(q));
        put(e);
      }, {d: 0.22 + k * 0.09, e: () => { e.mov = 0; e.v = 20; wake(); }});
    });

    old.forEach((e, k) => {
      e.mov = 1;
      const y = e.y;
      const y1 = rh + 10;
      e.style.pointerEvents = 'none';
      tw(0.36, q => {
        e.y = lerp(y, y1, eIn(q));
        put(e);
      }, {d: 0.02 + k * 0.02, e: () => e.remove()});
    });

    let sw = false;
    const cap = $('#lcap');
    tw(0.36, k => {
      if (k >= 0.3 && !sw) {
        sw = true;
        text();
      }
      const o = k < 0.3 ? 1 - k / 0.3 : seg(k, 0.3, 1);
      cols.style.opacity = cap.style.opacity = o;
    });
  }

  const addL = Adder($('#flyLooks'), () => ({x: geo.tx, h: geo.th, floor: geo.fl + 4 * U}));

  $('#all').onclick = () => {
    touch();
    const S = rackS.slice();
    addL.add(
      S.map(e => ({i: e.i, src: e})),
      [button($('#all'), 'ADD THE WHOLE KIT'), ...S.map(e => button(e.btn, 'ADD'))]
    );
  };

  $('#lkPrev').onclick = () => { touch(); step(-1); };
  $('#lkNext').onclick = () => { touch(); step(1); };
  $('#lkPlay').onclick = () => {
    autoPlayOn = !autoPlayOn;
    autoElapsed = 0;
    $('#lkPlay').textContent = autoPlayOn ? 'PAUSE' : 'PLAY';
    $('#lkPlay').setAttribute('aria-pressed', String(autoPlayOn));
    $('#lkPlay').setAttribute('aria-label', autoPlayOn ? 'Pause autoplay' : 'Resume autoplay');
    wake();
  };

  function touch() {
    autoElapsed = 0;
    wake();
  }

  // Autoplay progress driven cleanly by shared ticker
  PH.add((dt) => {
    const barEl = $('#lkProgress');
    if (!seenLooks || !autoPlayOn || overPanel || D.hidden || addL.busy || sd || mv || M.some(e => e.flip) || RM) {
      return false;
    }
    autoElapsed += dt * 1000;
    if (barEl) barEl.style.transform = `scaleX(${clamp(autoElapsed / autoDelay, 0, 1)})`;
    if (autoElapsed >= autoDelay) {
      autoElapsed = 0;
      step(1);
    }
    return true;
  });

  new IntersectionObserver(
    e => {
      seenLooks = e[0].isIntersecting;
      if (seenLooks) wake();
    },
    {threshold: 0.35}
  ).observe(looksS);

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
    if (!sd.on && Math.abs(dx) > 7) {
      sd.on = true;
      stage.setPointerCapture?.(e.pointerId);
      M.forEach(m => m.flip && flipTo(m, 0));
    }
    if (sd.on) {
      P = sd.p - clamp(dx / (geo.dx * 1.15), -1, 1);
      drawLooks();
    }
  });
  const endS = ev => {
    if (!sd) return;
    const s = sd;
    sd = null;
    if (s.late) {
      if (ev.type === 'pointerup' && Math.abs(s.dx) > 30) {
        skipL = true;
        setTimeout(() => (skipL = false), 30);
        touch();
        step(-Math.sign(s.dx));
      }
      return;
    }
    if (!s.on) return;
    skipL = true;
    setTimeout(() => (skipL = false), 30);
    touch();
    const f = P;
    const dlt = P - s.p;
    const n = Math.abs(dlt) > 0.16 ? Math.sign(dlt) : 0;
    const t = s.p + n;
    if (n) fillRack(mod(t), n);
    mv = tw(
      0.55,
      k => {
        P = lerp(f, t, eOut(k));
        drawLooks();
      },
      {
        e: () => {
          P = mod(t);
          mv = null;
          drawLooks();
          updateLookMeta();
          checkDeferredResize();
          settle();
        },
      }
    );
  };
  addEventListener('pointerup', endS);
  addEventListener('pointercancel', endS);

  stage.addEventListener('click', e => {
    if (skipL) return;
    const m = e.target.closest('.model');
    touch();
    if (!m) return;
    const d = Math.round(m.d);
    if (!d) {
      if (mv) turnQ = m;
      else flipTo(m, m.flip ? 0 : 1);
    } else step(Math.sign(d));
  });

  let wx = 0, wt = 0;
  stage.addEventListener(
    'wheel',
    e => {
      if (Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return;
      e.preventDefault();
      const now = e.timeStamp;
      if (now - wt > 180) wx = 0;
      wt = now;
      wx += e.deltaX;
      if (Math.abs(wx) > 40 && !mv) {
        touch();
        step(Math.sign(wx));
        wx = 0;
      }
    },
    {passive: false}
  );

  addEventListener('keydown', e => {
    if (open !== null || $('#drawer').classList.contains('on')) return;
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
    const d = e.key === 'ArrowRight' ? 1 : -1;
    if (seenLooks) {
      touch();
      step(d);
    } else {
      rxT = clamp(rxT - d * 260 * U, rmin, 0);
      wake();
    }
  });

  /* ---------- Global Slow-Mo Toggle, Scroll Progress & Menu ---------- */
  $('#speedBtn').onclick = () => {
    const slow = timeScale === 1;
    timeScale = slow ? 0.35 : 1;
    $('#speedBtn').setAttribute('aria-pressed', String(slow));
    $('#speedLbl').textContent = slow ? '0.35×' : '1×';
    announce(`Animation speed set to ${slow ? '0.35x slow motion' : 'normal speed'}`);
  };

  const mb = $('#menuBtn');
  const menu = o => {
    $('#menu').classList.toggle('on', o);
    mb.setAttribute('aria-expanded', String(o));
  };
  mb.onclick = e => {
    e.stopPropagation();
    menu(!$('#menu').classList.contains('on'));
  };
  D.addEventListener('click', () => menu(false));

  $$('nav a, footer a').forEach(a => {
    const href = a.getAttribute('href');
    if (href && href.startsWith('#')) {
      a.onclick = e => {
        e.preventDefault();
        D.querySelector(href)?.scrollIntoView({behavior: RM ? 'auto' : 'smooth'});
      };
    }
  });
  $('#toTop').onclick = () => scrollTo({top: 0, behavior: RM ? 'auto' : 'smooth'});
  $('#resetPhysics').onclick = () => {
    springK = 68;
    dampC = 7.2;
    $('#slStiff').value = 68;
    $('#valStiff').textContent = '68';
    $('#slDamp').value = 7.2;
    $('#valDamp').textContent = '7.2';
    labPend.v += 130;
    sendRailGust();
  };

  // Scroll progress bar + active nav link
  const scrollProg = $('#scrollProgress');
  addEventListener(
    'scroll',
    () => {
      const maxScroll = Math.max(1, D.documentElement.scrollHeight - innerHeight);
      scrollProg.style.transform = `scaleX(${clamp(scrollY / maxScroll, 0, 1)})`;
    },
    {passive: true}
  );

  const navSpy = new IntersectionObserver(
    entries => {
      entries.forEach(en => {
        if (en.isIntersecting) {
          const id = en.target.id;
          $$('.nav-links a').forEach(a => a.classList.toggle('active', a.dataset.nav === id));
        }
      });
    },
    {threshold: 0.4}
  );
  ['rail', 'looks', 'lab'].forEach(id => {
    const el = D.getElementById(id);
    if (el) navSpy.observe(el);
  });

  // Scroll-reveal observer
  const revObs = new IntersectionObserver(
    entries => {
      entries.forEach(en => {
        if (en.isIntersecting) en.target.classList.add('in');
      });
    },
    {threshold: 0.12}
  );
  $$('.reveal').forEach(el => revObs.observe(el));

  /* ---------- Custom Cursor Label ---------- */
  const curEl = $('#cur');
  let cx = 0, cy = 0, mx = 0, my = 0, con = false, lab = '';
  const setC = (t, red) => {
    if (t === lab) return;
    lab = t;
    con = !!t;
    if (t) {
      curEl.textContent = t;
      curEl.style.backgroundColor = red ? 'var(--accent)' : 'var(--ink)';
    }
    curEl.style.opacity = t ? 0.94 : 0;
    wake();
  };

  if (matchMedia('(hover:hover)').matches) {
    PH.add((dt, rawDt) => {
      if (!con && Math.hypot(mx - cx, my - cy) < 0.3) return false;
      const k = 1 - Math.exp(-rawDt * 13);
      cx += (mx - cx) * k;
      cy += (my - cy) * k;
      curEl.style.transform = `translate(${cx}px,${cy}px)`;
      return Math.hypot(mx - cx, my - cy) > 0.3;
    });
    const read = t => {
      if (!t || !t.closest) return setC('');
      if ($('#drawer').classList.contains('on')) return setC('');
      if (t.closest('nav,#piece,#back,#cols,#all,#filterBar,#gustBtn,#lookControls,#siteFooter,#drawer')) return setC('');
      if (t.closest('#labHanger')) return setC('FLICK', 1);
      if (t.closest('#heroBox .slot')) return setC(open !== null && G[open].frontOnly ? 'ZOOM' : 'TURN');
      if (t.closest('#rackBig .slot') && open === null) return setC('VIEW', 1);
      const m = t.closest('.model');
      if (m) return Math.abs(m.d) < 0.5 ? setC('TURN') : setC('VIEW', 1);
      if (t.closest('#rack .slot')) return setC('ADD', 1);
      if (t.closest('#stage') || (t.closest('#rail') && open === null)) return setC('DRAG');
      setC('');
    };
    addEventListener('pointermove', e => {
      if (e.pointerType !== 'mouse') return;
      const dx = e.clientX - mx;
      if (!lab) { cx = e.clientX; cy = e.clientY; }
      mx = e.clientX;
      my = e.clientY;
      read(e.target);
      const s = e.target.closest && e.target.closest('#rackBig .slot');
      if (s && open === null && !drag) s.v += clamp(-dx, -26, 26) * 1.5;
      wake();
    });
    addEventListener('scroll', () => read(D.elementFromPoint(mx, my)), {passive: true});
    D.addEventListener('pointerleave', () => setC(''));
  }

  /* ==============================================================
     SECTION 3: MOTION LAB (Pendulum ODE, Easing Bench, Tote Exploder)
     ============================================================== */

  /* --- Module A: Live Pendulum + Oscilloscope --- */
  const labPend = {a: 0, v: 0, dragging: false, lastX: 0};
  const thetaHist = new Float32Array(180);
  const omegaHist = new Float32Array(180);
  let histPtr = 0;
  let labSeen = false;

  const phaseCanvas = $('#phaseCanvas');
  const pCtx = phaseCanvas.getContext('2d');

  new IntersectionObserver(
    en => {
      labSeen = en[0].isIntersecting;
      if (labSeen) {
        if (Math.abs(labPend.a) < 0.1 && Math.abs(labPend.v) < 0.5) labPend.v = 115;
        wake();
      }
    },
    {threshold: 0.1}
  ).observe($('#lab'));

  const labHanger = $('#labHanger');
  labHanger.addEventListener('pointerdown', e => {
    labPend.dragging = true;
    labPend.lastX = e.clientX;
    labHanger.setPointerCapture?.(e.pointerId);
    wake();
  });
  addEventListener('pointermove', e => {
    if (!labPend.dragging) return;
    const dx = e.clientX - labPend.lastX;
    labPend.lastX = e.clientX;
    labPend.a = clamp(labPend.a - dx * 0.25, -24, 24);
    labPend.v = -dx * 6;
    wake();
  });
  addEventListener('pointerup', () => { labPend.dragging = false; });

  $('#labGust').onclick = () => {
    labPend.v += labPend.v >= 0 ? 185 : -185;
    wake();
  };

  $('#slStiff').oninput = e => {
    springK = +e.target.value;
    $('#valStiff').textContent = String(springK);
    labPend.v += 40;
    wake();
  };
  $('#slDamp').oninput = e => {
    dampC = +e.target.value;
    $('#valDamp').textContent = dampC.toFixed(1);
    labPend.v += 40;
    wake();
  };

  function drawPhase() {
    const w = phaseCanvas.width;
    const h = phaseCanvas.height;
    pCtx.clearRect(0, 0, w, h);

    // Subtle baseline grid
    pCtx.strokeStyle = 'rgba(18,22,28,0.12)';
    pCtx.lineWidth = 1;
    pCtx.beginPath();
    pCtx.moveTo(0, h / 2);
    pCtx.lineTo(w, h / 2);
    pCtx.stroke();

    // Theta (ink solid)
    pCtx.strokeStyle = '#12161c';
    pCtx.lineWidth = 2;
    pCtx.beginPath();
    for (let i = 0; i < 180; i++) {
      const idx = (histPtr + i) % 180;
      const x = (i / 179) * w;
      const y = h / 2 - (thetaHist[idx] / 24) * (h * 0.42);
      if (i === 0) pCtx.moveTo(x, y);
      else pCtx.lineTo(x, y);
    }
    pCtx.stroke();

    // Omega (accent dashed)
    pCtx.strokeStyle = '#b3121d';
    pCtx.lineWidth = 1.5;
    pCtx.setLineDash([4, 4]);
    pCtx.beginPath();
    for (let i = 0; i < 180; i++) {
      const idx = (histPtr + i) % 180;
      const x = (i / 179) * w;
      const y = h / 2 - (omegaHist[idx] / 200) * (h * 0.42);
      if (i === 0) pCtx.moveTo(x, y);
      else pCtx.lineTo(x, y);
    }
    pCtx.stroke();
    pCtx.setLineDash([]);
  }

  PH.add(dt => {
    if (!labSeen && !labPend.dragging) return false;
    let live = false;
    if (!labPend.dragging) {
      labPend.v += (-springK * labPend.a - dampC * labPend.v) * dt;
      labPend.a = clamp(labPend.a + labPend.v * dt, -24, 24);
      live = Math.abs(labPend.a) > 0.03 || Math.abs(labPend.v) > 0.15;
    } else {
      live = true;
    }
    labHanger.style.transform = `translateX(-50%) rotate(${labPend.a}deg)`;
    $('#readTheta').textContent = `${labPend.a.toFixed(1)}°`;
    $('#readOmega').textContent = `${labPend.v.toFixed(1)}°/s`;
    thetaHist[histPtr] = labPend.a;
    omegaHist[histPtr] = labPend.v;
    histPtr = (histPtr + 1) % 180;
    drawPhase();
    return live;
  });

  /* --- Module B: Cubic-Bezier Easing Bench --- */
  let activeCurveKey = 'eRise';
  let curveAnim = null;

  function renderEasingBench(key) {
    activeCurveKey = key;
    const c = CURVES[key];
    const [x1, y1, x2, y2] = c.pts;
    $$('#easeTabs button').forEach(b => {
      const on = b.dataset.key === key;
      b.classList.toggle('on', on);
      b.setAttribute('aria-selected', String(on));
    });
    $('#easeCode').textContent = `cubic-bezier(${x1}, ${y1}, ${x2}, ${y2})`;
    $('#easeDesc').textContent = c.desc;

    const svg = $('#easeSvg');
    const ox = 32, oy = 182, sz = 152;
    const px = x => ox + x * sz;
    const py = y => oy - y * sz;
    const pts = [];
    for (let i = 0; i <= 40; i++) {
      const t = i / 40;
      pts.push(`${i === 0 ? 'M' : 'L'}${px(t).toFixed(1)},${py(c.fn(t)).toFixed(1)}`);
    }

    svg.innerHTML = `
      <rect x="${ox}" y="${oy - sz}" width="${sz}" height="${sz}" fill="none" stroke="rgba(18,22,28,0.2)" stroke-width="1"/>
      <line x1="${px(0)}" y1="${py(0)}" x2="${px(1)}" y2="${py(1)}" stroke="rgba(18,22,28,0.18)" stroke-dasharray="3 3"/>
      <line x1="${px(0)}" y1="${py(0)}" x2="${px(x1)}" y2="${py(y1)}" stroke="#b3121d" stroke-width="1.2" opacity="0.65"/>
      <line x1="${px(1)}" y1="${py(1)}" x2="${px(x2)}" y2="${py(y2)}" stroke="#b3121d" stroke-width="1.2" opacity="0.65"/>
      <path d="${pts.join(' ')}" fill="none" stroke="#12161c" stroke-width="2.5"/>
      <circle cx="${px(x1)}" cy="${py(y1)}" r="4.5" fill="#b3121d"/>
      <circle cx="${px(x2)}" cy="${py(y2)}" r="4.5" fill="#b3121d"/>
      <circle id="easeDot" cx="${px(0)}" cy="${py(0)}" r="6" fill="#12161c" stroke="#ece8e6" stroke-width="2"/>
      <text x="${ox}" y="${oy + 18}" font-size="11" fill="rgba(18,22,28,0.6)" font-family="Archivo, sans-serif">t = 0</text>
      <text x="${ox + sz - 26}" y="${oy + 18}" font-size="11" fill="rgba(18,22,28,0.6)" font-family="Archivo, sans-serif">t = 1</text>
    `;
    playEasing();
  }

  function playEasing() {
    kill(curveAnim);
    const c = CURVES[activeCurveKey];
    const dot = $('#easeDot');
    const runner = $('#easeRunner');
    const track = $('.ease-track');
    const travel = Math.max(80, (track?.clientWidth || 300) - 48);
    const ox = 32, oy = 182, sz = 152;
    curveAnim = tw(1.0, k => {
      const y = c.fn(k);
      if (dot) {
        dot.setAttribute('cx', (ox + k * sz).toFixed(1));
        dot.setAttribute('cy', (oy - y * sz).toFixed(1));
      }
      if (runner) {
        runner.style.transform = `translateX(${(y * travel).toFixed(1)}px)`;
      }
    });
  }

  const easeTabs = $('#easeTabs');
  Object.keys(CURVES).forEach(k => {
    const b = D.createElement('button');
    b.type = 'button';
    b.role = 'tab';
    b.dataset.key = k;
    b.textContent = k;
    b.onclick = () => renderEasingBench(k);
    easeTabs.append(b);
  });
  $('#easeReplay').onclick = playEasing;
  renderEasingBench('eRise');

  /* --- Module C: 2.5D Tote-Drop Layer Exploder --- */
  const toteRig = $('#toteRig');
  let toteExploded = true;
  let totePlayTw = null;
  let labToteBuilt = false;
  let labFlyerEl = null;
  let labBundleEl = null;

  function buildLabSprites() {
    if (!BM.get(['to', ...TB].join())) return;
    if (labToteBuilt) return;
    labToteBuilt = true;

    // Pendulum lab coat
    labHanger.textContent = '';
    const labCoat = sprite(G[0].f, 168, 4);
    labHanger.append(labCoat);

    // Tote 5 layers
    const th = 166;
    const backCv = sprite(['to', ...TB], th);
    $('.l-back').append(backCv);

    const frontCv = sprite(['to', ...TB], th);
    frontCv.style.clipPath = HOLE;
    $('.l-front').append(frontCv);

    const twPx = backCv.w;
    labBundleEl = sprite(['bu', ...BU[0]], (twPx * 0.74 * (BU[0][3] - BU[0][1])) / (BU[0][2] - BU[0][0]));
    labBundleEl.style.bottom = th * 0.44 + 'px';
    $('.l-bundle').append(labBundleEl);

    labFlyerEl = sprite(G[0].f, 128);
    labFlyerEl.style.clipPath = noHanger(G[0]);
    labFlyerEl.style.bottom = th * 0.46 + 'px';
    $('.l-flyer').append(labFlyerEl);

    toteRig.classList.add('exploded');
    applyToteTimeline(+$('#slTote').value / 100);
  }

  function applyToteTimeline(p) {
    if (!labFlyerEl || !labBundleEl) return;
    // p: 0 = hovering above tote, 0.45 = dropping into rim, 0.75 = squeezing + bundle swap, 1.0 = tucked
    const drop = seg(p, 0, 0.6);
    const sq = seg(p, 0.45, 0.9);
    const y = lerp(-76, 48, eIO(drop));
    const sy = lerp(1, 0.48, eIn(sq));
    const sx = lerp(1, 0.92, sq);
    labFlyerEl.style.transform = `translate(-50%, ${y}px) scale(${sx}, ${sy})`;
    labFlyerEl.style.opacity = 1 - seg(p, 0.66, 0.88);

    const bm = seg(p, 0.56, 0.9);
    labBundleEl.style.opacity = bm;
    labBundleEl.style.transform = `translateX(-50%) scale(${lerp(0.84, 1, eOut(bm))}, ${lerp(1.22, 1, eOut(bm))})`;
  }

  $('#slTote').oninput = e => {
    kill(totePlayTw);
    const v = +e.target.value;
    $('#valTote').textContent = `${v}%`;
    applyToteTimeline(v / 100);
  };

  $('#totePlayBtn').onclick = () => {
    kill(totePlayTw);
    totePlayTw = tw(1.35, k => {
      const v = Math.round(k * 100);
      $('#slTote').value = v;
      $('#valTote').textContent = `${v}%`;
      applyToteTimeline(k);
    });
  };

  $('#toteExplodeBtn').onclick = () => {
    toteExploded = !toteExploded;
    toteRig.classList.toggle('exploded', toteExploded);
    $('#toteExplodeBtn').setAttribute('aria-pressed', String(toteExploded));
    $('#toteExplodeBtn').textContent = toteExploded ? 'COLLAPSE LAYERS' : 'EXPLODE LAYERS';
  };

  /* ---------- Resize (Fixed: no recursive dispatch loop) & Start ---------- */
  let rs = 0, lw = 0, lh = 0;
  addEventListener('resize', () => {
    clearTimeout(rs);
    rs = setTimeout(() => {
      if (innerWidth === lw && Math.abs(innerHeight - lh) < (C ? 120 : 1)) return;
      lw = innerWidth;
      lh = innerHeight;
      if (busy || addR.busy || addL.busy || mv) {
        pendingResize = true;
        return;
      }
      layout();
    }, 160);
  });

  function enter() {
    B.classList.remove('pre');
    if (RM) return;
    const y1 = slots[RAIL_ORDER[0]].y;
    RAIL_ORDER.forEach((gi, k) => {
      const e = slots[gi];
      const y0 = -e.h - 20 * U;
      e.y = y0;
      const f = q => { e.y = lerp(y0, y1, eDrop(q)); };
      f(0);
      tw(0.9, f, {d: 0.1 + Math.min(k, 8) * 0.075, e: () => { e.v = 18; wake(); }});
    });
    drawRail();
    homes.forEach(h => (h.style.opacity = 0));
    tw(0.6, k => homes.forEach(h => (h.style.opacity = eIO(k))), {d: 0.65});
  }

  const go = (() => {
    let done = false;
    return () => {
      if (!done) {
        done = true;
        enter();
      }
    };
  })();

  syncCartUI();
  layout();
  lw = innerWidth;
  lh = innerHeight;
  Promise.all([firstCut, D.fonts.load('700 40px Archivo').catch(() => {})]).then(go);
  setTimeout(go, 4500);
  D.fonts.ready.then(() => open === null && !mv && fillRack(cur(), 0));
})();
