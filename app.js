const STORAGE_PRESETS_KEY = "gridclean_presets_v1";
const STORAGE_LANG_KEY = "gridclean_lang_v1";

const SAMPLE_CSV_CS = `sku,nazev,cena,sklad,kategorie
  abc-001  ,  BezdrÃ¡tovÃ¡ myÅ¡   , "1 299,00 Kč" , 15 , periferie

SKU_002, mechanicka klavesnice , "2450,5" , -2 , periferie
  ABC-001 ,  USB-C hub 7v1  , "0" , 32 , doplnky, extra_sloupec
SKU_004 ,   HernÃ­ sluchÃ¡tka PRO  , "1.599,90" , 0 , audio`;

const SAMPLE_CSV_EN = `sku,title,price,qty,category
  abc-001  ,  Wireless Mouse   , "$1,299.00" , 15 , peripherals

SKU_002, mechanical keyboard , "2450,5" , -2 , peripherals
  ABC-001 ,  USB-C Hub 7in1  , "0" , 32 , accessories, extra_column
SKU_004 ,   Gaming Headset PRO  , "1.599,90" , 0 , audio`;

const I18N = {
  cs: {
    pageTitle: "GridClean — Čistič produktových dat",
    appTitle: "GridClean",
    appSubtitle: "Rozpoznání typu tabulky, kontrola chyb, šablony a export",
    loadSample: "Načíst ukázková data",
    lightMode: "Světlý režim",
    darkMode: "Tmavý režim",
    inputHeading: "1. Vstupní data a pravidla",
    uploadLabel: "Nahrát .csv soubor",
    rawPlaceholder: "Vlož sem CSV data (Cmd+V), přetáhni sem .csv soubor nebo klikni na 'Načíst ukázková data'...",
    detectedPrefix: "Rozpoznaný typ tabulky:",
    unrecognized: "Zatím nerozpoznáno",
    presetsHeading: "Vlastní šablony pravidel",
    presetPlaceholder: "Název šablony (např. Dodavatel ceník)...",
    savePreset: "Uložit šablonu",
    selectPresetDefault: "-- Vyber uloženou šablonu --",
    deletePreset: "Smazat",
    rulesHeading: "Pravidla čištění a kontroly chyb",
    lblAutoDetect: "Automaticky přizpůsobit pravidla podle typu tabulky a sloupců",
    lblTrimSpaces: "Odstranit přebytečné mezery (začátek, konec, vícenásobné mezery)",
    lblFixMojibake: "Opravit rozbitou diakritiku (např. Ã¡ → á, Å¾ → ž)",
    lblNormalizePrices: "Sjednotit ceny na jednotný číselný formát (např. 1299.00)",
    lblNormalizeStock: "Sjednotit skladové kusy na celá čísla (záporné hodnoty na 0)",
    lblNormalizeCodes: "Sjednotit kódy SKU / EAN (bez vnitřních mezer, velká písmena u SKU)",
    lblNormalizeEmails: "Sjednotit e-maily na malá písmena bez mezer",
    lblCheckErrors: "Kontrolovat chyby (duplicitní SKU/EAN, nesedící sloupce, podezřelé hodnoty)",
    lblRemoveEmptyRows: "Odstranit prázdné řádky",
    lblFixCaseTitle: "Upravit texty na čitelný formát (první písmeno velké)",
    delimiterLabel: "Oddělovač výstupu:",
    commaOpt: "Čárka (,)",
    semicolonOpt: "Středník (;)",
    cleanBtn: "Vyčistit a zkontrolovat",
    clearBtn: "Vymazat",
    outputHeading: "2. Náhled opravených dat, chyb a export",
    copyCsvBtn: "Kopírovat CSV",
    copiedCsvBtn: "Zkopírováno",
    downloadBtn: "Stáhnout vyčištěné CSV",
    statRowsLabel: "Řádků celkem",
    statCellsLabel: "Upravených buněk",
    statWarningsLabel: "Nalezených chyb / varování",
    emptyPreview: "Náhled se zobrazí po vyčištění dat",
    noDataPreview: "Žádná data k zobrazení",
    pasteFirst: "Nejprve vlož CSV data nebo načti ukázková data.",
    clearedMsg: "Vstup byl vymazán.",
    initialLog: "Zatím nebyla provedena žádná úprava. Vlož data a klikni na <strong>Vyčistit a zkontrolovat</strong>.",
    changesDetailTitle: "Přehled provedených úprav (co → na co):",
    changeItemFormat: "Řádek {row} ({col}) [{reason}]: \"{from}\" → \"{to}\"",
    reasonPrice: "cena",
    reasonStock: "sklad",
    reasonSku: "SKU",
    reasonEan: "EAN",
    reasonEmail: "e-mail",
    reasonTextCase: "text",
    reasonCleanup: "text/mezery/kódování",
    invalidSkuPlaceholder: "[CHYBNÉ SKU]",
    issuesTitle: "Nalezené chyby, opravy a varování:",
    warnColumnMismatch: "Řádek {row}: nesedí počet sloupců ({actual} místo {expected}) — přebývající hodnoty vynechány.",
    warnInvalidSku: "Řádek {row} ({col}): neplatné SKU \"{from}\" nahrazeno za {to}.",
    warnDuplicateCode: "Řádek {row} ({col}): duplicitní hodnota \"{val}\".",
    warnZeroPrice: "Řádek {row} ({col}): nulová nebo chybějící cena (hodnota: \"{val}\").",
    warnPriceChanged: "Řádek {row} ({col}): cena upravena z \"{from}\" na \"{to}\".",
    warnNegativeStock: "Řádek {row} ({col}): záporný sklad upraven z \"{from}\" na \"{to}\".",
    warnStockRounded: "Řádek {row} ({col}): desetinný sklad upraven z \"{from}\" na \"{to}\".",
    warnNonNumericStock: "Řádek {row} ({col}): textová hodnota ve skladu \"{val}\" ponechána beze změny.",
    typeOrders: "Objednávky a kontakty",
    typeStock: "Sklad a dodavatelské zásoby",
    typeTexts: "Texty, popisky a marketing",
    typeCatalog: "Katalog produktů a ceník",
    typeGeneral: "Obecná tabulka",
    legendChanged: "Upravená buňka",
    legendWarning: "Chyba / varování",
    colTypes: {
      price: "cena",
      stock: "sklad",
      sku: "SKU",
      ean: "EAN",
      email: "e-mail",
      text: "text",
      unknown: "obecné"
    },
    summaryText:
      "Typ tabulky: <strong>{type}</strong> · Zpracováno <strong>{rows}</strong> řádků · Upraveno <strong>{cells}</strong> buněk · Smazáno prázdných řádků: <strong>{empty}</strong> · Varování: <strong>{warnings}</strong>"
  },
  en: {
    pageTitle: "GridClean — Product Data Cleaner",
    appTitle: "GridClean",
    appSubtitle: "Table type detection, error checks, presets, and clean CSV export",
    loadSample: "Load sample data",
    lightMode: "Light mode",
    darkMode: "Dark mode",
    inputHeading: "1. Input data and rules",
    uploadLabel: "Upload .csv file",
    rawPlaceholder: "Paste CSV data (Cmd+V), drag & drop a .csv file here, or click 'Load sample data'...",
    detectedPrefix: "Detected table type:",
    unrecognized: "Not detected yet",
    presetsHeading: "Custom rule presets",
    presetPlaceholder: "Preset name (e.g. Supplier price list)...",
    savePreset: "Save preset",
    selectPresetDefault: "-- Select saved preset --",
    deletePreset: "Delete",
    rulesHeading: "Cleaning and error check rules",
    lblAutoDetect: "Auto-adapt rules based on detected table and column types",
    lblTrimSpaces: "Trim leading/trailing spaces and collapse multiple spaces",
    lblFixMojibake: "Fix broken accents/encoding (e.g. Ã¡ → á, Å¾ → ž)",
    lblNormalizePrices: "Normalize prices to standard decimal format (e.g. 1299.00)",
    lblNormalizeStock: "Normalize stock counts to integers (negative values to 0)",
    lblNormalizeCodes: "Normalize SKU / EAN codes (no inner spaces, uppercase SKUs)",
    lblNormalizeEmails: "Normalize emails to lowercase without spaces",
    lblCheckErrors: "Check for errors (duplicate SKU/EAN, column count mismatch, suspicious values)",
    lblRemoveEmptyRows: "Remove empty rows",
    lblFixCaseTitle: "Format text fields as sentence case (capitalize first letter)",
    delimiterLabel: "Output delimiter:",
    commaOpt: "Comma (,)",
    semicolonOpt: "Semicolon (;)",
    cleanBtn: "Clean and check",
    clearBtn: "Clear",
    outputHeading: "2. Cleaned preview, errors, and export",
    copyCsvBtn: "Copy CSV",
    copiedCsvBtn: "Copied",
    downloadBtn: "Download cleaned CSV",
    statRowsLabel: "Total rows",
    statCellsLabel: "Changed cells",
    statWarningsLabel: "Errors / warnings",
    emptyPreview: "Preview will appear after cleaning data",
    noDataPreview: "No data to display",
    pasteFirst: "Paste CSV data first or load sample data.",
    clearedMsg: "Input cleared.",
    initialLog: "No changes made yet. Paste data and click <strong>Clean and check</strong>.",
    changesDetailTitle: "Applied changes log (original → cleaned):",
    changeItemFormat: "Row {row} ({col}) [{reason}]: \"{from}\" → \"{to}\"",
    reasonPrice: "price",
    reasonStock: "stock",
    reasonSku: "SKU",
    reasonEan: "EAN",
    reasonEmail: "email",
    reasonTextCase: "text",
    reasonCleanup: "text/spaces/encoding",
    invalidSkuPlaceholder: "[INVALID SKU]",
    issuesTitle: "Detected errors, fixes, and warnings:",
    warnColumnMismatch: "Row {row}: column count mismatch ({actual} instead of {expected}) — extra columns omitted.",
    warnInvalidSku: "Row {row} ({col}): invalid SKU \"{from}\" replaced with {to}.",
    warnDuplicateCode: "Row {row} ({col}): duplicate value \"{val}\".",
    warnZeroPrice: "Row {row} ({col}): zero or missing price (value: \"{val}\").",
    warnPriceChanged: "Row {row} ({col}): price changed from \"{from}\" to \"{to}\".",
    warnNegativeStock: "Row {row} ({col}): negative stock changed from \"{from}\" to \"{to}\".",
    warnStockRounded: "Row {row} ({col}): fractional stock changed from \"{from}\" to \"{to}\".",
    warnNonNumericStock: "Row {row} ({col}): non-numeric stock value \"{val}\" kept as-is.",
    typeOrders: "Orders and contacts",
    typeStock: "Inventory and supplier stock",
    typeTexts: "Descriptions, SEO and marketing",
    typeCatalog: "Product catalog and pricing",
    typeGeneral: "General table",
    legendChanged: "Changed cell",
    legendWarning: "Error / warning",
    colTypes: {
      price: "price",
      stock: "stock",
      sku: "SKU",
      ean: "EAN",
      email: "email",
      text: "text",
      unknown: "general"
    },
    summaryText:
      "Table type: <strong>{type}</strong> · Processed <strong>{rows}</strong> rows · Changed <strong>{cells}</strong> cells · Removed empty rows: <strong>{empty}</strong> · Warnings: <strong>{warnings}</strong>"
  }
};

