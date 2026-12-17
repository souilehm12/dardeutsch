(() => {
"use strict";
/* ---------- أدوات ---------- */
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const main = $("#main");
const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const fmt = s => s.replace(/\{([^}]+)\}/g, '<bdi class="de" lang="de">$1</bdi>');
const dirOf = s => /[؀-ۿ]/.test(s) ? "rtl" : "ltr";
const shuffle = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
const today = (off = 0) => { const d = new Date(); d.setDate(d.getDate() + off); return [d.getFullYear(), String(d.getMonth() + 1).padStart(2, "0"), String(d.getDate()).padStart(2, "0")].join("-"); };
const toast = m => { const t = $("#toast"); t.textContent = m; t.classList.add("on"); clearTimeout(toast.t); toast.t = setTimeout(() => t.classList.remove("on"), 2600); };
const mmss = s => String(Math.floor(s / 60)).padStart(2, "0") + ":" + String(s % 60).padStart(2, "0");
const gender = w => { const m = /^(der|die|das) /.exec(w); return m ? `<span class="g-${m[1]}">${esc(w)}</span>` : esc(w); };
const SPK = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9zM16 8a5 5 0 010 8M18.500 5a9 9 0 010 14" stroke="currentColor" stroke-width="1.800" fill="none"/><path d="M4 9v6h4l5 4V5L8 9z"/></svg>';
const say = t => `<button class="say" data-say="${esc(t)}" aria-label="استمع إلى النطق">${SPK}</button>`;

/* نجمة الزليج الثمانية */
const star = (x, y, R) => Array.from({ length: 16 }, (_, i) => { const r = i % 2 ? R * .765 : R, a = i * Math.PI / 8; return (x + r * Math.cos(a)).toFixed(1) + "," + (y + r * Math.sin(a)).toFixed(1); }).join(" ");
$("#logo").innerHTML = `<polygon points="${star(0, 0, 49)}" fill="#2637c9"/><polygon points="${star(0, 0, 24)}" fill="#f3b02c"/>`;

/* ---------- البيانات والحفظ ---------- */
const LV = { A1: ["البداية", "#2637c9"], A2: ["الأساس", "#0f8a69"], B1: ["مستوى الامتحان", "#c73a56"] };
const WORDS = [];
LESSONS.forEach(l => { l.words = l.w.split("\n").map((s, i) => { const [de, ar, fr, ex] = s.split("|").map(x => x.trim()); const w = { id: l.id + "." + i, de, ar, fr, ex, lv: l.level }; WORDS.push(w); return w; }); });
const WBY = Object.fromEntries(WORDS.map(w => [w.id, w]));
const KEY = "dardeutsch.v1";
const blank = () => ({ start: "", date: "", rate: .9, theme: "", done: {}, srs: {}, days: {}, exam: {}, draft: {} });
let S = blank();
try { S = Object.assign(S, JSON.parse(localStorage.getItem(KEY) || "{}")); } catch (e) {}
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { toast("تعذر حفظ التقدم في هذا المتصفح"); } badge(); };
const active = () => { const d = today(); S.days[d] = (S.days[d] || 0) + 1; };
const streak = () => { let n = 0, i = S.days[today()] ? 0 : -1; while (S.days[today(i)]) { n++; i--; } return n; };
const due = () => Object.keys(S.srs).filter(k => WBY[k] && S.srs[k].due <= today());
const badge = () => { const n = due().length, b = $("#due"); b.hidden = !n; b.textContent = n; };
const nextLesson = () => { const from = Math.max(0, LESSONS.findIndex(l => l.level === (S.start || "A1"))); return LESSONS.slice(from).find(l => !S.done[l.id]) || LESSONS.find(l => !S.done[l.id]); };
const theme = () => { const t = S.theme || (matchMedia("(prefers-color-scheme:dark)").matches ? "dark" : "light"); document.documentElement.dataset.theme = t; };
theme(); matchMedia("(prefers-color-scheme:dark)").addEventListener("change", theme);

/* ---------- الصوت (مجاني: أصوات الجهاز) ---------- */
const synth = window.speechSynthesis;
let VOICES = [], run = 0;
const loadVoices = () => { VOICES = synth ? synth.getVoices().filter(v => /^de/i.test(v.lang)) : []; };
loadVoices(); if (synth) synth.addEventListener?.("voiceschanged", loadVoices);
const isMale = v => /stefan|markus|conrad|martin|yannick|killian|florian|(^|[^e])male/i.test(v.name) && !/female/i.test(v.name);
function voiceFor(i) {
  const m = VOICES.filter(isMale), f = VOICES.filter(v => !isMale(v)), want = i % 2 ? m : f, pool = want.length ? want : VOICES;
  return { v: pool[(i >> 1) % (pool.length || 1)], pitch: want.length > (i >> 1) ? 1 : [1.1, .8, 1.3, .65][i % 4] };
}
const stop = () => { run++; synth && synth.cancel(); };
async function speak(list, rate = S.rate) {
  if (!synth) { toast("متصفحك لا يدعم النطق الصوتي"); return false; }
  if (!VOICES.length) { loadVoices(); if (!VOICES.length) toast("لا يوجد صوت ألماني في جهازك. انظر «حسابي» لإضافته."); }
  stop(); const me = run;
  for (const [i, text] of list) for (const part of text.match(/[^.!?]+[.!?]*\s*/g) || [text]) {
    if (me !== run) return false;
    await new Promise(ok => { const u = new SpeechSynthesisUtterance(part), c = voiceFor(i); u.lang = "de-DE"; if (c.v) u.voice = c.v; u.pitch = c.pitch; u.rate = rate; u.onend = u.onerror = ok; speak.u = u; synth.speak(u); setTimeout(ok, 4000 + part.length * 160); });
  }
  return me === run;
}
document.addEventListener("click", e => { const b = e.target.closest("[data-say]"); if (b) { e.stopPropagation(); speak([[0, b.dataset.say]]); } });

/* ---------- لوحة الزليج: كل نجمة درس ---------- */
function mosaic() {
  const nx = nextLesson(), R = 40;
  return `<svg class="mosaic" viewBox="0 0 480 320" role="img" aria-label="لوحة الدروس: أنهيت ${Object.keys(S.done).length} من ${LESSONS.length}">` + LESSONS.map((l, i) => {
    const x = 480 - (i % 6) * 80 - 40, y = (i / 6 | 0) * 80 + 40, d = S.done[l.id];
    return `<a href="#/lesson/${l.id}" class="${d ? "done " + l.level : nx === l ? "next" : ""}" aria-label="${esc(l.ar)}"><title>${esc(l.ar)}</title><polygon points="${star(x, y, R)}"/><text x="${x}" y="${y + 6}">${i + 1}</text></a>`;
  }).join("") + "</svg>";
}

