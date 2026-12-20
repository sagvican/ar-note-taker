/* ===================== Storage config (unchanged → existing data is kept) ===================== */
const DB_NAME = "calendar_notes_idb";
const DB_VERSION = 1;
const STORE_DAYS = "days";
const STORE_META = "meta";
const LEGACY_STORAGE_KEYS = [
    "calendar_notes_v5",
    "calendar_notes_v4",
    "calendar_notes_v3",
    "calendar_notes_v2",
    "calendar_notes_v1",
];

/* ===================== Calendar data ===================== */
const BS_MONTHS = [
    "Baisakh",
    "Jestha",
    "Ashadh",
    "Shrawan",
    "Bhadra",
    "Ashwin",
    "Kartik",
    "Mangsir",
    "Poush",
    "Magh",
    "Falgun",
    "Chaitra",
];
const AD_MONTHS = [
    "Jan",
    "Feb",
    "Mar",
    "Apr",
    "May",
    "Jun",
    "Jul",
    "Aug",
    "Sep",
    "Oct",
    "Nov",
    "Dec",
];
const WEEKDAYS = [
    "Sunday",
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday",
];

/* Days in each Bikram Sambat month, BS 2000 - 2090 (starts 2000-01-01 BS = 1943-04-14 AD).
       Cross-checked: 2083-09-05 BS = 2026-12-20 AD, 2083-01-01 BS = 2026-04-14 AD. */