const MOJIBAKE_MAP = [
  ["Ã¡", "á"], ["Ã¤", "ä"], ["Ã¨", "è"], ["Ã©", "é"], ["Ã«", "ë"],
  ["Ã­", "í"], ["Ã¯", "ï"], ["Ã²", "ò"], ["Ã³", "ó"], ["Ã´", "ô"],
  ["Ã¶", "ö"], ["Ãº", "ú"], ["Ã¼", "ü"], ["Ã½", "ý"],
  ["Ã\u0081", "Á"], ["Ã\u0089", "É"], ["Ã\u008d", "Í"], ["Ã\u0093", "Ó"],
  ["Ã\u009a", "Ú"], ["Ã\u009d", "Ý"],
  ["Ä\u008d", "č"], ["Ä\u008c", "Č"], ["Ä\u008f", "ď"], ["Ä\u008e", "Ď"],
  ["Ä\u009b", "ě"], ["Ä\u009a", "Ě"], ["Å\u0088", "ň"], ["Å\u0087", "Ň"],
  ["Å\u0099", "ř"], ["Å\u0098", "Ř"], ["Å¡", "š"], ["Å\u00a0", "Š"],
  ["Å¥", "ť"], ["Å¤", "Ť"], ["Å\u00af", "ů"], ["Å®", "Ů"],
  ["Å¾", "ž"], ["Å\u00bd", "Ž"]
];

