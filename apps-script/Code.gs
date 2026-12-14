/**
 * Backend for the Scorpion Venom study hub (GitHub Pages page).
 * Stores one interview contact per row in the sheet "interviews".
 *
 * Setup: Extensions → Apps Script in your Google Sheet, paste this file,
 * change TEAM_KEY, then Deploy → New deployment → Web app
 * (Execute as: Me, Who has access: Anyone). Copy the /exec URL into index.html.
 */

const TEAM_KEY = 'change-me';   // the passcode your team types into the page once
const SHEET = 'interviews';

function sheet_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sh = ss.getSheetByName(SHEET);
  if (!sh) {
    sh = ss.insertSheet(SHEET);
    sh.getRange(1, 1, 1, 2).setValues([['id', 'name']]).setFontWeight('bold');
    sh.setFrozenRows(1);
  }
  return sh;
}

function out_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}

function cell_(v) {
  if (v instanceof Date) return Utilities.formatDate(v, Session.getScriptTimeZone(), 'yyyy-MM-dd');
  return v;
}

function readAll_(sh) {
  const vals = sh.getDataRange().getValues();
  const head = vals.shift();
  return vals.filter(r => r[0] !== '').map(r => {
    const o = {};
    head.forEach((h, i) => { if (h && r[i] !== '') o[h] = cell_(r[i]); });
    o.id = String(o.id);
    return o;
  });
}

function doGet(e) {
  if ((e.parameter.key || '') !== TEAM_KEY) return out_({ ok: false, error: 'bad key' });
  return out_({ ok: true, rows: readAll_(sheet_()) });
}

function doPost(e) {
  let body;
  try { body = JSON.parse(e.postData.contents); } catch (err) { return out_({ ok: false, error: 'bad json' }); }
  if (body.key !== TEAM_KEY) return out_({ ok: false, error: 'bad key' });
  const id = String(body.id || '');
  if (!id) return out_({ ok: false, error: 'no id' });

  const lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    const sh = sheet_();
    const ids = sh.getRange(1, 1, sh.getLastRow(), 1).getValues().map(r => String(r[0]));
    let row = ids.indexOf(id) + 1; // 0 → not found

    if (body.action === 'delete') {
      if (row > 1) sh.deleteRow(row);
      return out_({ ok: true });
    }

    const patch = body.patch || {};
    let head = sh.getRange(1, 1, 1, sh.getLastColumn()).getValues()[0];
    Object.keys(patch).forEach(k => {
      if (head.indexOf(k) < 0) {
        sh.getRange(1, head.length + 1).setValue(k).setFontWeight('bold');
        head.push(k);
      }
    });
    if (row < 1) {
      row = sh.getLastRow() + 1;
      sh.getRange(row, 1).setNumberFormat('@').setValue(id);
    }
    Object.keys(patch).forEach(k => {
      const v = patch[k];
      const c = sh.getRange(row, head.indexOf(k) + 1);
      if (typeof v === 'string') c.setNumberFormat('@');
      c.setValue(v === null ? '' : v);
    });
    return out_({ ok: true });
  } finally {
    lock.releaseLock();
  }
}
