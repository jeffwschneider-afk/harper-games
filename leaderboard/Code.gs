/**
 * Harper's Games leaderboard. This script lives inside Jeff's private Google Sheet
 * (Extensions > Apps Script) and is the only thing that can read or write it for the games.
 * It accepts only the secret code in Settings!B1, the candy names below and sensible numbers.
 * @OnlyCurrentDoc
 */
const NAMES = ['Kim Cupcake', 'Granny Gumdrop', 'Raina Reese', 'Selena Sourpatch', 'Catherine Cottoncandy', 'Gerry Gingerbread',
  'May Marshmallow', 'Gummy Bella', 'Donut Dot', 'Lolli Lou', 'Minty Pep', 'Munchy Mouse'];
const WORLDS = ['Frosting Fields', 'Gumdrop Glide', 'Cocoa Castle', 'Ice Cream Mountain', 'Gingerbread Village', 'Bubble Gum Sky'];
const GAME = 'Cupcake Dash';

function reply(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}
function clean(s) { return String(s || '').toLowerCase().replace(/[^a-z0-9]/g, ''); }
function whole(v, lo, hi) { return typeof v === 'number' && Math.floor(v) === v && v >= lo && v <= hi; }

// The same formula is in cupcake-dash/index.html (runScore). Change both together.
// m peppermints, s squish points (with combos), p candy cane pole, g golden peppermint, x stars and surprise boxes, t tries
function runScore(m, s, p, g, x, t) { return 1000 + 200 * m + s + p + 1000 * g + x + Math.max(0, 500 - 25 * (t - 1)); }

function doGet() { return reply({ ok: true, hello: 'Harper\'s Games' }); }

function doPost(e) {
  let d;
  try { d = JSON.parse(e.postData.contents); } catch (err) { return reply({ ok: false, why: 'bad' }); }
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const code = clean(ss.getSheetByName('Settings').getRange('B1').getValue());
  if (!d || !code || clean(d.code) !== code) return reply({ ok: false, why: 'code' });
  const sh = ss.getSheetByName('Scores');

  if (Array.isArray(d.runs) && d.runs.length) {
    if (NAMES.indexOf(d.name) < 0) return reply({ ok: false, why: 'name' });
    const lock = LockService.getScriptLock();
    if (!lock.tryLock(10000)) return reply({ ok: false, why: 'busy' });
    try {
      for (const r of d.runs.slice(0, 18)) {
        if (!r || !whole(r.l, 0, 17) || !whole(r.m, 0, 3) || !whole(r.q, 0, 30) || !whole(r.t, 1, 999)) continue;
        // games from before combos, the pole and golden peppermints don't send s, p, g and x
        const s = r.s === undefined ? 50 * r.q : r.s, p = r.p || 0, g = r.g || 0, x = r.x || 0;
        if (!whole(s, 50 * r.q, 400 * r.q) || s % 50 || [0, 100, 200, 400, 700, 1000].indexOf(p) < 0 || !whole(g, 0, 1) || !whole(x, 0, 4000) || x % 20) continue;
        const score = runScore(r.m, s, p, g, x, r.t), rows = sh.getDataRange().getValues();
        let at = -1;
        for (let i = 1; i < rows.length; i++) if (rows[i][0] === GAME && rows[i][1] === d.name && rows[i][2] === r.l) at = i;
        if (at >= 0 && rows[at][4] >= score) continue; // keep the best run only
        const row = [GAME, d.name, r.l, WORLDS[r.l % 6] + ' ' + (Math.floor(r.l / 6) + 1), score, r.m, r.q, r.t, new Date(), s, p, g ? 'yes' : '', x];
        if (at >= 0) sh.getRange(at + 1, 1, 1, row.length).setValues([row]); else sh.appendRow(row);
      }
      SpreadsheetApp.flush();
    } finally { lock.releaseLock(); }
  }
  const out = sh.getDataRange().getValues().slice(1).filter(r => r[0] === GAME && NAMES.indexOf(r[1]) >= 0).map(r => [r[1], r[2], r[4]]);
  return reply({ ok: true, scores: out });
}