const BS_MONTH_DAYS = {
    2000: [30, 32, 31, 32, 31, 30, 30, 30, 29, 30, 29, 31],
    2001: [31, 31, 32, 31, 31, 31, 30, 29, 30, 29, 30, 30],
    2002: [31, 31, 32, 32, 31, 30, 30, 29, 30, 29, 30, 30],
    2003: [31, 32, 31, 32, 31, 30, 30, 30, 29, 29, 30, 31],
    2004: [30, 32, 31, 32, 31, 30, 30, 30, 29, 30, 29, 31],
    2005: [31, 31, 32, 31, 31, 31, 30, 29, 30, 29, 30, 30],
    2006: [31, 31, 32, 32, 31, 30, 30, 29, 30, 29, 30, 30],
    2007: [31, 32, 31, 32, 31, 30, 30, 30, 29, 29, 30, 31],
    2008: [31, 31, 31, 32, 31, 31, 29, 30, 30, 29, 29, 31],
    2009: [31, 31, 32, 31, 31, 31, 30, 29, 30, 29, 30, 30],
    2010: [31, 31, 32, 32, 31, 30, 30, 29, 30, 29, 30, 30],
    2011: [31, 32, 31, 32, 31, 30, 30, 30, 29, 29, 30, 31],
    2012: [31, 31, 31, 32, 31, 31, 29, 30, 30, 29, 30, 30],
    2013: [31, 31, 32, 31, 31, 31, 30, 29, 30, 29, 30, 30],
    2014: [31, 31, 32, 32, 31, 30, 30, 29, 30, 29, 30, 30],
    2015: [31, 32, 31, 32, 31, 30, 30, 30, 29, 29, 30, 31],
    2016: [31, 31, 31, 32, 31, 31, 29, 30, 30, 29, 30, 30],
    2017: [31, 31, 32, 31, 31, 31, 30, 29, 30, 29, 30, 30],
    2018: [31, 32, 31, 32, 31, 30, 30, 29, 30, 29, 30, 30],
    2019: [31, 32, 31, 32, 31, 30, 30, 30, 29, 30, 29, 31],
    2020: [31, 31, 31, 32, 31, 31, 30, 29, 30, 29, 30, 30],
    2021: [31, 31, 32, 31, 31, 31, 30, 29, 30, 29, 30, 30],
    2022: [31, 32, 31, 32, 31, 30, 30, 30, 29, 29, 30, 30],
    2023: [31, 32, 31, 32, 31, 30, 30, 30, 29, 30, 29, 31],
    2024: [31, 31, 31, 32, 31, 31, 30, 29, 30, 29, 30, 30],
    2025: [31, 31, 32, 31, 31, 31, 30, 29, 30, 29, 30, 30],
    2026: [31, 32, 31, 32, 31, 30, 30, 30, 29, 29, 30, 31],
    2027: [30, 32, 31, 32, 31, 30, 30, 30, 29, 30, 29, 31],
    2028: [31, 31, 32, 31, 31, 31, 30, 29, 30, 29, 30, 30],
    2029: [31, 31, 32, 31, 32, 30, 30, 29, 30, 29, 30, 30],
    2030: [31, 32, 31, 32, 31, 30, 30, 30, 29, 29, 30, 31],
    2031: [30, 32, 31, 32, 31, 30, 30, 30, 29, 30, 29, 31],
    2032: [31, 31, 32, 31, 31, 31, 30, 29, 30, 29, 30, 30],
    2033: [31, 31, 32, 32, 31, 30, 30, 29, 30, 29, 30, 30],
    2034: [31, 32, 31, 32, 31, 30, 30, 30, 29, 29, 30, 31],
    2035: [30, 32, 31, 32, 31, 31, 29, 30, 30, 29, 29, 31],
    2036: [31, 31, 32, 31, 31, 31, 30, 29, 30, 29, 30, 30],
    2037: [31, 31, 32, 32, 31, 30, 30, 29, 30, 29, 30, 30],
    2038: [31, 32, 31, 32, 31, 30, 30, 30, 29, 29, 30, 31],
    2039: [31, 31, 31, 32, 31, 31, 29, 30, 30, 29, 30, 30],
    2040: [31, 31, 32, 31, 31, 31, 30, 29, 30, 29, 30, 30],
    2041: [31, 31, 32, 32, 31, 30, 30, 29, 30, 29, 30, 30],
    2042: [31, 32, 31, 32, 31, 30, 30, 30, 29, 29, 30, 31],
    2043: [31, 31, 31, 32, 31, 31, 29, 30, 30, 29, 30, 30],
    2044: [31, 31, 32, 31, 31, 31, 30, 29, 30, 29, 30, 30],
    2045: [31, 32, 31, 32, 31, 30, 30, 29, 30, 29, 30, 30],
    2046: [31, 32, 31, 32, 31, 30, 30, 30, 29, 29, 30, 31],
    2047: [31, 31, 31, 32, 31, 31, 30, 29, 30, 29, 30, 30],
    2048: [31, 31, 32, 31, 31, 31, 30, 29, 30, 29, 30, 30],
    2049: [31, 32, 31, 32, 31, 30, 30, 30, 29, 29, 30, 30],
    2050: [31, 32, 31, 32, 31, 30, 30, 30, 29, 30, 29, 31],
    2051: [31, 31, 31, 32, 31, 31, 30, 29, 30, 29, 30, 30],
    2052: [31, 31, 32, 31, 31, 31, 30, 29, 30, 29, 30, 30],
    2053: [31, 32, 31, 32, 31, 30, 30, 30, 29, 29, 30, 30],
    2054: [31, 32, 31, 32, 31, 30, 30, 30, 29, 30, 29, 31],
    2055: [31, 31, 32, 31, 31, 31, 30, 29, 30, 29, 30, 30],
    2056: [31, 31, 32, 31, 32, 30, 30, 29, 30, 29, 30, 30],
    2057: [31, 32, 31, 32, 31, 30, 30, 30, 29, 29, 30, 31],
    2058: [30, 32, 31, 32, 31, 30, 30, 30, 29, 30, 29, 31],
    2059: [31, 31, 32, 31, 31, 31, 30, 29, 30, 29, 30, 30],
    2060: [31, 31, 32, 32, 31, 30, 30, 29, 30, 29, 30, 30],
    2061: [31, 32, 31, 32, 31, 30, 30, 30, 29, 29, 30, 31],
    2062: [30, 32, 31, 32, 31, 31, 29, 30, 29, 30, 29, 31],
    2063: [31, 31, 32, 31, 31, 31, 30, 29, 30, 29, 30, 30],
    2064: [31, 31, 32, 32, 31, 30, 30, 29, 30, 29, 30, 30],
    2065: [31, 32, 31, 32, 31, 30, 30, 30, 29, 29, 30, 31],
    2066: [31, 31, 31, 32, 31, 31, 29, 30, 30, 29, 29, 31],
    2067: [31, 31, 32, 31, 31, 31, 30, 29, 30, 29, 30, 30],
    2068: [31, 31, 32, 32, 31, 30, 30, 29, 30, 29, 30, 30],
    2069: [31, 32, 31, 32, 31, 30, 30, 30, 29, 29, 30, 31],
    2070: [31, 31, 31, 32, 31, 31, 29, 30, 30, 29, 30, 30],
    2071: [31, 31, 32, 31, 31, 31, 30, 29, 30, 29, 30, 30],
    2072: [31, 32, 31, 32, 31, 30, 30, 29, 30, 29, 30, 30],
    2073: [31, 32, 31, 32, 31, 30, 30, 30, 29, 29, 30, 31],
    2074: [31, 31, 31, 32, 31, 31, 30, 29, 30, 29, 30, 30],
    2075: [31, 31, 32, 31, 31, 31, 30, 29, 30, 29, 30, 30],
    2076: [31, 32, 31, 32, 31, 30, 30, 30, 29, 29, 30, 30],
    2077: [31, 32, 31, 32, 31, 30, 30, 30, 29, 30, 29, 31],
    2078: [31, 31, 31, 32, 31, 31, 30, 29, 30, 29, 30, 30],
    2079: [31, 31, 32, 31, 31, 31, 30, 29, 30, 29, 30, 30],
    2080: [31, 32, 31, 32, 31, 30, 30, 30, 29, 29, 30, 30],
    2081: [31, 32, 31, 32, 31, 30, 30, 30, 29, 30, 29, 31],
    2082: [31, 31, 32, 31, 31, 31, 30, 29, 30, 29, 30, 30],
    2083: [31, 31, 32, 31, 31, 31, 30, 29, 30, 29, 30, 30],
    2084: [31, 31, 32, 31, 31, 30, 30, 30, 29, 30, 30, 30],
    2085: [31, 32, 31, 32, 30, 31, 30, 30, 29, 30, 30, 30],
    2086: [30, 32, 31, 32, 31, 30, 30, 30, 29, 30, 30, 30],
    2087: [31, 31, 32, 31, 31, 31, 30, 30, 29, 30, 30, 30],
    2088: [30, 31, 32, 32, 30, 31, 30, 30, 29, 30, 30, 30],
    2089: [30, 32, 31, 32, 31, 30, 30, 30, 29, 30, 30, 30],
    2090: [30, 32, 31, 32, 31, 30, 30, 30, 29, 30, 30, 30],
};
const BS_MIN_YEAR = 2000,
    BS_MAX_YEAR = 2090;