const STOCK_HEADER_REGEX = /\b(ks|pcs|pc|qty|units|unit)\b|kus|kusy|sklad|stock|zasob|zásob|quantity|on_hand|on-hand|in_stock|in-stock|available|pocet|počet|warehouse/i;
const PRICE_HEADER_REGEX = /\b(cost|amount|msrp)\b|cena|price|castka|částka|dph|vat|unit_price|unit-price|retail_price|retail-price|sale_price|sale-price|price_with_vat|cena_s_dph/i;

const els = {
  rawInput: document.getElementById("rawInput"),
  csvFileInput: document.getElementById("csvFileInput"),
  loadSampleBtn: document.getElementById("loadSampleBtn"),
  langToggleBtn: document.getElementById("langToggleBtn"),
  themeToggleBtn: document.getElementById("themeToggleBtn"),
  detectedTypeLabel: document.getElementById("detectedTypeLabel"),
  presetNameInput: document.getElementById("presetNameInput"),
  savePresetBtn: document.getElementById("savePresetBtn"),
  presetSelect: document.getElementById("presetSelect"),
  deletePresetBtn: document.getElementById("deletePresetBtn"),
  cleanBtn: document.getElementById("cleanBtn"),
  clearBtn: document.getElementById("clearBtn"),
  copyCsvBtn: document.getElementById("copyCsvBtn"),
  downloadBtn: document.getElementById("downloadBtn"),
  previewTable: document.getElementById("previewTable"),
  changeLog: document.getElementById("changeLog"),
  changesDetailBox: document.getElementById("changesDetailBox"),
  issuesBox: document.getElementById("issuesBox"),
  columnTags: document.getElementById("columnTags"),
  statRows: document.getElementById("statRows"),
  statCells: document.getElementById("statCells"),
  statWarnings: document.getElementById("statWarnings"),
  delimiterSelect: document.getElementById("delimiterSelect"),
  ruleAutoDetectType: document.getElementById("ruleAutoDetectType"),
  ruleTrimSpaces: document.getElementById("ruleTrimSpaces"),
  ruleFixMojibake: document.getElementById("ruleFixMojibake"),
  ruleNormalizePrices: document.getElementById("ruleNormalizePrices"),
  ruleNormalizeStock: document.getElementById("ruleNormalizeStock"),
  ruleNormalizeCodes: document.getElementById("ruleNormalizeCodes"),
  ruleNormalizeEmails: document.getElementById("ruleNormalizeEmails"),
  ruleCheckErrors: document.getElementById("ruleCheckErrors"),
  ruleRemoveEmptyRows: document.getElementById("ruleRemoveEmptyRows"),
  ruleFixCaseTitle: document.getElementById("ruleFixCaseTitle")
};

let currentLang = localStorage.getItem(STORAGE_LANG_KEY) === "en" ? "en" : "cs";
let lastCleanedRows = [];
let lastColumnTypes = [];
let hasCleanedOnce = false;
let uploadedBaseFileName = "";

function stripBom(str) {
  return String(str ?? "").replace(/^\uFEFF/, "");
}

function t(key, params = {}) {
  const dict = I18N[currentLang] || I18N.cs;
  let str = dict[key] ?? I18N.cs[key] ?? key;
  if (typeof str === "string") {
    for (const [k, v] of Object.entries(params)) {
      str = str.replaceAll(`{${k}}`, String(v));
    }
  }
  return str;
}

