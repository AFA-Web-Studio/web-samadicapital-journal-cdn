// v26.97 (ممیزیِ دوم آفاترید، مورد ۵): دموی بی‌ثبت‌نام. /app/?demo=1 همین اپِ واقعی را با یک حسابِ ساختگی باز می‌کند.
// فقط وقتی بار می‌شود که نشانی demo=1 داشته باشد (startDemo در index.html، از راهِ lazyScript).
// سه قاعده‌ی ایمنی:
//   ۱) هیچ چیز به سرور نمی‌رود: apiFetch در این صفحه هیچ درخواستی نمی‌فرستد و توکنِ ذخیره‌شده‌ی کسی به کار نمی‌رود.
//   ۲) حافظه‌ی مرورگرِ این دستگاه دست نمی‌خورد: نوشتن در localStorage و sessionStorage فقط در حافظه‌ی همین صفحه است،
//      پس اگر کسی روی همین گوشی وارد حسابِ خودش است، تریدها، نشست و تنظیماتش همان می‌ماند. با بستن یا تازه کردنِ صفحه همه‌چیز می‌رود.
//   ۳) نشستِ نمونه هرگز ذخیره نمی‌شود (startSession صدا زده نمی‌شود)، پس بازگشت به /app/ همان ورودِ عادی است.
(function (root) {
  'use strict';
  const D = { on: false };
  const KEEP = /^sc_theme$/;                      // تنها چیزی که از حافظه‌ی واقعی خوانده می‌شود: تمِ روشن یا تیره
  const UID = 'demo';

  // ── ۱. حافظه‌ی جدا: Storage فقط برای همین صفحه ──
  function sandbox() {
    const P = Storage.prototype, real = { g: P.getItem, s: P.setItem, r: P.removeItem, c: P.clear };
    const mem = new WeakMap();
    const box = st => { try { if (st === root.localStorage || st === root.sessionStorage) { if (!mem.has(st)) mem.set(st, new Map()); return mem.get(st); } } catch (_) {} return null; };
    P.getItem = function (k) { const m = box(this); if (!m) return real.g.call(this, k); k = String(k);
      return m.has(k) ? m.get(k) : (KEEP.test(k) && this === root.localStorage ? real.g.call(this, k) : null); };
    P.setItem = function (k, v) { const m = box(this); if (!m) return real.s.call(this, k, v); m.set(String(k), String(v)); };
    P.removeItem = function (k) { const m = box(this); if (!m) return real.r.call(this, k); m.delete(String(k)); };
    P.clear = function () { const m = box(this); if (!m) return real.c.call(this); m.clear(); };
    return mem;
  }

  // ── ۲. داده‌ی نمونه: ۶۴ تریدِ بسته در ۸۰ روزِ گذشته، با seed ثابت (هر بار همان) ──
  function trades() {
    let seed = 20261211;
    const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    const pick = a => a[Math.floor(rnd() * a.length)];
    const some = (a, k) => [...a].sort(() => rnd() - 0.5).slice(0, k);
    const fmt = v => String(+(+v).toPrecision(6));
    const PX = { BTC: 96000, ETH: 3400, SOL: 190, BNB: 690, XRP: 2.1, HYPE: 31 };
    const COINS = ['BTC', 'BTC', 'BTC', 'ETH', 'ETH', 'SOL', 'SOL', 'BNB', 'XRP', 'HYPE'];
    const NOTES = ['پولبک به ناحیه‌ی تقاضا بعد از شکستِ سقف', 'ورود طبقِ چک‌لیست؛ حد ضرر جابه‌جا نشد',
      'زود خارج شدم؛ دفعه‌ی بعد به حد سود اعتماد کنم', 'نزدیکِ خبرِ مهم بود و حجم را نصف کردم',
      'بعد از دو ضرر پشتِ سرِ هم یک ساعت استراحت کردم', 'سقفِ رنج دوباره رد شد و همان‌جا بستم'];
    const reasons = (f, ...a) => { try { const r = f(...a); return Array.isArray(r) ? r : []; } catch (_) { return []; } };
    const n = 64, end = Date.now() - 864e5, span = 80 * 864e5;
    return Array.from({ length: n }, (_, i) => {
      const c = pick(COINS), long = rnd() > 0.4, dir = long ? 'Long' : 'Short';
      const e = PX[c] * (0.9 + rnd() * 0.2), rp = 0.006 + rnd() * 0.018, rr = 1.2 + rnd() * 1.8;
      const sl = long ? e * (1 - rp) : e * (1 + rp), tp = long ? e * (1 + rp * rr) : e * (1 - rp * rr);
      const win = rnd() < 0.46 + 0.16 * (i / n), be = !win && rnd() < 0.08;   // آرام‌آرام بهتر می‌شود
      const x = be ? e : win ? (rnd() < 0.65 ? tp : e + (tp - e) * (0.45 + rnd() * 0.45)) : sl;
      const t = new Date(end - span + (i / n) * span + rnd() * 6 * 36e5);
      const why = rnd() < 0.55 + 0.4 * (i / n);
      return { id: 'demo_' + i, date: t.toISOString().slice(0, 10),
        time: String(t.getUTCHours()).padStart(2, '0') + ':' + String(t.getUTCMinutes()).padStart(2, '0'),
        coin: c, pair: 'USDT', direction: dir, entry: fmt(e), exit: fmt(x), stopLoss: fmt(sl), takeProfit: fmt(tp),
        size: String(Math.round(80 + rnd() * 260)), leverage: String(pick([1, 1, 2, 2, 3])), timeframe: pick(['15m', '1H', '1H', '4H', '4H', '1D']),
        strategy: pick(STRATEGIES), session: pick(SESSIONS), emotion: pick(EMOTIONS), fees: (0.1 + rnd() * 0.9).toFixed(2),
        entryReasons: why ? some(reasons(ENTRY_REASONS), 2 + Math.floor(rnd() * 3)) : [],
        slReasons: why ? some(reasons(SL_REASONS, dir), 1 + Math.floor(rnd() * 2)) : [],
        tpReasons: why ? some(reasons(TP_REASONS, dir), 1) : [],
        capital: 1000, notes: i % 5 === 2 ? pick(NOTES) : '' };
    });
  }

  // ── ۳. نوارِ ثابتِ بالا ──
  function bar() {
    if (document.getElementById('demo-bar')) return;
    const b = document.createElement('div');
    b.id = 'demo-bar'; b.setAttribute('role', 'status');
    b.style.cssText = 'position:fixed;top:0;left:0;right:0;z-index:250;display:flex;align-items:center;justify-content:center;gap:8px;flex-wrap:nowrap;'
      + 'padding:calc(var(--safe-top,0px) + 7px) 12px 7px;background:linear-gradient(135deg,#0d5c56,#0a3f3b);color:#fff;font:600 12px/1.6 var(--f-body,inherit);'
      + 'box-shadow:0 2px 12px rgba(0,0,0,.25);text-align:center';
    const t = document.createElement('span');
    const LONG = 'نسخه‌ی نمونه؛ داده‌ها ساختگی‌اند و چیزی ذخیره نمی‌شود', SHORT = 'نسخه‌ی نمونه؛ چیزی ذخیره نمی‌شود';
    t.style.cssText = 'min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap';
    const go = document.createElement('a');
    go.href = '/app/?signup=1'; go.textContent = 'شروعِ رایگان';
    go.style.cssText = 'flex:none;background:#fff;color:#0a3f3b;border-radius:999px;padding:4px 12px;font-weight:800;text-decoration:none;white-space:nowrap';
    const out = document.createElement('a');
    out.href = '/'; out.textContent = 'خروج';
    out.style.cssText = 'flex:none;color:#cdeee9;text-decoration:none;white-space:nowrap;padding:4px 2px';
    b.append(t, go, out);
    document.body.appendChild(b);
    const fit = () => { t.textContent = root.innerWidth < 640 ? SHORT : LONG; const h = b.getBoundingClientRect().height; const tb = document.getElementById('topbar'); if (tb) tb.style.marginTop = h + 'px';
      document.documentElement.style.setProperty('--demo-bar', h + 'px'); };
    fit(); root.addEventListener('resize', fit);
  }

  let lastNote = 0;
  function note() {
    if (Date.now() - lastNote < 6000) return; lastNote = Date.now();
    try { showToast('در نسخه‌ی نمونه چیزی ذخیره یا فرستاده نمی‌شود؛ برای حسابِ خودت ثبت‌نام کن'); } catch (_) {}
  }

  // ── ۴. شروع ──
  D.start = function () {
    if (D.on) return; D.on = true;
    sandbox();
    TOKEN = null;                                   // توکنِ ذخیره‌شده‌ی کسی که روی این دستگاه وارد است، به کار نمی‌رود
    // هیچ درخواستی به سرورِ ما نمی‌رود. undefined یعنی «در دسترس نیست»، همان چیزی که اپ برای آفلاین می‌فهمد.
    apiFetch = async function (path, opts) { if (String((opts && opts.method) || 'GET').toUpperCase() !== 'GET') note(); return undefined; };
    saveTrades = async function () { return true; };                 // ترید فقط در حافظه‌ی همین صفحه
    refreshTradesFromServer = function () {};
    loadTrades = async function () { return TRADES; };
    isMember = function () { return false; };                        // بی صفحه‌ی اشتراک و پرداخت
    doLogout = function () { location.href = '/app/'; };
    renderChartScreen = async function () {
      const el = document.getElementById('chart-content'); if (!el) return;
      el.innerHTML = '<div class="ch-boot" style="max-width:440px;margin:0 auto;text-align:center;gap:14px;padding:40px 16px">'
        + '<div style="font-size:15px;font-weight:800">نمودارِ زنده بعد از ثبت‌نام</div>'
        + '<div style="color:var(--text2);line-height:2">نمودار با داده‌ی واقعیِ بازار کار می‌کند و در نسخه‌ی نمونه باز نمی‌شود. '
        + 'ابزارهای رسم، اندیکاتورها، هشدار روی نمودار و بازپخش را در صفحه‌ی معرفی هم می‌توانی امتحان کنی.</div>'
        + '<div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap">'
        + '<a class="btn btn-primary" href="/app/?signup=1" style="text-decoration:none">شروعِ رایگان</a>'
        + '<a class="btn btn-ghost" href="/#chart" style="text-decoration:none">نمودار در صفحه‌ی معرفی</a></div></div>';
    };
    root.__SC_DEMO__ = true;                         // هشدارها با داده‌ی نمونه‌ی خودشان
    SESSION = { role: 'student', uid: UID, name: 'حساب نمونه', accountType: 'pro', demo: true };
    try { L.s(capitalKey(), 1000); } catch (_) {}
    TRADES = trades(); TRADES_SYNCED_AT = Date.now();
    const $ = id => document.getElementById(id), show = (id, v) => { const e = $(id); if (e) e.style.display = v; };
    show('splash', 'none'); show('login-screen', 'none'); show('app', 'block');
    if ($('u-av')) $('u-av').textContent = SESSION.name.slice(0, 2);
    if ($('u-nm')) $('u-nm').textContent = SESSION.name;
    show('nav-add', 'flex'); show('nav-mentor', 'none'); show('fab', 'flex'); show('nav-ai', '');
    bar();
    nav('dashboard', document.querySelector('[data-screen="dashboard"]'));
  };
  D.trades = trades;                                // برای تست
  D.sandbox = sandbox;                              // برای تست
  root.SCDEMO = D;
})(typeof window !== 'undefined' ? window : globalThis);