const EPOCH_DAYS = Date.UTC(1943, 3, 14) / 86400000;

const BS_YEAR_START = {}; // days from epoch to Baisakh 1 of each year
const BS_MONTH_CUM = {}; // cumulative days before each month
let TOTAL_BS_DAYS = 0;
for (let y = BS_MIN_YEAR; y <= BS_MAX_YEAR; y++) {
    BS_YEAR_START[y] = TOTAL_BS_DAYS;
    const cum = [0];
    BS_MONTH_DAYS[y].forEach((n, i) => cum.push(cum[i] + n));
    BS_MONTH_CUM[y] = cum;
    TOTAL_BS_DAYS += cum[12];
}
const MIN_DAYS = EPOCH_DAYS;
const MAX_DAYS = EPOCH_DAYS + TOTAL_BS_DAYS - 1;

const pad2 = (n) => String(n).padStart(2, "0");
const KEY_RE = /^\d{4}-\d{2}-\d{2}$/;
const bsMonthLen = (y, m) => BS_MONTH_DAYS[y][m];

function keyToDays(key) {
    const [y, m, d] = key.split("-").map(Number);
    return Math.round(Date.UTC(y, m - 1, d) / 86400000);
}
function daysToKey(days) {
    const d = new Date(days * 86400000);
    return `${d.getUTCFullYear()}-${pad2(d.getUTCMonth() + 1)}-${pad2(d.getUTCDate())}`;
}
function localDateKey(date) {
    return `${date.getFullYear()}-${pad2(date.getMonth() + 1)}-${pad2(date.getDate())}`;
}
function keyParts(key) {
    const [y, m, d] = key.split("-").map(Number);
    return { y, m, d };
}
function weekdayOf(days) {
    return (((days + 4) % 7) + 7) % 7;
} // 1970-01-01 was a Thursday
function clampDays(days) {
    return Math.min(MAX_DAYS, Math.max(MIN_DAYS, days));
}

function daysToBs(days) {
    let off = clampDays(days) - EPOCH_DAYS;
    let y = BS_MIN_YEAR;
    while (y < BS_MAX_YEAR && off >= BS_MONTH_CUM[y][12]) {
        off -= BS_MONTH_CUM[y][12];
        y++;
    }
    const cum = BS_MONTH_CUM[y];
    let m = 0;
    while (m < 11 && off >= cum[m + 1]) m++;
    return { year: y, month: m, day: off - cum[m] + 1 };
}
function bsToDays(y, m, d) {
    return EPOCH_DAYS + BS_YEAR_START[y] + BS_MONTH_CUM[y][m] + (d - 1);
}
const adKeyToBs = (key) => daysToBs(keyToDays(key));
const bsToAdKey = (y, m, d) => daysToKey(bsToDays(y, m, d));

function relativeInfo(targetKey, todayKey) {
    const diff = keyToDays(targetKey) - keyToDays(todayKey);
    if (diff === 0) return { label: "Today", cls: "today" };
    if (diff === 1) return { label: "Tomorrow", cls: "future" };
    if (diff > 1) return { label: `In ${diff} days`, cls: "future" };
    if (diff === -1) return { label: "Yesterday", cls: "past" };
    return { label: `${-diff} days ago`, cls: "past" };
}
const fmtAd = (key, withYear = true) => {
    const { y, m, d } = keyParts(key);
    return `${AD_MONTHS[m - 1]} ${d}${withYear ? `, ${y}` : ""}`;
};