/* ---------- الصفحات ---------- */
const pages = {};
pages.home = () => {
  const fresh = !Object.keys(S.days).length && !S.start;
  if (fresh) {
    main.innerHTML = `<section class="hero"><div><h1>الألمانية حتى امتحان B1، بشرح كيفهمو المغربي</h1>
      <p class="lead">دروس قصيرة تربط القاعدة بالدارجة والفرنسية، ومراجعة تذكرك بالكلمة قبل أن تنساها، ثم امتحان تجريبي كامل على شكل telc.</p>
      <div class="row"><a class="btn" href="#/lesson/a1-1" data-start="A1">ابدأ من الصفر</a><a class="btn ghost" href="#/learn">عندي أساس، أختار مستواي</a></div>
      <p class="muted small" style="margin-top:14px">مجاني بالكامل، بلا تسجيل وبلا إشهار. تقدمك يبقى في جهازك.</p></div>${mosaic()}</section>
      <section class="facts"><div><h2>${LESSONS.length} درسا</h2><p>من A1 إلى B1. كل درس فيه 10 كلمات وقاعدة وتمارين، وكلما أنهيته تتلون نجمته في اللوحة.</p></div>
      <div><h2>${WORDS.length} كلمة بالصوت</h2><p>بالألمانية والعربية والفرنسية، مع لون لكل أداة: <b class="g-der de">der</b> و <b class="g-die de">die</b> و <b class="g-das de">das</b>.</p></div>
      <div><h2>امتحان من 300 نقطة</h2><p>قراءة وقواعد واستماع وكتابة وشفوي، بالمؤقت والتصحيح وشرح كل جواب.</p></div></section>`;
    $("[data-start]").onclick = () => { S.start = "A1"; save(); };
    return;
  }
  const nx = nextLesson(), n = due().length, left = S.date ? Math.ceil((new Date(S.date + "T00:00") - new Date(today() + "T00:00")) / 864e5) : null;
  main.innerHTML = `<section class="hero" style="align-items:start"><div class="stack"><h1>برنامج اليوم</h1>
    <ul class="plan">
    ${nx ? `<li><a class="main" href="#/lesson/${nx.id}"><div><b>${esc(nx.ar)}</b><p class="small muted">درس ${nx.level}: ${fmt(nx.gt)}</p></div><i>←</i></a></li>` : `<li><a class="main" href="#/exam"><div><b>أنهيت كل الدروس</b><p class="small muted">حان وقت الامتحان التجريبي</p></div><i>←</i></a></li>`}
    <li><a href="#/review"><div><b>${n ? `راجع ${n} كلمة` : "لا توجد كلمات للمراجعة الآن"}</b><p class="small muted">${n ? "دقائق قليلة كافية" : "ستظهر هنا في وقتها المناسب"}</p></div><i>←</i></a></li>
    <li><a href="#/exam"><div><b>تدرب على جزء من الامتحان</b><p class="small muted">أنجزت ${Object.keys(S.exam).length} من 5 أجزاء</p></div><i>←</i></a></li></ul>
    <div class="stats"><div><b>${streak()}</b><span>أيام متتالية</span></div><div><b>${Object.keys(S.srs).length}</b><span>كلمة تتعلمها</span></div>
    <div>${left === null ? `<b>؟</b><span><a href="#/me">حدد تاريخ امتحانك</a></span>` : `<b>${Math.max(0, left)}</b><span>يوما حتى الامتحان</span>`}</div></div></div>
    <div class="stack"><h2>لوحتك: ${Object.keys(S.done).length} من ${LESSONS.length} نجمة</h2>${mosaic()}</div></section>`;
};

pages.learn = () => {
  main.innerHTML = `<h1>الدروس</h1><p class="muted">كل الدروس مفتوحة. إذا كان عندك أساس ابدأ من مستواك مباشرة.</p>` + Object.entries(LV).map(([k, [name, c]]) => {
    const ls = LESSONS.filter(l => l.level === k);
    return `<div class="lv"><b style="color:${c === "#2637c9" ? "var(--blue-ink)" : k === "A2" ? "var(--das)" : "var(--die)"}">${k}</b><h2>${name}</h2><span class="muted small">${ls.filter(l => S.done[l.id]).length} من ${ls.length}</span></div><div class="lessons">` +
      ls.map((l, i) => `<a class="lesson ${S.done[l.id] ? "done" : ""}" style="--c:${c}" href="#/lesson/${l.id}"><svg viewBox="-50 -50 100 100" aria-hidden="true"><polygon points="${star(0, 0, 49)}"/><text y="11">${i + 1}</text></svg><div><h3>${esc(l.ar)}</h3><p><bdi class="de">${esc(l.de)}</bdi></p><p>${fmt(l.gt)}${S.done[l.id] ? ` (${S.done[l.id]}%)` : ""}</p></div></a>`).join("") + "</div>";
  }).join("");
};

const wordRow = w => `<div class="word">${say(w.de)}<div class="w"><b lang="de">${gender(w.de)}</b><div class="ex" lang="de">${esc(w.ex)}</div></div><div class="m">${esc(w.ar)}<span lang="fr">${esc(w.fr)}</span></div></div>`;
function dirs(root) { $$(".gram td,.gram th", root).forEach(t => t.dir = dirOf(t.textContent)); $$(".gram table", root).forEach(t => { const d = document.createElement("div"); d.className = "tw"; t.replaceWith(d); d.append(t); }); }

