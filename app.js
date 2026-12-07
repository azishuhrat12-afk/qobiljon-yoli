// ---------- Saqlash ----------
const PFX = "ky_" + USER_ID + "_";
const S = {
  get(k, d) { try { const v = localStorage.getItem(PFX + k); return v ? JSON.parse(v) : d; } catch (e) { return d; } },
  set(k, v) { try { localStorage.setItem(PFX + k, JSON.stringify(v)); } catch (e) {} }
};
const KEYS = ["checks", "track", "apps", "pf", "me", "agentIn", "agentNotes"];
const ME_FIELDS = ME_SECTIONS.flatMap(x => x.fields);
const ME_DEFAULT = Object.fromEntries(ME_FIELDS.map(f => [f.k, f.def || ""]));
// Birinchi versiyada saqlangan ma'lumotlarni Qobiljon profiliga ko'chirish
if (USER_ID === "qobiljon") try {
  if (!localStorage.getItem("ky_migrated")) {
    KEYS.forEach(k => { const v = localStorage.getItem("ky_" + k); if (v !== null && localStorage.getItem(PFX + k) === null) localStorage.setItem(PFX + k, v); });
    localStorage.setItem("ky_migrated", "1");
  }
} catch (e) {}
const DEFAULT_PF = {
  name: "", title: P.major + " Student", about: "", email: "", github: "", linkedin: "", location: "Tashkent, Uzbekistan",
  skills: "", edu: `Inha University in Tashkent — BSc in ${P.major}` + (P.grad ? ` (expected ${P.grad})` : ""),
  projects: [{ name: "", desc: "", tech: "", link: "" }]
};
const state = {
  checks: S.get("checks", {}),
  track: S.get("track", P.track),
  apps: S.get("apps", []),
  pf: Object.assign({}, DEFAULT_PF, S.get("pf", {})),
  me: Object.assign({}, ME_DEFAULT, S.get("me", {})),
  agentIn: S.get("agentIn", {}),
  agentNotes: S.get("agentNotes", {}),
  agent: "mentor",
  courseCat: "Hammasi", courseQ: "", grantRegion: "Hammasi"
};

