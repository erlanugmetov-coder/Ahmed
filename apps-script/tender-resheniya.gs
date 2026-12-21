/**
 * Решения по тендерам для страниц dflowkz.com/tender/...
 * Хранит «Берём / Не берём / Вопрос» и комментарии в Google Таблице.
 *
 * Как включить (один раз, 5 минут):
 * 1. script.google.com → «Новый проект» → удалить всё и вставить этот код → сохранить.
 * 2. Вверху выбрать функцию setup → «Выполнить» → разрешить доступ (свой Google-аккаунт).
 * 3. «Развернуть» → «Новое развертывание» → тип «Веб-приложение»:
 *    «Запуск от имени» — Я, «У кого есть доступ» — Все → «Развернуть».
 * 4. Скопировать ссылку вида https://script.google.com/macros/s/.../exec и прислать Claude.
 * Таблица «Тендеры — решения» появится в твоём Google Диске.
 */

const TZ = "Asia/Almaty";

function book_() {
  const props = PropertiesService.getScriptProperties();
  const id = props.getProperty("SHEET_ID");
  if (id) return SpreadsheetApp.openById(id);
  const ss = SpreadsheetApp.create("Тендеры — решения");
  props.setProperty("SHEET_ID", ss.getId());
  return ss;
}

function sheet_() {
  const ss = book_();
  let s = ss.getSheetByName("Решения");
  if (!s) {
    s = ss.getSheets()[0];
    s.setName("Решения");
    s.appendRow(["Дата и время", "Страница", "Лот", "Кто", "Решение", "Комментарий"]);
    s.setFrozenRows(1);
  }
  return s;
}

function setup() {
  sheet_();
  Logger.log("Таблица: " + book_().getUrl());
}

function out_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}

// GET ?page=rbs-scorpion-bfe8 → все записи этой страницы
function doGet(e) {
  const page = String((e && e.parameter && e.parameter.page) || "");
  const rows = sheet_().getDataRange().getValues().slice(1);
  const items = rows
    .filter(r => String(r[1]) === page)
    .map(r => ({
      t: Utilities.formatDate(new Date(r[0]), TZ, "dd.MM HH:mm"),
      lot: String(r[2]), who: String(r[3]), a: String(r[4]), c: String(r[5])
    }));
  return out_({ ok: true, items: items });
}

// POST {page, lot, who, a, c} → новая строка
function doPost(e) {
  let d = {};
  try { d = JSON.parse(e.postData.contents); } catch (err) { return out_({ ok: false }); }
  const clip = (v, n) => String(v || "").slice(0, n);
  if (!d.page || !d.lot) return out_({ ok: false });
  sheet_().appendRow([new Date(), clip(d.page, 60), clip(d.lot, 20), clip(d.who, 30), clip(d.a, 20), clip(d.c, 1000)]);
  return out_({ ok: true });
}