pages.lesson = id => {
  const l = LESSONS.find(x => x.id === id); if (!l) return go("#/learn");
  let step = 0;
  const head = () => `<div class="steps" aria-label="الخطوة ${step + 1} من 3">${[0, 1, 2].map(i => `<i class="${i <= step ? "on" : ""}"></i>`).join("")}</div>`;
  const draw = () => {
    stop(); scrollTo(0, 0);
    if (step === 0) main.innerHTML = `<div class="narrow stack">${head()}<div><h1>${esc(l.ar)}</h1><p class="muted"><bdi class="de">${esc(l.de)}</bdi>، ${l.level}</p></div><p>استمع لكل كلمة وكررها بصوت مرتفع. احفظ الأداة مع الكلمة.</p><div class="words">${l.words.map(wordRow).join("")}</div><button class="btn wide" data-n>إلى القاعدة</button></div>`;
    else if (step === 1) { main.innerHTML = `<div class="narrow stack">${head()}<h1>${fmt(l.gt)}</h1><div class="card gram">${fmt(l.g)}</div><div class="row"><button class="btn" style="flex:1" data-n>إلى التمارين</button><button class="btn ghost" data-b>رجوع للكلمات</button></div></div>`; dirs(main); }
    else return quiz(build(l), pct => finish(l, pct), head());
    $("[data-n]").onclick = () => { step++; draw(); }; const b = $("[data-b]"); if (b) b.onclick = () => { step--; draw(); };
  };
  draw();
};
function finish(l, pct) {
  const first = !S.done[l.id]; S.done[l.id] = Math.max(S.done[l.id] || 0, pct); if (!S.start) S.start = l.level;
  l.words.forEach(w => { if (!S.srs[w.id]) S.srs[w.id] = { b: 0, due: today(1) }; }); active(); save();
  const nx = nextLesson();
  main.innerHTML = `<div class="narrow stack" style="text-align:center;padding-top:20px"><svg viewBox="-50 -50 100 100" style="width:130px;margin:auto" aria-hidden="true"><polygon points="${star(0, 0, 49)}" fill="${LV[l.level][1]}"/><polygon points="${star(0, 0, 22)}" fill="#f3b02c"/></svg>
    <h1>${first ? "نجمة جديدة في لوحتك" : "راجعت الدرس"}</h1><p>أجبت من أول محاولة عن <b>${pct}%</b> من الأسئلة.${pct < 60 ? " أعد القاعدة مرة أخرى غدا، التكرار هو اللي كيثبت." : ""}</p><p class="muted">كلمات هذا الدرس ستعود إليك في المراجعة ابتداء من الغد.</p>
    <div class="row" style="justify-content:center">${nx ? `<a class="btn" href="#/lesson/${nx.id}">الدرس التالي: ${esc(nx.ar)}</a>` : `<a class="btn" href="#/exam">إلى الامتحان</a>`}<a class="btn ghost" href="#/">الرئيسية</a></div></div>`;
}

/* ---------- التمارين ---------- */
function build(l) {
  const ws = shuffle(l.words), nouns = ws.filter(w => /^(der|die|das) /.test(w.de)), pool = WORDS.filter(w => w.lv === l.level);
  const mc = ws.slice(0, 3).map(w => ({ k: "c", ask: w.de, hint: "ما معنى هذه الكلمة؟", say: w.de, ok: w.ar, o: [w.ar, ...shuffle(pool.filter(x => x.ar !== w.ar)).slice(0, 3).map(x => x.ar)] }));
  const art = nouns.slice(0, 2).map(w => ({ k: "c", fixed: 1, ask: "___ " + w.de.slice(4), hint: `ما الأداة الصحيحة؟ (${w.ar})`, ok: w.de.slice(0, 3), o: ["der", "die", "das"], e: w.de }));
  const wr = ws.slice(3, 5).map(w => ({ k: "w", ask: w.ar, hint: /^(der|die|das) /.test(w.de) ? "اكتبها بالألمانية مع الأداة" : "اكتبها بالألمانية", ok: w.de, sub: w.fr }));
  const gr = l.x.map(x => x[0] === "c" ? { k: "c", ask: x[1], hint: "اختر الصحيح", ok: x[2][0], o: x[2], e: x[3] } : { k: "o", ask: x[2], hint: "رتب الجملة", ok: x[1], alt: x[3] || [] });
  return [...mc, ...art, ...gr.slice(0, 3), ...wr, ...gr.slice(3)];
}
const norm = s => s.trim().toLowerCase().replace(/ä/g, "ae").replace(/ö/g, "oe").replace(/ü/g, "ue").replace(/ß/g, "ss").replace(/[.,!?]/g, "").replace(/\s+/g, " ");
function quiz(qs, done, head = "") {
  const total = qs.length; let i = 0, right = 0, queue = [...qs];
  const next = () => {
    if (i >= queue.length) return done(Math.round(right / total * 100));
    const q = queue[i]; let picked = [], chosen = null, locked = false; scrollTo(0, 0);
    main.innerHTML = `<div class="narrow stack">${head}<div class="row"><div class="bar"><i style="width:${i / queue.length * 100}%"></i></div><span class="small muted">${i + 1} / ${queue.length}</span></div>
      <p class="muted">${esc(q.hint)}</p><div class="row" style="flex-wrap:nowrap">${q.say ? say(q.say) : ""}<p class="ask" dir="${dirOf(q.ask)}" style="flex:1;text-align:right">${q.k === "c" && q.say ? gender(q.ask) : esc(q.ask).replace("___", '<span class="gap">&nbsp;</span>')}</p></div>${q.sub ? `<p class="muted ltr" lang="fr" style="text-align:right">${esc(q.sub)}</p>` : ""}
      <div id="area" class="stack"></div><div id="fb" aria-live="polite"></div><button class="btn wide" id="ck" disabled>تحقق</button></div>`;
    const area = $("#area"), ck = $("#ck");
    if (q.k === "c") {
      area.innerHTML = `<div class="opts">${(q.fixed ? q.o : shuffle(q.o)).map(o => `<button class="opt" dir="${dirOf(o)}">${esc(o)}</button>`).join("")}</div>`;
      $$(".opt").forEach(b => b.onclick = () => { if (locked) return; chosen = b.textContent; $$(".opt").forEach(x => x.classList.toggle("sel", x === b)); ck.disabled = false; });
    } else if (q.k === "w") {
      area.innerHTML = `<input type="text" id="in" dir="ltr" lang="de" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="جوابك بالألمانية"><div class="tiles">${["ä", "ö", "ü", "ß"].map(c => `<button class="tile" data-c="${c}">${c}</button>`).join("")}</div>`;
      const inp = $("#in"); inp.oninput = () => { chosen = inp.value; ck.disabled = !chosen.trim(); }; inp.onkeydown = e => { if (e.key === "Enter" && !ck.disabled) { e.preventDefault(); e.stopPropagation(); ck.click(); } };
      $$("[data-c]").forEach(b => b.onclick = () => { inp.setRangeText(b.dataset.c, inp.selectionStart, inp.selectionEnd, "end"); inp.oninput(); inp.focus(); });
      inp.focus({ preventScroll: true });
    } else {
      const toks = q.ok.split(" "), order = shuffle(toks.map((_, n) => n));
      const draw = () => {
        area.innerHTML = `<div class="tiles out">${picked.map(n => `<button class="tile" data-x="${n}">${esc(toks[n])}</button>`).join("")}</div><div class="tiles">${order.filter(n => !picked.includes(n)).map(n => `<button class="tile" data-a="${n}">${esc(toks[n])}</button>`).join("")}</div>`;
        $$("[data-a]").forEach(b => b.onclick = () => { if (!locked) { picked.push(+b.dataset.a); draw(); } });
        $$("[data-x]").forEach(b => b.onclick = () => { if (!locked) { picked = picked.filter(n => n !== +b.dataset.x); draw(); } });
        chosen = picked.map(n => toks[n]).join(" "); ck.disabled = picked.length !== toks.length;
      }; draw();
    }
    ck.onclick = () => {
      if (locked) { i++; stop(); return next(); }
      locked = true; const ok = q.k === "w" ? norm(chosen) === norm(q.ok) : [q.ok, ...(q.alt || [])].includes(chosen);
      if (ok && !q.again) right++; if (!ok && !q.again) queue.push({ ...q, again: 1 });
      if (q.k === "c") $$(".opt").forEach(b => { b.disabled = true; b.classList.remove("sel"); if (b.textContent === q.ok) b.classList.add("ok"); else if (b.textContent === chosen) b.classList.add("no"); });
      if (q.k === "w") $("#in").disabled = true;
      const full = q.k === "c" ? (q.ask.includes("___") && dirOf(q.ask) === "ltr" ? q.ask.replace("___", q.ok) : "") : q.ok;
      $("#fb").innerHTML = `<div class="fb ${ok ? "ok" : "no"}"><b>${ok ? "صحيح" : "ليس بعد. ستعود هذه في آخر التمرين"}</b>${full ? `<div class="row" style="flex-wrap:nowrap">${say(full)}<b class="ltr" lang="de" style="flex:1;text-align:right">${esc(full)}</b></div>` : !ok ? `<b>${esc(q.ok)}</b>` : ""}${q.e && q.e !== full ? `<p dir="${dirOf(q.e)}">${esc(q.e)}</p>` : ""}</div>`;
      ck.textContent = i + 1 >= queue.length ? "إنهاء" : "التالي"; ck.focus({ preventScroll: true }); ck.scrollIntoView({ block: "nearest" });
    };
  };
  next();
}