// ---------- Yordamchilar ----------
const $ = (s, r = document) => r.querySelector(s);
const esc = s => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const safeUrl = u => { u = String(u || "").trim(); if (!u) return ""; if (!/^https?:\/\//i.test(u)) u = "https://" + u; return u; };
const ext = (url, text) => `<a href="${esc(url)}" target="_blank" rel="noopener">${esc(text)}</a>`;

function toast(msg) {
  const t = $("#toast"); t.textContent = msg; t.hidden = false;
  clearTimeout(toast.t); toast.t = setTimeout(() => t.hidden = true, 2200);
}
function chk(id, label, url, page) {
  const link = url ? ext(url, "ochish ↗") : page ? `<a href="#${page}">o'tish →</a>` : "";
  return `<div class="chk"><input type="checkbox" id="c_${id}" data-check="${id}" ${state.checks[id] ? "checked" : ""}><label for="c_${id}">${esc(label)}</label>${link}</div>`;
}
function trackIds(tr) {
  const ids = [];
  tr.stages.forEach((st, i) => st.items.forEach((_, j) => ids.push(`${tr.id}_${i}_${j}`)));
  return ids;
}
function progress(ids) {
  const done = ids.filter(id => state.checks[id]).length;
  return { done, total: ids.length, pct: ids.length ? Math.round(done / ids.length * 100) : 0 };
}
function bar(p) { return `<div class="bar"><i style="width:${p.pct}%"></i></div><div class="small muted">${p.done} / ${p.total} bajarildi (${p.pct}%)</div>`; }
function daysLeft(d) {
  if (!d) return null;
  const t = new Date(); t.setHours(0, 0, 0, 0);
  return Math.round((new Date(d + "T00:00:00") - t) / 86400000);
}
function fmtDate(d) { if (!d) return "—"; const [y, m, dd] = d.split("-"); return `${dd}.${m}.${y}`; }

// ---------- Sahifalar ----------
const pages = {};

pages.home = () => {
  const tr = TRACKS.find(t => t.id === state.track);
  const roadIds = trackIds(FOUNDATION).concat(tr ? trackIds(tr) : []);
  const rp = progress(roadIds);
  const sp = progress(START_STEPS.map(s => "start_" + s.id));
  const active = state.apps.filter(a => !["Qabul qilindi", "Rad etildi"].includes(a.status));
  const upcoming = state.apps.filter(a => a.deadline && daysLeft(a.deadline) >= 0 && a.status === "Rejada")
    .sort((a, b) => a.deadline.localeCompare(b.deadline)).slice(0, 5);
  const hello = `Salom, ${esc((state.me.name || OWNER).split(" ")[0])}!`;
  const mp = meProgress();
  return `
  <h1>${hello}</h1>
  <p class="lead">Bu platforma faqat siz uchun qurilgan. Maqsad bitta: o'z sohangizning kuchli mutaxassisi bo'lib yetishish va ${gradYear() ? gradYear() + " yilda" : "bitirgach"} 100% grant bilan magistraturaga kirish.</p>
  ${mp.pct < 100 ? `<div class="tip" style="margin-bottom:16px">Savolnoma ${mp.pct}% to'ldirilgan. Agentlar sizga aniq maslahat berishi uchun <a href="#me">"Men haqimda"</a> bo'limini to'ldiring.</div>` : ""}
  <div class="grid g2" style="margin-bottom:14px">
    <div class="card"><span class="tag">1-yo'l · hozir</span><h3 style="margin-top:8px">Tajriba va portfolio</h3>
      <p class="small muted">Dasturlash tillarini o'rganish bilan birga loyihalar qilish, xakatonlarda qatnashish, amaliyot va yengil pullik ishlar topish.</p>
      <div class="row"><a class="btn sm" href="#roadmap">Yo'l xaritasi</a><a class="btn sm" href="#jobs">Ish va daromad</a><a class="btn sm" href="#portfolio">Portfolio</a></div></div>
    <div class="card"><span class="tag warn">2-yo'l · ${gradYear() || "bitirgach"}</span><h3 style="margin-top:8px">100% grant bilan magistratura</h3>
      <p class="small muted">Yaponiya, Janubiy Koreya, Yevropa yoki Avstraliya. Buning uchun: yuqori GPA, IELTS 7.0, kuchli loyihalar va tadqiqot tajribasi.</p>
      <div class="row"><a class="btn sm" href="#grants">Grantlar</a><a class="btn sm" href="#tracker">Arizalar</a><a class="btn sm" href="#agents">Agentlar</a></div></div>
  </div>
  <div class="grid g3">
    <div class="card stat"><b>${rp.pct}%</b><span>Yo'l xaritasi${tr ? " — " + esc(tr.name) : " (yo'nalish tanlanmagan)"}</span>${bar(rp)}</div>
    <div class="card stat"><b>${active.length}</b><span>Faol arizalar (ish va grantlar)</span></div>
    <div class="card stat"><b>${state.apps.filter(a => a.status === "Qabul qilindi").length}</b><span>Qabul qilingan arizalar</span></div>
  </div>
  <h2>Birinchi qadamlar</h2>
  <div class="card">${bar(sp)}<div style="margin-top:8px">${START_STEPS.map(s => chk("start_" + s.id, s.t, s.url, s.page)).join("")}</div></div>
  <h2>Yaqinlashayotgan muddatlar</h2>
  <div class="card">${upcoming.length ? upcoming.map(a => `<div class="chk"><span class="tag ${daysLeft(a.deadline) <= 14 ? "warn" : ""}">${daysLeft(a.deadline)} kun</span><label>${esc(a.name)} <span class="muted small">— ${fmtDate(a.deadline)}</span></label></div>`).join("")
    : `<p class="muted" style="margin:0">Hozircha muddat belgilanmagan. <a href="#grants">Grantlar</a> yoki <a href="#tracker">treker</a> bo'limidan ariza qo'shing.</p>`}</div>
  <h2>Otamga yuborish</h2>
  <div class="card"><p class="muted small">Barcha ma'lumotlaringizni bitta fayl qilib oling va otangizga (Telegram yoki pochta orqali) yuboring. Fayl ikki qismdan iborat: ochib o'qish uchun va shu platformaga qayta yuklash uchun.</p>
    <div class="row"><button class="btn primary" data-act="sendDad">Ma'lumotlarni fayl qilib olish</button><button class="btn" data-act="tg">Telegram'ni ochish</button></div>
    <p class="muted small" style="margin:10px 0 0">Tartib: 1) yuqoridagi tugmani bosing — ikkita fayl yuklanadi; 2) Telegram'da otangizga ikkala faylni ham jo'nating.</p></div>
  <h2>Ma'lumotlarni saqlab qo'yish</h2>
  <div class="card"><p class="muted small">Belgilar va arizalar faqat shu brauzerda saqlanadi. Brauzer tarixi tozalansa yo'qoladi — vaqti-vaqti bilan zaxira nusxa oling.</p>
    <div class="row"><button class="btn" data-act="export">Zaxira nusxani yuklab olish</button>
    <label class="btn">Zaxiradan tiklash<input type="file" accept=".json" data-act="import" hidden></label></div></div>`;
};

pages.roadmap = () => {
  const tr = TRACKS.find(t => t.id === state.track);
  const stages = t => t.stages.map((st, i) => `<div class="card"><h3>${esc(st.title)}</h3>${st.items.map((it, j) => chk(`${t.id}_${i}_${j}`, it.t, it.url)).join("")}</div>`).join("");
  return `
  <h1>Yo'l xaritasi</h1>
  <p class="lead">Avval asosni mustahkamlang, so'ng bitta yo'nalishni tanlab chuqurlashing. Yo'nalishni keyin o'zgartirish mumkin — belgilar saqlanib qoladi.</p>
  <h2>${esc(FOUNDATION.name)}</h2>
  <div class="card" style="margin-bottom:14px">${bar(progress(trackIds(FOUNDATION)))}</div>
  <div class="grid g2">${stages(FOUNDATION)}</div>
  <h2>Yo'nalish tanlash</h2>
  <p class="muted">Ikkilanayotgan bo'lsangiz: har bir yo'nalishning birinchi kursidan 2 haftadan sinab ko'ring va qaysi biri ko'proq yoqqanini tanlang.</p>
  <div class="grid g3">${TRACKS.map(t => `<button class="card track ${t.id === state.track ? "on" : ""}" data-track="${t.id}">
    <div class="ico">${t.icon}</div><h3>${esc(t.name)}</h3><p class="small muted">${esc(t.fit)}</p>${bar(progress(trackIds(t)))}</button>`).join("")}</div>
  ${tr ? `<h2>${esc(tr.name)} — bosqichlar</h2><div class="grid g2">${stages(tr)}</div>` : ""}`;
};

pages.courses = () => `
  <h1>Bepul kurslar</h1>
  <p class="lead">Barchasi bepul yoki bepul tinglash rejimiga ega. Bir vaqtda 1–2 tadan ortiq kurs boshlamang — tugatish muhimroq.</p>
  <input type="search" id="courseQ" placeholder="Kurs qidirish..." value="${esc(state.courseQ)}" style="max-width:360px;margin-bottom:12px">
  <div class="chips">${COURSE_CATS.map(c => `<button class="chip ${c === state.courseCat ? "on" : ""}" data-ccat="${esc(c)}">${esc(c)}</button>`).join("")}</div>
  <div id="courseList" class="grid g2">${courseList()}</div>`;

function courseList() {
  const q = state.courseQ.toLowerCase();
  const list = COURSES.filter(c => (state.courseCat === "Hammasi" || c.c === state.courseCat) &&
    (!q || (c.n + " " + c.o + " " + c.d).toLowerCase().includes(q)));
  if (!list.length) return `<p class="muted">Hech narsa topilmadi.</p>`;
  return list.map(c => `<div class="card item"><div class="row" style="justify-content:space-between"><span class="tag">${esc(c.c)}</span><span class="small muted">${esc(c.o)}</span></div>
    <h3 style="margin-top:8px">${ext(c.u, c.n)}</h3><p class="small muted" style="margin:0">${esc(c.d)}</p></div>`).join("");
}

pages.jobs = () => `
  <h1>Ish va daromad</h1>
  <p class="lead">3-kursda asosiy maqsad — birinchi amaliyot (internship). Har hafta kamida 5 ta ariza yuboring va ularni trekerga yozib boring.</p>
  <div class="card">
    <h3>Vakansiya qidirish</h3>
    <div class="form-grid">
      <label class="f">Kalit so'z<input type="text" id="jq" value="software engineer intern"></label>
      <label class="f">Joy<select id="jloc"><option>Uzbekistan</option><option value="remote">Masofaviy (butun dunyo)</option><option>South Korea</option><option>Germany</option><option>United Arab Emirates</option></select></label>
      <label class="f">Daraja<select id="jlvl"><option value="1">Amaliyot (Internship)</option><option value="2">Boshlang'ich (Entry level)</option><option value="">Hammasi</option></select></label>
    </div>
    <div class="row"><button class="btn primary" data-act="li">LinkedIn'da qidirish</button><button class="btn" data-act="hh">hh.uz'da qidirish</button></div>
  </div>
  ${JOB_GROUPS.map(g => `<h2>${esc(g.title)}</h2><div class="grid g2">${g.links.map(l => `<div class="card item"><h3>${ext(l.u, l.n)}</h3><p class="small muted" style="margin:0">${esc(l.d)}</p></div>`).join("")}</div>`).join("")}
  <h2>Talaba uchun qo'shimcha daromad g'oyalari</h2>
  <div class="card"><ul style="margin:0;padding-left:20px">${JOB_TIPS.map(t => `<li>${esc(t)}</li>`).join("")}</ul></div>
  <div class="tip">Ehtiyot bo'ling: ishga olish uchun oldindan pul so'raydigan yoki pasport nusxasini Telegram orqali talab qiladigan "ish beruvchilar" — firibgarlar.</div>`;

pages.linkedin = () => {
  const ids = LINKEDIN_CHECK.map((_, i) => "li_" + i);
  return `
  <h1>LinkedIn</h1>
  <p class="lead">Rekruterlar nomzodlarni LinkedIn orqali qidiradi. To'liq profil — o'zi ishlaydigan rezyume.</p>
  <div class="card">
    <label class="f">LinkedIn profilingiz manzili<input type="text" data-me="linkedin" value="${esc(state.me.linkedin)}" placeholder="linkedin.com/in/ism-familiya"></label>
    <p class="small muted">Platforma LinkedIn akkauntingizga o'zi kirmaydi va parol so'ramaydi — bu xavfsiz emas va LinkedIn qoidalariga zid. Profil matnini LinkedIn agentiga o'zingiz berasiz, u esa har bir bo'limni tekshirib, qayta yozib beradi.</p>
    <div class="row"><button class="btn primary" data-agent="linkedin" data-goto="1">LinkedIn agentini ishga tushirish</button>${state.me.linkedin ? ext(safeUrl(state.me.linkedin), "Profilni ochish ↗") : ""}</div>
  </div>
  <h2>Profil ro'yxati</h2>
  <div class="card">${bar(progress(ids))}<div style="margin-top:8px">${LINKEDIN_CHECK.map((t, i) => chk("li_" + i, t)).join("")}</div></div>
  <h2>Tayyor matnlar</h2>
  <p class="muted">Qavs ichidagi joylarni o'zingizga moslab to'ldiring.</p>
  <div class="grid g2">${LINKEDIN_TEMPLATES.map((t, i) => `<div class="card"><div class="row" style="justify-content:space-between;margin-bottom:8px"><h3 style="margin:0">${esc(t.title)}</h3><button class="btn sm" data-copy="tpl${i}">Nusxalash</button></div>
    <textarea class="tpl" id="tpl${i}">${esc(P.year === "3" ? t.text.replaceAll("Computer Science", P.major) : t.text.replaceAll("Computer Science", P.major).replaceAll("third-year ", "").replaceAll("a final-year", "a final-year"))}</textarea></div>`).join("")}</div>`;
};

pages.me = () => {
  const mp = meProgress();
  return `
  <h1>Men haqimda</h1>
  <p class="lead">Bu savollarga bir marta javob bering. Javoblar faqat shu qurilmada saqlanadi va agentlarga topshiriq berilganda avtomatik qo'shiladi — shuning uchun qanchalik aniq yozsangiz, maslahat shunchalik aniq bo'ladi.</p>
  <div class="card" style="margin-bottom:14px" id="meBar">${bar(mp)}</div>
  ${ME_SECTIONS.map(sec => `<h2>${esc(sec.title)}</h2><div class="card">${sec.fields.map(f => `<label class="f">${esc(f.l)}${f.big
    ? `<textarea data-me="${f.k}">${esc(state.me[f.k])}</textarea>`
    : `<input type="text" data-me="${f.k}" value="${esc(state.me[f.k])}">`}</label>`).join("")}</div>`).join("")}
  <div class="row" style="margin-top:18px"><a class="btn primary" href="#agents">Agentlarga o'tish</a></div>`;
};

