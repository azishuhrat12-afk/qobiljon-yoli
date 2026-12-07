// O'zgarishlarni kuzatuvchi. Tashqi kutubxona kerak emas: node tools/watch-updates.mjs
// Har bir bola papkasiga tushgan yangi JSON faylni oldingisi bilan solishtirib,
// o'zgarishlarni OZGARISHLAR.md fayliga yozadi.
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..", "_updates");
const CHILDREN = ["qobiljon", "barkamol"];
const ONCE = process.argv.includes("--once");

const isSnap = (child, f) => f.toLowerCase().endsWith(".json") && f.toLowerCase().startsWith(child + "-");

function snapshots(dir, child) {
  let files;
  try { files = fs.readdirSync(dir); } catch { return []; }
  return files.filter(f => isSnap(child, f)).map(f => {
    const full = path.join(dir, f);
    try {
      const j = JSON.parse(fs.readFileSync(full, "utf8"));
      return { f, exportedAt: j.exportedAt || fs.statSync(full).mtime.toISOString(), j };
    } catch { return null; }
  }).filter(Boolean).sort((a, b) => a.exportedAt.localeCompare(b.exportedAt));
}

const arr = x => Array.isArray(x) ? x : [];
const obj = x => x && typeof x === "object" ? x : {};

function diff(prev, curr) {
  const L = [];
  const P = obj(prev && prev.summary), C = obj(curr.summary);
  if ((P.track || "") !== (C.track || "")) L.push(`- **Yo'nalish:** ${P.track || "yo'q"} → ${C.track}`);
  if ((P.yolXaritasi || "") !== (C.yolXaritasi || "")) L.push(`- **Yo'l xaritasi:** ${P.yolXaritasi || "0"} → ${C.yolXaritasi} bajarildi`);
  if ((P.birinchiQadamlar || "") !== (C.birinchiQadamlar || "")) L.push(`- **Birinchi qadamlar:** ${P.birinchiQadamlar || "0"} → ${C.birinchiQadamlar}`);

  const ps = new Set(arr(P.bajarilganQadamlar)), cs = new Set(arr(C.bajarilganQadamlar));
  const added = [...cs].filter(x => !ps.has(x)), removed = [...ps].filter(x => !cs.has(x));
  if (added.length) L.push(`- **Yangi bajarilgan (${added.length}):**\n` + added.map(x => `  - ${x}`).join("\n"));
  if (removed.length) L.push(`- **Belgisi olib tashlandi (${removed.length}):**\n` + removed.map(x => `  - ${x}`).join("\n"));

  const pa = {}, ca = {};
  arr(P.arizalar).forEach(a => pa[a.nomi] = a); arr(C.arizalar).forEach(a => ca[a.nomi] = a);
  Object.keys(ca).filter(n => !pa[n]).forEach(n => L.push(`- **Yangi ariza:** ${n} (${ca[n].turi}${ca[n].muddat ? ", muddat " + ca[n].muddat : ""}) — ${ca[n].holat}`));
  Object.keys(ca).filter(n => pa[n] && pa[n].holat !== ca[n].holat).forEach(n => L.push(`- **Ariza holati o'zgardi:** ${n}: ${pa[n].holat} → ${ca[n].holat}`));
  Object.keys(pa).filter(n => !ca[n]).forEach(n => L.push(`- **Ariza o'chirildi:** ${n}`));

  const pm = obj(P.menHaqimda), cm = obj(C.menHaqimda);
  Object.keys(cm).filter(k => !(k in pm)).forEach(k => L.push(`- **"Men haqimda" to'ldirildi — ${k}:** ${cm[k]}`));
  Object.keys(cm).filter(k => k in pm && pm[k] !== cm[k]).forEach(k => L.push(`- **"Men haqimda" yangilandi — ${k}:** ${cm[k]}`));

  const pn = obj(P.agentYozuvlari), cn = obj(C.agentYozuvlari);
  Object.keys(cn).filter(k => pn[k] !== cn[k]).forEach(k => L.push(`- **Agent yozuvi (${k}):** ${cn[k]}`));

  const pp = obj(P.portfolio), cp = obj(C.portfolio);
  const newProj = arr(cp.loyihalar).filter(x => !arr(pp.loyihalar).includes(x));
  if (newProj.length) L.push(`- **Yangi loyiha(lar):** ${newProj.join(", ")}`);
  if ((pp.konikmalar || "") !== (cp.konikmalar || "") && (cp.konikmalar || "").trim()) L.push(`- **Ko'nikmalar yangilandi:** ${cp.konikmalar}`);

  return L;
}