/* ---------- المراجعة المتباعدة ---------- */
const GAP = [1, 3, 7, 16, 35, 90];
pages.review = () => {
  const list = shuffle(due()), n = Object.keys(S.srs).length;
  main.innerHTML = `<div class="stack narrow"><h1>المراجعة</h1>${list.length ? `<div class="card row sb"><div><h2>${list.length} كلمة تنتظرك</h2><p class="muted">تذكر المعنى أولا، ثم اقلب البطاقة.</p></div><button class="btn" id="go">ابدأ المراجعة</button></div>`
    : `<div class="note">${n ? "راجعت كل شيء اليوم. الكلمات القادمة ستظهر في موعدها." : "عندما تنهي أول درس، ستدخل كلماته إلى هنا وتعود إليك في الوقت المناسب: بعد يوم، ثم 3 أيام، ثم أسبوع وهكذا."}</div>`}
    <div class="stack" style="margin-top:14px"><h2>القاموس</h2><input type="search" id="s" placeholder="ابحث بالألمانية أو العربية أو الفرنسية" aria-label="بحث في الكلمات"><div class="words" id="wl"></div></div></div>`;
  const show = () => { const q = norm($("#s").value), r = WORDS.filter(w => !q || [w.de, w.ar, w.fr].some(x => norm(x).includes(q))); $("#wl").innerHTML = r.slice(0, 30).map(wordRow).join("") + (r.length > 30 ? `<p class="muted small">تظهر 30 من ${r.length}. استعمل البحث لتضييق القائمة.</p>` : r.length ? "" : `<p class="muted">لا توجد كلمة بهذا البحث.</p>`); };
  $("#s").oninput = show; show(); const g = $("#go"); if (g) g.onclick = () => cards(list.slice(0, 40));
};
function cards(list) {
  let i = 0;
  const next = () => {
    if (i >= list.length) { const left = due().length; main.innerHTML = `<div class="narrow stack" style="text-align:center;padding-top:30px"><h1>انتهت المراجعة</h1><p>راجعت ${new Set(list).size} كلمة.</p><div class="row" style="justify-content:center"><a class="btn" href="#/">الرئيسية</a>${left ? `<button class="btn ghost" onclick="dispatchEvent(new Event('hashchange'))">بقيت ${left} كلمة</button>` : ""}</div></div>`; return; }
    const id = list[i], w = WBY[id], c = S.srs[id];
    main.innerHTML = `<div class="narrow stack"><div class="row"><div class="bar"><i style="width:${i / list.length * 100}%"></i></div><span class="small muted">${i + 1} / ${list.length}</span></div>
      <div class="card flash"><div class="big" lang="de">${gender(w.de)}</div>${say(w.de)}<div id="back" hidden><h2>${esc(w.ar)}</h2><p class="muted" lang="fr" dir="ltr">${esc(w.fr)}</p><p class="de" lang="de" style="margin-top:8px">${esc(w.ex)}</p></div></div>
      <button class="btn wide" id="flip">أظهر المعنى</button>
      <div class="grades" id="gr" hidden><button class="btn ghost" data-g="0">نسيتها<small>تعود الآن</small></button><button class="btn ghost" data-g="1">صعيبة<small>غدا</small></button><button class="btn" data-g="2">عرفتها<small>بعد ${GAP[Math.min(c.b + 1, 5)]} يوما</small></button></div></div>`;
    $("#flip").onclick = () => { $("#back").hidden = false; $("#flip").hidden = true; $("#gr").hidden = false; $("[data-g='2']").focus({ preventScroll: true }); };
    $$("[data-g]").forEach(b => b.onclick = () => {
      const g = +b.dataset.g; if (g === 0) { c.b = 0; c.due = today(); list.push(id); } else if (g === 1) { c.due = today(1); } else { c.b = Math.min(c.b + 1, 5); c.due = today(GAP[c.b]); }
      if (i === 0) active(); save(); i++; next();
    });
  }; next();
}