pages.agents = () => {
  const a = AGENTS.find(x => x.id === state.agent) || AGENTS[0];
  const vals = state.agentIn[a.id] || {};
  const mp = meProgress();
  return `
  <h1>Agentlar</h1>
  <p class="lead">Har biri o'z sohasining mutaxassisi. Agent sizning savolnomangizni biladi, internetdan yangi ma'lumot qidiradi va aniq reja beradi.</p>
  ${mp.pct < 60 ? `<div class="tip" style="margin-bottom:14px">Savolnoma ${mp.pct}% to'ldirilgan. Avval <a href="#me">"Men haqimda"</a> bo'limini to'ldiring — aks holda agent umumiy maslahat beradi.</div>` : ""}
  <div class="grid g3">${AGENTS.map(x => `<button class="card track ${x.id === a.id ? "on" : ""}" data-agent="${x.id}"><div class="ico">${x.icon}</div><h3>${esc(x.name)}</h3><p class="small muted" style="margin:0">${esc(x.desc.split(". ")[0])}.</p></button>`).join("")}</div>
  <h2 id="agentTop">${a.icon} ${esc(a.name)}</h2>
  <div class="card">
    <p>${esc(a.desc)}</p>
    ${a.asks.map(q => `<label class="f">${esc(q.l)}${q.big
      ? `<textarea data-ain="${q.k}">${esc(vals[q.k] || "")}</textarea>`
      : `<input type="text" data-ain="${q.k}" value="${esc(vals[q.k] || "")}">`}</label>`).join("")}
    <h3 style="margin-top:14px">Qanday ishga tushiriladi</h3>
    <ol class="small" style="margin:0 0 12px;padding-left:20px">
      <li>Pastdagi tugmani bosing — topshiriq nusxalanadi va Claude yangi oynada ochiladi. Claude Code ishlatsangiz, \"Faqat nusxalash\" ni bosib, topshiriqni Claude Code'ga qo'ying.</li>
      <li>Xabar maydoniga qo'ying (Ctrl+V) va yuboring. Internet qidiruvi yoqilganiga ishonch hosil qiling.</li>
      <li>Agent bilan suhbatni davom ettiring, muhim natijalarni pastdagi daftarga va trekerga yozib qo'ying.</li>
    </ol>
    <div class="row">
      <button class="btn primary" data-act="go" data-url="https://claude.ai/new">Nusxalash va Claude'ni ochish</button>
      <button class="btn" data-copy="agentPrompt">Faqat nusxalash</button>
    </div>
    <details style="margin-top:14px"><summary class="small muted" style="cursor:pointer">Agentga yuboriladigan to'liq topshiriqni ko'rish</summary>
      <textarea class="tpl" id="agentPrompt" readonly style="min-height:320px;margin-top:8px">${esc(buildPrompt(a))}</textarea></details>
  </div>
  <h2>Daftar: ${esc(a.name)} natijalari</h2>
  <div class="card"><label class="f">Agent bergan eng muhim maslahat va rejalarni shu yerga saqlab qo'ying<textarea data-anote="${a.id}" style="min-height:160px">${esc(state.agentNotes[a.id] || "")}</textarea></label></div>`;
};