function fmtWhen(iso) {
  const d = new Date(iso); if (isNaN(d)) return iso;
  const p = n => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())} ${p(d.getHours())}:${p(d.getMinutes())}`;
}

function writeReport(child, dir, when, lines, first) {
  const file = path.join(dir, "OZGARISHLAR.md");
  const head = `# ${child[0].toUpperCase() + child.slice(1)} — o'zgarishlar tarixi\n\nEng yangisi yuqorida.\n`;
  const body = first
    ? `\n---\n\n## ${fmtWhen(when)} — birinchi ma'lumot keldi\n\nBoshlang'ich holat qayd etildi. Keyingi fayllarda nima o'zgargani shu yerda ko'rsatiladi.\n`
    : `\n---\n\n## ${fmtWhen(when)}\n\n${lines.length ? lines.join("\n") : "O'zgarish yo'q (bir xil ma'lumot)."}\n`;
  let cur = "";
  try { cur = fs.readFileSync(file, "utf8"); } catch {}
  if (!cur.startsWith("#")) cur = head;
  const idx = cur.indexOf("\n---\n");
  const out = idx === -1 ? cur + body : cur.slice(0, idx) + body + cur.slice(idx);
  fs.writeFileSync(file, out);
  const n = first ? "birinchi ma'lumot" : (lines.length ? lines.length + " ta o'zgarish" : "o'zgarishsiz");
  console.log(`[${new Date().toLocaleTimeString()}] ${child}: ${n} → ${path.relative(path.join(ROOT, ".."), file)}`);
}

function processChild(child) {
  const dir = path.join(ROOT, child);
  const baseFile = path.join(dir, ".baseline");
  const snaps = snapshots(dir, child);
  if (!snaps.length) return;
  let base = "";
  try { base = fs.readFileSync(baseFile, "utf8").trim(); } catch {}
  let startIdx = snaps.findIndex(s => s.f === base);
  if (startIdx === -1) {
    // baseline yo'q: eng oxirgisini asos qilib qo'yamiz, oldingilarni qayta ko'rmaymiz
    if (snaps.length === 1) writeReport(child, dir, snaps[0].exportedAt, [], true);
    else writeReport(child, dir, snaps[snaps.length - 1].exportedAt, diff(snaps[snaps.length - 2].j, snaps[snaps.length - 1].j), false);
    fs.writeFileSync(baseFile, snaps[snaps.length - 1].f);
    return;
  }
  for (let i = startIdx + 1; i < snaps.length; i++) {
    writeReport(child, dir, snaps[i].exportedAt, diff(snaps[i - 1].j, snaps[i].j), false);
    fs.writeFileSync(baseFile, snaps[i].f);
  }
}

CHILDREN.forEach(c => { fs.mkdirSync(path.join(ROOT, c), { recursive: true }); processChild(c); });

if (ONCE) { console.log("Tekshirildi (bir martalik)."); process.exit(0); }
else {
  console.log("Kuzatuv boshlandi. Yangi fayl kutilyapti... (to'xtatish: oynani yoping yoki Ctrl+C)");
  const timers = {};
  CHILDREN.forEach(child => {
    const dir = path.join(ROOT, child);
    fs.watch(dir, (ev, f) => {
      if (!f || !isSnap(child, f)) return;
      clearTimeout(timers[child]);
      timers[child] = setTimeout(() => processChild(child), 900);
    });
  });
}