/* ---------- الامتحان ---------- */
const SEC = { lesen: ["Leseverstehen", "القراءة", 75], sprach: ["Sprachbausteine", "القواعد والمفردات", 30], hoeren: ["Hörverstehen", "الاستماع", 75], schreiben: ["Schriftlicher Ausdruck", "الكتابة", 45], sprechen: ["Mündliche Prüfung", "الشفوي", 75] };
const num = n => Number.isInteger(n) ? n : n.toFixed(1);
pages.exam = sec => {
  if (sec && SEC[sec]) return sec === "schreiben" ? writing() : sec === "sprechen" ? speaking() : paper(sec);
  const wr = ["lesen", "sprach", "hoeren", "schreiben"], has = wr.every(k => S.exam[k] != null), sum = wr.reduce((a, k) => a + (S.exam[k] || 0), 0), or = S.exam.sprechen;
  main.innerHTML = `<div class="stack"><div><h1>امتحان تجريبي B1</h1><p class="muted">على شكل <bdi>telc Deutsch B1</bdi>. أنجز كل جزء وحده بالمؤقت، أو الأجزاء كلها بالترتيب في جلسة واحدة.</p></div>
    <div class="ex-list">${Object.entries(SEC).map(([k, [de, ar, max]]) => `<div class="sec"><div><h3>${ar}</h3><p class="small muted"><bdi class="de">${de}</bdi>، ${EXAM[k].min} دقيقة</p></div><span class="sc">${S.exam[k] != null ? num(S.exam[k]) : "–"} / ${max}</span><a class="btn ${S.exam[k] != null ? "ghost" : ""}" href="#/exam/${k}">${S.draft[k] ? "أكمل" : S.exam[k] != null ? "أعد المحاولة" : "ابدأ"}</a></div>`).join("")}</div>
    <div class="card stack"><h2>هل أنا جاهز؟</h2><div class="stats"><div><b dir="ltr">${num(sum)} / 225</b><span>الكتابي، والمطلوب 135</span></div><div><b dir="ltr">${or != null ? num(or) : 0} / 75</b><span>الشفوي، والمطلوب 45</span></div></div>
    <p>${has && or != null ? (sum >= 135 && or >= 45 ? "<b>نتيجتك فوق شرط النجاح في الجزأين.</b> أعد الأجزاء الأضعف لتأخذ هامش أمان." : "<b>لم تصل بعد إلى الشرط في الجزأين.</b> ابدأ بالجزء الذي فقدت فيه أكبر عدد من النقاط.") : "أنجز الأجزاء الخمسة لترى هل تتجاوز 60% في الكتابي وفي الشفوي معا."}</p>
    <p class="small muted">الكتابة والشفوي تقدير ذاتي. شروط النجاح قد تتغير، فتأكد منها في <a href="https://www.telc.net" target="_blank" rel="noopener">telc.net</a> أو من مركز الامتحان، وهناك تجد أيضا نماذج رسمية مجانية.</p></div>
    <div class="card"><h2>كيف تربح النقاط</h2>${TIPS.map(([a, b]) => `<details><summary>${fmt(a)}</summary><p>${b}</p></details>`).join("")}</div></div>`;
};
let tick = null;
const clock = (end, up) => { clearInterval(tick); const f = () => { const s = Math.max(0, Math.round((end - Date.now()) / 1000)), t = $(".timer"); if (!t) return clearInterval(tick); t.textContent = mmss(s); t.classList.toggle("low", s < 300); if (!s) { clearInterval(tick); up(); } }; tick = setInterval(f, 1000); f(); };
const intro = (k, lines, start) => { main.innerHTML = `<div class="narrow stack"><a href="#/exam">رجوع</a><div><h1>${SEC[k][1]}</h1><p class="muted"><bdi class="de">${SEC[k][0]}</bdi></p></div><div class="card stack">${lines.map(x => `<p>${x}</p>`).join("")}</div><button class="btn wide" id="st">ابدأ، ${EXAM[k].min} دقيقة</button></div>`; $("#st").onclick = start; };