function gradYear() { const g = parseInt(state.me.grad, 10); return g > 2000 && g < 2100 ? g : 0; }
function meProgress() {
  const done = ME_FIELDS.filter(f => String(state.me[f.k] || "").trim()).length;
  return { done, total: ME_FIELDS.length, pct: Math.round(done / ME_FIELDS.length * 100) };
}
function buildPrompt(a) {
  const profile = ME_FIELDS.map(f => `- ${f.e}: ${String(state.me[f.k] || "").trim() || "(not provided)"}`).join("\n");
  const tr = TRACKS.find(t => t.id === state.track);
  const vals = state.agentIn[a.id] || {};
  const extra = a.asks.map(q => `- ${q.l.split(". ")[0].replace(/[?:]$/, "")}: ${String(vals[q.k] || "").trim() || "(not provided)"}`).join("\n");
  const apps = state.apps.length ? state.apps.map(x => `- ${x.name} (${x.type}, ${x.status}${x.deadline ? ", deadline " + x.deadline : ""})`).join("\n") : "- none yet";
  return [agentContext(state.me), a.role, AGENT_RULES,
    `STUDENT PROFILE (from his own questionnaire)\n${profile}\n- Chosen track on the platform: ${tr ? tr.name : "not chosen yet"}\n- Today's date: ${new Date().toISOString().slice(0, 10)}`,
    `HIS INPUT FOR THIS SESSION\n${extra}`,
    `APPLICATIONS ALREADY IN HIS TRACKER\n${apps}`].join("\n\n");
}
function copyText(el) {
  const done = () => toast("Nusxalandi");
  if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(el.value).then(done, () => { el.select(); document.execCommand("copy"); done(); });
  else { const ro = el.readOnly; el.readOnly = false; el.select(); try { document.execCommand("copy"); done(); } catch (e) { toast("Matnni qo'lda nusxalang"); } el.readOnly = ro; }
}