function applyLanguageUI() {
  document.documentElement.lang = currentLang;
  document.title = t("pageTitle");
  els.langToggleBtn.textContent = currentLang === "cs" ? "EN" : "CZ";

  const isDark = document.documentElement.getAttribute("data-theme") !== "light";
  els.themeToggleBtn.textContent = isDark ? t("lightMode") : t("darkMode");

  document.getElementById("appTitle").textContent = t("appTitle");
  document.getElementById("appSubtitle").textContent = t("appSubtitle");
  els.loadSampleBtn.textContent = t("loadSample");
  document.getElementById("inputHeading").textContent = t("inputHeading");
  document.getElementById("uploadLabel").textContent = t("uploadLabel");
  els.rawInput.placeholder = t("rawPlaceholder");
  document.getElementById("detectedPrefix").textContent = t("detectedPrefix");
  document.getElementById("presetsHeading").textContent = t("presetsHeading");
  els.presetNameInput.placeholder = t("presetPlaceholder");
  els.savePresetBtn.textContent = t("savePreset");
  els.deletePresetBtn.textContent = t("deletePreset");
  document.getElementById("rulesHeading").textContent = t("rulesHeading");

  document.getElementById("lblAutoDetect").textContent = t("lblAutoDetect");
  document.getElementById("lblTrimSpaces").textContent = t("lblTrimSpaces");
  document.getElementById("lblFixMojibake").innerHTML = t("lblFixMojibake");
  document.getElementById("lblNormalizePrices").innerHTML = t("lblNormalizePrices");
  document.getElementById("lblNormalizeStock").innerHTML = t("lblNormalizeStock");
  document.getElementById("lblNormalizeCodes").textContent = t("lblNormalizeCodes");
  document.getElementById("lblNormalizeEmails").textContent = t("lblNormalizeEmails");
  document.getElementById("lblCheckErrors").textContent = t("lblCheckErrors");
  document.getElementById("lblRemoveEmptyRows").textContent = t("lblRemoveEmptyRows");
  document.getElementById("lblFixCaseTitle").textContent = t("lblFixCaseTitle");
  document.getElementById("delimiterLabel").textContent = t("delimiterLabel");

  els.delimiterSelect.options[0].textContent = t("commaOpt");
  els.delimiterSelect.options[1].textContent = t("semicolonOpt");

  els.cleanBtn.textContent = t("cleanBtn");
  els.clearBtn.textContent = t("clearBtn");
  document.getElementById("outputHeading").textContent = t("outputHeading");
  els.copyCsvBtn.textContent = t("copyCsvBtn");
  els.downloadBtn.textContent = t("downloadBtn");
  document.getElementById("statRowsLabel").textContent = t("statRowsLabel");
  document.getElementById("statCellsLabel").textContent = t("statCellsLabel");
  document.getElementById("statWarningsLabel").textContent = t("statWarningsLabel");
  document.getElementById("legendChangedText").textContent = t("legendChanged");
  document.getElementById("legendWarningText").textContent = t("legendWarning");

  const currentVal = els.rawInput.value.trim();
  if (currentVal === SAMPLE_CSV_CS.trim() || currentVal === SAMPLE_CSV_EN.trim()) {
    els.rawInput.value = currentLang === "en" ? SAMPLE_CSV_EN : SAMPLE_CSV_CS;
  }

  const selectedPreset = els.presetSelect.value;
  refreshPresetSelect(selectedPreset);
  updateDetectedLabel();

  if (hasCleanedOnce && els.rawInput.value.trim()) {
    runCleaner();
  } else if (!els.rawInput.value.trim()) {
    els.changeLog.innerHTML = t("initialLog");
    const emptyHeader = document.getElementById("emptyPreviewHeader");
    if (emptyHeader) emptyHeader.textContent = t("emptyPreview");
  }
}

function fixMojibake(str) {
  let out = str;
  for (const [bad, good] of MOJIBAKE_MAP) {
    out = out.split(bad).join(good);
  }
  return out;
}

function detectDelimiter(text) {
  const firstNonEmpty = stripBom(text)
    .split(/\r?\n/)
    .map((line) => line.trim())
    .find((line) => line.length > 0);
  if (!firstNonEmpty) return ",";

  const tabs = (firstNonEmpty.match(/\t/g) || []).length;
  const semicolons = (firstNonEmpty.match(/;/g) || []).length;
  const commas = (firstNonEmpty.match(/,/g) || []).length;

  if (tabs > semicolons && tabs > commas) return "\t";
  return semicolons > commas ? ";" : ",";
}

function parseCSV(text, delimiter) {
  const cleanText = stripBom(text);
  const rows = [];
  let row = [];
  let field = "";
  let inQuotes = false;

  for (let i = 0; i < cleanText.length; i++) {
    const ch = cleanText[i];
    const next = cleanText[i + 1];

    if (inQuotes) {
      if (ch === '"' && next === '"') {
        field += '"';
        i++;
      } else if (ch === '"') {
        inQuotes = false;
      } else {
        field += ch;
      }
    } else if (ch === '"' && field.trim().length === 0) {
      inQuotes = true;
    } else if (ch === delimiter) {
      row.push(field);
      field = "";
    } else if (ch === "\r" && next === "\n") {
      row.push(field);
      rows.push(row);
      row = [];
      field = "";
      i++;
    } else if (ch === "\n" || ch === "\r") {
      row.push(field);
      rows.push(row);
      row = [];
      field = "";
    } else {
      field += ch;
    }
  }

  if (field.length > 0 || row.length > 0) {
    row.push(field);
    rows.push(row);
  }

  return rows;
}

function splitRowByMixedSemicolon(row, delimiter) {
  if (delimiter !== ",") return row;
  const semicolonCount = row.reduce((acc, cell) => acc + (cell.match(/;/g) || []).length, 0);
  if (semicolonCount < 2) return row;

  const joined = row.join(",");
  return parseCSV(joined, ";")[0] || row;
}

function detectTableType(headers) {
  const joined = headers.map((h) => h.toLowerCase()).join(" ");

  if (/order|objednav|objednáv|email|e-mail|zakaznik|zákazník|datum|date|customer/.test(joined)) {
    return t("typeOrders");
  }
  if (STOCK_HEADER_REGEX.test(joined) || /dodavatel|supplier|dostupnost|warehouse|inventory/.test(joined)) {
    return t("typeStock");
  }
  if (/popis|description|seo|meta|utm|titulek|title|tag|štítek|stitek/.test(joined)) {
    return t("typeTexts");
  }
  if (PRICE_HEADER_REGEX.test(joined) || /sku|kod|kód|ean|nazev|název|kategorie|category|product/.test(joined)) {
    return t("typeCatalog");
  }
  return t("typeGeneral");
}