function paper(k) {
  const E = EXAM[k];
  if (!S.draft[k]) return intro(k, [k === "lesen" ? "ثلاثة أجزاء: 20 سؤالا و75 نقطة." : k === "sprach" ? "جزآن: 20 فراغا و30 نقطة." : "ثلاثة أجزاء: 20 سؤالا و75 نقطة. استعمل السماعات واختر مكانا هادئا.",
    k === "hoeren" ? "اقرأ الجمل قبل تشغيل الصوت. الصوت من جهازك، ولهجته أبسط من التسجيلات الحقيقية، فزد عليه الاستماع لتسجيلات telc الرسمية." : "في الامتحان الحقيقي القراءة والقواعد لهما وقت مشترك: 90 دقيقة. هنا قسمناه إلى 65 و25.", "إذا خرجت من الصفحة يبقى المؤقت شغالا وتبقى أجوبتك محفوظة."],
    () => { S.draft[k] = { ans: E.parts.map(p => p.q.map(() => null)), plays: {}, end: Date.now() + E.min * 6e4 }; save(); paper(k); });
  const D = S.draft[k]; let shown = false;
  const ctl = (p, pi, q, qi) => {
    const a = D.ans[pi][qi], st = n => shown ? (n === q.a ? "ok" : n === a ? "no" : "") : n === a ? "sel" : "", dis = shown ? "disabled" : "", at = n => `data-q="${pi}.${qi}.${n}" class="${p.type === "mc" ? "opt " : ""}${st(n)}" aria-pressed="${a === n}" ${dis}`;
    if (p.type === "mc") return `<div class="opts">${q.o.map((o, n) => `<button dir="ltr" lang="de" ${at(n)}>${"abc"[n]}) ${esc(o)}</button>`).join("")}</div>`;
    if (p.type === "tf") return `<div class="bub">${["richtig", "falsch"].map((o, n) => `<button lang="de" ${at(n)}>${o}</button>`).join("")}</div>`;
    return `<div class="bub">${[...p.letters].map((o, n) => `<button ${at(n)}>${o}</button>`).join("")}</div>`;
  };
  const why = (q, pi, qi) => shown ? `<p class="why" dir="${dirOf(q.e)}">${D.ans[pi][qi] === null ? "بلا جواب. " : ""}${esc(q.e)}</p>` : "";
  const player = (id, max) => `<div class="row"><button class="btn ghost" data-play="${id}" ${!shown && (D.plays[id] || 0) >= max ? "disabled" : ""}>${SPK.replace("<svg", '<svg width="20" height="20" fill="currentColor"')} <span>استمع</span></button><span class="small muted" data-left="${id}">${shown ? "" : `بقي ${max - (D.plays[id] || 0)}`}</span></div>`;
  const part = (p, pi) => {
    let h = `<section class="stack" style="margin-top:26px"><div><h2><bdi class="de">${p.t}</bdi></h2><p class="muted">${p.ar}</p></div>`, n0 = E.parts.slice(0, pi).reduce((s, x) => s + x.q.length, 0) + 1;
    if (p.type === "match") h += `<ul class="paper keys ${p.ads ? "ads" : ""}" style="list-style:none" lang="de">${p.opts.map((o, i) => `<li><b class="k">${p.letters[i]}</b><span>${o}</span></li>`).join("")}</ul>`;
    if (p.type === "mc") h += `<div class="paper" lang="de">${p.text}</div>`;
    if (p.type.startsWith("gap")) {
      const body = esc(p.text).replace(/\[(\d+)\]/g, (_, n) => { const qi = n - 1, q = p.q[qi], a = D.ans[pi][qi], os = q.o || p.opts; return `<select data-s="${pi}.${qi}" class="${shown ? (a === q.a ? "ok" : "no") : ""}" ${shown ? "disabled" : ""} aria-label="الفراغ ${n}"><option value="">${n}</option>${os.map((o, i) => `<option value="${i}" ${a === i ? "selected" : ""}>${esc(o)}</option>`).join("")}</select>`; });
      if (p.opts) h += `<div class="paper row" lang="de" style="gap:4px 18px">${p.opts.map(o => `<span>${o}</span>`).join("")}</div>`;
      h += `<div class="paper pre" lang="de">${body}</div>`;
      if (shown) h += `<ol class="stack" style="gap:5px">${p.q.map((q, i) => `<li><b class="de" style="color:var(--${D.ans[pi][i] === q.a ? "ok" : "no"})">${esc((q.o || p.opts)[q.a])}</b>: ${esc(q.e)}</li>`).join("")}</ol>`;
      return h + "</section>";
    }
    if (p.audio) h += player(pi + ".all", p.plays) + (shown ? `<details><summary>نص المقابلة</summary><div class="paper" lang="de">${p.audio.map(([v, t]) => `<p><b>${v ? "Benali" : "Radio"}:</b> ${esc(t)}</p>`).join("")}</div></details>` : "");
    return h + p.q.map((q, qi) => `<div class="q">${q.s ? player(pi + "." + qi, p.plays) : ""}<div class="p" lang="de" style="margin-top:8px"><b>${n0 + qi}</b><span>${esc(q.p)}</span></div>${ctl(p, pi, q, qi)}${why(q, pi, qi)}${shown && q.s ? `<p class="paper small" lang="de" style="margin-top:8px">${esc(q.s)}</p>` : ""}</div>`).join("") + "</section>";
  };
  const submit = () => {
    if (shown) return; clearInterval(tick); stop(); shown = true;
    const sc = E.parts.map((p, pi) => p.q.filter((q, qi) => D.ans[pi][qi] === q.a).length * p.pts), sum = sc.reduce((a, b) => a + b, 0);
    S.exam[k] = sum; delete S.draft[k]; active(); save(); draw(sc, sum); scrollTo(0, 0);
  };
  const draw = (sc, sum) => {
    main.innerHTML = `<div style="max-width:820px;margin:auto"><div class="ex-head row sb"><b>${SEC[k][1]}</b>${shown ? `<a href="#/exam">كل الأجزاء</a>` : `<span class="timer" role="timer"></span><button class="btn" data-sub>تسليم</button>`}</div>
      ${shown ? `<div class="card stack" style="margin-top:18px"><div><span class="res">${num(sum)} / ${SEC[k][2]}</span><p>${sum / SEC[k][2] >= .6 ? "فوق 60% في هذا الجزء." : "أقل من 60% في هذا الجزء. اقرأ شرح كل خطأ في الأسفل."}</p></div><p class="muted small">${E.parts.map((p, i) => `<bdi>${p.t}</bdi>: ${num(sc[i])} من ${p.q.length * p.pts}`).join("، ")}</p></div>` : ""}
      ${k === "hoeren" && !shown && !VOICES.length ? `<div class="note" style="margin-top:16px">لم نجد صوتا ألمانيا في جهازك، فقد يكون النطق غير صحيح أو غائبا. طريقة إضافته موجودة في صفحة «حسابي».</div>` : ""}
      ${E.parts.map(part).join("")}${shown ? `<a class="btn wide" href="#/exam" style="margin-top:24px">رجوع إلى الامتحان</a>` : `<button class="btn wide" data-sub style="margin-top:24px">تسليم الأجوبة</button>`}</div>`;
    $$("[data-q]").forEach(b => b.onclick = () => { const [pi, qi, n] = b.dataset.q.split(".").map(Number); D.ans[pi][qi] = n; save(); $$("button", b.parentElement).forEach(x => { x.classList.toggle("sel", x === b); x.setAttribute("aria-pressed", x === b); }); });
    $$("[data-s]").forEach(s => s.onchange = () => { const [pi, qi] = s.dataset.s.split(".").map(Number); D.ans[pi][qi] = s.value === "" ? null : +s.value; save(); });
    $$("[data-play]").forEach(b => b.onclick = async () => {
      const id = b.dataset.play, [pi, r] = id.split("."), p = E.parts[pi], list = r === "all" ? p.audio : [[p.q[r].v, p.q[r].s]];
      if (b.dataset.on) { stop(); return; }
      if (!shown) { D.plays[id] = (D.plays[id] || 0) + 1; save(); $(`[data-left="${id}"]`).textContent = `بقي ${p.plays - D.plays[id]}`; }
      $$("[data-play]").forEach(x => { delete x.dataset.on; $("span", x).textContent = "استمع"; }); b.dataset.on = 1; $("span", b).textContent = shown ? "إيقاف" : "إيقاف (تُحسب مرة)"; await speak(list, Math.min(1, S.rate + .05)); delete b.dataset.on; $("span", b).textContent = "استمع"; if (!shown && D.plays[id] >= p.plays) b.disabled = true;
    });
    $$("[data-sub]").forEach(b => b.onclick = () => { const e = D.ans.flat().filter(x => x === null).length; if (!e || confirm(`بقي ${e} سؤالا بلا جواب. هل تريد التسليم؟`)) submit(); });
    if (!shown) clock(D.end, () => { toast("انتهى الوقت"); submit(); });
  };
  draw();
}