/* ===================== IndexedDB ===================== */
const reqToPromise = (req) =>
    new Promise((res, rej) => {
        req.onsuccess = () => res(req.result);
        req.onerror = () => rej(req.error);
    });
const txDone = (tx) =>
    new Promise((res, rej) => {
        tx.oncomplete = () => res();
        tx.onerror = () => rej(tx.error);
        tx.onabort = () => rej(tx.error || new Error("Transaction aborted"));
    });

let dbPromise = null;
function openNotesDb() {
    if (dbPromise) return dbPromise;
    dbPromise = new Promise((resolve, reject) => {
        if (!("indexedDB" in window))
            return reject(
                new Error("IndexedDB is not available in this browser"),
            );
        const req = indexedDB.open(DB_NAME, DB_VERSION);
        req.onupgradeneeded = () => {
            const db = req.result;
            if (!db.objectStoreNames.contains(STORE_DAYS))
                db.createObjectStore(STORE_DAYS, { keyPath: "dateKey" });
            if (!db.objectStoreNames.contains(STORE_META))
                db.createObjectStore(STORE_META, { keyPath: "key" });
        };
        req.onsuccess = () => resolve(req.result);
        req.onerror = () => reject(req.error);
        req.onblocked = () =>
            reject(new Error("Database is blocked by another tab"));
    });
    return dbPromise;
}

