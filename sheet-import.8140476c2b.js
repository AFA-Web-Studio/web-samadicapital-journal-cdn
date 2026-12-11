// v26.96 (ممیزیِ دوم آفاترید، مورد ۴): خواندنِ فایلِ اکسل (xlsx) و جدولِ HTML برای «ورود از فایل»، بی کتابخانه.
// فقط وقتی بار می‌شود که کاربر فایلِ اکسل انتخاب کند (lazyScript در index.html، تابعِ sheetRows).
// xlsx یک zip از چند XML است: zip با DecompressionStream باز می‌شود و فقط برگه‌ی اول خوانده می‌شود.
// تاریخِ عددیِ اکسل (خانه با قالبِ تاریخ) به متنِ «YYYY-MM-DD HH:MM:SS» برمی‌گردد تا parseWhen همان را بفهمد.
(function (root) {
  'use strict';
  function xmlText(x) {
    return String(x).replace(/<[^>]+>/g, '').replace(/&(#x[0-9a-f]+|#\d+|amp|lt|gt|quot|apos|nbsp);/gi, (m, e) => {
      e = e.toLowerCase();
      if (e[0] === '#') return String.fromCodePoint(e[1] === 'x' ? parseInt(e.slice(2), 16) : +e.slice(1));
      return { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ' }[e];
    });
  }
  function htmlTableRows(html) {
    const rows = [];
    for (const tr of html.match(/<tr[\s>][\s\S]*?<\/tr>/gi) || []) {
      const cells = (tr.match(/<t[dh][\s>][\s\S]*?<\/t[dh]>/gi) || []).map(c => xmlText(c.replace(/<br\s*\/?>/gi, ' ')).replace(/\s+/g, ' ').trim());
      if (cells.some(Boolean)) rows.push(cells);
    }
    return rows;
  }
  async function unzipEntries(u) {
    const dv = new DataView(u.buffer, u.byteOffset, u.byteLength), td = new TextDecoder();
    let e = -1;
    for (let i = u.length - 22; i >= Math.max(0, u.length - 65557); i--) if (dv.getUint32(i, true) === 0x06054b50) { e = i; break; }
    if (e < 0) throw new Error('فایلِ اکسل خراب است');
    const n = dv.getUint16(e + 10, true), out = {};
    let p = dv.getUint32(e + 16, true);
    for (let k = 0; k < n; k++) {
      if (dv.getUint32(p, true) !== 0x02014b50) break;
      const method = dv.getUint16(p + 10, true), size = dv.getUint32(p + 20, true);
      const nl = dv.getUint16(p + 28, true), xl = dv.getUint16(p + 30, true), cl = dv.getUint16(p + 32, true), off = dv.getUint32(p + 42, true);
      const name = td.decode(u.subarray(p + 46, p + 46 + nl));
      const d0 = off + 30 + dv.getUint16(off + 26, true) + dv.getUint16(off + 28, true);
      out[name] = { method, data: u.subarray(d0, d0 + size) };
      p += 46 + nl + xl + cl;
    }
    return async name => {
      const f = out[name]; if (!f) return null;
      if (f.method === 0) return td.decode(f.data);
      if (f.method !== 8) throw new Error('فشرده‌سازیِ این فایل پشتیبانی نمی‌شود');
      let ds; try { ds = new DecompressionStream('deflate-raw'); } catch (_) { throw new Error('این مرورگر فایلِ اکسل را باز نمی‌کند؛ مرورگر را به‌روز کن یا فایل را CSV کن'); }
      const st = new Blob([f.data]).stream().pipeThrough(ds);
      return td.decode(await new Response(st).arrayBuffer());
    };
  }
  async function xlsxRows(u) {
    const get = await unzipEntries(u);
    let sheet = 'xl/worksheets/sheet1.xml';
    const wb = await get('xl/workbook.xml'), rels = await get('xl/_rels/workbook.xml.rels');
    const rid = wb && (wb.match(/<sheet\b[^>]*\br:id="([^"]+)"/) || [])[1];
    if (rid && rels) {
      const rel = (rels.match(new RegExp(`<Relationship\\b[^>]*\\bId="${rid}"[^>]*>`)) || [])[0];
      const t = rel && (rel.match(/\bTarget="([^"]+)"/) || [])[1];
      if (t) sheet = t.startsWith('/') ? t.slice(1) : 'xl/' + t.replace(/^\.\//, '');
    }
    const xml = await get(sheet); if (!xml) throw new Error('برگه‌ای در فایلِ اکسل پیدا نشد');
    const ss = ((await get('xl/sharedStrings.xml')) || '').match(/<si>[\s\S]*?<\/si>/g) || [];
    const strs = ss.map(x => xmlText((x.match(/<t(?:\s[^>]*)?>[\s\S]*?<\/t>/g) || []).join('')));
    // سبک‌هایی که تاریخ‌اند: شماره‌قالب‌های داخلیِ تاریخ یا قالبِ دلخواهی که d/m/y/h/s دارد
    const sty = (await get('xl/styles.xml')) || '', fmts = {};
    for (const m of sty.matchAll(/<numFmt\b[^>]*numFmtId="(\d+)"[^>]*formatCode="([^"]*)"/g)) fmts[m[1]] = xmlText(m[2]);
    const isDateFmt = id => (id >= 14 && id <= 22) || (id >= 45 && id <= 47) || (id >= 27 && id <= 36) || (id >= 50 && id <= 58)
      || (fmts[id] != null && /[dmyhs]/i.test(fmts[id].replace(/"[^"]*"|\[[^\]]*\]|\\./g, '')));
    const xfs = ((sty.match(/<cellXfs\b[\s\S]*?<\/cellXfs>/) || [''])[0].match(/<xf\b[^>]*>/g) || []).map(x => isDateFmt(+((x.match(/numFmtId="(\d+)"/) || [])[1] || 0)));
    const two = v => String(v).padStart(2, '0');
    const dateText = v => { const d = new Date(Math.round((v - 25569) * 864e5)); return `${d.getUTCFullYear()}-${two(d.getUTCMonth() + 1)}-${two(d.getUTCDate())} ${two(d.getUTCHours())}:${two(d.getUTCMinutes())}:${two(d.getUTCSeconds())}`; };
    const col = ref => { let n = 0; for (const ch of ref.replace(/\d+$/, '')) n = n * 26 + ch.charCodeAt(0) - 64; return n - 1; };
    const rows = [];
    for (const r of xml.match(/<row\b[^>]*?(?:\/>|>[\s\S]*?<\/row>)/g) || []) {
      const cells = [];
      let ci = 0;
      for (const c of r.match(/<c\b[^>]*?(?:\/>|>[\s\S]*?<\/c>)/g) || []) {
        const head = c.match(/^<c\b[^>]*/)[0], ref = (head.match(/\br="([A-Z]+\d*)"/) || [])[1];
        if (ref) ci = col(ref);
        const t = (head.match(/\bt="(\w+)"/) || [])[1], s = +((head.match(/\bs="(\d+)"/) || [])[1] || 0);
        const v = (c.match(/<v>([\s\S]*?)<\/v>/) || [])[1];
        let out = '';
        if (t === 's') out = strs[+v] ?? '';
        else if (t === 'inlineStr') out = xmlText((c.match(/<is>[\s\S]*?<\/is>/) || [''])[0]);
        else if (v != null) { out = xmlText(v); if ((!t || t === 'n') && xfs[s] && isFinite(+out) && +out > 0) out = dateText(+out); }
        cells[ci++] = out.trim();
      }
      for (let k = 0; k < cells.length; k++) if (cells[k] == null) cells[k] = '';
      if (cells.some(Boolean)) rows.push(cells);
    }
    return rows;
  }

  root.SCSHEET = { xlsxRows, htmlTableRows };
})(typeof window !== 'undefined' ? window : globalThis);