function classifyColumn(headerName = "", sampleValues = []) {
  const h = stripBom(headerName).toLowerCase().replace(/[_-]+/g, " ").trim();

  if (PRICE_HEADER_REGEX.test(h)) return "price";
  if (STOCK_HEADER_REGEX.test(h)) return "stock";
  if (/ean|gtin|isbn|upc|barcode/.test(h)) return "ean";
  if (/sku|kod|kód|product code|item id|product id|part no|part number/.test(h)) return "sku";
  if (/email|e mail|mail/.test(h)) return "email";
  if (/nazev|název|product name|title|popis|description|jmeno|jméno|name|category|kategorie/.test(h)) return "text";

  const nonEmptySamples = sampleValues.map((v) => String(v).trim()).filter(Boolean);
  if (nonEmptySamples.some((v) => v.includes("@") && v.includes("."))) {
    return "email";
  }

  return "unknown";
}

function normalizePrice(value) {
  const cleaned = value
    .replace(/kč|czk|eur|€|\$|£|usd|gbp/gi, "")
    .replace(/\s+/g, "")
    .trim();

  if (!cleaned || !/\d/.test(cleaned)) return value.trim();

  let normalized = cleaned;
  if (cleaned.includes(",") && cleaned.includes(".")) {
    if (cleaned.lastIndexOf(",") > cleaned.lastIndexOf(".")) {
      normalized = cleaned.replace(/\./g, "").replace(",", ".");
    } else {
      normalized = cleaned.replace(/,/g, "");
    }
  } else if (cleaned.includes(",")) {
    normalized = cleaned.replace(",", ".");
  } else if (/^\d{1,3}(?:\.\d{3})+$/.test(cleaned)) {
    normalized = cleaned.replace(/\./g, "");
  }

  const num = Number(normalized);
  if (Number.isNaN(num)) return value.trim();
  return num.toFixed(2);
}

function normalizeStock(value) {
  const cleaned = value.replace(/\s+/g, "").replace(",", ".");
  if (!/^-?\d+(\.\d+)?$/.test(cleaned)) {
    return {
      value: value.trim(),
      wasNegative: false,
      wasFractional: false,
      wasNonNumeric: value.trim() !== ""
    };
  }
  const num = Number(cleaned);
  if (Number.isNaN(num)) {
    return {
      value: value.trim(),
      wasNegative: false,
      wasFractional: false,
      wasNonNumeric: value.trim() !== ""
    };
  }
  const wasNegative = num < 0;
  const rounded = Math.round(num);
  const wasFractional = !wasNegative && Math.abs(num - rounded) > 0;
  return {
    value: String(wasNegative ? 0 : rounded),
    wasNegative,
    wasFractional,
    wasNonNumeric: false
  };
}

function sentenceCase(str) {
  if (!str) return str;
  return str.charAt(0).toUpperCase() + str.slice(1);
}