/* تقييم ذاتي مشترك */
function rate(k, box) {
  const ck = EXAM[k].check, v = ck.map(() => null);
  box.innerHTML = `<h2>قيّم نفسك بصدق</h2>${ck.map(([t, p], i) => `<div class="chk"><div>${t} <span class="small muted">(${p} نقطة)</span></div><div class="seg">${["لا", "جزئيا", "نعم"].map((x, n) => `<button data-r="${i}.${n}">${x}</button>`).join("")}</div></div>`).join("")}<button class="btn wide" id="sv" disabled>احفظ التقدير</button>`;
  $$("[data-r]", box).forEach(b => b.onclick = () => { const [i, n] = b.dataset.r.split(".").map(Number); v[i] = n; $$("button", b.parentElement).forEach(x => x.classList.toggle("sel", x === b)); $("#sv").disabled = v.includes(null); });
  $("#sv").onclick = () => { S.exam[k] = v.reduce((s, n, i) => s + ck[i][1] * n / 2, 0); delete S.draft[k]; active(); save(); go("#/exam"); toast("حُفظ تقديرك"); };
}

function writing() {
  const E = EXAM.schreiben, k = "schreiben";
  if (!S.draft[k]) return intro(k, ["رسالة واحدة في 30 دقيقة، و45 نقطة.", "عندك أربع نقاط يجب أن تعالجها كلها.", "بعد التسليم ترى رسالة نموذجية، ولائحة لتقييم نفسك، ونصا جاهزا لطلب التصحيح من مساعد ذكاء اصطناعي مجاني."], () => { S.draft[k] = { text: "", end: Date.now() + E.min * 6e4 }; save(); writing(); });
  const D = S.draft[k], count = () => (D.text.trim().match(/\S+/g) || []).length;
  const q = `<div class="paper pre" lang="de">${esc(E.brief)}</div><p>${E.ar}</p><div class="paper" lang="de"><b>${E.task}</b><ul>${E.points.map(p => `<li>${p}</li>`).join("")}</ul></div>`;
  if (D.over) return fin();
  main.innerHTML = `<div class="narrow stack"><div class="ex-head row sb"><b>الكتابة</b><span class="timer" role="timer"></span><button class="btn" id="end">انتهيت</button></div>${q}<textarea id="tx" dir="ltr" lang="de" spellcheck="false" aria-label="رسالتك بالألمانية" placeholder="Liebe Julia, …">${esc(D.text)}</textarea><div class="row sb"><span class="muted" id="wc"></span><div class="tiles" style="min-height:0">${["ä", "ö", "ü", "ß"].map(c => `<button class="tile" data-c="${c}">${c}</button>`).join("")}</div></div></div>`;
  const tx = $("#tx"), up = () => { D.text = tx.value; $("#wc").textContent = `${count()} كلمة`; save(); }; tx.oninput = up; up();
  $$("[data-c]").forEach(b => b.onclick = () => { tx.setRangeText(b.dataset.c, tx.selectionStart, tx.selectionEnd, "end"); up(); tx.focus(); });
  const over = () => { D.over = 1; save(); fin(); }; $("#end").onclick = () => { if (count() > 0 || confirm("لم تكتب شيئا بعد. هل تريد الإنهاء؟")) over(); }; clock(D.end, () => { toast("انتهى الوقت"); over(); });
  function fin() {
    clearInterval(tick); scrollTo(0, 0);
    main.innerHTML = `<div class="narrow stack"><h1>راجع رسالتك</h1><h2>رسالتك، ${count()} كلمة</h2><div class="paper pre" lang="de">${esc(D.text) || "–"}</div><div class="note stack" style="gap:10px"><p>للحصول على تصحيح مفصل: انسخ النص الجاهز وألصقه في أي مساعد ذكاء اصطناعي مجاني. قد يخطئ، فاعتبره رأيا ثانيا وليس نقطة رسمية.</p><button class="btn ghost" id="cp">انسخ طلب التصحيح</button></div><details><summary>رسالة نموذجية</summary><div class="paper pre" lang="de" style="margin-top:10px">${esc(E.model)}</div></details><details><summary>نص المهمة</summary><div class="stack" style="margin-top:10px">${q}</div></details><div class="card" id="rt"></div></div>`;
    $("#cp").onclick = async () => { const p = `أنت مصحح لغة ألمانية لمستوى B1. صحح رسالتي حسب: معالجة النقاط الأربع، التنظيم والربط، صحة اللغة.\nأعطني: 1) الأخطاء في جدول (الخطأ، التصحيح، القاعدة بالعربية البسيطة). 2) الرسالة مصححة. 3) أهم ثلاث نصائح. 4) تقديرا تقريبيا من 45.\n\nالمهمة:\n${E.brief}\n\n${E.task}\n- ${E.points.join("\n- ")}\n\nرسالتي:\n${D.text}`; try { await navigator.clipboard.writeText(p); toast("نُسخ النص"); } catch (e) { toast("تعذر النسخ في هذا المتصفح"); } };
    rate(k, $("#rt"));
  }
}

