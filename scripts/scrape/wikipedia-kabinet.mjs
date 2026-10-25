/**
 * Kabinet Indonesia dari Wikipedia (en.wikipedia.org, API publik):
 *   1. Jumlah menteri tiap kabinet (infobox "No. of ministers"), sejauh
 *      artikel kabinetnya ada; yang belum ada dibiarkan null (jujur).
 *   2. Roster lengkap Kabinet Merah Putih / Red and White Cabinet.
 *
 * Kualitas data: "perlu-verifikasi" (ensiklopedia crowdsourced); angka
 * resmi bervariasi karena reshuffle dan menteri pelaksana tugas.
 *
 * Jalankan: node scripts/scrape/wikipedia-kabinet.mjs
 */
import { mkdir, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import path from "node:path";

const ROOT = path.dirname(path.dirname(path.dirname(fileURLToPath(import.meta.url))));
const OUT_DIR = path.join(ROOT, "src", "data", "wiki");
const API = "https://en.wikipedia.org/w/api.php";
const UA = { "User-Agent": "indonesia-in-data/0.1 (research archive; contact via github.com/Leon24k)" };
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

const KABINET = [
  ["sjahrir-1", "Sjahrir Cabinet", "Kabinet Sjahrir I", 1945],
  ["sjahrir-2", "Second Sjahrir Cabinet", "Kabinet Sjahrir II", 1946],
  ["sjahrir-3", "Third Sjahrir Cabinet", "Kabinet Sjahrir III", 1946],
  ["amir-1", "First Amir Sjarifuddin Cabinet", "Kabinet Amir Sjarifuddin I", 1947],
  ["amir-2", "Second Amir Sjarifuddin Cabinet", "Kabinet Amir Sjarifuddin II", 1947],
  ["hatta-1", "Hatta Cabinet", "Kabinet Hatta I", 1948],
  ["ris", "RIS Cabinet", "Kabinet RIS", 1949],
  ["natsir", "Natsir Cabinet", "Kabinet Natsir", 1950],
  ["sukiman", "Sukiman Cabinet", "Kabinet Sukiman", 1951],
  ["wilopo", "Wilopo Cabinet", "Kabinet Wilopo", 1952],
  ["ali-1", "First Ali Sastroamidjojo Cabinet", "Kabinet Ali Sastroamidjojo I", 1953],
  ["harahap", "Burhanuddin Harahap Cabinet", "Kabinet Burhanuddin Harahap", 1955],
  ["ali-2", "Second Ali Sastroamidjojo Cabinet", "Kabinet Ali Sastroamidjojo II", 1956],
  ["djuanda", "Djuanda Cabinet", "Kabinet Djuanda", 1957],
  ["dwikora", "Dwikora Cabinet", "Kabinet Kerja (Dwikora)", 1959],
  ["ampera", "Ampera Cabinet", "Kabinet Ampera", 1966],
  ["pembangunan-1", "First Development Cabinet", "Kabinet Pembangunan I", 1968],
  ["pembangunan-2", "Second Development Cabinet", "Kabinet Pembangunan II", 1973],
  ["pembangunan-3", "Third Development Cabinet", "Kabinet Pembangunan III", 1978],
  ["pembangunan-4", "Fourth Development Cabinet", "Kabinet Pembangunan IV", 1983],
  ["pembangunan-5", "Fifth Development Cabinet", "Kabinet Pembangunan V", 1988],
  ["pembangunan-6", "Sixth Development Cabinet", "Kabinet Pembangunan VI", 1993],
  ["pembangunan-7", "Seventh Development Cabinet", "Kabinet Pembangunan VII", 1998],
  ["reformasi-pembangunan", "Reformation Development Cabinet", "Kabinet Reformasi Pembangunan", 1998],
  ["persatuan-nasional", "National Unity Cabinet", "Kabinet Persatuan Nasional", 1999],
  ["gotong-royong", "Mutual Assistance Cabinet", "Kabinet Gotong Royong", 2001],
  ["indonesia-bersatu", "First United Indonesia Cabinet", "Kabinet Indonesia Bersatu", 2004],
  ["indonesia-bersatu-2", "Second United Indonesia Cabinet", "Kabinet Indonesia Bersatu II", 2009],
  ["kerja", "Working Cabinet (Jokowi)", "Kabinet Kerja", 2014],
  ["indonesia-maju", "Onward Indonesia Cabinet", "Kabinet Indonesia Maju", 2019],
  ["merah-putih", "Red and White Cabinet", "Kabinet Merah Putih", 2024],
];

async function api(params, attempt = 0) {
  const url = `${API}?${new URLSearchParams({ format: "json", formatversion: 2, ...params })}`;
  const res = await fetch(url, { headers: UA, signal: AbortSignal.timeout(30000) });
  if (res.status === 429 && attempt < 2) {
    console.log("  (rate limit, tunggu 30 detik…)");
    await sleep(30000);
    return api(params, attempt + 1);
  }
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return res.json();
}

// ── 1) jumlah menteri per kabinet (infobox ketat) ──
const sizes = [];
let ok = 0;
for (const [slug, en, idName, year] of KABINET) {
  let size = null;
  try {
    const j = await api({ action: "parse", page: en, prop: "wikitext", redirects: 1 });
    if (!j.error) {
      const wt = j.parse.wikitext;
      const m =
        wt.match(/members_number\s*=\s*(?:\{\{ubl\|)?(\d+)\s*minister/i) ||
        wt.match(/no\.\s*of\s*ministers\s*=\s*(\d+)/i) ||
        wt.match(/number\s*of\s*ministers\s*=\s*(\d+)/i);
      if (m && Number(m[1]) > 0 && Number(m[1]) < 200) size = Number(m[1]);
    }
  } catch (e) {
    console.error(`ERR ${en}: ${e.message}`);
  }
  sizes.push({ slug, name: idName, wiki: en, year, size });
  if (size) ok++;
  console.log(`${size ? "OK " : "—  "}${idName.padEnd(34)} ${size ?? "null"}`);
  await sleep(1500);
}

// ── 2) roster dari template {{Cabinet table minister}} ──
const bersih = (s) =>
  s
    .replace(/\[\[(?:[^\]|]*\|)?([^\]]+)\]\]/g, "$1")
    .replace(/\{\{[^}]*\}\}/g, "")
    .replace(/<[^>]+>/g, "")
    .replace(/\s+/g, " ")
    .trim();