function cleanDataset(rawText) {
  const delimiter = detectDelimiter(rawText);
  const parsed = parseCSV(rawText, delimiter);
  if (parsed.length === 0) {
    return {
      headers: [],
      rows: [],
      columnTypes: [],
      changedCells: 0,
      removedEmptyRows: 0,
      changesLog: [],
      warnings: [],
      tableType: t("unrecognized")
    };
  }

  const headers = parsed[0].map((h) => fixMojibake(stripBom(h)).trim());
  const dataRows = parsed.slice(1);
  const tableType = detectTableType(headers);
  const autoDetect = els.ruleAutoDetectType.checked;
  const checkErrors = els.ruleCheckErrors.checked;

  const columnTypes = headers.map((header, colIdx) => {
    const samples = dataRows.slice(0, 10).map((r) => r[colIdx] ?? "");
    return classifyColumn(header, samples);
  });

  let changedCells = 0;
  let removedEmptyRows = 0;
  const cleanedRows = [];
  const changesLog = [];
  const warnings = [];
  const seenCodes = new Map();

  dataRows.forEach((rawRow, idx) => {
    const humanRowNum = idx + 2;
    const isEmpty = rawRow.every((cell) => cell.trim() === "");
    if (els.ruleRemoveEmptyRows.checked && isEmpty) {
      removedEmptyRows++;
      return;
    }

    const row = splitRowByMixedSemicolon(rawRow, delimiter);
    const hasExtraCols = row.length > headers.length;
    const hasMissingCols = row.length < headers.length;
    const rowMismatch = hasExtraCols || hasMissingCols;

    if (checkErrors && rowMismatch) {
      warnings.push(
        t("warnColumnMismatch", {
          row: humanRowNum,
          actual: row.length,
          expected: headers.length
        })
      );
    }

    const effectiveRow = hasExtraCols ? row.slice(0, headers.length) : row;
    const rowItems = [];

    for (let colIdx = 0; colIdx < headers.length; colIdx++) {
      const header = headers[colIdx] || `Col ${colIdx + 1}`;
      const original = effectiveRow[colIdx] ?? "";
      let nextVal = original;
      const colType = columnTypes[colIdx] || "unknown";
      let cellWarning = "";
      let reasonKey = "reasonCleanup";

      if (els.ruleFixMojibake.checked) {
        nextVal = fixMojibake(nextVal);
      }

      if (els.ruleTrimSpaces.checked) {
        nextVal = nextVal.replace(/\s+/g, " ").trim();
      }

      const isInvalidSku =
        colType === "sku" &&
        nextVal !== "" &&
        (!/^[A-Za-z0-9_.-]{2,40}$/.test(nextVal) || /[^\x20-\x7E]/.test(nextVal));

      if (isInvalidSku) {
        const placeholder = t("invalidSkuPlaceholder");
        if (checkErrors) {
          cellWarning = t("warnInvalidSku", {
            row: humanRowNum,
            col: header,
            from: nextVal,
            to: placeholder
          });
          warnings.push(cellWarning);
        }
        nextVal = placeholder;
        reasonKey = "reasonSku";
      } else {
        if (els.ruleNormalizePrices.checked && (!autoDetect || colType === "price") && colType === "price") {
          const beforePrice = nextVal;
          nextVal = normalizePrice(nextVal);
          if (nextVal !== beforePrice) {
            reasonKey = "reasonPrice";
            if (checkErrors && nextVal !== "") {
              const pWarn = t("warnPriceChanged", {
                row: humanRowNum,
                col: header,
                from: beforePrice,
                to: nextVal
              });
              if (!warnings.includes(pWarn)) warnings.push(pWarn);
            }
          }
        }

        if (els.ruleNormalizeStock.checked && (!autoDetect || colType === "stock") && colType === "stock") {
          const beforeStock = nextVal;
          const stockRes = normalizeStock(nextVal);
          nextVal = stockRes.value;
          if (nextVal !== beforeStock) reasonKey = "reasonStock";
          if (checkErrors && stockRes.wasNegative) {
            cellWarning = t("warnNegativeStock", {
              row: humanRowNum,
              col: header,
              from: beforeStock,
              to: nextVal
            });
            warnings.push(cellWarning);
          } else if (checkErrors && stockRes.wasFractional) {
            cellWarning = t("warnStockRounded", {
              row: humanRowNum,
              col: header,
              from: beforeStock,
              to: nextVal
            });
            warnings.push(cellWarning);
          } else if (checkErrors && stockRes.wasNonNumeric) {
            const nnWarn = t("warnNonNumericStock", {
              row: humanRowNum,
              col: header,
              val: nextVal
            });
            cellWarning = cellWarning ? `${cellWarning} | ${nnWarn}` : nnWarn;
            if (!warnings.includes(nnWarn)) warnings.push(nnWarn);
          }
        }

        if (els.ruleNormalizeCodes.checked && (!autoDetect || colType === "sku" || colType === "ean")) {
          const beforeCode = nextVal;
          if (colType === "sku") {
            nextVal = nextVal.replace(/\s+/g, "").toUpperCase();
            if (nextVal !== beforeCode) reasonKey = "reasonSku";
          } else if (colType === "ean") {
            nextVal = nextVal.replace(/\s+/g, "");
            if (nextVal !== beforeCode) reasonKey = "reasonEan";
          }
        }

        if (els.ruleNormalizeEmails.checked && (!autoDetect || colType === "email") && colType === "email") {
          const beforeEmail = nextVal;
          nextVal = nextVal.replace(/\s+/g, "").toLowerCase();
          if (nextVal !== beforeEmail) reasonKey = "reasonEmail";
        }

        const canApplyTitleCase = !autoDetect
          ? colType === "text"
          : colType === "text" && !/sku|ean|kod|kód/i.test(header);
        if (els.ruleFixCaseTitle.checked && canApplyTitleCase && nextVal) {
          const beforeCase = nextVal;
          nextVal = sentenceCase(nextVal);
          if (nextVal !== beforeCase && reasonKey === "reasonCleanup") {
            reasonKey = "reasonTextCase";
          }
        }

        if (checkErrors) {
          if ((colType === "sku" || colType === "ean") && nextVal) {
            const key = `${colIdx}:${nextVal.toLowerCase()}`;
            if (seenCodes.has(key)) {
              const dWarn = t("warnDuplicateCode", {
                row: humanRowNum,
                col: header,
                val: nextVal
              });
              cellWarning = cellWarning ? `${cellWarning} | ${dWarn}` : dWarn;
              warnings.push(dWarn);
            } else {
              seenCodes.set(key, humanRowNum);
            }
          }

          if (colType === "price") {
            const numPrice = Number(nextVal);
            if (nextVal === "" || Number.isNaN(numPrice) || numPrice <= 0) {
              const zWarn = t("warnZeroPrice", {
                row: humanRowNum,
                col: header,
                val: nextVal || "(prázdné)"
              });
              cellWarning = cellWarning ? `${cellWarning} | ${zWarn}` : zWarn;
              warnings.push(zWarn);
            }
          }

          if (rowMismatch && colIdx === headers.length - 1 && hasExtraCols) {
            const cWarn = t("warnColumnMismatch", {
              row: humanRowNum,
              actual: row.length,
              expected: headers.length
            });
            cellWarning = cellWarning ? `${cellWarning} | ${cWarn}` : cWarn;
          }
        }
      }

      const changed = nextVal !== original;
      let changeNote = "";
      if (changed) {
        changedCells++;
        changeNote = t("changeItemFormat", {
          row: humanRowNum,
          col: header,
          reason: t(reasonKey),
          from: original,
          to: nextVal
        });
        changesLog.push(changeNote);
      }

      rowItems.push({
        value: nextVal,
        changed,
        changeNote,
        warning: cellWarning
      });
    }

    cleanedRows.push(rowItems);
  });

  return {
    headers,
    rows: cleanedRows,
    columnTypes,
    changedCells,
    removedEmptyRows,
    changesLog,
    warnings,
    tableType
  };
}

function escapeCsvField(val, delimiter) {
  const str = String(val ?? "");
  if (str.includes('"') || str.includes(delimiter) || str.includes("\n") || str.includes("\r")) {
    return `"${str.replace(/"/g, '""')}"`;
  }
  return str;
}

function buildOutputCsvString() {
  const delimiter = els.delimiterSelect.value;
  return lastCleanedRows
    .map((row) => row.map((cell) => escapeCsvField(cell, delimiter)).join(delimiter))
    .join("\n");
}

function renderPreview(headers, rows) {
  const thead = els.previewTable.querySelector("thead");
  const tbody = els.previewTable.querySelector("tbody");

  if (!headers.length) {
    thead.innerHTML = `<tr><th>${escapeHtml(t("noDataPreview"))}</th></tr>`;
    tbody.innerHTML = "";
    return;
  }

  thead.innerHTML = `<tr>${headers.map((h) => `<th>${escapeHtml(h)}</th>`).join("")}</tr>`;
  tbody.innerHTML = rows
    .map(
      (row) =>
        `<tr>${row
          .map((cell) => {
            const cls = cell.warning
              ? "cell-warning"
              : cell.changed
              ? "cell-changed"
              : "";
            const notes = [cell.warning, cell.changeNote].filter(Boolean).join(" | ");
            const titleAttr = notes ? ` title="${escapeHtml(notes)}"` : "";
            return `<td class="${cls}"${titleAttr}>${escapeHtml(cell.value)}</td>`;
          })
          .join("")}</tr>`
    )
    .join("");
}