function mergeNoteMap(target, source) {
    if (!source || typeof source !== "object" || Array.isArray(source))
        return 0;
    let added = 0;
    for (const [key, list] of Object.entries(source)) {
        if (!KEY_RE.test(key) || !Array.isArray(list)) continue;
        if (!target[key]) target[key] = [];
        const seen = new Set(target[key].map((n) => n.id));
        for (const note of list) {
            if (!note || !note.title) continue;
            const id =
                note.id ||
                `${key}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
            if (seen.has(id)) continue;
            target[key].push({
                id,
                title: String(note.title),
                body: String(note.body || ""),
                status: note.status === "completed" ? "completed" : "pending",
            });
            seen.add(id);
            added++;
        }
        if (!target[key].length) delete target[key];
    }
    return added;
}

async function migrateLocalStorageIfNeeded(db, existingMap) {
    const meta = await reqToPromise(
        db
            .transaction(STORE_META, "readonly")
            .objectStore(STORE_META)
            .get("migratedFromLocalStorage"),
    );
    if (meta && meta.value === true) return 0;

    const merged = {};
    mergeNoteMap(merged, existingMap);
    let migrated = 0;
    for (const k of LEGACY_STORAGE_KEYS) {
        let raw = null;
        try {
            raw = localStorage.getItem(k);
        } catch {}
        if (!raw) continue;
        try {
            migrated += mergeNoteMap(merged, JSON.parse(raw));
        } catch {}
    }
    const tx = db.transaction([STORE_DAYS, STORE_META], "readwrite");
    if (migrated > 0)
        for (const [dateKey, notes] of Object.entries(merged))
            tx.objectStore(STORE_DAYS).put({ dateKey, notes });
    tx.objectStore(STORE_META).put({
        key: "migratedFromLocalStorage",
        value: true,
        migratedAt: new Date().toISOString(),
    });
    await txDone(tx);
    if (migrated > 0) Object.assign(existingMap, merged);
    return migrated;
}

async function loadNotes() {
    const db = await openNotesDb();
    const rows = await reqToPromise(
        db.transaction(STORE_DAYS, "readonly").objectStore(STORE_DAYS).getAll(),
    );
    const map = {};
    for (const row of rows) {
        if (
            row &&
            KEY_RE.test(row.dateKey || "") &&
            Array.isArray(row.notes) &&
            row.notes.length
        )
            map[row.dateKey] = row.notes;
    }
    const migrated = await migrateLocalStorageIfNeeded(db, map);
    return { map, migrated };
}

async function saveNotes(keys) {
    try {
        const db = await openNotesDb();
        const tx = db.transaction(STORE_DAYS, "readwrite");
        const store = tx.objectStore(STORE_DAYS);
        for (const key of keys) {
            const notes = notesByDate[key];
            if (notes && notes.length) store.put({ dateKey: key, notes });
            else store.delete(key);
        }
        await txDone(tx);
        return true;
    } catch (err) {
        toast(`Could not save: ${err?.message || "storage error"}`, true);
        return false;
    }
}

/* ===================== State ===================== */
let notesByDate = {};
let todayKey = localDateKey(new Date());
let selectedKey = todayKey;
let view = (() => {
    const b = adKeyToBs(todayKey);
    return { year: b.year, month: b.month };
})();
let tab = "upcoming";
let tlLimit = 8;
let editingId = null;

const $ = (id) => document.getElementById(id);
const el = (tag, cls, text) => {
    const n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
};

function toast(msg, isError = false) {
    const t = $("toast");
    t.textContent = msg;
    t.className = `toast show${isError ? " error" : ""}`;
    clearTimeout(toast._t);
    toast._t = setTimeout(() => {
        t.className = "toast";
    }, 3200);
}

function setView(year, month) {
    if (year < BS_MIN_YEAR) {
        year = BS_MIN_YEAR;
        month = 0;
    }
    if (year > BS_MAX_YEAR) {
        year = BS_MAX_YEAR;
        month = 11;
    }
    view = { year, month };
}
function selectKey(key, { follow = true } = {}) {
    const days = clampDays(keyToDays(key));
    selectedKey = daysToKey(days);
    editingId = null;
    if (follow) {
        const b = daysToBs(days);
        setView(b.year, b.month);
    }
}

/* ===================== Rendering ===================== */
function renderHeader() {
    const b = adKeyToBs(todayKey);
    const wd = WEEKDAYS[weekdayOf(keyToDays(todayKey))];
    $("todayMain").textContent =
        `${wd}, ${BS_MONTHS[b.month]} ${b.day}, ${b.year} BS`;
    $("todaySub").textContent = fmtAd(todayKey);
    $("todayBtn").textContent = `Today · ${BS_MONTHS[b.month]} ${b.day}`;
}

function renderControls() {
    const ms = $("monthSelect"),
        ys = $("yearSelect");
    if (!ms.options.length) {
        BS_MONTHS.forEach((n, i) => ms.add(new Option(n, i)));
        for (let y = BS_MIN_YEAR; y <= BS_MAX_YEAR; y++)
            ys.add(new Option(y, y));
    }
    ms.value = view.month;
    ys.value = view.year;
    $("prevBtn").disabled = view.year === BS_MIN_YEAR && view.month === 0;
    $("nextBtn").disabled = view.year === BS_MAX_YEAR && view.month === 11;
    renderExportOptions();
}

function renderExportOptions() {
    const sel = $("exportScope");
    const prev = sel.value || "month-bs";
    const { m: am, y: ay } = keyParts(selectedKey);
    const opts = [
        ["month-bs", `This month · ${BS_MONTHS[view.month]} ${view.year} BS`],
        ["year-bs", `This year · ${view.year} BS`],
        ["month-ad", `AD month · ${AD_MONTHS[am - 1]} ${ay}`],
        ["year-ad", `AD year · ${ay}`],
        ["all", "All notes"],
    ];
    sel.innerHTML = "";
    for (const [v, label] of opts) sel.add(new Option(label, v));
    sel.value = prev;
}

function renderCalendar() {
    const grid = $("daysGrid");
    grid.innerHTML = "";
    const { year, month } = view;
    const len = bsMonthLen(year, month);
    const firstDays = bsToDays(year, month, 1);
    const lastDays = firstDays + len - 1;
    const startWd = weekdayOf(firstDays);

    $("monthLabel").textContent = `${BS_MONTHS[month]} ${year}`;
    const k1 = daysToKey(firstDays),
        k2 = daysToKey(lastDays);
    $("monthSub").textContent = `${fmtAd(k1)} – ${fmtAd(k2)} AD · ${len} days`;

    for (let i = 0; i < startWd; i++) grid.appendChild(el("div", "day pad"));

    let lastAdMonth = null;
    for (let d = 1; d <= len; d++) {
        const days = firstDays + d - 1;
        const key = daysToKey(days);
        const { m: am, d: ad } = keyParts(key);
        const first = am !== lastAdMonth || ad === 1;
        lastAdMonth = am;
        const notes = notesByDate[key] || [];
        const pending = notes.filter((n) => n.status !== "completed").length;
        const done = notes.length - pending;

        const btn = el("button", "day");
        btn.type = "button";
        const wd = weekdayOf(days);
        if (wd === 6) btn.classList.add("sat");
        if (key === todayKey) btn.classList.add("today");
        if (key === selectedKey) btn.classList.add("selected");
        btn.dataset.key = key;
        btn.setAttribute("aria-pressed", key === selectedKey);
        btn.setAttribute(
            "aria-label",
            `${WEEKDAYS[wd]}, ${BS_MONTHS[month]} ${d}, ${year} BS (${fmtAd(key)})${notes.length ? `, ${notes.length} notes` : ""}`,
        );

        const top = el("div", "day-top");
        top.append(
            el("span", "d-bs", d),
            el(
                "span",
                `d-ad${first ? " first" : ""}`,
                first ? `${AD_MONTHS[am - 1]} ${ad}` : ad,
            ),
        );
        const badges = el("div", "badges");
        if (pending) badges.append(el("span", "badge pending", pending));
        if (done) badges.append(el("span", "badge done", `${done}✓`));
        btn.append(top, badges);
        btn.addEventListener("click", () => {
            selectKey(key, { follow: false });
            render();
        });
        grid.appendChild(btn);
    }
}

function renderSelected() {
    const days = keyToDays(selectedKey);
    const b = daysToBs(days);
    $("selTitle").textContent = `${BS_MONTHS[b.month]} ${b.day}, ${b.year}`;
    $("selSub").textContent =
        `${WEEKDAYS[weekdayOf(days)]} · ${fmtAd(selectedKey)} AD`;
    const rel = relativeInfo(selectedKey, todayKey);
    const pill = $("relPill");
    pill.textContent = rel.label;
    pill.className = `pill ${rel.cls}`;

    const list = notesByDate[selectedKey] || [];
    const done = list.filter((n) => n.status === "completed").length;
    $("selCount").textContent = list.length
        ? `${done} of ${list.length} done`
        : "No notes yet";

    const wrap = $("notesList");
    wrap.innerHTML = "";
    if (!list.length) {
        wrap.append(el("div", "empty", "Nothing planned for this date."));
        return;
    }

    for (const note of list) {
        const item = el(
            "div",
            `note${note.status === "completed" ? " completed" : ""}`,
        );

        if (editingId === note.id) {
            item.classList.add("editing");
            const t = el("input", "field");
            t.value = note.title;
            t.maxLength = 200;
            t.setAttribute("aria-label", "Title");
            const bd = el("textarea", "field");
            bd.rows = 2;
            bd.value = note.body;
            bd.setAttribute("aria-label", "Details");
            const row = el("div", "row");
            const cancel = el("button", "btn", "Cancel");
            cancel.type = "button";
            const save = el("button", "btn primary", "Save");
            save.type = "button";
            cancel.onclick = () => {
                editingId = null;
                renderSelected();
            };
            const commit = async () => {
                const title = t.value.trim();
                if (!title) {
                    t.focus();
                    return;
                }
                note.title = title;
                note.body = bd.value.trim();
                editingId = null;
                await saveNotes([selectedKey]);
                render();
            };
            save.onclick = commit;
            t.addEventListener("keydown", (e) => {
                if (e.key === "Enter") {
                    e.preventDefault();
                    commit();
                }
                if (e.key === "Escape") cancel.onclick();
            });
            row.append(cancel, save);
            item.append(t, bd, row);
            wrap.appendChild(item);
            setTimeout(() => t.focus(), 0);
            continue;
        }

        const cb = el("input");
        cb.type = "checkbox";
        cb.checked = note.status === "completed";
        cb.setAttribute("aria-label", `Mark "${note.title}" as done`);
        cb.addEventListener("change", async () => {
            note.status = cb.checked ? "completed" : "pending";
            await saveNotes([selectedKey]);
            render();
        });
        const main = el("div", "n-main");
        main.append(el("div", "n-title", note.title));
        if (note.body) main.append(el("div", "n-body", note.body));

        const actions = el("div", "n-actions");
        const edit = el("button", "btn ghost", "Edit");
        edit.type = "button";
        edit.onclick = () => {
            editingId = note.id;
            renderSelected();
        };
        const del = el("button", "btn ghost danger", "Delete");
        del.type = "button";
        del.onclick = async () => {
            notesByDate[selectedKey] = (notesByDate[selectedKey] || []).filter(
                (n) => n.id !== note.id,
            );
            if (!notesByDate[selectedKey].length)
                delete notesByDate[selectedKey];
            await saveNotes([selectedKey]);
            render();
        };
        actions.append(edit, del);
        item.append(cb, main, actions);
        wrap.appendChild(item);
    }
}

function renderTimeline() {
    const all = [];
    for (const [key, list] of Object.entries(notesByDate))
        for (const n of list) all.push({ key, ...n });

    let entries;
    if (tab === "upcoming")
        entries = all
            .filter((n) => n.key >= todayKey)
            .sort((a, b) => a.key.localeCompare(b.key));
    else if (tab === "past")
        entries = all
            .filter((n) => n.key < todayKey)
            .sort((a, b) => b.key.localeCompare(a.key));
    else
        entries = all
            .filter((n) => n.status !== "completed")
            .sort((a, b) => a.key.localeCompare(b.key));

    document
        .querySelectorAll(".tab")
        .forEach((t) => t.setAttribute("aria-selected", t.dataset.tab === tab));
    const box = $("timelineList");
    box.innerHTML = "";
    if (!entries.length) {
        box.append(
            el(
                "div",
                "empty",
                tab === "upcoming"
                    ? "No upcoming notes. Pick a date and add one."
                    : tab === "past"
                      ? "No past notes."
                      : "All caught up — nothing pending.",
            ),
        );
        return;
    }
    for (const ev of entries.slice(0, tlLimit)) {
        const bs = adKeyToBs(ev.key);
        const rel = relativeInfo(ev.key, todayKey);
        const btn = el("button", "tl-item");
        btn.type = "button";
        const left = el("div");
        left.style.minWidth = "0";
        left.append(
            el(
                "div",
                `tl-title${ev.status === "completed" ? " done" : ""}`,
                ev.title,
            ),
            el(
                "div",
                "tl-date",
                `${BS_MONTHS[bs.month]} ${bs.day}, ${bs.year} · ${fmtAd(ev.key)}`,
            ),
        );
        btn.append(left, el("span", `pill ${rel.cls}`, rel.label));
        btn.onclick = () => {
            selectKey(ev.key);
            render();
        };
        box.appendChild(btn);
    }
    if (entries.length > tlLimit) {
        const more = el(
            "button",
            "btn ghost tl-more",
            `Show ${entries.length - tlLimit} more`,
        );
        more.type = "button";
        more.onclick = () => {
            tlLimit += 10;
            renderTimeline();
        };
        box.appendChild(more);
    }
}

function formatBytes(n) {
    if (!Number.isFinite(n) || n <= 0) return "0 B";
    if (n < 1024) return `${n} B`;
    if (n < 1048576) return `${(n / 1024).toFixed(1)} KB`;
    if (n < 1073741824) return `${(n / 1048576).toFixed(1)} MB`;
    return `${(n / 1073741824).toFixed(1)} GB`;
}
async function getStorageEstimate() {
    try {
        if (navigator.storage?.estimate) {
            const e = await navigator.storage.estimate();
            if (e.quota > 0) return { usage: e.usage || 0, quota: e.quota };
        }
    } catch {}
    return {
        usage: new Blob([JSON.stringify(notesByDate)]).size,
        quota: 5 * 1024 * 1024,
    };
}
async function renderStats() {
    const keys = Object.keys(notesByDate);
    let total = 0,
        pending = 0,
        future = 0;
    for (const k of keys) {
        const list = notesByDate[k];
        total += list.length;
        pending += list.filter((n) => n.status !== "completed").length;
        if (k > todayKey) future += list.length;
    }
    $("statDates").textContent = keys.length;
    $("statTotal").textContent = total;
    $("statPending").textContent = pending;
    $("statFuture").textContent = future;
    const { usage, quota } = await getStorageEstimate();
    const pct = Math.min(100, (usage / quota) * 100);
    $("statStorage").textContent =
        `${formatBytes(usage)} of ${formatBytes(quota)}`;
    $("storageFill").style.width = `${pct > 0 ? Math.max(1.5, pct) : 0}%`;
}

function render() {
    renderHeader();
    renderControls();
    renderCalendar();
    renderSelected();
    renderTimeline();
    renderStats();
}

/* ===================== Events ===================== */
$("prevBtn").onclick = () => {
    setView(
        view.month === 0 ? view.year - 1 : view.year,
        (view.month + 11) % 12,
    );
    render();
};
$("nextBtn").onclick = () => {
    setView(
        view.month === 11 ? view.year + 1 : view.year,
        (view.month + 1) % 12,
    );
    render();
};
$("monthSelect").onchange = (e) => {
    setView(view.year, Number(e.target.value));
    render();
};
$("yearSelect").onchange = (e) => {
    setView(Number(e.target.value), view.month);
    render();
};
$("todayBtn").onclick = () => {
    todayKey = localDateKey(new Date());
    selectKey(todayKey);
    render();
};

document.querySelectorAll(".tab").forEach((t) =>
    t.addEventListener("click", () => {
        tab = t.dataset.tab;
        tlLimit = 8;
        renderTimeline();
    }),
);

document.addEventListener("keydown", (e) => {
    const tag = (e.target.tagName || "").toLowerCase();
    if (
        ["input", "textarea", "select"].includes(tag) ||
        e.ctrlKey ||
        e.metaKey ||
        e.altKey
    )
        return;
    const days = keyToDays(selectedKey);
    let next = null;
    if (e.key === "ArrowLeft") next = days - 1;
    else if (e.key === "ArrowRight") next = days + 1;
    else if (e.key === "ArrowUp") next = days - 7;
    else if (e.key === "ArrowDown") next = days + 7;
    else if (e.key === "PageUp" || e.key === "PageDown") {
        const b = daysToBs(days),
            dir = e.key === "PageUp" ? -1 : 1;
        let m = b.month + dir,
            y = b.year;
        if (m < 0) {
            m = 11;
            y--;
        } else if (m > 11) {
            m = 0;
            y++;
        }
        if (y < BS_MIN_YEAR || y > BS_MAX_YEAR) return;
        next = bsToDays(y, m, Math.min(b.day, bsMonthLen(y, m)));
    } else if (e.key === "t" || e.key === "T") {
        todayKey = localDateKey(new Date());
        next = keyToDays(todayKey);
    } else return;
    e.preventDefault();
    selectKey(daysToKey(next));
    render();
    const btn = $("daysGrid").querySelector(`[data-key="${selectedKey}"]`);
    if (btn) btn.focus({ preventScroll: true });
});

$("noteForm").addEventListener("submit", async (e) => {
    e.preventDefault();
    const title = $("titleInput").value.trim();
    if (!title) return;
    (notesByDate[selectedKey] ||= []).push({
        id: crypto.randomUUID
            ? crypto.randomUUID()
            : `${Date.now()}-${Math.random().toString(36).slice(2)}`,
        title,
        body: $("bodyInput").value.trim(),
        status: "pending",
    });
    await saveNotes([selectedKey]);
    $("titleInput").value = "";
    $("bodyInput").value = "";
    $("titleInput").focus();
    render();
});

function buildExportSubset(scope) {
    const { y: ay, m: am } = keyParts(selectedKey);
    const subset = {};
    let count = 0;
    for (const [key, list] of Object.entries(notesByDate)) {
        const k = keyParts(key);
        let match = false;
        if (scope === "all") match = true;
        else if (scope === "month-ad") match = k.y === ay && k.m === am;
        else if (scope === "year-ad") match = k.y === ay;
        else {
            const b = adKeyToBs(key);
            match =
                scope === "month-bs"
                    ? b.year === view.year && b.month === view.month
                    : b.year === view.year;
        }
        if (match && list.length) {
            subset[key] = list;
            count += list.length;
        }
    }
    return { subset, count, ay, am };
}

$("exportBtn").onclick = () => {
    const scope = $("exportScope").value;
    const { subset, count, ay, am } = buildExportSubset(scope);
    if (!count) {
        toast("No notes in this range to export.");
        return;
    }
    const suffix = {
        "month-bs": `${view.year}-${pad2(view.month + 1)}-BS`,
        "year-bs": `${view.year}-BS`,
        "month-ad": `${ay}-${pad2(am)}-AD`,
        "year-ad": `${ay}-AD`,
        all: "all",
    }[scope];
    const payload = {
        version: 1,
        exportedAt: new Date().toISOString(),
        scope,
        notesByDate: subset,
    };
    const url = URL.createObjectURL(
        new Blob([JSON.stringify(payload, null, 2)], {
            type: "application/json",
        }),
    );
    const a = document.createElement("a");
    a.href = url;
    a.download = `calendar-notes-${suffix}.json`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    toast(`Exported ${count} note${count === 1 ? "" : "s"} (${suffix}).`);
};

$("importInput").addEventListener("change", async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
        const parsed = JSON.parse(await file.text());
        const incoming =
            parsed && typeof parsed.notesByDate === "object"
                ? parsed.notesByDate
                : parsed;
        const added = mergeNoteMap(notesByDate, incoming);
        const keys = Object.keys(incoming || {}).filter((k) => KEY_RE.test(k));
        if (added && !(await saveNotes(keys))) return;
        render();
        toast(
            added
                ? `Imported ${added} new note${added === 1 ? "" : "s"} from ${file.name}.`
                : "Nothing new to import — all notes already exist.",
        );
    } catch {
        toast("That file isn't a valid notes JSON.", true);
    } finally {
        e.target.value = "";
    }
});

/* Keep "today" correct without a reload (midnight rollover, tab wake-up). */
function refreshToday() {
    const k = localDateKey(new Date());
    if (k === todayKey) return;
    const followToday = selectedKey === todayKey;
    todayKey = k;
    if (followToday) selectKey(todayKey);
    render();
}
setInterval(refreshToday, 30000);
document.addEventListener("visibilitychange", () => {
    if (!document.hidden) refreshToday();
});
window.addEventListener("focus", refreshToday);

/* ===================== Init ===================== */
async function init() {
    render();
    try {
        if (window.isSecureContext && navigator.storage?.persist)
            navigator.storage.persist().catch(() => {});
        const { map, migrated } = await loadNotes();
        notesByDate = map;
        if (migrated > 0)
            toast(`Migrated ${migrated} notes from older versions.`);
    } catch (err) {
        toast(
            `Storage unavailable (${err?.message || "unknown"}). Notes won't persist this session.`,
            true,
        );
    }
    render();
}
init();