let rec = null;
function endRec() { if (rec) { try { rec.state !== "inactive" && rec.stop(); } catch (e) {} } }
function speaking() {
  const E = EXAM.sprechen; let n = 0;
  const draw = () => {
    endRec(); stop(); clearInterval(tick); scrollTo(0, 0);
    if (n >= E.parts.length) { main.innerHTML = `<div class="narrow"><div class="card" id="rt"></div></div>`; return rate("sprechen", $("#rt")); }
    const p = E.parts[n];
    main.innerHTML = `<div class="narrow stack"><div class="row sb"><a href="#/exam">رجوع</a><span class="muted">الجزء ${n + 1} من 3، ${p.pts} نقطة</span></div><div><h1><bdi class="de">${p.de}</bdi></h1><p class="muted">${p.ar}</p></div>
      <div class="paper" lang="de">${p.task.map(t => `<p style="margin-top:4px">${esc(t)}</p>`).join("")}</div>
      <div class="card stack"><div class="row sb"><div><h3>سجل نفسك</h3><p class="small muted">التسجيل يبقى في جهازك ولا يُرسل إلى أي مكان. الأفضل أن تتدرب مع شخص آخر.</p></div><span class="timer">${mmss(p.sec)}</span></div><button class="btn" id="rc">ابدأ التسجيل</button><audio id="au" controls hidden style="width:100%"></audio></div>
      <div><h2>عبارات تنقذك</h2><ul class="ph" style="margin-top:10px">${p.ph.map(x => `<li>${say(x.replace(/…/g, " "))}<span lang="de">${esc(x)}</span></li>`).join("")}</ul></div>
      <button class="btn wide ghost" id="nx">${n < 2 ? "الجزء التالي" : "إلى التقييم"}</button></div>`;
    $("#nx").onclick = () => { n++; draw(); };
    const b = $("#rc"); b.onclick = async () => {
      if (rec && rec.state === "recording") return endRec();
      if (!navigator.mediaDevices || !window.MediaRecorder) { b.textContent = "ابدأ"; clock(Date.now() + p.sec * 1000, () => toast("انتهى الوقت")); return toast("التسجيل غير متاح هنا، شغلنا المؤقت فقط"); }
      try {
        const st = await navigator.mediaDevices.getUserMedia({ audio: true }), ch = [];
        if (!b.isConnected) return st.getTracks().forEach(t => t.stop());
        rec = new MediaRecorder(st); rec.ondataavailable = e => ch.push(e.data);
        rec.onstop = () => { st.getTracks().forEach(t => t.stop()); if (!b.isConnected) return; clearInterval(tick); const a = $("#au"); if (a.src) URL.revokeObjectURL(a.src); a.src = URL.createObjectURL(new Blob(ch, { type: rec.mimeType })); a.hidden = false; b.textContent = "سجل من جديد"; };
        rec.start(); b.textContent = "أوقف التسجيل"; clock(Date.now() + p.sec * 1000, endRec);
      } catch (e) { toast("لم نتمكن من استعمال الميكروفون. اسمح به من إعدادات المتصفح."); clock(Date.now() + p.sec * 1000, () => toast("انتهى الوقت")); }
    };
  }; draw();
}

/* ---------- حسابي ---------- */
pages.me = () => {
  main.innerHTML = `<div class="narrow stack"><h1>حسابي</h1>
    <div class="card stack"><div><label for="dt">تاريخ الامتحان</label><input type="date" id="dt" value="${esc(S.date)}" min="${today()}"></div>
    <div><label for="rt">سرعة النطق</label><select id="rt"><option value="0.7">بطيئة</option><option value="0.9">عادية للتعلم</option><option value="1">سرعة طبيعية</option></select></div>
    <div><label for="th">المظهر</label><select id="th"><option value="">حسب الجهاز</option><option value="light">فاتح</option><option value="dark">داكن</option></select></div></div>
    <div class="card stack"><h2>الصوت الألماني</h2><p>${VOICES.length ? `وجدنا ${VOICES.length} صوتا ألمانيا في جهازك.` : "لم نجد صوتا ألمانيا في جهازك."}</p><div class="row"><button class="btn ghost" data-say="Guten Tag! Ich lerne jeden Tag Deutsch.">جرب الصوت</button></div>
    <details><summary>كيف أضيف صوتا ألمانيا؟</summary><p>أندرويد: الإعدادات، ثم إعدادات تحويل النص إلى كلام، ثم ثبت اللغة الألمانية.</p><p>آيفون: الإعدادات، تسهيلات الاستخدام، المحتوى المنطوق، الأصوات، ثم الألمانية.</p><p>ويندوز: الإعدادات، الوقت واللغة، الكلام، ثم إضافة أصوات واختر الألمانية. يمكنك أيضا استعمال متصفح Edge أو Chrome مع الإنترنت.</p></details></div>
    <div class="card stack"><h2>تقدمك</h2><p>محفوظ في هذا المتصفح فقط. نزل نسخة احتياطية إذا كنت ستغير الهاتف أو تمسح بيانات المتصفح.</p><div class="row"><button class="btn ghost" id="ex">نزل نسخة احتياطية</button><label class="btn ghost" tabindex="0">استرجع نسخة<input type="file" id="im" accept=".json,application/json" hidden></label><button class="btn ghost" id="rs">امسح كل شيء</button></div></div></div>`;
  $("#rt").value = String(S.rate); $("#th").value = S.theme;
  $("#dt").onchange = e => { S.date = e.target.value; save(); toast("حُفظ التاريخ"); };
  $("#rt").onchange = e => { S.rate = +e.target.value; save(); }; $("#th").onchange = e => { S.theme = e.target.value; save(); theme(); };
  $("#ex").onclick = () => { const a = document.createElement("a"), u = URL.createObjectURL(new Blob([JSON.stringify(S)], { type: "application/json" })); a.href = u; a.download = "dardeutsch-" + today() + ".json"; a.click(); setTimeout(() => URL.revokeObjectURL(u), 1000); };
  $("#im").onchange = async e => { try { const d = JSON.parse(await e.target.files[0].text()), b = blank(); if (!d || typeof d.srs !== "object" || typeof d.done !== "object") throw 0; const isObj = x => x && typeof x === "object" && !Array.isArray(x); for (const k in b) if (k in d && typeof d[k] === typeof b[k] && (typeof b[k] !== "object" || isObj(d[k]))) b[k] = d[k]; S = b; save(); theme(); go("#/"); toast("استرجعنا تقدمك"); } catch (_) { toast("هذا الملف ليس نسخة احتياطية صالحة"); } };
  $("#rs").onclick = () => { if (confirm("سيُمسح كل تقدمك من هذا الجهاز نهائيا. هل أنت متأكد؟")) { S = blank(); save(); theme(); go("#/"); } };
};

/* ---------- التنقل ---------- */
function go(h) { if (location.hash === h) route(); else location.hash = h; }
function route() {
  stop(); endRec(); clearInterval(tick);
  const [p = "home", a] = location.hash.replace(/^#\/?/, "").split("/").filter(Boolean), name = pages[p] ? p : "home";
  $$("[data-nav]").forEach(n => n.dataset.nav === (name === "lesson" ? "learn" : name) ? n.setAttribute("aria-current", "page") : n.removeAttribute("aria-current"));
  pages[name](a); badge(); scrollTo(0, 0);
}
$(".skip").onclick = e => { e.preventDefault(); main.focus(); };
addEventListener("hashchange", route); route();
if ("serviceWorker" in navigator && location.protocol === "https:") navigator.serviceWorker.register("sw.js").catch(() => {});
})();