async function rosterDariTemplate(page) {
  const j = await api({ action: "parse", page, prop: "wikitext", redirects: 1 });
  const wt = j.parse.wikitext;
  const bagian = wt.split(/\{\{Cabinet table minister\b/).slice(1);
  const roster = [];
  for (const b of bagian) {
    const title = b.match(/\|\s*title\s*=\s*(.+)/);
    const m1 = b.match(/\|\s*minister1\s*=\s*(.+)/);
    const p1 = b.match(/\|\s*minister1_party\s*=\s*(.+)/);
    if (!title || !m1) continue;
    const nama = bersih(m1[1]);
    const kementerian = bersih(title[1]);
    if (!nama || nama.length > 60) continue;
    roster.push({ nama, kementerian, partai: p1 ? bersih(p1[1]) : "—" });
  }
  return roster;
}

await mkdir(OUT_DIR, { recursive: true });
await writeFile(path.join(OUT_DIR, "kabinet-size.json"), JSON.stringify(sizes, null, 1), "utf8");
console.log(`\nJumlah menteri: ${ok}/${KABINET.length} kabinet terbaca.`);

try {
  const roster = await rosterDariTemplate("Red and White Cabinet");
  await writeFile(path.join(OUT_DIR, "menteri-merah-putih.json"), JSON.stringify(roster, null, 1), "utf8");
  console.log(`Roster Merah Putih: ${roster.length} kementerian terurai.`);
} catch (e) {
  await writeFile(path.join(OUT_DIR, "menteri-merah-putih.json"), "[]", "utf8");
  console.error(`Roster gagal: ${e.message}`);
}
console.log("Keluaran: src/data/wiki/*.json");
