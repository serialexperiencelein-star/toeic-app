// ===== TOEIC学習アプリ 同期用 Google Apps Script =====
// このコードをスプレッドシートの「拡張機能 > Apps Script」に貼り付けて、
// 「デプロイ > 新しいデプロイ > ウェブアプリ」で公開してください。
// 詳しい手順は SETUP.md を見てね。

const SHEET_NAME = "TOEIC_DATA";

function getDataSheet_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = ss.getSheetByName(SHEET_NAME);
  if (!sheet) {
    sheet = ss.insertSheet(SHEET_NAME);
    sheet.getRange("A1").setValue("json");
    sheet.getRange("B1").setValue("updated_at");
  }
  return sheet;
}

function readState_() {
  const sheet = getDataSheet_();
  const raw = sheet.getRange("A2").getValue();
  if (!raw) return { ts: 0 };
  try {
    return JSON.parse(raw);
  } catch (e) {
    return { ts: 0 };
  }
}

function writeState_(state) {
  const sheet = getDataSheet_();
  sheet.getRange("A2").setValue(JSON.stringify(state));
  sheet.getRange("B2").setValue(new Date());
}

function jsonResponse_(obj) {
  return ContentService
    .createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}

// 進捗の取得 (GET)
function doGet() {
  return jsonResponse_(readState_());
}

// 進捗の保存 (POST) — 新しいタイムスタンプの方を採用する
function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    let incoming;
    try {
      incoming = JSON.parse(e.postData.contents);
    } catch (err) {
      return jsonResponse_({ error: "invalid json" });
    }
    const current = readState_();
    if ((incoming.ts || 0) > (current.ts || 0)) {
      writeState_(incoming);
      return jsonResponse_(incoming);
    }
    // 保存済みデータの方が新しい場合はそちらを返す(端末側で取り込まれる)
    return jsonResponse_(current);
  } finally {
    lock.releaseLock();
  }
}