pages.portfolio = () => {
  const p = state.pf;
  ["name", "github", "linkedin"].forEach(k => { if (!p[k] && state.me[k]) p[k] = state.me[k]; });
  const inp = (k, label, ph = "", type = "text") => `<label class="f">${label}<input type="${type}" data-pf="${k}" value="${esc(p[k])}" placeholder="${esc(ph)}"></label>`;
  return `
  <h1>Portfolio va rezyume</h1>
  <p class="lead">Ma'lumotlarni bir marta kiriting — dastur tayyor portfolio sayt va rezyume yaratib beradi. Ish beruvchilar uchun inglizcha yozing.</p>
  <div class="split">
    <div>
      <div class="card">
        <div class="form-grid">
          ${inp("name", "Ism familiya", "Ali Valiyev")}
          ${inp("title", "Kasb sarlavhasi", "Frontend Developer")}
          ${inp("email", "Email", "ali@example.com", "email")}
          ${inp("location", "Joylashuv")}
          ${inp("github", "GitHub", "github.com/username")}
          ${inp("linkedin", "LinkedIn", "linkedin.com/in/username")}
        </div>
        <label class="f">O'zingiz haqingizda (2–4 jumla)<textarea data-pf="about" placeholder="I am a third-year CS student who enjoys building...">${esc(p.about)}</textarea></label>
        ${inp("skills", "Ko'nikmalar (vergul bilan)", "Python, JavaScript, React, SQL, Git")}
        ${inp("edu", "Ta'lim")}
      </div>
      <h2>Loyihalar</h2>
      ${p.projects.map((pr, i) => `<div class="proj">
        <div class="form-grid">
          <label class="f">Nomi<input type="text" data-pj="${i}" data-f="name" value="${esc(pr.name)}"></label>
          <label class="f">Texnologiyalar<input type="text" data-pj="${i}" data-f="tech" value="${esc(pr.tech)}" placeholder="React, Node.js"></label>
        </div>
        <label class="f">Tavsif: nima qiladi, natija qanday<textarea data-pj="${i}" data-f="desc">${esc(pr.desc)}</textarea></label>
        <label class="f">Havola (GitHub yoki jonli sayt)<input type="text" data-pj="${i}" data-f="link" value="${esc(pr.link)}"></label>
        <button class="btn sm danger" data-pjdel="${i}">O'chirish</button></div>`).join("")}
      <button class="btn" data-act="pjadd">+ Loyiha qo'shish</button>
      <h2>Tayyor fayllar</h2>
      <div class="row">
        <button class="btn primary" data-act="dlsite">Portfolio saytni yuklab olish</button>
        <button class="btn" data-act="cv">Rezyumeni ochish (PDF qilib saqlash)</button>
      </div>
      <div class="card" style="margin-top:14px"><h3>Saytni internetga bepul joylash</h3>
        <ol style="margin:0;padding-left:20px" class="small">
          <li>GitHub'da <b>username.github.io</b> nomli ochiq repozitoriy yarating (username — GitHub nomingiz).</li>
          <li>Yuklab olingan <b>index.html</b> faylini shu repozitoriyga yuklang.</li>
          <li>Bir necha daqiqadan so'ng sayt <b>https://username.github.io</b> manzilida ochiladi.</li>
          <li>Shu manzilni LinkedIn profilingiz va rezyumengizga qo'ying.</li>
        </ol></div>
    </div>
    <iframe class="preview" id="pfPreview" title="Portfolio ko'rinishi"></iframe>
  </div>`;
};

pages.grants = () => `
  <h1>Magistratura grantlari</h1>
  <p class="lead">To'liq yoki deyarli to'liq moliyalashtiriladigan dasturlar. Muddatlar har yili biroz o'zgaradi — topshirishdan oldin rasmiy saytdan aniq sanani tekshiring.</p>
  <h2>${gradYear() ? gradYear() + " yil kuzida" : "Bitirgan yili kuzda"} o'qishni boshlash uchun reja</h2>
  ${gradYear() ? "" : `<div class="tip">Aniq sanalarni ko'rish uchun <a href="#me">"Men haqimda"</a> bo'limida bitirish yilingizni kiriting.</div>`}
  <div class="card"><div class="timeline">${grantTimeline(gradYear()).map(t => `<div><b>${esc(t.when)}</b><br><span class="muted">${esc(t.what)}</span></div>`).join("")}</div></div>
  <h2>Grantlar ro'yxati</h2>
  <div class="chips">${GRANT_REGIONS.map(r => `<button class="chip ${r === state.grantRegion ? "on" : ""}" data-greg="${esc(r)}">${esc(r)}</button>`).join("")}</div>
  <div class="grid g2">${GRANTS.map((g, i) => ({ g, i })).filter(x => state.grantRegion === "Hammasi" || x.g.r === state.grantRegion).map(({ g, i }) => `
    <div class="card item"><span class="tag">${esc(g.r)}</span><h3 style="margin-top:8px">${ext(g.u, g.n)}</h3>
      <dl class="kv"><dt>Qoplaydi</dt><dd>${esc(g.cover)}</dd><dt>Ariza vaqti</dt><dd>${esc(g.when)}</dd><dt>Talablar</dt><dd>${esc(g.need)}</dd></dl>
      <div class="tip">${esc(g.tip)}</div>
      <div class="row">${ext(g.u, "Rasmiy sayt ↗")}<button class="btn sm" data-gadd="${i}">Trekerga qo'shish</button></div></div>`).join("")}</div>
  <h2>Kerakli hujjatlar</h2>
  <div class="card">${GRANT_DOCS.map((d, i) => chk("doc_" + i, d)).join("")}</div>
  <h2>Qanday topshiriladi — umumiy tartib</h2>
  <div class="card"><ol style="margin:0;padding-left:20px">
    <li>Dastur talablarini rasmiy saytdan o'qing va muddatni trekerga yozing.</li>
    <li>Tavsiyanoma so'raladigan ustozlarga kamida 1 oy oldin murojaat qiling.</li>
    <li>Motivatsion xatda uch savolga javob bering: nega shu soha, nega shu universitet, o'qigach nima qilasiz.</li>
    <li>Hujjatlarni inglizchaga tarjima qilib, notarial tasdiqlating (kerak bo'lsa apostil).</li>
    <li>Arizani muddatdan kamida bir hafta oldin yuboring — oxirgi kuni saytlar ishlamay qolishi mumkin.</li>
    <li>Bir vaqtda 6–10 ta dasturga topshiring: 2–3 ta orzu, 3–4 ta real, 2 ta zaxira.</li>
  </ol></div>`;

const STATUSES = ["Rejada", "Topshirildi", "Suhbat", "Qabul qilindi", "Rad etildi"];
pages.tracker = () => {
  const list = state.apps.map((a, i) => ({ a, i })).sort((x, y) => (x.a.deadline || "9999").localeCompare(y.a.deadline || "9999"));
  return `
  <h1>Arizalar trekeri</h1>
  <p class="lead">Har bir vakansiya, amaliyot va grant arizasini shu yerga yozing — hech bir muddat o'tib ketmaydi.</p>
  <form class="card" id="appForm">
    <div class="form-grid">
      <label class="f">Nomi (kompaniya yoki grant)<input type="text" name="name" required></label>
      <label class="f">Turi<select name="type"><option>Amaliyot</option><option>Ish</option><option>Grant</option><option>Frilans</option></select></label>
      <label class="f">Muddat<input type="date" name="deadline"></label>
      <label class="f">Havola<input type="text" name="url" placeholder="https://"></label>
    </div>
    <label class="f">Izoh<input type="text" name="note"></label>
    <button class="btn primary">Qo'shish</button>
  </form>
  <h2>Arizalar (${state.apps.length})</h2>
  <div class="card table-wrap">${list.length ? `<table><thead><tr><th>Nomi</th><th>Turi</th><th>Muddat</th><th>Holat</th><th></th></tr></thead><tbody>
    ${list.map(({ a, i }) => { const d = daysLeft(a.deadline); return `<tr>
      <td><b>${a.url ? ext(safeUrl(a.url), a.name) : esc(a.name)}</b>${a.note ? `<div class="small muted">${esc(a.note)}</div>` : ""}</td>
      <td>${esc(a.type)}</td>
      <td>${fmtDate(a.deadline)}${d !== null && a.status === "Rejada" ? ` <span class="tag ${d <= 14 ? "warn" : ""}">${d < 0 ? "o'tib ketdi" : d + " kun"}</span>` : ""}</td>
      <td><select data-status="${i}">${STATUSES.map(s => `<option ${s === a.status ? "selected" : ""}>${s}</option>`).join("")}</select></td>
      <td><button class="btn sm danger" data-appdel="${i}">O'chirish</button></td></tr>`; }).join("")}
    </tbody></table>` : `<p class="muted" style="margin:0">Hali ariza yo'q. Yuqoridagi shakl orqali birinchisini qo'shing.</p>`}</div>`;
};

// ---------- Portfolio va rezyume yaratish ----------
function pfData() {
  const p = state.pf;
  return {
    p, skills: p.skills.split(",").map(s => s.trim()).filter(Boolean),
    projects: p.projects.filter(x => x.name.trim()),
    links: [p.email && [`mailto:${p.email}`, p.email], p.github && [safeUrl(p.github), "GitHub"], p.linkedin && [safeUrl(p.linkedin), "LinkedIn"]].filter(Boolean)
  };
}
function buildSite() {
  const { p, skills, projects, links } = pfData();
  return `<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(p.name || "Portfolio")} — ${esc(p.title)}</title>
<style>
*{box-sizing:border-box}body{margin:0;font:16px/1.65 "Segoe UI",system-ui,sans-serif;color:#1c2330;background:#fafaf7}
.wrap{max-width:820px;margin:0 auto;padding:0 24px}
header{padding:88px 0 56px;border-bottom:1px solid #e5e2da}
h1{font-size:44px;line-height:1.1;margin:0 0 8px;letter-spacing:-.02em}
.role{font-size:20px;color:#0f6b5c;margin:0 0 20px}
.about{max-width:60ch;color:#465065;white-space:pre-line}
.links a{display:inline-block;margin:18px 10px 0 0;padding:8px 16px;border:1px solid #1c2330;border-radius:99px;color:#1c2330;text-decoration:none;font-size:14px}
.links a:hover{background:#1c2330;color:#fff}
section{padding:44px 0;border-bottom:1px solid #e5e2da}
h2{font-size:13px;text-transform:uppercase;letter-spacing:.12em;color:#677084;margin:0 0 20px}
.skills span{display:inline-block;background:#e2f1ed;color:#0f6b5c;padding:5px 12px;border-radius:99px;margin:0 6px 8px 0;font-size:14px}
.proj{margin-bottom:28px}.proj h3{margin:0 0 4px;font-size:20px}.proj p{margin:0 0 6px;color:#465065;white-space:pre-line}
.tech{font-size:13px;color:#677084}.proj a{color:#0f6b5c}
footer{padding:28px 0 48px;color:#677084;font-size:13px}
</style></head><body>
<header><div class="wrap"><h1>${esc(p.name || "Your Name")}</h1><p class="role">${esc(p.title)}</p>
<p class="about">${esc(p.about)}</p>
<div class="links">${links.map(l => `<a href="${esc(l[0])}">${esc(l[1])}</a>`).join("")}</div></div></header>
<main class="wrap">
${projects.length ? `<section><h2>Projects</h2>${projects.map(x => `<div class="proj"><h3>${esc(x.name)}</h3><p>${esc(x.desc)}</p>
${x.tech ? `<div class="tech">${esc(x.tech)}</div>` : ""}${x.link ? `<a href="${esc(safeUrl(x.link))}">View project →</a>` : ""}</div>`).join("")}</section>` : ""}
${skills.length ? `<section><h2>Skills</h2><div class="skills">${skills.map(s => `<span>${esc(s)}</span>`).join("")}</div></section>` : ""}
${p.edu ? `<section><h2>Education</h2><p>${esc(p.edu)}</p></section>` : ""}
</main><footer><div class="wrap">${esc(p.location)}</div></footer></body></html>`;
}
function buildCV() {
  const { p, skills, projects, links } = pfData();
  return `<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><title>${esc(p.name || "Resume")} — Resume</title>
<style>
@page{margin:16mm}body{font:11pt/1.45 Georgia,"Times New Roman",serif;color:#111;max-width:760px;margin:24px auto;padding:0 20px}
h1{font-size:24pt;margin:0}.sub{margin:2px 0 6px;font-size:12pt}.contact{font-size:10pt;color:#333}
h2{font-size:11pt;text-transform:uppercase;letter-spacing:.1em;border-bottom:1px solid #111;padding-bottom:2px;margin:18px 0 8px}
h3{font-size:11pt;margin:0}.it{margin-bottom:10px}.it p{margin:2px 0;white-space:pre-line}.tech{font-style:italic;font-size:10pt}
.note{font:13px sans-serif;background:#fff6d6;padding:10px;border-radius:6px;margin-bottom:20px}@media print{.note{display:none}}
</style></head><body>
<div class="note">Ctrl+P tugmasini bosing va "PDF sifatida saqlash" ni tanlang.</div>
<h1>${esc(p.name || "Your Name")}</h1><div class="sub">${esc(p.title)}</div>
<div class="contact">${[p.location, p.email, p.github, p.linkedin].filter(Boolean).map(esc).join(" · ")}</div>
${p.about ? `<h2>Summary</h2><p style="margin:0;white-space:pre-line">${esc(p.about)}</p>` : ""}
${p.edu ? `<h2>Education</h2><p style="margin:0">${esc(p.edu)}</p>` : ""}
${skills.length ? `<h2>Skills</h2><p style="margin:0">${skills.map(esc).join(", ")}</p>` : ""}
${projects.length ? `<h2>Projects</h2>${projects.map(x => `<div class="it"><h3>${esc(x.name)}${x.link ? ` — <span style="font-weight:normal">${esc(x.link)}</span>` : ""}</h3><p>${esc(x.desc)}</p>${x.tech ? `<div class="tech">${esc(x.tech)}</div>` : ""}</div>`).join("")}` : ""}
</body></html>`;
}
function updatePreview() { const f = $("#pfPreview"); if (f) f.srcdoc = buildSite(); }
function download(name, text, type) {
  const a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob([text], { type }));
  a.download = name; document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}

// ---------- Otamga yuborish: o'qiladigan hisobot ----------
function buildReport() {
  const today = new Date().toISOString().slice(0, 10);
  const row = (dt, dd) => `<tr><th>${esc(dt)}</th><td>${esc(dd || "—").replace(/\n/g, "<br>")}</td></tr>`;
  const sec = (title, rows) => rows ? `<h2>${esc(title)}</h2><table>${rows}</table>` : "";
  const me = sec("Men haqimda", ME_FIELDS.map(f => row(f.l, state.me[f.k])).join(""));
  const tr = TRACKS.find(t => t.id === state.track);
  const roadIds = trackIds(FOUNDATION).concat(tr ? trackIds(tr) : []);
  const rp = progress(roadIds), sp = progress(START_STEPS.map(s => "start_" + s.id));
  const prog = sec("Rivojlanish", row("Tanlangan yo'nalish", tr ? tr.name : "tanlanmagan") +
    row("Birinchi qadamlar", `${sp.done} / ${sp.total} (${sp.pct}%)`) +
    row("Yo'l xaritasi", `${rp.done} / ${rp.total} (${rp.pct}%)`));
  const apps = state.apps.length ? sec("Arizalar", "<tr><th>Nomi</th><th>Turi</th><th>Muddat</th><th>Holat</th></tr>" +
    state.apps.map(a => `<tr><td>${esc(a.name)}</td><td>${esc(a.type)}</td><td>${esc(fmtDate(a.deadline))}</td><td>${esc(a.status)}</td></tr>`).join("")) : "";
  const pj = state.pf.projects.filter(p => (p.name || "").trim());
  const pf = sec("Portfolio", row("Ism", state.pf.name) + row("Email", state.pf.email) +
    row("GitHub", state.pf.github) + row("LinkedIn", state.pf.linkedin) + row("Ko'nikmalar", state.pf.skills) +
    (pj.length ? row("Loyihalar", pj.map(p => `• ${p.name} — ${p.desc} (${p.tech}) ${p.link}`).join("\n")) : ""));
  const notes = AGENTS.filter(a => (state.agentNotes[a.id] || "").trim());
  const an = notes.length ? sec("Agentlar daftaridagi yozuvlar", notes.map(a => row(a.name, state.agentNotes[a.id])).join("")) : "";
  return `<!DOCTYPE html><html lang="uz"><head><meta charset="utf-8"><title>${esc(OWNER)} — ma'lumotlar (${today})</title>
<style>body{font:15px/1.6 "Segoe UI",system-ui,sans-serif;color:#1c2330;max-width:820px;margin:30px auto;padding:0 20px;background:#fafaf7}
h1{margin:0 0 4px}h2{margin:26px 0 8px;font-size:17px;border-bottom:2px solid #0f6b5c;padding-bottom:4px;color:#0f6b5c}
table{width:100%;border-collapse:collapse;margin-bottom:8px}th,td{text-align:left;vertical-align:top;padding:7px 8px;border-bottom:1px solid #e5e2da}
th{width:230px;color:#555;font-weight:600}.muted{color:#888;font-size:13px}</style></head>
<body><h1>${esc(OWNER)} — ma'lumotlari</h1><p class="muted">Inha universiteti · ${esc(P.major)} · fayl sanasi: ${today}</p>
${me}${prog}${apps}${pf}${an}
<p class="muted" style="margin-top:30px">Bu fayl "${esc(OWNER)}ning yo'li" platformasidan yuklab olingan. Platformaga qayta yuklash uchun yoniga berilgan .json faylidan foydalaning.</p></body></html>`;
}

// ---------- Marshrut ----------
function current() { const h = location.hash.slice(1); return pages[h] ? h : "home"; }
function render() {
  const pg = current();
  $("#main").innerHTML = pages[pg]();
  document.querySelectorAll("[data-nav]").forEach(a => a.classList.toggle("active", a.dataset.nav === pg));
  if (pg === "portfolio") updatePreview();
}
window.addEventListener("hashchange", () => { if (USER_ID) { render(); window.scrollTo(0, 0); } });

// ---------- Hodisalar ----------
document.addEventListener("change", e => {
  const t = e.target;
  if (t.dataset.check) {
    if (t.checked) state.checks[t.dataset.check] = true; else delete state.checks[t.dataset.check];
    S.set("checks", state.checks); render();
  } else if (t.dataset.status !== undefined) {
    state.apps[+t.dataset.status].status = t.value; S.set("apps", state.apps); render();
  } else if (t.dataset.act === "import" && t.files[0]) {
    const r = new FileReader();
    r.onload = () => {
      try {
        const d = JSON.parse(r.result);
        KEYS.forEach(k => { if (d[k] !== undefined) S.set(k, d[k]); });
        location.reload();
      } catch (err) { toast("Fayl o'qilmadi"); }
    };
    r.readAsText(t.files[0]);
  }
});

let pvTimer;
document.addEventListener("input", e => {
  const t = e.target;
  if (t.id === "courseQ") { state.courseQ = t.value; $("#courseList").innerHTML = courseList(); return; }
  if (t.dataset.me) {
    state.me[t.dataset.me] = t.value; S.set("me", state.me);
    const b = $("#meBar"); if (b) b.innerHTML = bar(meProgress());
    return;
  }
  if (t.dataset.ain) {
    (state.agentIn[state.agent] = state.agentIn[state.agent] || {})[t.dataset.ain] = t.value; S.set("agentIn", state.agentIn);
    $("#agentPrompt").value = buildPrompt(AGENTS.find(x => x.id === state.agent)); return;
  }
  if (t.dataset.anote) { state.agentNotes[t.dataset.anote] = t.value; S.set("agentNotes", state.agentNotes); return; }
  if (t.dataset.pf) state.pf[t.dataset.pf] = t.value;
  else if (t.dataset.pj !== undefined) state.pf.projects[+t.dataset.pj][t.dataset.f] = t.value;
  else return;
  S.set("pf", state.pf);
  clearTimeout(pvTimer); pvTimer = setTimeout(updatePreview, 300);
});

document.addEventListener("click", e => {
  const t = e.target.closest("button, [data-act]"); if (!t) return;
  const d = t.dataset;
  if (d.track) { state.track = d.track; S.set("track", state.track); render(); }
  else if (d.ccat) { state.courseCat = d.ccat; render(); }
  else if (d.greg) { state.grantRegion = d.greg; render(); }
  else if (d.agent) {
    state.agent = d.agent;
    if (d.goto) location.hash = "agents"; else render();
    setTimeout(() => { const el = $("#agentTop"); if (el) el.scrollIntoView({ behavior: "smooth", block: "start" }); }, 50);
  }
  else if (d.copy) copyText($("#" + d.copy));
  else if (d.act === "go") { copyText($("#agentPrompt")); window.open(d.url, "_blank", "noopener"); }
  else if (d.gadd !== undefined) {
    const g = GRANTS[+d.gadd];
    if (state.apps.some(a => a.name === g.n)) return toast("Bu grant trekerda bor");
    state.apps.push({ name: g.n, type: "Grant", deadline: "", url: g.u, note: g.when, status: "Rejada" });
    S.set("apps", state.apps); toast("Trekerga qo'shildi — muddatni kiritishni unutmang");
  }
  else if (d.appdel !== undefined) {
    if (confirm("Bu ariza o'chirilsinmi?")) { state.apps.splice(+d.appdel, 1); S.set("apps", state.apps); render(); }
  }
  else if (d.pjdel !== undefined) {
    state.pf.projects.splice(+d.pjdel, 1);
    if (!state.pf.projects.length) state.pf.projects.push({ name: "", desc: "", tech: "", link: "" });
    S.set("pf", state.pf); render();
  }
  else if (d.act === "pjadd") { state.pf.projects.push({ name: "", desc: "", tech: "", link: "" }); S.set("pf", state.pf); render(); }
  else if (d.act === "dlsite") { download("index.html", buildSite(), "text/html"); toast("index.html yuklab olindi"); }
  else if (d.act === "cv") {
    const w = window.open("", "_blank");
    if (w) { w.document.write(buildCV()); w.document.close(); } else download("resume.html", buildCV(), "text/html");
  }
  else if (d.act === "li" || d.act === "hh") {
    const q = $("#jq").value.trim(), loc = $("#jloc").value, lvl = $("#jlvl").value;
    let url;
    if (d.act === "li") {
      const ps = new URLSearchParams({ keywords: q });
      if (loc === "remote") ps.set("f_WT", "2"); else ps.set("location", loc);
      if (lvl) ps.set("f_E", lvl);
      url = "https://www.linkedin.com/jobs/search/?" + ps;
    } else url = "https://hh.uz/search/vacancy?" + new URLSearchParams({ text: q });
    window.open(url, "_blank", "noopener");
  }
  else if (d.act === "export") {
    const out = {}; KEYS.forEach(k => out[k] = S.get(k, null));
    download(USER_ID + "-zaxira.json", JSON.stringify(out, null, 2), "application/json");
  }
  else if (d.act === "sendDad") {
    const today = new Date().toISOString().slice(0, 10);
    const out = {}; KEYS.forEach(k => out[k] = S.get(k, null));
    download(`${USER_ID}-malumot-${today}.html`, buildReport(), "text/html");
    setTimeout(() => download(`${USER_ID}-malumot-${today}.json`, JSON.stringify(out, null, 2), "application/json"), 400);
    toast("Ikki fayl yuklandi — endi otangizga yuboring");
  }
  else if (d.act === "tg") window.open("https://web.telegram.org/", "_blank", "noopener");
});

document.addEventListener("submit", e => {
  if (e.target.id !== "appForm") return;
  e.preventDefault();
  const f = new FormData(e.target);
  state.apps.push({ name: f.get("name").trim(), type: f.get("type"), deadline: f.get("deadline"), url: f.get("url").trim(), note: f.get("note").trim(), status: "Rejada" });
  S.set("apps", state.apps); render(); toast("Ariza qo'shildi");
});

// ---------- Profil tanlash ----------
function who() {
  $("#who").innerHTML = Object.entries(PROFILES).map(([id, p]) => `<a href="?u=${id}" class="${id === USER_ID ? "on" : ""}">${esc(p.name)}</a>`).join("");
}
if (USER_ID) {
  document.title = OWNER + "ning yo'li";
  $("#brandName").textContent = OWNER + "ning yo'li";
  $("#brandLogo").textContent = OWNER[0];
  who(); render();
} else {
  document.body.classList.add("choose");
  $("#main").innerHTML = `<h1>Kim kirmoqda?</h1><p class="lead">Har biringizning rejangiz, javoblaringiz va arizalaringiz alohida saqlanadi. O'z ismingizni tanlang.</p>
    <div class="grid g3">${Object.entries(PROFILES).map(([id, p]) => `<a class="card track" href="?u=${id}" style="text-decoration:none"><div class="logo" style="margin-bottom:10px">${esc(p.name[0])}</div><h3>${esc(p.name)}</h3><p class="small muted" style="margin:0">${esc(p.major)}</p></a>`).join("")}</div>`;
}
