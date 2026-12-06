/* EsaTech — دليل تثبيت تطبيقات الويب
   ملف واحد منظم: (1) أدوات الرسم  (2) مشاهد الرسوم التوضيحية  (3) بيانات الخطوات  (4) المنطق التفاعلي */
(function () {
  'use strict';

  /* ============ 1) أدوات الرسم (SVG) ============ */
  const DEFS = '<defs>' +
    '<marker id="ar" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0 0L8 4L0 8z" fill="#ef4444"/></marker>' +
    '<linearGradient id="ig" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#22d3ee"/><stop offset="1" stop-color="#8b5cf6"/></linearGradient>' +
    '<linearGradient id="wp" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1e3a8a"/><stop offset="1" stop-color="#6d28d9"/></linearGradient>' +
    '</defs>';
  const FONT = 'font-family:Cairo,system-ui,Segoe UI,Tahoma,Arial,sans-serif';

  // الصفحة RTL فيتبدّل معنى start/end داخل SVG؛ نعكسهما ليطابق 'end' الحافة اليمنى دائمًا
  const ANCHOR = { end: 'start', start: 'end', middle: 'middle' };
  const t = (x, y, s, o = {}) =>
    `<text x="${x}" y="${y}" font-size="${o.s || 12}" fill="${o.f || '#1f2937'}" text-anchor="${ANCHOR[o.a || 'middle']}" font-weight="${o.w || 600}">${s}</text>`;
  const rect = (x, y, w, h, r, fill, extra = '') =>
    `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" ${extra}/>`;
  const badge = (n, x, y) =>
    `<circle cx="${x}" cy="${y}" r="13" fill="#ef4444"/>${t(x, y + 5, n, { s: 14, f: '#fff', w: 800 })}`;
  const ring = (x, y, w, h, r = 10) =>
    `<rect class="pulse" x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="none" stroke="#ef4444" stroke-width="3"/>`;
  const arrow = (x1, y1, x2, y2) =>
    `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#ef4444" stroke-width="3" stroke-linecap="round" marker-end="url(#ar)"/>`;
  const finger = (x, y) =>
    `<circle cx="${x}" cy="${y}" r="16" fill="rgba(239,68,68,.35)" stroke="#ef4444" stroke-width="2"/><circle cx="${x}" cy="${y}" r="5" fill="#ef4444"/>`;
  const appIcon = (x, y, s) =>
    `<g transform="translate(${x} ${y}) scale(${s / 48})"><rect width="48" height="48" rx="12" fill="url(#ig)"/><path d="M15 13h18v5H21v4h10v5H21v4h12v5H15z" fill="#06101c"/></g>`;

  const svgWrap = (vb, inner, label, cls = '') =>
    `<svg class="${cls}" viewBox="${vb}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${label}" style="${FONT}">${DEFS}${inner}</svg>`;

  /* إطار الهاتف 300×540 — الشاشة: x18..282, y18..522 */
  const phone = (inner, label) => svgWrap('0 0 300 540',
    `<rect x="8" y="8" width="284" height="524" rx="40" fill="#0b1220" stroke="#334155" stroke-width="4"/>` +
    `<clipPath id="sc"><rect x="18" y="18" width="264" height="504" rx="32"/></clipPath>` +
    `<g clip-path="url(#sc)">${rect(18, 18, 264, 504, 0, '#f4f6fa')}${inner}</g>` +
    `<rect x="120" y="22" width="60" height="8" rx="4" fill="#0b1220"/>`, label);

  const statusBar = (dark) =>
    rect(18, 18, 264, 22, 0, dark ? 'rgba(0,0,0,.25)' : '#e8ecf3') +
    t(44, 34, '9:41', { s: 10, f: dark ? '#fff' : '#334155', a: 'middle' }) +
    rect(244, 25, 22, 10, 3, 'none', `stroke="${dark ? '#fff' : '#334155'}" stroke-width="1.2"`) +
    rect(246, 27, 14, 6, 1.5, dark ? '#fff' : '#334155');

  /* صفحة تطبيق EsaTech تجريبية */
  const appPage = (y) =>
    rect(18, y, 264, 70, 0, 'url(#ig)') +
    t(150, y + 32, 'EsaTech', { s: 22, f: '#06101c', w: 800 }) +
    t(150, y + 54, 'تطبيقك جاهز للتثبيت', { s: 11, f: '#06101c' }) +
    rect(30, y + 84, 116, 72, 12, '#e2e8f0') + rect(154, y + 84, 116, 72, 12, '#e2e8f0') +
    rect(30, y + 166, 240, 56, 12, '#e2e8f0') + rect(30, y + 232, 240, 56, 12, '#e2e8f0');

  /* ---- Android / Chrome ---- */
  const chromeBar = (loading) =>
    statusBar(false) + rect(18, 40, 264, 46, 0, '#fff') +
    rect(28, 48, 202, 30, 15, '#eef1f6') +
    t(129, 68, 'رابط التطبيق', { s: 11, f: '#64748b' }) +
    '<g fill="#475569"><circle cx="256" cy="55" r="2.6"/><circle cx="256" cy="63" r="2.6"/><circle cx="256" cy="71" r="2.6"/></g>' +
    (loading ? rect(18, 84, 120, 3, 0, '#2563eb') : '');

  const menuAndroid = (items, hi, tap) => {
    const x = 112, y = 90, w = 164, rh = 34;
    let s = rect(x, y, w, items.length * rh + 12, 12, '#fff', 'stroke="#cbd5e1" stroke-width="1.5"');
    items.forEach((it, i) => {
      const yy = y + 6 + i * rh;
      if (i === hi) s += rect(x + 6, yy, w - 12, rh, 8, '#dbeafe');
      s += t(x + w - 14, yy + 22, it, { a: 'end', s: 12, f: i === hi ? '#1d4ed8' : '#1f2937' });
    });
    const hy = y + 6 + hi * rh;
    s += tap ? finger(x + 40, hy + 17) : ring(x + 4, hy - 2, w - 8, rh + 4, 8);
    return s;
  };
  const ANDROID_MENU = ['علامة تبويب جديدة', 'السجل', 'التنزيلات', 'تثبيت التطبيق', 'مشاركة…', 'الإعدادات'];

  const homeScreen = (hl) => {
    let s = rect(18, 18, 264, 504, 0, 'url(#wp)') + statusBar(true);
    const names = ['الهاتف', 'الرسائل', 'الكاميرا', 'المعرض', 'الساعة', 'EsaTech', 'الخرائط', 'الإعدادات'];
    names.forEach((n, i) => {
      const c = i % 4, r = Math.floor(i / 4);
      const x = 36 + c * 62, y = 90 + r * 86;
      if (n === 'EsaTech') s += appIcon(x, y, 46);
      else s += rect(x, y, 46, 46, 12, 'rgba(255,255,255,.28)');
      s += t(x + 23, y + 62, n, { s: 10, f: '#fff', w: n === 'EsaTech' ? 800 : 500 });
    });
    s += rect(34, 462, 232, 48, 24, 'rgba(255,255,255,.2)');
    if (hl) s += ring(30, 84, 54, 54, 14) + arrow(160, 230, 112, 140) + badge(hl, 160, 244);
    return s;
  };

  /* ---- iPhone / Safari ---- */
  const safariBottom = () =>
    rect(18, 436, 264, 86, 0, '#f8f9fb') +
    rect(30, 444, 240, 30, 15, '#e5e7eb') + t(150, 464, 'رابط التطبيق', { s: 11, f: '#64748b' }) +
    '<g stroke="#2563eb" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round">' +
    '<path d="M50 496l-8 8 8 8"/><path d="M86 496l8 8-8 8"/>' +
    '<path d="M150 502v-14M144 494l6-7 6 7"/><path d="M142 498h-4v16h24v-16h-4"/>' +
    '<path d="M206 494h18v18h-18z"/><path d="M250 494h14v14h-14zM246 498v14h14"/></g>';

  const shareSheet = (scrolled, tap) => {
    let s = rect(18, 18, 264, 504, 0, 'rgba(0,0,0,.35)') + rect(18, 150, 264, 372, 22, '#f2f2f7');
    s += t(150, 180, 'EsaTech', { s: 14, w: 800 }) + t(150, 198, 'رابط التطبيق', { s: 10, f: '#64748b' });
    for (let i = 0; i < 4; i++) s += rect(40 + i * 56, 214, 44, 44, 12, '#d1d5db');
    const rows = scrolled
      ? ['طباعة', 'البحث في الصفحة', 'إضافة إلى الشاشة الرئيسية', 'إضافة إلى المفضلة']
      : ['نسخ', 'إضافة إلى القراءة لاحقًا', 'إضافة إلى المفضلة', 'إضافة إلى الشاشة الرئيسية'];
    const hi = scrolled ? 2 : 3;
    rows.forEach((r, i) => {
      const y = 276 + i * 44;
      s += rect(28, y, 244, 40, 10, i === hi && scrolled ? '#dbeafe' : '#fff') +
        t(258, y + 25, r, { a: 'end', s: 12, f: i === hi && scrolled ? '#1d4ed8' : '#111827' });
    });
    if (scrolled) {
      const y = 276 + hi * 44;
      s += tap ? finger(60, y + 20) : ring(26, y - 2, 248, 44, 10);
    } else {
      s += arrow(150, 500, 150, 452) + t(150, 516, 'مرّر القائمة للأعلى', { s: 11, f: '#ef4444', w: 700 });
    }
    return s;
  };

  const iosAddSheet = (focus) => {
    let s = rect(18, 18, 264, 504, 0, '#f2f2f7') + statusBar(false);
    s += t(255, 66, 'إلغاء', { a: 'end', s: 13, f: '#2563eb', w: 500 });
    s += t(150, 66, 'إضافة إلى الشاشة الرئيسية', { s: 12, w: 800 });
    s += t(45, 66, 'إضافة', { a: 'start', s: 13, f: '#2563eb', w: 800 });
    s += rect(30, 90, 240, 78, 14, '#fff') + appIcon(206, 104, 50) +
      t(190, 120, 'EsaTech', { a: 'end', s: 15, w: 800 }) + t(190, 142, 'رابط التطبيق', { a: 'end', s: 10, f: '#64748b' });
    s += t(255, 196, 'سيظهر هذا الرمز على شاشتك الرئيسية ليفتح التطبيق بسرعة.', { a: 'end', s: 9.5, f: '#64748b', w: 500 });
    if (focus === 'name') s += ring(28, 88, 244, 82, 14) + badge(5, 150, 224) + arrow(150, 212, 150, 176);
    if (focus === 'add') s += ring(26, 48, 66, 28, 8) + badge(6, 60, 100) + arrow(60, 90, 60, 80);
    return s;
  };

  /* ---- Windows ---- */
  const win = (inner, label) => svgWrap('0 0 560 360', inner, label, 'wide');

  const browserWin = (brand, o = {}) => {
    const accent = brand === 'edge' ? '#0f7bd8' : '#1a73e8';
    let s = rect(10, 10, 540, 340, 10, '#fff', 'stroke="#94a3b8" stroke-width="2"') +
      rect(10, 10, 540, 36, 10, '#dde3ec') + rect(10, 30, 540, 16, 0, '#dde3ec') +
      rect(24, 16, 150, 30, 8, '#fff') + t(99, 36, 'EsaTech', { s: 11, f: '#1f2937' }) +
      t(520, 33, brand === 'edge' ? 'Microsoft Edge' : 'Google Chrome', { s: 10, f: accent, a: 'end', w: 700 }) +
      rect(10, 46, 540, 38, 0, '#fff') +
      rect(70, 52, 390, 26, 13, '#eef1f6') + t(265, 70, 'رابط التطبيق', { s: 11, f: '#64748b' }) +
      '<g stroke="#475569" stroke-width="2" fill="none" stroke-linecap="round"><path d="M32 65l-6-5M26 65l6 5"/><path d="M52 58a7 7 0 1 0 2 9"/></g>' +
      '<g fill="#475569"><circle cx="527" cy="58" r="2.5"/><circle cx="527" cy="65" r="2.5"/><circle cx="527" cy="72" r="2.5"/></g>';
    if (o.install) s += `<g transform="translate(436 58)" stroke="${accent}" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"><rect x="0" y="0" width="16" height="11" rx="2"/><path d="M8 3v7M5 7l3 3 3-3"/></g>`;
    if (!o.blank) {
      s += rect(10, 84, 540, 80, 0, 'url(#ig)') + t(280, 122, 'EsaTech', { s: 26, f: '#06101c', w: 800 }) +
        t(280, 146, 'تطبيقك جاهز للتثبيت', { s: 12, f: '#06101c' }) +
        rect(30, 180, 160, 70, 12, '#e2e8f0') + rect(200, 180, 160, 70, 12, '#e2e8f0') + rect(370, 180, 160, 70, 12, '#e2e8f0') +
        rect(30, 262, 500, 60, 12, '#e2e8f0');
    } else {
      s += t(280, 220, 'اكتب أو الصق رابط التطبيق هنا ثم اضغط Enter', { s: 13, f: '#64748b' });
    }
    return s;
  };

  const winMenu = (brand) => {
    const edge = brand === 'edge';
    const main = ['علامة تبويب جديدة', 'السجل', 'التنزيلات', edge ? 'التطبيقات  ‹' : 'البث والحفظ والمشاركة  ‹', 'الإعدادات'];
    const sub = edge ? ['تثبيت هذا الموقع كتطبيق', 'إدارة التطبيقات'] : ['حفظ الصفحة باسم…', 'تثبيت الصفحة كتطبيق…', 'إنشاء اختصار…', 'نسخ الرابط'];
    const subHi = edge ? 0 : 1;
    const mx = 352, my = 88, mw = 190, rh = 30;
    let s = rect(mx, my, mw, main.length * rh + 12, 10, '#fff', 'stroke="#cbd5e1" stroke-width="1.5"');
    main.forEach((it, i) => {
      const yy = my + 6 + i * rh;
      if (i === 3) s += rect(mx + 5, yy, mw - 10, rh, 7, '#dbeafe');
      s += t(mx + mw - 12, yy + 20, it, { a: 'end', s: 11.5, f: i === 3 ? '#1d4ed8' : '#1f2937' });
    });
    const sx = 150, sy = my + 6 + 3 * rh - 4, sw = 196;
    s += rect(sx, sy, sw, sub.length * rh + 10, 10, '#fff', 'stroke="#cbd5e1" stroke-width="1.5"');
    sub.forEach((it, i) => {
      const yy = sy + 5 + i * rh;
      if (i === subHi) s += rect(sx + 5, yy, sw - 10, rh, 7, '#dbeafe');
      s += t(sx + sw - 12, yy + 20, it, { a: 'end', s: 11.5, f: i === subHi ? '#1d4ed8' : '#1f2937' });
    });
    const hy = sy + 5 + subHi * rh;
    s += ring(sx + 3, hy - 1, sw - 6, rh + 2, 7) + badge(3, sx - 18, hy + 14);
    return s;
  };

  const winDialog = (brand) => {
    const dx = 170, dy = 96, dw = 220, dh = 170;
    return rect(10, 10, 540, 340, 10, 'rgba(15,23,42,.45)') +
      rect(dx, dy, dw, dh, 12, '#fff', 'stroke="#cbd5e1" stroke-width="1.5"') +
      t(dx + dw / 2, dy + 28, 'تثبيت التطبيق؟', { s: 14, w: 800 }) +
      appIcon(dx + dw / 2 - 24, dy + 42, 48) +
      t(dx + dw / 2, dy + 112, 'EsaTech', { s: 13, w: 700 }) +
      rect(dx + 18, dy + 126, 90, 30, 8, brand === 'edge' ? '#0f7bd8' : '#1a73e8') + t(dx + 63, dy + 146, 'تثبيت', { s: 12, f: '#fff', w: 700 }) +
      rect(dx + 116, dy + 126, 86, 30, 8, '#e5e7eb') + t(dx + 159, dy + 146, 'إلغاء', { s: 12 }) +
      ring(dx + 15, dy + 123, 96, 36, 10) + badge(4, dx + 63, dy + 188) + arrow(dx + 63, dy + 178, dx + 63, dy + 163);
  };

  const edgePermDialog = () => {
    const dx = 150, dy = 70, dw = 260, dh = 230;
    let s = rect(10, 10, 540, 340, 10, 'rgba(15,23,42,.45)') + rect(dx, dy, dw, dh, 12, '#fff', 'stroke="#cbd5e1" stroke-width="1.5"') +
      t(dx + dw / 2, dy + 28, 'تم تثبيت التطبيق', { s: 14, w: 800 });
    ['تثبيت على شريط المهام', 'تثبيت على قائمة ابدأ', 'إنشاء اختصار على سطح المكتب'].forEach((l, i) => {
      const y = dy + 54 + i * 40;
      s += rect(dx + 20, y, 20, 20, 4, '#0f7bd8') + '<path d="M' + (dx + 25) + ' ' + (y + 10) + 'l4 4 7-8" stroke="#fff" stroke-width="2.4" fill="none"/>' +
        t(dx + dw - 20, y + 15, l, { a: 'end', s: 12 });
    });
    s += rect(dx + 24, dy + 184, 100, 30, 8, '#0f7bd8') + t(dx + 74, dy + 204, 'السماح', { s: 12, f: '#fff', w: 700 }) +
      rect(dx + 136, dy + 184, 100, 30, 8, '#e5e7eb') + t(dx + 186, dy + 204, 'عدم السماح', { s: 12 }) +
      ring(dx + 20, dy + 180, 108, 38, 10) + badge(5, dx + 74, dy + 246) + arrow(dx + 74, dy + 236, dx + 74, dy + 222);
    return s;
  };

  const standaloneWin = (n) =>
    rect(70, 20, 420, 300, 10, '#fff', 'stroke="#94a3b8" stroke-width="2"') +
    rect(70, 20, 420, 32, 10, '#1e293b') + rect(70, 40, 420, 12, 0, '#1e293b') +
    appIcon(450, 26, 20) + t(440, 41, 'EsaTech', { a: 'end', s: 12, f: '#fff', w: 700 }) +
    rect(70, 52, 420, 70, 0, 'url(#ig)') + t(280, 94, 'EsaTech', { s: 24, f: '#06101c', w: 800 }) +
    rect(90, 140, 180, 70, 12, '#e2e8f0') + rect(290, 140, 180, 70, 12, '#e2e8f0') + rect(90, 224, 380, 70, 12, '#e2e8f0') +
    t(280, 340, 'نافذة مستقلة بلا شريط عنوان ولا تبويبات المتصفح', { s: 12, f: '#ef4444', w: 700 }) +
    ring(66, 16, 428, 40, 8) + badge(n, 40, 36);

  const startMenu = () =>
    rect(10, 10, 540, 340, 10, 'url(#wp)') +
    appIcon(36, 30, 44) + t(58, 94, 'EsaTech', { s: 11, f: '#fff', w: 700 }) +
    rect(150, 70, 260, 230, 14, '#1f2937', 'stroke="#475569" stroke-width="1.5"') +
    rect(164, 84, 232, 30, 15, '#374151') + t(380, 104, 'اكتب للبحث', { a: 'end', s: 11, f: '#9ca3af', w: 500 }) +
    t(380, 138, 'التطبيقات', { a: 'end', s: 11, f: '#9ca3af' }) +
    rect(160, 148, 240, 38, 8, 'rgba(34,211,238,.18)') + appIcon(354, 153, 28) + t(344, 173, 'EsaTech', { a: 'end', s: 13, f: '#fff', w: 700 }) +
    rect(160, 192, 240, 34, 8, 'rgba(255,255,255,.06)') + t(380, 214, 'Calculator', { a: 'end', s: 12, f: '#d1d5db', w: 500 }) +
    rect(160, 230, 240, 34, 8, 'rgba(255,255,255,.06)') + t(380, 252, 'Settings', { a: 'end', s: 12, f: '#d1d5db', w: 500 }) +
    ring(156, 144, 248, 46, 10) + badge(6, 440, 167) + arrow(432, 167, 410, 167) +
    rect(10, 316, 540, 34, 0, '#111827') + rect(268, 322, 24, 22, 5, '#38bdf8') + appIcon(310, 321, 24);

  /* ============ 2) بيانات الخطوات ============ */
  const ALT_ANDROID = 'إذا لم يظهر «تثبيت التطبيق»: افتح القائمة مرة أخرى واختر «إضافة إلى الشاشة الرئيسية»، ثم اضغط «إضافة» أو «تثبيت» في الرسالة. وإن لم يظهر الخيارين، حدّث متصفح Chrome وأعد تحميل الصفحة، أو راجع قسم «المشكلات والحلول».';

  const GUIDES = {
    android: {
      title: 'Android — Google Chrome',
      steps: [
        { t: 'افتح رابط التطبيق', d: 'افتح متصفح Google Chrome على هاتفك، ثم افتح رابط التطبيق الذي تريد تثبيته (من متجر EsaTech أو من الرسالة التي وصلتك).', tip: 'استخدم Chrome تحديدًا للحصول على أفضل تجربة تثبيت.', scene: () => phone(chromeBar(false) + rect(18, 86, 264, 436, 0, '#fff') + t(150, 250, 'افتح رابط التطبيق هنا', { s: 14, f: '#64748b' }) + ring(26, 46, 208, 34, 17) + badge(1, 129, 112) + arrow(129, 100, 129, 84), 'فتح رابط التطبيق في Chrome') },
        { t: 'انتظر تحميل الموقع بالكامل', d: 'انتظر حتى تظهر الصفحة كاملة ويختفي شريط التحميل الأزرق أعلى الشاشة. تثبيت التطبيق قبل اكتمال التحميل قد لا يعمل.', scene: () => phone(chromeBar(true) + appPage(88) + badge(2, 80, 130) + arrow(80, 118, 70, 90), 'انتظار تحميل الصفحة') },
        { t: 'اضغط على قائمة المتصفح (ثلاث نقاط)', d: 'ستجد ثلاث نقاط رأسية في أعلى الشاشة بجانب شريط العنوان. اضغط عليها لفتح القائمة.', scene: () => phone(chromeBar(false) + appPage(88) + ring(240, 46, 34, 34, 17) + badge(3, 210, 110) + arrow(214, 100, 250, 82), 'مكان النقاط الثلاث') },
        { t: 'ابحث عن «تثبيت التطبيق»', d: 'في القائمة ابحث عن خيار «تثبيت التطبيق» أو «إضافة إلى الشاشة الرئيسية»، فالاسم يختلف حسب إصدار Chrome.', alt: ALT_ANDROID, scene: () => phone(chromeBar(false) + appPage(88) + rect(18, 86, 264, 436, 0, 'rgba(0,0,0,.25)') + menuAndroid(ANDROID_MENU, 3, false) + badge(4, 80, 220) + arrow(94, 214, 108, 214), 'القائمة وخيار تثبيت التطبيق') },
        { t: 'اضغط على الخيار المناسب', d: 'اضغط على «تثبيت التطبيق» (أو «إضافة إلى الشاشة الرئيسية» إن كان هو الظاهر).', scene: () => phone(chromeBar(false) + appPage(88) + rect(18, 86, 264, 436, 0, 'rgba(0,0,0,.25)') + menuAndroid(ANDROID_MENU, 3, true) + badge(5, 80, 220), 'الضغط على خيار التثبيت') },
        { t: 'وافق على رسالة التأكيد', d: 'ستظهر رسالة تسأل «تثبيت التطبيق؟» مع اسم التطبيق وأيقونته. اضغط «تثبيت» (أو «إضافة»).', scene: () => phone(chromeBar(false) + appPage(88) + rect(18, 86, 264, 436, 0, 'rgba(0,0,0,.45)') + rect(18, 330, 264, 192, 24, '#fff') + appIcon(210, 352, 46) + t(196, 372, 'EsaTech', { a: 'end', s: 15, w: 800 }) + t(196, 392, 'تثبيت التطبيق؟', { a: 'end', s: 11, f: '#64748b' }) + rect(150, 440, 112, 40, 20, '#1a73e8') + t(206, 465, 'تثبيت', { s: 14, f: '#fff', w: 700 }) + rect(34, 440, 100, 40, 20, '#eef1f6') + t(84, 465, 'إلغاء', { s: 14 }) + ring(146, 436, 120, 48, 24) + badge(6, 206, 506) + arrow(206, 496, 206, 488), 'رسالة تأكيد التثبيت') },
        { t: 'انتظر حتى تتم الإضافة', d: 'ستظهر رسالة قصيرة مثل «جارٍ التثبيت…» وقد تستغرق بضع ثوانٍ. لا تغلق Chrome حتى تظهر رسالة «تمت الإضافة».', scene: () => phone(chromeBar(false) + appPage(88) + rect(40, 430, 220, 52, 26, '#1f2937') + t(150, 462, 'جارٍ تثبيت EsaTech…', { s: 13, f: '#fff', w: 600 }) + badge(7, 150, 400), 'جارٍ التثبيت') },
        { t: 'ابحث عن الأيقونة في الشاشة الرئيسية', d: 'ارجع إلى الشاشة الرئيسية لهاتفك وستجد أيقونة EsaTech بجانب بقية التطبيقات. اضغط عليها لفتح التطبيق مباشرة.', tip: 'إن لم تجدها، اسحب لأعلى لفتح قائمة التطبيقات وابحث عن EsaTech.', scene: () => phone(homeScreen(8), 'أيقونة التطبيق على الشاشة الرئيسية') }
      ]
    },
    ios: {
      title: 'iPhone وiPad — Safari',
      note: 'مهم: على iPhone وiPad يجب استخدام Safari. التثبيت من Chrome أو غيره يختلف وقد لا يتوفر فيه خيار «إضافة إلى الشاشة الرئيسية» بنفس الطريقة.',
      steps: [
        { t: 'افتح الرابط باستخدام Safari', d: 'افتح متصفح Safari (أيقونة البوصلة الزرقاء) وافتح رابط التطبيق. إذا وصلك الرابط في تطبيق آخر فانسخه وافتحه في Safari.', tip: 'خطوات التثبيت تختلف إذا استخدمت متصفحًا آخر غير Safari.', scene: () => phone(statusBar(false) + appPage(50) + safariBottom() + ring(28, 442, 244, 34, 17) + badge(1, 150, 400) + arrow(150, 412, 150, 438), 'فتح الرابط في Safari') },
        { t: 'اضغط على زر المشاركة', d: 'زر المشاركة هو مربع يخرج منه سهم لأعلى، ويكون في الشريط السفلي عادةً. في بعض إصدارات iOS الأحدث قد يكون داخل قائمة «⋯» أو بجانب شريط العنوان.', scene: () => phone(statusBar(false) + appPage(50) + safariBottom() + ring(128, 478, 44, 44, 12) + badge(2, 186, 440) + arrow(178, 450, 160, 474), 'مكان زر المشاركة') },
        { t: 'مرّر القائمة للأعلى', d: 'ستظهر قائمة المشاركة. مرّر بإصبعك للأعلى داخل القائمة حتى تصل إلى «إضافة إلى الشاشة الرئيسية».', scene: () => phone(statusBar(false) + appPage(50) + shareSheet(false, false) + badge(3, 250, 440), 'قائمة المشاركة') },
        { t: 'اضغط «إضافة إلى الشاشة الرئيسية»', d: 'ابحث عن الخيار الذي بجانبه علامة + داخل مربع، ثم اضغط عليه.', scene: () => phone(statusBar(false) + appPage(50) + shareSheet(true, true) + badge(4, 40, 262), 'الضغط على إضافة إلى الشاشة الرئيسية') },
        { t: 'راجع اسم التطبيق', d: 'ستظهر شاشة فيها أيقونة التطبيق واسمه. يمكنك تعديل الاسم إذا أردت، لكن يُفضّل تركه «EsaTech».', scene: () => phone(iosAddSheet('name'), 'مراجعة اسم التطبيق') },
        { t: 'اضغط «إضافة»', d: 'اضغط زر «إضافة» في أعلى الشاشة. قد يكون على اليمين أو اليسار حسب لغة الجهاز.', scene: () => phone(iosAddSheet('add'), 'زر إضافة') },
        { t: 'افتح التطبيق من الشاشة الرئيسية', d: 'سيعيدك iPhone إلى الشاشة الرئيسية وستجد أيقونة EsaTech جاهزة. اضغط عليها لفتح التطبيق بملء الشاشة.', scene: () => phone(homeScreen(7), 'أيقونة التطبيق على الشاشة الرئيسية') }
      ]
    },
    'win-chrome': {
      title: 'Windows — Google Chrome',
      steps: [
        { t: 'افتح رابط التطبيق', d: 'افتح متصفح Google Chrome على الكمبيوتر، والصق رابط التطبيق في شريط العنوان ثم اضغط Enter.', scene: () => win(browserWin('chrome', { blank: true }) + ring(66, 50, 398, 30, 15) + badge(1, 265, 108) + arrow(265, 96, 265, 82), 'فتح الرابط في Chrome') },
        { t: 'انتظر التحميل وابحث عن أيقونة التثبيت', d: 'بعد اكتمال تحميل الصفحة قد تظهر أيقونة صغيرة (شاشة وسهم لأسفل) في نهاية شريط العنوان. إن ظهرت اضغط عليها مباشرة، وإلا استخدم الخطوة التالية.', scene: () => win(browserWin('chrome', { install: true }) + ring(430, 52, 30, 26, 8) + badge(2, 400, 112) + arrow(406, 100, 436, 82), 'أيقونة التثبيت في شريط العنوان') },
        { t: 'افتح قائمة المتصفح واختر «تثبيت الصفحة كتطبيق»', d: 'اضغط على النقاط الثلاث في أعلى اليمين، ثم «البث والحفظ والمشاركة»، ثم «تثبيت الصفحة كتطبيق…» (أو «تثبيت EsaTech»).', alt: 'إن لم تجد الخيار: تأكد من اكتمال تحميل الصفحة، حدّث Chrome، وجرّب إعادة تحميل الصفحة.', scene: () => win(browserWin('chrome', { install: true }) + winMenu('chrome'), 'قائمة Chrome وخيار تثبيت الصفحة كتطبيق') },
        { t: 'أكّد عملية التثبيت', d: 'ستظهر نافذة صغيرة تسأل «تثبيت التطبيق؟». اضغط «تثبيت».', scene: () => win(browserWin('chrome', { install: true }) + winDialog('chrome'), 'نافذة تأكيد التثبيت') },
        { t: 'سيفتح التطبيق في نافذة مستقلة', d: 'بعد التثبيت يفتح التطبيق تلقائيًا في نافذة خاصة به، بدون شريط عنوان أو تبويبات المتصفح.', scene: () => win(standaloneWin(5), 'التطبيق في نافذة مستقلة') },
        { t: 'افتحه لاحقًا من قائمة Start أو سطح المكتب', d: 'اضغط زر Start (ويندوز) واكتب EsaTech، أو افتحه من سطح المكتب إن ظهر الاختصار. ويمكنك تثبيته في شريط المهام بالضغط يمينًا على أيقونته ثم «تثبيت في شريط المهام».', scene: () => win(startMenu(), 'التطبيق في قائمة Start') }
      ]
    },
    'win-edge': {
      title: 'Windows — Microsoft Edge',
      steps: [
        { t: 'افتح رابط التطبيق', d: 'افتح متصفح Microsoft Edge على الكمبيوتر، والصق رابط التطبيق في شريط العنوان ثم اضغط Enter.', scene: () => win(browserWin('edge', { blank: true }) + ring(66, 50, 398, 30, 15) + badge(1, 265, 108) + arrow(265, 96, 265, 82), 'فتح الرابط في Edge') },
        { t: 'انتظر التحميل وابحث عن أيقونة «التطبيق متاح»', d: 'بعد اكتمال تحميل الصفحة قد تظهر أيقونة تثبيت في نهاية شريط العنوان. إن ظهرت اضغط عليها مباشرة، وإلا استخدم الخطوة التالية.', scene: () => win(browserWin('edge', { install: true }) + ring(430, 52, 30, 26, 8) + badge(2, 400, 112) + arrow(406, 100, 436, 82), 'أيقونة التثبيت في شريط عنوان Edge') },
        { t: 'افتح القائمة واختر «تثبيت هذا الموقع كتطبيق»', d: 'اضغط على النقاط الثلاث (⋯) في أعلى اليمين، ثم «التطبيقات»، ثم «تثبيت هذا الموقع كتطبيق».', alt: 'إن لم يظهر الخيار: حدّث Edge وأعد تحميل الصفحة، ثم جرّب مرة أخرى.', scene: () => win(browserWin('edge', { install: true }) + winMenu('edge'), 'قائمة Edge وخيار تثبيت الموقع كتطبيق') },
        { t: 'أكّد عملية التثبيت', d: 'ستظهر نافذة تسأل «تثبيت التطبيق؟». اضغط «تثبيت».', scene: () => win(browserWin('edge', { install: true }) + winDialog('edge'), 'نافذة تأكيد التثبيت') },
        { t: 'اختر أماكن الاختصارات', d: 'قد يسألك Edge أين تريد إضافة الاختصار (شريط المهام، قائمة ابدأ، سطح المكتب). اترك الخيارات المناسبة لك مفعّلة ثم اضغط «السماح».', scene: () => win(browserWin('edge', { install: true }) + edgePermDialog(), 'اختيار أماكن الاختصارات') },
        { t: 'سيفتح التطبيق في نافذة مستقلة', d: 'يفتح التطبيق تلقائيًا في نافذة خاصة به بدون تبويبات المتصفح.', scene: () => win(standaloneWin(6), 'التطبيق في نافذة مستقلة') },
        { t: 'افتحه لاحقًا من قائمة Start أو سطح المكتب', d: 'اضغط زر Start واكتب EsaTech، أو استخدم الاختصار على سطح المكتب أو شريط المهام حسب ما اخترته.', scene: () => win(startMenu(), 'التطبيق في قائمة Start') }
      ]
    }
  };

  const PROBLEMS = [
    ['لا يظهر خيار «تثبيت التطبيق»', '<ol><li>تأكد أن الصفحة حمّلت بالكامل ثم أعد تحميلها.</li><li>على Android استخدم Google Chrome بدل المتصفحات المدمجة داخل التطبيقات (مثل متصفح فيسبوك أو تيليجرام): افتح القائمة واختر «فتح في Chrome».</li><li>حدّث المتصفح من متجر التطبيقات.</li><li>إن لم يظهر الخيار، جرّب «إضافة إلى الشاشة الرئيسية» من القائمة نفسها.</li></ol>'],
    ['لا يظهر خيار «إضافة إلى الشاشة الرئيسية» (iPhone)', '<ol><li>تأكد أنك تستخدم Safari وليس متصفحًا آخر.</li><li>مرّر قائمة المشاركة للأعلى؛ الخيار يكون في الأسفل ضمن القائمة.</li><li>إذا فتحت الرابط داخل تطبيق آخر، اضغط على أيقونة المشاركة أو «فتح في Safari».</li><li>تأكد أنك لا تتصفح في وضع القراءة أو العرض المبسّط للصفحة.</li></ol>'],
    ['التطبيق لا يظهر على الشاشة بعد التثبيت', '<ol><li>مرّر بين صفحات الشاشة الرئيسية، فقد تُضاف الأيقونة في صفحة أخرى.</li><li>على Android: افتح قائمة كل التطبيقات وابحث عن «EsaTech»، ثم اضغط مطولًا واسحبها إلى الشاشة الرئيسية.</li><li>على iPhone: ابحث عنه في «مكتبة التطبيقات» (آخر صفحة على يسار الشاشة).</li><li>انتظر بضع ثوانٍ؛ أحيانًا يتأخر ظهور الأيقونة قليلًا.</li></ol>'],
    ['التطبيق يفتح داخل المتصفح بدلًا من نافذة مستقلة', '<p>هذا يحدث عادةً عندما يُحفظ الموقع كـ«اختصار» وليس كتطبيق.</p><ol><li>احذف الأيقونة الحالية (اضغط مطولًا ثم «إزالة»).</li><li>أعد التثبيت واختر «تثبيت التطبيق» بدل «إضافة اختصار».</li><li>على Windows اختر «تثبيت الصفحة كتطبيق» وليس «إنشاء اختصار».</li></ol>'],
    ['التطبيق لا يعمل دون إنترنت', '<p>يعتمد ذلك على كل تطبيق: بعض التطبيقات تعمل جزئيًا بدون إنترنت، وبعضها يحتاج اتصالًا دائمًا لأن بياناته تأتي من الشبكة.</p><ol><li>افتح التطبيق مرة واحدة مع اتصال جيد ودعه يحمّل بالكامل.</li><li>جرّب فتحه بعد ذلك دون إنترنت.</li><li>إن ظهرت صفحة فارغة فهذا يعني أن هذا التطبيق يحتاج إلى الإنترنت.</li></ol>'],
    ['مساحة التخزين غير كافية', '<ol><li>تطبيقات الويب تستهلك مساحة صغيرة، لكن إن امتلأ الهاتف فقد يفشل التثبيت.</li><li>احذف الصور والفيديوهات والتطبيقات التي لا تستخدمها، أو انقلها إلى التخزين السحابي.</li><li>امسح ذاكرة التخزين المؤقت (Cache) لتطبيقات كبيرة من إعدادات الهاتف.</li><li>لا تحذف بياناتك المهمة قبل أن تنسخها احتياطيًا.</li></ol>'],
    ['التثبيت لا يعمل بسبب عدم توافق المتصفح', '<ol><li>Android: استخدم Google Chrome (أو Microsoft Edge).</li><li>iPhone وiPad: استخدم Safari.</li><li>Windows: استخدم Chrome أو Edge بإصدار حديث.</li><li>حدّث المتصفح، وتأكد أن نظام جهازك محدّث.</li><li>تجنّب التصفح الخفي (Incognito/Private)، فقد لا يتيح التثبيت.</li></ol>']
  ];

  const FAQS = [
    ['هل تطبيقات الويب مجانية؟', 'نعم، تثبيت تطبيق الويب من المتصفح لا يكلّف شيئًا ولا يحتاج إلى حساب في أي متجر.'],
    ['هل أحتاج إلى Google Play؟', 'لا. التثبيت يتم من المتصفح مباشرة دون المرور بـ Google Play أو App Store.'],
    ['هل أحتاج إلى تحميل APK؟', 'لا. تطبيق الويب لا يحتاج إلى ملف APK ولا إلى السماح بالتثبيت من مصادر غير معروفة، وهذا ما يجعله أكثر أمانًا وبساطة.'],
    ['هل يمكن حذف التطبيق؟', 'نعم، بسهولة. على Android اضغط مطولًا على الأيقونة ثم «إلغاء التثبيت». على iPhone اضغط مطولًا ثم «إزالة التطبيق». على Windows افتحه واختر من قائمته «إلغاء التثبيت»، أو احذفه من «التطبيقات المثبتة» في الإعدادات.'],
    ['هل يعمل التطبيق دون إنترنت؟', 'يختلف ذلك من تطبيق لآخر. بعض التطبيقات تعمل جزئيًا دون إنترنت بعد فتحها مرة واحدة، وبعضها يحتاج اتصالًا دائمًا.'],
    ['هل يشغل مساحة من الهاتف؟', 'مساحة صغيرة جدًا في الغالب، وغالبًا أقل بكثير من التطبيقات التقليدية.'],
    ['هل يمكن تثبيت التطبيق على أكثر من جهاز؟', 'نعم، تثبّته على كل جهاز تريده بنفس الخطوات. التثبيت يتم لكل جهاز على حدة.']
  ];

  /* ============ 3) المنطق التفاعلي ============ */
  const $ = (id) => document.getElementById(id);
  const state = { device: null, browser: 'chrome', step: 0 };

  const els = {
    devs: document.querySelectorAll('.dev'),
    browserPick: $('browserPick'), chips: document.querySelectorAll('.chip'),
    hint: $('deviceHint'), player: $('player'), done: $('done'),
    count: $('stepCount'), progress: $('progress'), fill: $('progressFill'),
    body: $('stepBody'), art: $('stepArt'), prev: $('prevBtn'), next: $('nextBtn')
  };

  const guideKey = () => (state.device === 'windows' ? 'win-' + state.browser : state.device);
  const currentGuide = () => GUIDES[guideKey()];

  function renderStep() {
    const g = currentGuide();
    const total = g.steps.length;
    const s = g.steps[state.step];
    const pct = Math.round(((state.step + 1) / total) * 100);

    els.count.textContent = `الخطوة ${state.step + 1} من ${total}`;
    els.progress.setAttribute('aria-valuenow', String(pct));
    els.progress.setAttribute('aria-valuetext', `الخطوة ${state.step + 1} من ${total}`);
    els.fill.style.width = pct + '%';

    let html = `<h3>${state.step + 1}. ${s.t}</h3><p>${s.d}</p>`;
    if (state.step === 0 && g.note) html += `<div class="alt-box"><b>⚠️ ملاحظة:</b> ${g.note}</div>`;
    if (s.tip) html += `<div class="tip">💡 ${s.tip}</div>`;
    if (s.alt) html += `<div class="alt-box"><b>بديل:</b> ${s.alt}</div>`;
    els.body.innerHTML = html;
    els.art.innerHTML = s.scene();

    els.prev.disabled = state.step === 0;
    els.next.textContent = state.step === total - 1 ? 'إنهاء ✓' : 'الخطوة التالية →';
  }

  function showPlayer() {
    els.done.hidden = true;
    els.player.hidden = false;
    els.hint.hidden = true;
    renderStep();
  }

  function selectDevice(d) {
    state.device = d;
    state.step = 0;
    els.devs.forEach((b) => {
      const on = b.dataset.device === d;
      b.setAttribute('aria-selected', String(on));
      b.tabIndex = on ? 0 : -1;
    });
    els.browserPick.hidden = d !== 'windows';
    showPlayer();
    $('player').scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  els.devs.forEach((b) => b.addEventListener('click', () => selectDevice(b.dataset.device)));
  els.devs.forEach((b, i, all) => b.addEventListener('keydown', (e) => {
    // في الواجهة العربية (RTL) السهم الأيسر = التالي
    const dir = e.key === 'ArrowLeft' ? 1 : e.key === 'ArrowRight' ? -1 : 0;
    if (!dir) return;
    e.preventDefault();
    const n = all[(i + dir + all.length) % all.length];
    n.focus();
  }));

  els.chips.forEach((c) => c.addEventListener('click', () => {
    state.browser = c.dataset.browser;
    state.step = 0;
    els.chips.forEach((x) => x.setAttribute('aria-pressed', String(x === c)));
    showPlayer();
  }));

  els.next.addEventListener('click', () => {
    const total = currentGuide().steps.length;
    if (state.step < total - 1) { state.step++; renderStep(); }
    else { els.player.hidden = true; els.done.hidden = false; els.done.scrollIntoView({ behavior: 'smooth', block: 'center' }); }
  });
  els.prev.addEventListener('click', () => { if (state.step > 0) { state.step--; renderStep(); } });
  $('restartBtn').addEventListener('click', () => { state.step = 0; renderStep(); });
  $('againBtn').addEventListener('click', () => { state.step = 0; showPlayer(); $('guide').scrollIntoView({ behavior: 'smooth' }); });

  // التنقل بلوحة المفاتيح داخل المشغّل (RTL: اليسار = التالي)
  els.player.addEventListener('keydown', (e) => {
    if (e.target.closest('button') && e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
    if (e.key === 'ArrowLeft') { e.preventDefault(); if (!els.next.disabled) els.next.click(); }
    if (e.key === 'ArrowRight') { e.preventDefault(); if (!els.prev.disabled) els.prev.click(); }
  });

  /* اقتراح الجهاز تلقائيًا (بدون فرضه) */
  (function suggest() {
    const ua = navigator.userAgent || '';
    const map = /android/i.test(ua) ? 'Android' : /iphone|ipad|ipod/i.test(ua) ? 'iPhone وiPad' : /windows/i.test(ua) ? 'Windows' : '';
    if (map) els.hint.textContent = `👆 اختر جهازك للبدء. يبدو أنك تستخدم ${map}.`;
  })();

  /* الأسئلة والمشكلات (details/summary — يعمل بدون JS إضافي) */
  function fillAcc(id, rows, isHtml) {
    $(id).innerHTML = rows.map((r) =>
      `<details><summary>${r[0]}</summary><div class="ans">${isHtml ? r[1] : '<p>' + r[1] + '</p>'}</div></details>`).join('');
  }
  fillAcc('problemList', PROBLEMS, true);
  fillAcc('faqList', FAQS, false);

  /* رسم الهيرو */
  $('heroArt').innerHTML = GUIDES.android.steps[7].scene();
  $('year').textContent = new Date().getFullYear();

  /* للاختبار فقط */
  if (typeof window !== 'undefined') window.__GUIDES = GUIDES;
})();
