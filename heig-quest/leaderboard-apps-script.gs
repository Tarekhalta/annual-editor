/**
 * HEIG Quest team leaderboard: Google Apps Script backend.
 *
 * Setup (about 5 minutes):
 * 1. Create a new Google Sheet, e.g. "HEIG Quest Scores".
 * 2. Extensions > Apps Script. Delete the sample code and paste this whole file. Save.
 * 3. Deploy > New deployment > type "Web app".
 *    Execute as: Me. Who has access: Anyone. Deploy and authorize.
 * 4. Copy the web app URL (ends in /exec).
 * 5. In heig-quest/index.html set:  const SCORES_URL="https://script.google.com/macros/s/.../exec";
 *
 * Every finished game adds one row to the "Scores" tab (name, total, %, rank, each level, date).
 * The game reads the rows back to show the best score per player.
 */
const SHEET_ID = '1GR_YgNPris9e2yEeczMV9dAZp60LRg9CpqqfF3fhxDA'; // HEIG Quest Scores sheet
const SHEET = 'Scores';
const HEAD = ['date', 'name', 'score', 'pct', 'rank', 'l1_basics', 'l2_messages', 'l3_milestones', 'l4_timeline'];

function sheet_() {
  const ss = SHEET_ID ? SpreadsheetApp.openById(SHEET_ID) : SpreadsheetApp.getActiveSpreadsheet();
  let sh = ss.getSheetByName(SHEET);
  if (!sh) {
    sh = ss.insertSheet(SHEET);
    sh.appendRow(HEAD);
    sh.setFrozenRows(1);
  }
  return sh;
}

function json_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const r = JSON.parse(e.postData.contents || '{}');
    const name = String(r.name || 'Anonymous').replace(/\s+/g, ' ').trim().slice(0, 30);
    const num = v => Math.max(0, Math.min(5000, Number(v) || 0));
    sheet_().appendRow([new Date(), name, num(r.score), num(r.pct), String(r.rank || '').slice(0, 30),
      num(r.l1), num(r.l2), num(r.l3), num(r.l4)]);
    return json_({ ok: true });
  } finally {
    lock.releaseLock();
  }
}

function doGet() {
  const v = sheet_().getDataRange().getValues().slice(1);
  const rows = v.map(x => ({
    date: x[0] instanceof Date ? x[0].toISOString() : String(x[0]),
    name: x[1], score: x[2], pct: x[3], rank: x[4]
  }));
  return json_({ rows: rows.slice(-1000) });
}
