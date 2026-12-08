/* English Level Test: works fully offline in the browser. No AI, no server. */
{
const D = window.DATA, G = window.GRADER, I = window.I18N;
const L = ['A1','A2','B1','B2','C1','C2'];
const FULL = ['qcm','reading','listening','writing','speaking'];
const $ = id => document.getElementById(id);
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const words = s => (String(s).trim().match(/\S+/g) || []).length;
const shuffle = a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const pick = (a, n) => shuffle(a.slice()).slice(0, n);
const en = (html, tag = 'span', cls = '') => `<${tag} class="en ${cls}" dir="ltr" lang="en">${html}</${tag}>`;
const gap = s => esc(s).replace('___', '<span class="blank">____</span>');
const ICON = {
  qcm:'<path d="M5 6h14M5 12h14M5 18h9" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>',
  reading:'<path d="M4 5h7a2 2 0 0 1 2 2v12a2 2 0 0 0-2-2H4zM20 5h-7a2 2 0 0 0-2 2v12a2 2 0 0 1 2-2h7z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>',
  listening:'<path d="M4 14v-2a8 8 0 0 1 16 0v2M4 14h3v6H4zM17 14h3v6h-3z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>',
  writing:'<path d="M4 20l4-1 11-11-3-3L5 16zM14 6l3 3" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>',
  speaking:'<rect x="9" y="3" width="6" height="11" rx="3" fill="none" stroke="currentColor" stroke-width="2"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>',
  trophy:'<path d="M8 4h8v5a4 4 0 0 1-8 0zM8 6H4v1a4 4 0 0 0 4 4M16 6h4v1a4 4 0 0 1-4 4M12 13v4M8 20h8" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
  chart:'<path d="M4 20V4M4 20h16M8 16l4-5 3 3 5-6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>'
};
const svg = k => `<svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true">${ICON[k]}</svg>`;

/* ---------- language ---------- */
let lang;
try { lang = localStorage.getItem('elt-lang'); } catch (e) {}
if (lang !== 'ar' && lang !== 'en') lang = /^ar/i.test(navigator.language || '') ? 'ar' : 'en';
const dig = (o, k) => k.split('.').reduce((x, p) => x == null ? x : x[p], o);
function t(k, v) {
  let s = dig(I[lang], k);
  if (s == null) s = dig(I.en, k);
  if (s == null) return k;
  if (typeof s === 'string' && v) s = s.replace(/\{(\w+)\}/g, (m, x) => v[x] != null ? v[x] : m);
  return s;
}
const why = q => q[lang === 'ar' ? 5 : 4];

/* ---------- saved progress (this browser only) ---------- */
const P0 = () => ({hist:[], xp:0, streak:0, lastDay:'', stars:[0,0,0,0,0,0], mistakes:[], answered:0, correct:0, daily:''});
function loadP() {
  let p = null;
  try { p = JSON.parse(localStorage.getItem('elt-profile') || 'null'); } catch (e) {}
  p = Object.assign(P0(), p || {});
  if (!p.hist.length) { try { const old = JSON.parse(localStorage.getItem('elt-history') || '[]'); if (Array.isArray(old)) p.hist = old; } catch (e) {} }
  return p;
}
let P = loadP();
function saveP() { try { localStorage.setItem('elt-profile', JSON.stringify(P)); } catch (e) {} }
const dayStr = d => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
const today = () => dayStr(new Date());
const yesterday = () => { const d = new Date(); d.setDate(d.getDate() - 1); return dayStr(d); };
const streak = () => (P.lastDay === today() || P.lastDay === yesterday()) ? P.streak : 0;
function touch() { const td = today(); if (P.lastDay === td) return; P.streak = P.lastDay === yesterday() ? P.streak + 1 : 1; P.lastDay = td; }
function record(id, ok) {
  P.answered++; touch();
  const i = P.mistakes.indexOf(id);
  if (ok) { P.correct++; P.xp += 10; if (i >= 0) P.mistakes.splice(i, 1); }
  else if (i < 0) P.mistakes.push(id);
}
const bestLevel = () => P.hist.reduce((m, h) => h.overall != null && h.overall > m ? h.overall : m, -1);
const unlocked = lv => lv === 0 || (P.stars[lv - 1] || 0) >= 1;

/* ---------- browser voice and microphone ---------- */
function browserTts() {
  const ss = window.speechSynthesis; if (!ss || !window.SpeechSynthesisUtterance) return null;
  const cbs = []; const emit = s => cbs.forEach(f => f({state:s}));
  const voice = () => { const v = ss.getVoices(); return v.find(x => /^en[-_]/i.test(x.lang) && /Google|Natural|Samantha|Daniel|Aria|Jenny/i.test(x.name)) || v.find(x => /^en/i.test(x.lang)); };
  return {
    onState(f) { cbs.push(f); },
    stop() { ss.cancel(); emit('idle'); },
    speak(text, o = {}) {
      return new Promise((res, rej) => {
        ss.cancel();
        const parts = String(text).match(/[^.!?]+[.!?]+["']?\s*|[^.!?]+$/g) || [text]; const v = voice();
        parts.forEach((p, i) => {
          const u = new SpeechSynthesisUtterance(p.trim()); u.lang = 'en-US'; u.rate = o.rate || 1; if (v) u.voice = v;
          if (i === 0) u.onstart = () => emit('speaking');
          if (i === parts.length - 1) u.onend = () => { emit('idle'); res(); };
          u.onerror = e => { emit('idle'); rej({code:e.error || 'error'}); };
          ss.speak(u);
        });
      });
    }
  };
}
function browserMic() {
  const R = window.SpeechRecognition || window.webkitSpeechRecognition; if (!R) return null;
  let rec = null; const st = [], pa = [], fi = []; const emit = (a, x) => a.forEach(f => f(x));
  return {
    onState(f) { st.push(f); }, onPartial(f) { pa.push(f); }, onFinal(f) { fi.push(f); },
    start() {
      return new Promise((res, rej) => {
        rec = new R(); rec.lang = 'en-US'; rec.continuous = true; rec.interimResults = true;
        rec.onstart = () => { emit(st, {state:'listening'}); res(); };
        rec.onresult = e => { let interim = ''; for (let i = e.resultIndex; i < e.results.length; i++) { const r = e.results[i]; if (r.isFinal) emit(fi, {text:r[0].transcript.trim()}); else interim += r[0].transcript; } emit(pa, {text:interim}); };
        rec.onerror = e => rej({code:(e.error === 'not-allowed' || e.error === 'service-not-allowed') ? 'not_granted' : 'error'});
        rec.onend = () => { rec = null; emit(st, {state:'idle'}); };
        try { rec.start(); } catch (err) { rej({code:'error'}); }
      });
    },
    stop() { if (rec) rec.stop(); }
  };
}
let TTS = browserTts(), MIC = browserMic();
let speaking = false, listening = false, partial = '';

/* ---------- state ---------- */
const fresh = () => ({view:'home', mode:'', plan:[], si:0, qi:0, order:[], rsel:[], lsel:[], qa:{}, ra:{}, la:{}, plays:{},
  w:{p:1, text:'', fb:null, err:'', model:false}, s:{p:1, text:'', fb:null, err:'', model:false}, t0:0, report:null, confirm:false, pend:'home', quiz:null});
let S = fresh();
const head = document.querySelector('header.top'), app = $('app');
const busy = () => (S.view === 'run' && !S.report) || (S.view === 'quiz' && S.quiz && !S.quiz.done && S.quiz.i + (S.quiz.pick != null ? 1 : 0) > 0);
function stopMedia() { if (TTS) TTS.stop(); if (MIC && listening) MIC.stop(); speaking = false; }
function go(v) { stopMedia(); S = fresh(); S.view = v; render(); scrollTo(0, 0); }

/* ---------- views ---------- */
function header() {
  return `<button class="brand" data-act="nav" data-k="home">${t('brand1')} <b>${t('brand2')}</b></button>
  <nav><button class="link" data-act="nav" data-k="home">${t('nav.home')}</button><button class="link" data-act="nav" data-k="challenges">${t('nav.challenges')}</button><button class="link" data-act="nav" data-k="progress">${t('nav.progress')}</button><button class="link lang" data-act="lang" lang="${lang === 'ar' ? 'en' : 'ar'}">${t('nav.lang')}</button></nav>`;
}
function home() {
  const last = P.hist.length ? P.hist[0].overall : null;
  const steps = L.map((c, i) => `<div class="step" style="--i:${i};height:${30 + i * 14}%">${i === last ? `<span class="you">${t('home.you')}</span>` : ''}<span class="code">${c}</span><span class="nm">${t('lv')[i]}</span><span class="cd">${t('can')[i]}</span></div>`).join('');
  const cards = FULL.map(k => `<button class="card" data-act="practice" data-k="${k}"><span class="ic">${svg(k)}</span><b>${t('sec.' + k + '.name')}</b><span class="mute small">${t('sec.' + k + '.desc')}</span><span class="meta">${t('sec.' + k + '.meta')}</span></button>`).join('');
  return `<section class="band"><div class="wrap">
  <div class="hero"><div><h1>${t('home.title')}</h1><p>${t('home.text')}</p></div>
  <div><button class="btn red" data-act="full">${t('home.start')}</button><p class="mute small" style="margin-top:8px">${t('home.meta')}</p></div></div>
  <div class="stairs" aria-label="CEFR A1–C2">${steps}</div></div></section>
  <section class="band" style="padding-top:0"><div class="wrap duo">
    <button class="card wide" data-act="nav" data-k="challenges"><span class="ic">${svg('trophy')}</span><b>${t('home.chTitle')}</b><span class="mute small">${t('home.chText')}</span><span class="meta">${t('home.chMeta', {xp:P.xp, s:streak()})}</span></button>
    <button class="card wide" data-act="nav" data-k="progress"><span class="ic">${svg('chart')}</span><b>${t('home.prTitle')}</b><span class="mute small">${t('home.prText')}</span><span class="meta">${t('home.prMeta', {n:P.hist.length})}</span></button>
  </div></section>
  <section class="band" style="padding-top:0"><div class="wrap"><h2>${t('home.practise')}</h2><p class="mute">${t('home.practiseSub')}</p><div class="cards">${cards}</div></div></section>
  <section class="band how"><div><h3>${t('how.t1')}</h3><p class="mute">${t('how.p1')}</p></div><div><h3>${t('how.t2')}</h3><p class="mute">${t('how.p2')}</p></div><div><h3>${t('how.t3')}</h3><p class="mute">${t('how.p3')}</p></div></section>`;
}
function leaveDlg() {
  return S.confirm ? `<div class="dlg narrow"><span>${t('run.leaveQ')}</span><button class="btn red" data-act="leave-yes">${t('run.leave')}</button><button class="btn ghost" data-act="leave-no">${t('run.stay')}</button></div>` : '';
}
function runbar() {
  const sec = S.plan[S.si], n = S.plan.length;
  const inner = sec === 'qcm' ? S.qi / S.order.length : (sec === 'reading' || sec === 'listening') ? S.qi / 2 : 0;
  const pct = Math.round((S.si + inner) / n * 100);
  return `<div class="runbar"><div class="row"><div><b>${t('sec.' + sec + '.name')}</b>${n > 1 ? ` <span class="mute small">${t('run.part', {i:S.si + 1, n})}</span>` : ''}</div>
  <div class="row-end"><span class="clock" id="clock"></span><button class="link" data-act="quit">${t('run.quit')}</button></div></div>
  <div class="prog"><i style="width:${pct}%"></i></div>${leaveDlg()}</div>`;
}
const opt = (act, key, i, text, cls) => `<button class="opt ${cls || ''}" data-act="${act}" data-k="${key}" data-i="${i}" aria-pressed="${/on/.test(cls || '')}"><span class="k">${'ABCD'[i]}</span>${en(esc(text))}</button>`;
function qcmView() {
  const id = S.order[S.qi], q = D.QCM[id], a = S.qa[id], last = S.qi === S.order.length - 1;
  return `<section class="band"><div class="narrow"><p class="qnum">${t('run.qnum', {i:S.qi + 1, n:S.order.length})}</p>
  ${en(gap(q[0]), 'h2', 'q')}<div class="opts">${q[1].map((o, i) => opt('pick', id, i, o, a === i ? 'on' : '')).join('')}</div>
  <div class="navr"><button class="btn ghost" data-act="prev" ${S.qi ? '' : 'disabled'}>${t('run.back')}</button><button class="btn" data-act="next" ${a === undefined ? 'disabled' : ''}>${last ? t('run.finishPart') : t('run.next')}</button></div>
  <p class="mute small" style="margin-top:14px">${t('run.tip')}</p></div></section>`;
}
function qList(set, sel, ans, act, k) {
  return set[sel[k]].qs.map((q, j) => `<div class="rq">${en((j + 1) + '. ' + esc(q[0]), 'p')}<div class="opts sm">${q[1].map((o, i) => opt(act, k + '-' + j, i, o, ans[k + '-' + j] === i ? 'on' : '')).join('')}</div></div>`).join('');
}
const allDone = (set, sel, ans, k) => set[sel[k]].qs.every((q, j) => ans[k + '-' + j] !== undefined);
function readView() {
  const k = S.qi, tx = D.READ[S.rsel[k]];
  return `<section class="band"><div class="read"><article class="passage"><p class="qnum">${t('run.text', {i:k + 1})}</p>${en(esc(tx.title), 'h3')}${tx.text.map(p => en(esc(p), 'p')).join('')}</article>
  <div><h3 style="margin-bottom:14px">${t('run.questions')}</h3>${qList(D.READ, S.rsel, S.ra, 'rpick', k)}
  <div class="navr end"><button class="btn" data-act="part-next" ${allDone(D.READ, S.rsel, S.ra, k) ? '' : 'disabled'}>${k ? t('run.finishPart') : t('run.nextText')}</button></div></div></div></section>`;
}
function listenView() {
  const k = S.qi, tx = D.LIST[S.lsel[k]], left = 2 - (S.plays[k] || 0);
  const player = TTS
    ? `<div class="player"><button class="play" data-act="play" data-k="${k}" ${left <= 0 || speaking ? 'disabled' : ''} aria-label="${t('run.play')}"><svg width="26" height="26" viewBox="0 0 24 24"><path d="M8 5v14l11-7z" fill="currentColor"/></svg></button>
      <div>${en(esc(tx.title), 'b')}<p class="mute small" style="margin:0">${speaking ? t('run.playing') : left === 2 ? t('run.playTwice') : left === 1 ? t('run.playOnce') : t('run.noPlays')}</p></div></div>`
    : `<div class="player"><div>${en(esc(tx.title), 'b')}<p class="mute small" style="margin:0">${t('run.noAudio')}</p></div></div>`;
  return `<section class="band"><div class="narrow"><p class="qnum">${t('run.rec', {i:k + 1})}</p>${player}
  ${TTS ? '' : en(esc(tx.script), 'div', 'passage gapb')}
  ${qList(D.LIST, S.lsel, S.la, 'lpick', k)}<div class="navr end"><button class="btn" data-act="part-next" ${allDone(D.LIST, S.lsel, S.la, k) ? '' : 'disabled'}>${k ? t('run.finishPart') : t('run.nextRec')}</button></div></div></section>`;
}
function marked(text, errs) {
  let out = '', pos = 0;
  errs.forEach(e => { out += esc(text.slice(pos, e.s)) + `<mark title="${esc(e.fix)}">${esc(e.orig)}</mark>`; pos = e.e; });
  return out + esc(text.slice(pos));
}
const listEn = a => a.map(x => en(esc(x))).join(', ');
function fbView(fb, st, task, kind) {
  const strong = fb.strengths.map(s => `<li>${t('str.' + s.k, {list: s.k === 'struct' ? s.list.map(x => t('struct.' + x)).join(lang === 'ar' ? '، ' : ', ') : s.list ? listEn(s.list) : ''})}</li>`).join('');
  const tips = fb.tips.map(x => `<li>${x.k === 'next' ? t('tip.next')[x.lv] : t('tip.' + x.k, {min:x.min})}</li>`).join('');
  const fixes = fb.errors.map(e => `<div>${en(`<s>${esc(e.orig)}</s> → <b>${esc(e.fix)}</b>`)}<br><span class="small mute">${esc(e.why[lang])}</span></div>`).join('');
  const s = fb.stats;
  const chips = [t('fb.statWords', {n:s.words})].concat(s.sents != null ? [t('fb.statSent', {n:s.sents}), t('fb.statAvg', {n:s.asl})] : []).map(c => `<span class="chip">${c}</span>`).join('');
  return `<div class="fb"><div class="fbhead"><span class="badge">${L[fb.level]}</span><div><b>${t('lv')[fb.level]}</b><p class="mute" style="margin:0">${t('fb.sum', {n:s.words, e:fb.errors.length})}</p></div></div>
  <div class="crit">${fb.criteria.map(c => `<div class="cr"><span>${t('crit.' + c.k)}</span><span class="meter"><i style="width:${Math.round(c.s) * 20}%"></i></span><span class="small mute num">${Math.round(c.s)}/5</span></div>`).join('')}</div>
  <div class="chips">${chips}</div>
  <h3>${t('fb.yourText')}</h3>${en(marked(st.text, fb.errors), 'div', 'marked')}
  <h3>${t('fb.fixes')}</h3>${fixes ? `<div class="fix">${fixes}</div>` : `<p class="mute">${t('fb.noErr')}</p>`}
  <h3>${t('fb.good')}</h3><ul class="tips">${strong}</ul>
  ${s.conn.length || s.adv.length ? `<p class="small mute">${s.conn.length ? t('fb.statConn') + ' ' + listEn(s.conn) + '. ' : ''}${s.adv.length ? t('fb.statAdv') + ' ' + listEn(s.adv) + '.' : ''}</p>` : ''}
  <h3>${t('fb.tips')}</h3><ul class="tips">${tips}</ul>
  <button class="btn ghost" data-act="model" data-k="${kind}" style="margin-top:14px">${st.model ? t('fb.hideModel') : t('fb.model')}</button>
  ${st.model ? `<p class="small mute" style="margin-top:10px">${t('fb.modelNote')}</p>${en(esc(task.model), 'div', 'improved')}` : ''}
  <p class="small mute" style="margin-top:14px">${t('fb.note')}</p></div>`;
}
function prodView(kind) {
  const st = S[kind === 'writing' ? 'w' : 's'], P2 = kind === 'writing' ? D.WP : D.SP, task = P2[st.p];
  const micBtn = kind !== 'speaking' ? '' : MIC
    ? `<button class="btn ghost mic${listening ? ' live' : ''}" data-act="mic" id="micbtn" ${st.fb ? 'disabled' : ''}>${svg('speaking')}<span>${listening ? t('run.stop') : t('run.speak')}</span></button>`
    : `<p class="mute small">${t('run.noMic')}</p>`;
  return `<section class="band"><div class="narrow">
  <p class="qnum">${t('run.chooseTask')}</p><div class="tabs">${P2.map((x, i) => `<button class="tab${i === st.p ? ' on' : ''}" data-act="ptask" data-k="${kind}" data-i="${i}" ${st.fb ? 'disabled' : ''}>${x.lvl}</button>`).join('')}</div>
  <div class="task">${en(esc(task.t) + ` <span class="mute small">(${task.min}–${task.max} words)</span>`, 'p')}${lang === 'ar' ? `<p class="mute small" style="margin:6px 0 0">${esc(task.ar)}</p>` : ''}</div>
  ${micBtn}${kind === 'speaking' ? `<div class="partial en" dir="ltr" id="partial">${esc(partial)}</div>` : ''}
  <textarea id="ta" dir="ltr" lang="en" data-k="${kind}" ${st.fb ? 'readonly' : ''} placeholder="${kind === 'writing' ? t('run.phW') : t('run.phS')}" aria-label="${t('run.answer')}">${esc(st.text)}</textarea>
  <div class="wc"><span id="wc">${t('run.words', {n:words(st.text)})}</span><span>${kind === 'speaking' ? t('run.hintS') : t('run.hintW')}</span></div>
  ${st.err ? `<div class="err">${esc(st.err)}</div>` : ''}
  ${st.fb ? fbView(st.fb, st, task, kind) : ''}
  <div class="navr">${st.fb ? `<button class="btn ghost" data-act="edit" data-k="${kind}">${t('run.edit')}</button>` : `<button class="btn ghost" data-act="skip">${t('run.skip')}</button>`}
  ${st.fb ? `<button class="btn" data-act="sec-done">${S.si === S.plan.length - 1 ? t('run.results') : t('run.continue')}</button>` : `<button class="btn red" data-act="grade" data-k="${kind}">${t('run.submit')}</button>`}</div></div></section>`;
}
function run() {
  const sec = S.plan[S.si];
  return runbar() + (sec === 'qcm' ? qcmView() : sec === 'reading' ? readView() : sec === 'listening' ? listenView() : prodView(sec));
}
const cells = lv => `<span class="cells">${L.map((c, i) => `<i class="${lv != null && i <= lv ? 'f' : ''}" style="--i:${i}"></i>`).join('')}</span>`;
function report() {
  const r = S.report, o = r.overall;
  const rows = Object.keys(r.skills).map(k => `<div class="srow"><span>${t('sec.' + k + '.name')}</span>${cells(r.skills[k])}<span class="lv">${r.skills[k] == null ? `<span class="mute small">${t('rep.na')}</span>` : L[r.skills[k]]}</span></div>`).join('');
  const wrong = [];
  const ans = (opts, a) => a === undefined ? t('rep.noAns') : en(esc(opts[a]));
  if ('qcm' in r.skills) S.order.forEach(id => { const q = D.QCM[id]; if (S.qa[id] !== q[2]) wrong.push(`<div class="rv">${en(gap(q[0]), 'b')}<div class="a"><span class="tag no">${t('rep.your')} ${ans(q[1], S.qa[id])}</span><span class="tag yes">${t('rep.correct')} ${en(esc(q[1][q[2]]))}</span></div><span class="small mute">${esc(why(q))}</span></div>`); });
  [['reading', D.READ, S.rsel, S.ra], ['listening', D.LIST, S.lsel, S.la]].forEach(([k, set, sel, an]) => {
    if (!(k in r.skills)) return;
    sel.forEach((ti, pos) => set[ti].qs.forEach((q, j) => { const a = an[pos + '-' + j]; if (a !== q[2]) wrong.push(`<div class="rv">${en(esc(set[ti].title) + ': ' + esc(q[0]), 'b')}<div class="a"><span class="tag no">${t('rep.your')} ${ans(q[1], a)}</span><span class="tag yes">${t('rep.correct')} ${en(esc(q[1][q[2]]))}</span></div></div>`); }));
  });
  return `<section class="band"><div class="wrap rep"><div><p class="qnum">${r.mode === 'full' ? t('rep.est') : t('rep.part')}</p>
  <div class="big">${o == null ? '?' : L[o]}</div><h2 style="margin-top:6px">${o == null ? t('rep.none') : t('lv')[o]}</h2><p class="mute" style="margin-top:8px">${o == null ? t('rep.noneP') : t('can')[o]}</p>
  <p class="small mute">${t('rep.time', {m:r.m, s:r.s})} ${t('rep.note')}</p>
  <div class="btns"><button class="btn red" data-act="full">${t('rep.again')}</button><button class="btn ghost" data-act="nav" data-k="challenges">${t('rep.practise')}</button></div></div>
  <div><h3>${t('rep.bySkill')}</h3>${rows}</div></div></section>
  ${wrong.length ? `<section class="band" style="padding-top:0"><div class="narrow"><h2>${t('rep.review')}</h2><p class="mute">${t('rep.reviewN', {n:wrong.length})}</p><div class="review">${wrong.join('')}</div></div></section>` : ''}`;
}
function stars(n) { return `<span class="stars" aria-label="${n}/3">${[0,1,2].map(i => `<i class="${i < n ? 'on' : ''}">★</i>`).join('')}</span>`; }
function challenges() {
  const doneToday = P.daily === today(), mis = P.mistakes.length;
  const path = L.map((c, i) => {
    const open = unlocked(i), st = P.stars[i] || 0;
    return `<div class="node${open ? '' : ' locked'}"><span class="code">${c}</span><span class="nm">${t('lv')[i]}</span>${stars(st)}
    ${open ? `<button class="btn ${st ? 'ghost' : 'red'} sm" data-act="quiz" data-k="level" data-i="${i}">${st ? t('ch.retry') : t('ch.start')}</button>` : `<span class="small mute">${t('ch.locked', {l:L[i - 1]})}</span>`}</div>`;
  }).join('');
  return `<section class="band"><div class="wrap"><h1>${t('ch.title')}</h1><p class="mute">${t('ch.sub')}</p>
  <div class="tiles"><div class="tile"><b>${P.xp}</b><span>${t('pr.xp')}</span></div><div class="tile"><b>${streak()}</b><span>${t('pr.streak')}</span></div><div class="tile"><b>${mis}</b><span>${t('ch.toReview')}</span></div></div>
  <div class="duo" style="margin-top:18px">
    <div class="card"><b>${t('ch.daily')}</b><span class="mute small">${t('ch.dailyText')}</span>${doneToday ? `<span class="meta ok">${t('ch.dailyDone')}</span>` : `<button class="btn red sm" data-act="quiz" data-k="daily">${t('ch.start')}</button>`}</div>
    <div class="card"><b>${t('ch.review')}</b><span class="mute small">${mis ? t('ch.reviewText', {n:mis}) : t('ch.reviewEmpty')}</span>${mis ? `<button class="btn sm" data-act="quiz" data-k="review">${t('ch.start')}</button>` : ''}</div>
  </div>
  <h2 style="margin-top:32px">${t('ch.path')}</h2><p class="mute">${t('ch.pathSub')}</p><div class="path">${path}</div></div></section>`;
}
function startQuiz(kind, lv) {
  let ids;
  if (kind === 'level') ids = pick(D.QCM.map((q, i) => i).filter(i => D.QCM[i][3] === lv), 10);
  else if (kind === 'review') ids = pick(P.mistakes.filter(i => D.QCM[i]), 10);
  else { const b = Math.max(0, bestLevel() >= 0 ? bestLevel() : P.stars.filter(Boolean).length); ids = pick(D.QCM.map((q, i) => i).filter(i => Math.abs(D.QCM[i][3] - b) <= 1), 10); }
  if (!ids.length) return;
  S = fresh(); S.view = 'quiz'; S.quiz = {kind, lv, ids, i:0, pick:null, ok:0, xp0:P.xp, done:false};
  render(); scrollTo(0, 0);
}
function quizView() {
  const z = S.quiz, n = z.ids.length;
  const title = z.kind === 'level' ? t('qz.level', {l:L[z.lv]}) : t('qz.' + z.kind);
  if (z.done) {
    const st = z.kind === 'level' ? (z.ok >= 10 ? 3 : z.ok >= 9 ? 2 : z.ok >= 8 ? 1 : 0) : null;
    const pass = st == null || st > 0;
    const next = z.kind === 'level' && z.lv < 5 && unlocked(z.lv + 1);
    return `<section class="band"><div class="narrow center"><p class="qnum">${title}</p><div class="big">${z.ok}/${n}</div>
    ${st != null ? stars(st) : ''}<h2 style="margin-top:10px">${z.kind === 'level' ? (pass ? t('qz.pass') : t('qz.fail')) : t('qz.doneMsg')}</h2>
    <p class="mute">${t('qz.xp', {n:P.xp - z.xp0})}</p>
    <div class="btns center"><button class="btn ${pass && next ? 'ghost' : 'red'}" data-act="quiz" data-k="${z.kind}" data-i="${z.lv}">${t('qz.again')}</button>
    ${next ? `<button class="btn red" data-act="quiz" data-k="level" data-i="${z.lv + 1}">${t('qz.nextLevel', {l:L[z.lv + 1]})}</button>` : ''}
    <button class="btn ghost" data-act="nav" data-k="challenges">${t('qz.back')}</button></div></div></section>`;
  }
  const id = z.ids[z.i], q = D.QCM[id], p = z.pick;
  const cls = i => p == null ? '' : i === q[2] ? 'right' : i === p ? 'wrong' : 'dim';
  return `<div class="runbar"><div class="row"><b>${title}</b><div class="row-end"><span class="small mute">${t('qz.score', {n:z.ok})}</span><button class="link" data-act="quit">${t('run.quit')}</button></div></div>
  <div class="prog"><i style="width:${Math.round((z.i + (p != null ? 1 : 0)) / n * 100)}%"></i></div>${leaveDlg()}</div>
  <section class="band"><div class="narrow"><p class="qnum">${t('run.qnum', {i:z.i + 1, n})}</p>${en(gap(q[0]), 'h2', 'q')}
  <div class="opts">${q[1].map((o, i) => opt('qpick', id, i, o, cls(i))).join('')}</div>
  ${p != null ? `<div class="note ${p === q[2] ? 'ok' : 'no'}" role="status"><b>${p === q[2] ? t('qz.right') : t('qz.wrong')}</b> ${p === q[2] ? '' : t('qz.correctIs') + ' ' + en(esc(q[1][q[2]]))}<p style="margin:6px 0 0">${esc(why(q))}</p></div>` : ''}
  <div class="navr end"><button class="btn" data-act="qnext" ${p == null ? 'disabled' : ''}>${z.i === n - 1 ? t('qz.see') : t('run.next')}</button></div>
  <p class="mute small" style="margin-top:14px">${t('run.tip')}</p></div></section>`;
}
function progress() {
  const acc = P.answered ? Math.round(P.correct / P.answered * 100) : 0, b = bestLevel(), h = P.hist;
  const keys = FULL;
  return `<section class="band"><div class="wrap"><h1>${t('pr.title')}</h1><p class="mute">${t('pr.sub')}</p>
  <div class="tiles"><div class="tile"><b>${P.xp}</b><span>${t('pr.xp')}</span></div><div class="tile"><b>${streak()}</b><span>${t('pr.streak')}</span></div>
  <div class="tile"><b>${P.answered}</b><span>${t('pr.answered')}</span></div><div class="tile"><b>${acc}%</b><span>${t('pr.acc')}</span></div><div class="tile"><b>${b >= 0 ? L[b] : '–'}</b><span>${t('pr.best')}</span></div></div>
  <h2 style="margin-top:32px">${t('pr.chart')}</h2>
  ${h.some(x => x.mode === 'full' && x.overall != null) ? `<div class="fig"><svg id="chart" role="img" aria-label="${t('pr.chart')}"></svg></div>` : `<p class="mute">${t('pr.chartEmpty')}</p>`}
  <h2 style="margin-top:32px">${t('pr.stars')}</h2><div class="path mini">${L.map((c, i) => `<div class="node${unlocked(i) ? '' : ' locked'}"><span class="code">${c}</span>${stars(P.stars[i] || 0)}</div>`).join('')}</div>
  <h2 style="margin-top:32px">${t('pr.hist')}</h2>
  ${h.length ? `<div class="scroll"><table><thead><tr><th>${t('pr.date')}</th><th>${t('pr.test')}</th><th>${t('pr.overall')}</th>${keys.map(k => `<th>${t('sec.' + k + '.short')}</th>`).join('')}</tr></thead><tbody>
  ${h.map(x => `<tr><td>${esc(x.d)}</td><td>${x.mode === 'full' ? t('pr.full') : t('sec.' + x.mode + '.name')}</td><td><b>${x.overall == null ? '–' : L[x.overall]}</b></td>${keys.map(k => `<td>${x.skills[k] == null ? '–' : L[x.skills[k]]}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`
  : `<p>${t('pr.none')}</p><button class="btn red" data-act="full">${t('home.start')}</button>`}
  ${S.confirm ? `<div class="dlg"><span>${t('pr.clearQ')}</span><button class="btn red" data-act="clear-yes">${t('pr.del')}</button><button class="btn ghost" data-act="leave-no">${t('pr.cancel')}</button></div>` : `<p style="margin-top:24px"><button class="btn ghost" data-act="clear">${t('pr.clear')}</button></p>`}
  </div></section>`;
}
let chartRO = null;
function drawChart() {
  const s = $('chart'); if (chartRO) { chartRO.disconnect(); chartRO = null; } if (!s) return;
  const hs = P.hist.filter(x => x.mode === 'full' && x.overall != null).slice(0, 12).reverse();
  const draw = () => {
    const W = s.clientWidth, H = s.clientHeight; if (!W) return;
    const ml = 44, mr = 20, mt = 16, mb = W >= 520 ? 30 : 12, iw = W - ml - mr, ih = H - mt - mb;
    const x = i => ml + (hs.length < 2 ? iw / 2 : i * iw / (hs.length - 1)), y = l => mt + ih - l / 5 * ih;
    let g = L.map((c, i) => `<line x1="${ml}" x2="${W - mr}" y1="${y(i)}" y2="${y(i)}" stroke="var(--line)"/><text x="${ml - 10}" y="${y(i) + 5}" text-anchor="end" fill="var(--mute)" font-size="13">${c}</text>`).join('');
    g += `<polyline points="${hs.map((h, i) => x(i) + ',' + y(h.overall)).join(' ')}" fill="none" stroke="var(--red)" stroke-width="3" stroke-linejoin="round"/>`;
    g += hs.map((h, i) => `<circle cx="${x(i)}" cy="${y(h.overall)}" r="6" fill="var(--red)"/>`).join('');
    if (W >= 520) g += hs.map((h, i) => `<text x="${x(i)}" y="${H - 8}" text-anchor="middle" fill="var(--mute)" font-size="12">${esc(h.d)}</text>`).join('');
    s.innerHTML = g;
  };
  chartRO = new ResizeObserver(draw); chartRO.observe(s); draw();
}

function render() {
  const root = document.documentElement;
  root.lang = lang; root.dir = lang === 'ar' ? 'rtl' : 'ltr'; document.title = t('title');
  head.innerHTML = header();
  const v = S.view;
  app.innerHTML = v === 'run' ? run() : v === 'report' ? report() : v === 'challenges' ? challenges() : v === 'quiz' ? quizView() : v === 'progress' ? progress() : home();
  tick();
  if (v === 'progress') drawChart(); else if (chartRO) { chartRO.disconnect(); chartRO = null; }
}
function tick() { const c = $('clock'); if (c && S.t0) { const s = Math.floor((Date.now() - S.t0) / 1000); c.textContent = Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); } }
setInterval(tick, 1000);

/* ---------- test flow and scoring ---------- */
function begin(plan, mode) {
  stopMedia(); S = fresh(); S.view = 'run'; S.mode = mode; S.plan = plan; S.t0 = Date.now();
  S.order = [0,1,2,3,4,5].flatMap(l => pick(D.QCM.map((q, i) => i).filter(i => D.QCM[i][3] === l), 5));
  const pool = (set, hard) => set.map((x, i) => i).filter(i => hard ? set[i].level >= 3 : set[i].level <= 2);
  S.rsel = [pick(pool(D.READ, 0), 1)[0], pick(pool(D.READ, 1), 1)[0]];
  S.lsel = [pick(pool(D.LIST, 0), 1)[0], pick(pool(D.LIST, 1), 1)[0]];
  render(); scrollTo(0, 0);
}
function ladder(by) { let lv = -1, miss = 0; for (let i = 0; i < 6; i++) { const r = by[i]; if (r.n && r.c / r.n >= .6) { lv = i; miss = 0; } else if (++miss > 1) break; } return Math.max(lv, 0); }
function scoreQcm() { const by = L.map(() => ({c:0, n:0})); S.order.forEach(id => { const q = D.QCM[id]; by[q[3]].n++; if (S.qa[id] === q[2]) by[q[3]].c++; }); return ladder(by); }
const ratio = (set, sel, ans, k) => set[sel[k]].qs.filter((q, j) => ans[k + '-' + j] === q[2]).length / set[sel[k]].qs.length;
function band(set, sel, ans) {
  const e = ratio(set, sel, ans, 0), h = ratio(set, sel, ans, 1), E = set[sel[0]].level, H = set[sel[1]].level;
  if (h >= .75) return H; if (h >= .5) return e >= .75 ? H - 1 : E; if (e >= .75) return E; if (e >= .5) return Math.max(E - 1, 0); return Math.max(E - 2, 0);
}
function finish() {
  const sk = {};
  S.plan.forEach(k => {
    if (k === 'qcm') { sk[k] = scoreQcm(); S.order.forEach(id => { if (S.qa[id] !== undefined) record(id, S.qa[id] === D.QCM[id][2]); }); }
    else if (k === 'reading') sk[k] = band(D.READ, S.rsel, S.ra);
    else if (k === 'listening') sk[k] = band(D.LIST, S.lsel, S.la);
    else { const fb = S[k === 'writing' ? 'w' : 's'].fb; sk[k] = fb ? fb.level : null; }
  });
  const vals = Object.values(sk).filter(v => v != null);
  const overall = vals.length ? Math.round(vals.reduce((a, b) => a + b, 0) / vals.length) : null;
  const sec = Math.floor((Date.now() - S.t0) / 1000);
  S.report = {mode:S.mode, skills:sk, overall, m:Math.floor(sec / 60), s:sec % 60};
  touch(); P.hist.unshift({d:today(), mode:S.mode, overall, skills:sk}); P.hist = P.hist.slice(0, 50); saveP();
  S.view = 'report';
}
function nextSection() { stopMedia(); S.si++; S.qi = 0; if (S.si >= S.plan.length) finish(); render(); scrollTo(0, 0); }
function grade(kind) {
  const st = S[kind === 'writing' ? 'w' : 's'], task = (kind === 'writing' ? D.WP : D.SP)[st.p], n = words(st.text);
  if (MIC && listening) MIC.stop();
  if (n < 20) { st.err = t('run.min', {n}); render(); return; }
  st.err = ''; st.model = false; st.fb = G.assess(st.text, {kind, min:task.min, max:task.max}); render();
  const f = document.querySelector('.fb'); if (f) f.scrollIntoView({behavior:'smooth', block:'start'});
}

/* ---------- events ---------- */
app.addEventListener('input', e => {
  if (e.target.id !== 'ta') return;
  const st = S[e.target.dataset.k === 'writing' ? 'w' : 's']; st.text = e.target.value;
  const w = $('wc'); if (w) w.textContent = t('run.words', {n:words(st.text)});
});
document.addEventListener('click', e => {
  const b = e.target.closest('[data-act]'); if (!b || b.disabled) return;
  const a = b.dataset.act, k = b.dataset.k, i = +b.dataset.i;
  switch (a) {
    case 'nav': if (busy()) { S.confirm = true; S.pend = k; render(); } else go(k); break;
    case 'lang': lang = lang === 'ar' ? 'en' : 'ar'; try { localStorage.setItem('elt-lang', lang); } catch (err) {} render(); break;
    case 'full': begin(FULL.slice(), 'full'); break;
    case 'practice': begin([k], k); break;
    case 'quit': S.confirm = true; S.pend = S.view === 'quiz' ? 'challenges' : 'home'; render(); break;
    case 'leave-yes': go(S.pend || 'home'); break;
    case 'leave-no': S.confirm = false; render(); break;
    case 'clear': S.confirm = true; render(); break;
    case 'clear-yes': P = P0(); saveP(); try { localStorage.removeItem('elt-history'); } catch (err) {} S.confirm = false; render(); break;
    case 'pick': S.qa[k] = i; render(); break;
    case 'next': if (S.qa[S.order[S.qi]] === undefined) return; if (S.qi < S.order.length - 1) { S.qi++; render(); } else nextSection(); break;
    case 'prev': if (S.qi > 0) { S.qi--; render(); } break;
    case 'rpick': S.ra[k] = i; render(); break;
    case 'lpick': S.la[k] = i; render(); break;
    case 'part-next': stopMedia(); if (S.qi < 1) { S.qi++; render(); scrollTo(0, 0); } else nextSection(); break;
    case 'play': if (!TTS) return; S.plays[k] = (S.plays[k] || 0) + 1; speaking = true; render();
      TTS.speak(D.LIST[S.lsel[k]].script, {rate: D.LIST[S.lsel[k]].level <= 1 ? .9 : 1}).catch(() => { speaking = false; render(); }); break;
    case 'ptask': S[k === 'writing' ? 'w' : 's'].p = i; render(); break;
    case 'grade': grade(k); break;
    case 'edit': { const st = S[k === 'writing' ? 'w' : 's']; st.fb = null; st.model = false; render(); const ta = $('ta'); if (ta) ta.focus(); break; }
    case 'model': { const st = S[k === 'writing' ? 'w' : 's']; st.model = !st.model; render(); break; }
    case 'skip': nextSection(); break;
    case 'sec-done': nextSection(); break;
    case 'mic':
      if (!MIC) return;
      if (listening) MIC.stop();
      else MIC.start().catch(err => { listening = false; if (err && err.code === 'not_granted') { MIC = null; S.s.err = t('run.micDenied'); } render(); });
      break;
    case 'quiz': startQuiz(k, i); break;
    case 'qpick': { const z = S.quiz; if (!z || z.pick != null) return; const q = D.QCM[z.ids[z.i]]; z.pick = i; const ok = i === q[2]; if (ok) z.ok++; record(z.ids[z.i], ok); saveP(); render(); break; }
    case 'qnext': { const z = S.quiz; if (!z || z.pick == null) return; z.i++; z.pick = null;
      if (z.i >= z.ids.length) { z.done = true; if (z.kind === 'level') { const st = z.ok >= 10 ? 3 : z.ok >= 9 ? 2 : z.ok >= 8 ? 1 : 0; P.stars[z.lv] = Math.max(P.stars[z.lv] || 0, st); } if (z.kind === 'daily') P.daily = today(); saveP(); }
      render(); scrollTo(0, 0); break; }
  }
});
document.addEventListener('keydown', e => {
  if (e.target.tagName === 'TEXTAREA' || e.ctrlKey || e.metaKey || e.altKey) return;
  const m = {'1':0,'2':1,'3':2,'4':3,a:0,b:1,c:2,d:3}[e.key.toLowerCase()];
  const enter = e.key === 'Enter' && !(e.target.closest && e.target.closest('button'));
  if (S.view === 'run' && S.plan[S.si] === 'qcm') {
    const id = S.order[S.qi];
    if (m !== undefined) { S.qa[id] = m; render(); }
    else if (enter && S.qa[id] !== undefined) { e.preventDefault(); if (S.qi < S.order.length - 1) { S.qi++; render(); } else nextSection(); }
  } else if (S.view === 'quiz' && S.quiz && !S.quiz.done) {
    const sel = m !== undefined ? `[data-act=qpick][data-i="${m}"]` : enter ? '[data-act=qnext]' : null;
    const btn = sel && document.querySelector(sel); if (btn) { e.preventDefault(); btn.click(); }
  }
});
if (TTS) TTS.onState(({state}) => { speaking = state === 'speaking'; if (S.view === 'run' && S.plan[S.si] === 'listening') render(); });
if (MIC) {
  MIC.onState(({state}) => { listening = state === 'listening'; if (!listening) partial = ''; const btn = $('micbtn'); if (btn) { btn.classList.toggle('live', listening); btn.lastElementChild.textContent = listening ? t('run.stop') : t('run.speak'); } const p = $('partial'); if (p) p.textContent = partial; });
  MIC.onPartial(({text}) => { partial = text; const p = $('partial'); if (p) p.textContent = text; });
  MIC.onFinal(({text}) => {
    const st = S.s; st.text += (st.text && !/\s$/.test(st.text) ? ' ' : '') + text; partial = '';
    const ta = $('ta'); if (ta) { ta.value = st.text; ta.scrollTop = ta.scrollHeight; }
    const w = $('wc'); if (w) w.textContent = t('run.words', {n:words(st.text)});
    const p = $('partial'); if (p) p.textContent = '';
  });
}
render();
}