function renderChangesDetail(changesLog) {
  if (!changesLog.length) {
    els.changesDetailBox.classList.add("hidden");
    els.changesDetailBox.innerHTML = "";
    return;
  }

  els.changesDetailBox.classList.remove("hidden");
  els.changesDetailBox.innerHTML =
    `<strong>${escapeHtml(t("changesDetailTitle"))}</strong>` +
    `<ul>${changesLog.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</ul>`;
}

function renderIssues(warnings) {
  if (!warnings.length) {
    els.issuesBox.classList.add("hidden");
    els.issuesBox.innerHTML = "";
    return;
  }

  els.issuesBox.classList.remove("hidden");
  els.issuesBox.innerHTML =
    `<strong>${escapeHtml(t("issuesTitle"))}</strong>` +
    `<ul>${warnings.map((w) => `<li>${escapeHtml(w)}</li>`).join("")}</ul>`;
}

function renderColumnTags(headers, columnTypes) {
  if (!headers.length) {
    els.columnTags.innerHTML = "";
    return;
  }
  const labels = t("colTypes");
  els.columnTags.innerHTML = headers
    .map((h, i) => {
      const typeKey = columnTypes[i] || "unknown";
      const typeLabel = labels[typeKey] || typeKey;
      return `<span class="col-tag">${escapeHtml(h)}: ${escapeHtml(typeLabel)}</span>`;
    })
    .join("");
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function updateDetectedLabel() {
  const delimiter = detectDelimiter(els.rawInput.value);
  const parsed = parseCSV(els.rawInput.value, delimiter);
  const headers = parsed[0]?.map((h) => fixMojibake(stripBom(h)).trim()).filter(Boolean) || [];
  els.detectedTypeLabel.textContent = headers.length ? detectTableType(headers) : t("unrecognized");
}

function setExportEnabled(enabled) {
  els.downloadBtn.disabled = !enabled;
  els.copyCsvBtn.disabled = !enabled;
}

function runCleaner() {
  const raw = els.rawInput.value;
  if (!raw.trim()) {
    els.changeLog.textContent = t("pasteFirst");
    els.detectedTypeLabel.textContent = t("unrecognized");
    renderChangesDetail([]);
    renderIssues([]);
    renderPreview([], []);
    renderColumnTags([], []);
    lastCleanedRows = [];
    lastColumnTypes = [];
    setExportEnabled(false);
    return;
  }

  hasCleanedOnce = true;
  const result = cleanDataset(raw);
  els.detectedTypeLabel.textContent = result.tableType;
  lastCleanedRows = [result.headers, ...result.rows.map((r) => r.map((c) => c.value))];
  lastColumnTypes = result.columnTypes;

  els.statRows.textContent = String(result.rows.length);
  els.statCells.textContent = String(result.changedCells);
  els.statWarnings.textContent = String(result.warnings.length);

  renderPreview(result.headers, result.rows);
  renderChangesDetail(result.changesLog);
  renderIssues(result.warnings);
  renderColumnTags(result.headers, result.columnTypes);

  els.changeLog.innerHTML = t("summaryText", {
    type: escapeHtml(result.tableType),
    rows: result.rows.length,
    cells: result.changedCells,
    empty: result.removedEmptyRows,
    warnings: result.warnings.length
  });

  setExportEnabled(lastCleanedRows.length > 0);
}

function downloadCsv() {
  if (!lastCleanedRows.length) return;
  const csvContent = buildOutputCsvString();
  const blob = new Blob(["\uFEFF" + csvContent], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;

  if (uploadedBaseFileName) {
    a.download = `${uploadedBaseFileName}-clean.csv`;
  } else {
    a.download = currentLang === "en" ? "cleaned-data.csv" : "vycistena-data.csv";
  }

  a.click();
  URL.revokeObjectURL(url);
}

async function copyCsvToClipboard() {
  if (!lastCleanedRows.length) return;
  const csvContent = buildOutputCsvString();
  try {
    await navigator.clipboard.writeText(csvContent);
    els.copyCsvBtn.textContent = t("copiedCsvBtn");
    setTimeout(() => {
      els.copyCsvBtn.textContent = t("copyCsvBtn");
    }, 1500);
  } catch {
    // Fallback ignorujeme, pokud prohlížeč blokuje schránku bez HTTPS
  }
}

function getPresets() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_PRESETS_KEY) || "{}");
  } catch {
    return {};
  }
}

function savePresets(presets) {
  localStorage.setItem(STORAGE_PRESETS_KEY, JSON.stringify(presets));
}

function getCurrentRuleConfig() {
  return {
    autoDetectType: els.ruleAutoDetectType.checked,
    trimSpaces: els.ruleTrimSpaces.checked,
    fixMojibake: els.ruleFixMojibake.checked,
    normalizePrices: els.ruleNormalizePrices.checked,
    normalizeStock: els.ruleNormalizeStock.checked,
    normalizeCodes: els.ruleNormalizeCodes.checked,
    normalizeEmails: els.ruleNormalizeEmails.checked,
    checkErrors: els.ruleCheckErrors.checked,
    removeEmptyRows: els.ruleRemoveEmptyRows.checked,
    fixCaseTitle: els.ruleFixCaseTitle.checked,
    delimiter: els.delimiterSelect.value
  };
}

function applyRuleConfig(cfg) {
  els.ruleAutoDetectType.checked = Boolean(cfg.autoDetectType);
  els.ruleTrimSpaces.checked = Boolean(cfg.trimSpaces);
  els.ruleFixMojibake.checked = cfg.fixMojibake !== undefined ? Boolean(cfg.fixMojibake) : true;
  els.ruleNormalizePrices.checked = Boolean(cfg.normalizePrices);
  els.ruleNormalizeStock.checked = Boolean(cfg.normalizeStock);
  els.ruleNormalizeCodes.checked = Boolean(cfg.normalizeCodes);
  els.ruleNormalizeEmails.checked = Boolean(cfg.normalizeEmails);
  els.ruleCheckErrors.checked = cfg.checkErrors !== undefined ? Boolean(cfg.checkErrors) : true;
  els.ruleRemoveEmptyRows.checked = Boolean(cfg.removeEmptyRows);
  els.ruleFixCaseTitle.checked = Boolean(cfg.fixCaseTitle);
  if (cfg.delimiter) els.delimiterSelect.value = cfg.delimiter;
}

function refreshPresetSelect(selectedName = "") {
  const presets = getPresets();
  const names = Object.keys(presets);
  els.presetSelect.innerHTML =
    `<option value="">${escapeHtml(t("selectPresetDefault"))}</option>` +
    names.map((name) => `<option value="${escapeHtml(name)}">${escapeHtml(name)}</option>`).join("");

  if (selectedName && presets[selectedName]) {
    els.presetSelect.value = selectedName;
  }
  els.deletePresetBtn.disabled = !els.presetSelect.value;
}

function loadFileObject(file) {
  if (!file) return;
  uploadedBaseFileName = file.name.replace(/\.[^/.]+$/, "");
  const reader = new FileReader();
  reader.onload = () => {
    els.rawInput.value = String(reader.result || "");
    runCleaner();
  };
  reader.readAsText(file, "UTF-8");
}

els.savePresetBtn.addEventListener("click", () => {
  const name = els.presetNameInput.value.trim();
  if (!name) return;
  const presets = getPresets();
  presets[name] = getCurrentRuleConfig();
  savePresets(presets);
  els.presetNameInput.value = "";
  refreshPresetSelect(name);
});

els.presetSelect.addEventListener("change", () => {
  const name = els.presetSelect.value;
  els.deletePresetBtn.disabled = !name;
  if (!name) return;
  const presets = getPresets();
  if (presets[name]) {
    applyRuleConfig(presets[name]);
    if (els.rawInput.value.trim()) runCleaner();
  }
});

els.deletePresetBtn.addEventListener("click", () => {
  const name = els.presetSelect.value;
  if (!name) return;
  const presets = getPresets();
  delete presets[name];
  savePresets(presets);
  refreshPresetSelect("");
});

els.langToggleBtn.addEventListener("click", () => {
  currentLang = currentLang === "cs" ? "en" : "cs";
  localStorage.setItem(STORAGE_LANG_KEY, currentLang);
  applyLanguageUI();
});

els.rawInput.addEventListener("input", () => {
  uploadedBaseFileName = "";
  updateDetectedLabel();
});

els.rawInput.addEventListener("paste", () => {
  uploadedBaseFileName = "";
  setTimeout(() => {
    updateDetectedLabel();
  }, 0);
});

document.addEventListener("paste", (e) => {
  const activeTag = document.activeElement?.tagName?.toLowerCase();
  if (activeTag === "input" || activeTag === "textarea" || activeTag === "select") {
    return;
  }
  const pastedText = e.clipboardData?.getData("text/plain");
  if (!pastedText) return;
  e.preventDefault();
  uploadedBaseFileName = "";
  els.rawInput.value = pastedText;
  els.rawInput.focus();
  updateDetectedLabel();
});

els.rawInput.addEventListener("keydown", (e) => {
  if ((e.metaKey || e.ctrlKey) && e.key === "Enter") {
    e.preventDefault();
    runCleaner();
  }
});

els.rawInput.addEventListener("dragover", (e) => {
  e.preventDefault();
  els.rawInput.classList.add("drag-over");
});

els.rawInput.addEventListener("dragleave", () => {
  els.rawInput.classList.remove("drag-over");
});

els.rawInput.addEventListener("drop", (e) => {
  e.preventDefault();
  els.rawInput.classList.remove("drag-over");
  const file = e.dataTransfer?.files?.[0];
  loadFileObject(file);
});

els.loadSampleBtn.addEventListener("click", () => {
  uploadedBaseFileName = "";
  els.rawInput.value = currentLang === "en" ? SAMPLE_CSV_EN : SAMPLE_CSV_CS;
  runCleaner();
});

els.cleanBtn.addEventListener("click", runCleaner);

els.clearBtn.addEventListener("click", () => {
  hasCleanedOnce = false;
  uploadedBaseFileName = "";
  els.rawInput.value = "";
  lastCleanedRows = [];
  lastColumnTypes = [];
  els.statRows.textContent = "0";
  els.statCells.textContent = "0";
  els.statWarnings.textContent = "0";
  els.detectedTypeLabel.textContent = t("unrecognized");
  els.changeLog.textContent = t("clearedMsg");
  renderChangesDetail([]);
  renderIssues([]);
  renderColumnTags([], []);
  setExportEnabled(false);
  renderPreview([], []);
});

els.copyCsvBtn.addEventListener("click", copyCsvToClipboard);
els.downloadBtn.addEventListener("click", downloadCsv);

els.csvFileInput.addEventListener("change", (e) => {
  const file = e.target.files?.[0];
  loadFileObject(file);
});

els.themeToggleBtn.addEventListener("click", () => {
  const root = document.documentElement;
  const nextTheme = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
  root.setAttribute("data-theme", nextTheme);
  els.themeToggleBtn.textContent = nextTheme === "dark" ? t("lightMode") : t("darkMode");
});

applyLanguageUI();