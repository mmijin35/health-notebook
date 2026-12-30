/* 데이터: 기본 항목, 저장, 예전 기록 옮기기, 계정 동기화. 화면은 app.js, 종이 기록지는 sheet.js */
(() => {
const pad = n => String(n).padStart(2, '0');
const fmt = d => d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
const today = () => fmt(new Date());
const nowT = () => { const d = new Date(); return pad(d.getHours()) + ':' + pad(d.getMinutes()); };
const pd = s => { const [y, m, d] = String(s).split('-').map(Number); return new Date(y, m - 1, d); };
const addD = (s, n) => { const d = pd(s); d.setDate(d.getDate() + n); return fmt(d); };
const md = s => { const [, m, d] = String(s).split('-'); return +m + '/' + +d; };
const wd = s => '일월화수목금토'[pd(s).getDay()];
const dot = s => String(s || '').replace(/-/g, '.');
const between = (a, b) => Math.round((pd(b) - pd(a)) / 864e5);
const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
const r1 = x => Math.round(x * 10) / 10;
const num = v => { if (v === '' || v == null) return null; const x = +String(v).replace(',', '.'); return isFinite(x) ? x : null; };
const clone = o => o === undefined ? undefined : JSON.parse(JSON.stringify(o));
const obj = v => v && typeof v === 'object' && !Array.isArray(v) ? v : {};
const arr = v => Array.isArray(v) ? v : [];
const range = (a, b, s) => { const o = []; for (let i = 0; a + i * s <= b + 1e-9 && i < 200; i++) o.push(+(a + i * s).toFixed(2)); return o; };

/* ---------- 기본 항목 ---------- */
const SLOTS = ['아침', '점심', '저녁', '자기 전'];
const UNITS = ['mmHg', '회/분', '℃', '%', 'ml', '개', '회', '시간', '분', 'kg', 'g', 'mg/dL', '점', '그릇', '컵', '숟가락'];
const TFOODS = [
  { id: 't_feed', n: '콧줄식사', u: 'ml', sv: range(200, 600, 50) },
  { id: 't_water', n: '물', u: 'ml', sv: range(50, 500, 50) }];
const OFOODS = [
  { id: 'o_water', n: '물', u: 'ml', sv: range(50, 1000, 50) },
  { id: 'o_yog', n: '요플레', u: '개', sv: range(1, 10, 1) },
  { id: 'o_jelly', n: '단백질 젤리', u: '개', sv: range(1, 10, 1) },
  { id: 'o_porr', n: '죽', u: 'ml', sv: range(50, 1000, 50) },
  { id: 'o_juice', n: '과일주스', u: 'ml', sv: range(50, 1000, 50) },
  { id: 'o_etc', n: '기타', u: '', sv: [] }];
const LIB = {
  bp: { l: '혈압', t: 'bp', u: 'mmHg', lo: 90, hi: 140, dhi: 90, ic: 'heart' },
  pulse: { l: '맥박', t: 'series', u: '회/분', lo: 60, hi: 100, ic: 'pulse' },
  temp: { l: '체온', t: 'series', u: '℃', lo: 35.5, hi: 37.5, ic: 'thermo' },
  diet: { l: '식사량', t: 'diet', tube: TFOODS, oral: OFOODS, ic: 'utensils' },
  med: { l: '약 복용', t: 'checks', src: 'meds', o: SLOTS, ic: 'pill' },
  urine: { l: '소변', t: 'count', u: '회', sv: range(0, 20, 1), ic: 'drop' },
  stool: { l: '배변', t: 'stool', u: '회', sv: range(0, 10, 1), o: ['보통', '묽음', '설사', '딱딱함'], ic: 'toilet' },
  brush: { l: '양치', t: 'checks', o: SLOTS, ic: 'smile' },
  sputum: { l: '가래/기침', t: 'select', o: ['없음', '조금', '많음'], ic: 'lung' },
  cond: { l: '컨디션', t: 'select', o: ['매우 나쁨', '나쁨', '보통', '좋음', '매우 좋음'], ic: 'smile' },
  sleepq: { l: '수면상태', t: 'select', o: ['잘 주무심', '자주 깸', '거의 못 주무심', '낮에 많이 주무심'], ic: 'moon' },
  neb: { l: '네블라이저', t: 'times', u: '회', o: SLOTS, sv: range(1, 6, 1), ic: 'wave' },
  suction: { l: '석션 횟수', t: 'count', u: '회', sv: range(0, 30, 1), ic: 'tube' },
  sleep: { l: '수면', t: 'text', ph: '예) 밤 10시~새벽 5시, 중간에 두 번 깸. 낮잠 1시간', ic: 'moon' },
  memo: { l: '기타사항', t: 'text', ph: '오늘 달라진 점, 의료진에게 전할 내용', ic: 'note' },
  spo2: { l: '산소포화도', t: 'series', u: '%', lo: 95, ic: 'lung' },
  vomit: { l: '구토·역류', t: 'select', o: ['없음', '조금', '많음'], ic: 'wave' },
  tubecare: { l: '콧줄 관리', t: 'checks', o: ['위치 확인', '세척', '교체'], ic: 'tube' },
  skin: { l: '피부·욕창', t: 'select', o: ['이상 없음', '붉어짐', '상처', '악화'], ic: 'bandage' },
  pain: { l: '통증 (0~10)', t: 'series', u: '점', hi: 4, sv: range(0, 10, 1), ic: 'zap' },
  gluF: { l: '공복 혈당', t: 'series', u: 'mg/dL', lo: 70, hi: 130, ic: 'sugar' },
  gluP: { l: '식후 2시간 혈당', t: 'series', u: 'mg/dL', lo: 70, hi: 180, ic: 'sugar' },
  weight: { l: '체중', t: 'series', u: 'kg', ic: 'scale' },
  meal: { l: '식사', t: 'checks', o: ['아침', '점심', '저녁', '간식'], ic: 'utensils' },
  walk: { l: '운동·걷기', t: 'sum', u: '분', sv: range(10, 120, 10), ic: 'walk' }
};
const BASE = ['bp', 'pulse', 'temp', 'diet', 'med', 'urine', 'stool', 'brush', 'sputum', 'cond', 'sleepq', 'neb', 'suction', 'sleep', 'memo'];
const CHRONIC = ['bp', 'gluF', 'gluP', 'weight', 'med', 'meal', 'walk', 'cond', 'sleep', 'memo'];
const mk = (k, on = true) => Object.assign(clone(LIB[k]), { k, on });
const PRESETS = { care: ['기본 항목 (콧줄·와상 돌봄)', BASE], chronic: ['만성질환 (혈압·당뇨)', CHRONIC], none: ['빈 목록에서 직접 추가', []] };
const preset = p => PRESETS[p][1].map(k => mk(k));
const TYPES = { series: '측정값 (잰 시간마다)', sum: '양 (하루 합계)', count: '횟수 (하루 총 횟수)', select: '하나만 고르기', checks: '여러 개 체크', times: '때마다 체크 + 추가 횟수', stool: '횟수 + 상태 + 메모', bp: '혈압', diet: '경관식 + 경구식', text: '글로 적기' };

/* ---------- 저장소 ---------- */
const KEY = 'family_health_v2', OLD = 'family_health_v1';
const ls = { get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }, set(k, v) { try { localStorage.setItem(k, v); return true; } catch (e) { return false; } } };
const blank = () => ({ ver: 2, members: [], daily: {}, visits: [], rx: [], units: UNITS.slice(), unitsAt: 0, tomb: {}, backupAt: 0 });
let DB = blank(), saveOk = true, ver = 0, tmr = null;
const subs = new Set();
function flush() { clearTimeout(tmr); tmr = null; saveOk = ls.set(KEY, JSON.stringify(DB)); }
function changed(push = true) { ver++; if (!tmr) tmr = setTimeout(flush, 150); if (push) Cloud.kick(); subs.forEach(f => f(ver)); }
addEventListener('pagehide', () => tmr && flush());
document.addEventListener('visibilitychange', () => { if (document.hidden && tmr) flush(); });

const member = id => DB.members.find(m => m.id === id) || null;
const day = (mid, d) => obj(DB.daily[mid])[d] || null;
const dayV = (mid, d) => obj((day(mid, d) || {}).v);
function setVal(mid, date, k, val) {
  const dd = DB.daily[mid] = DB.daily[mid] || {}, old = dd[date] || { v: {}, f: {} }, at = Date.now();
  dd[date] = { v: { ...old.v, [k]: val === undefined ? null : val }, f: { ...old.f, [k]: at }, at };
  const m = member(mid); if (m && m.auto) { delete m.auto; m.at = at; }
  changed();
}
function setMember(id, patch) { DB.members = DB.members.map(m => { if (m.id !== id) return m; const n = { ...m, ...patch, at: Date.now() }; delete n.auto; return n; }); changed(); }
function addMember(m) { DB.members = [...DB.members, { conds: [], meds: [], fam: [], order: DB.members.length + 1, ...m, at: Date.now() }]; changed(); }
function putRow(list, row) { row = { ...row, at: Date.now() }; DB[list] = DB[list].some(x => x.id === row.id) ? DB[list].map(x => x.id === row.id ? row : x) : [...DB[list], row]; changed(); }
function delRow(list, id) { DB[list] = DB[list].filter(x => x.id !== id); DB.tomb[(list === 'rx' ? 'r.' : 'v.') + id] = Date.now(); changed(); }
function delMember(id) {
  const at = Date.now();
  Object.keys(obj(DB.daily[id])).forEach(d => { DB.tomb['d.' + id + '.' + d] = at; }); delete DB.daily[id];
  ['visits', 'rx'].forEach(l => { DB[l].filter(x => x.mid === id).forEach(x => { DB.tomb[(l === 'rx' ? 'r.' : 'v.') + x.id] = at; }); DB[l] = DB[l].filter(x => x.mid !== id); });
  DB.members = DB.members.filter(m => m.id !== id); DB.tomb['m.' + id] = at; changed();
}
function setUnits(u) { DB.units = u; DB.unitsAt = Date.now(); changed(); }

/* ---------- 예전 기록(v1) 옮기기: 원본은 지우지 않아요 ---------- */
const FNAME = { '물': 'o_water', '주스': 'o_juice', '과일주스': 'o_juice', '요플레': 'o_yog', '젤리': 'o_jelly', '단백질 젤리': 'o_jelly', '죽': 'o_porr', '기타': 'o_etc' };
const V1UNIT = { '물': 'ml', '주스': 'ml', '요플레': '개', '요플레(작은 것)': '개', '요플레(큰 것)': '개', '젤리': '개', '죽': '그릇', '기타': '' };
const V1LABEL = { bp: '혈압', pulse: '맥박', temp: '체온', med: '약 복용', urine: '소변', stool: '배변', brush: '양치', sputum: '가래·기침', cond: '컨디션', neb: '네블라이저', sleep: '수면', memo: '특이사항' };
const V1COND = ['매우 나쁨', '나쁨', '보통', '좋음', '매우 좋음'];
const total = v => arr(v).reduce((a, r) => a + (num(r && r.v) || 0), 0);
function mins(a, b) { const f = t => { const [h, m] = String(t).split(':').map(Number); return h * 60 + (m || 0); }; const x = ((f(b) - f(a)) % 1440 + 1440) % 1440; return (Math.floor(x / 60) + '시간' + (x % 60 ? ' ' + x % 60 + '분' : '')); }
function up1val(k, v, foods) {
  if (v == null) return v;
  if (k === 'urine') return Array.isArray(v) ? (v.length ? total(v) : null) : v;
  if (k === 'neb') return Array.isArray(v) ? (v.length ? { c: [], x: total(v) } : null) : v;
  if (k === 'stool' && typeof v === 'string') return v === '없음' ? { n: 0, s: [], m: '' } : { n: 1, s: [v === '정상' ? '보통' : v], m: '' };
  if (k === 'cond' && typeof v === 'number') return V1COND[v - 1] || null;
  if (k === 'sleep' && Array.isArray(v)) return v.map(p => p.a ? `${p.a}~${p.b} (${mins(p.a, p.b)})` : (p.h != null ? p.h : p.v) + '시간').join(', ') || null;
  return v;
}
function up1diet(v, foods) {
  const tube = [], oral = {};
  [['tube', 't_feed', '콧줄식사'], ['water', 't_water', '물']].forEach(([k, f, n]) => arr(v[k]).forEach(r => { if (r && num(r.v) != null) tube.push({ id: uid(), f, n, t: r.t || '', v: +r.v, u: 'ml' }); }));
  tube.sort((a, b) => a.t.localeCompare(b.t));
  const put = (n, x, u) => {
    if (x === '' || x == null) return;
    const isN = typeof x === 'number', std = OFOODS.find(f => f.id === FNAME[n]);
    const id = std && (!isN || std.u === u) ? std.id : 'x_' + n;
    const cur = oral[id];
    oral[id] = { n, u: isN ? u : '', v: cur && isN && typeof cur.v === 'number' ? r1(cur.v + x) : cur ? cur.v + ', ' + x : x };
  };
  if (Array.isArray(v.oral)) v.oral.forEach(r => { if (!r) return; if (r.f && r.v != null) put(r.f, +r.v, r.u ?? V1UNIT[r.f] ?? ''); else if (r.f) put('기타', [r.x, r.a].filter(Boolean).join(' '), ''); else if (num(r.v) != null) put('경구식(이전 기록)', +r.v, 'ml'); });
  else Object.entries(obj(v.oral)).forEach(([n, x]) => put(n, x, (foods.find(f => f.n === n) || {}).u ?? V1UNIT[n] ?? ''));
  arr(v.yogurt).forEach(r => put('요플레', +r.v, '개'));
  return tube.length || Object.keys(oral).length ? { tube, oral } : null;
}
function fromV1(o) {
  const db = blank(), units = new Set(UNITS);
  db.backupAt = o.backupAt || 0;
  arr(o.members).forEach((m, mi) => {
    const its = arr(m.items), days = obj(obj(o.daily)[m.id]), by = k => its.find(i => i.k === k);
    const oralIt = by('oral'), foods = arr(oralIt && oralIt.foods);
    const used = new Set(), out = {};
    Object.entries(days).forEach(([d, doc]) => {
      const v = obj(doc && doc.v), at = (doc && doc.at) || 1, nv = {}, f = {};
      Object.entries(v).forEach(([k, x]) => { if (['tube', 'water', 'oral', 'yogurt'].includes(k)) return; const y = up1val(k, x); if (y != null && !(Array.isArray(y) && !y.length) && y !== '') { nv[k] = y; f[k] = at; used.add(k); } });
      const diet = up1diet(v, foods); if (diet) { nv.diet = diet; f.diet = at; used.add('diet'); }
      if (Object.keys(nv).length) out[d] = { v: nv, f, at };
    });
    db.daily[m.id] = out;
    const conv = (it) => {
      const base = LIB[it.k] ? mk(it.k) : { k: it.k, on: true, ic: it.ic || 'clip' };
      if (!LIB[it.k]) base.t = it.t === 'num' ? ((it.agg || 'sum') === 'sum' ? 'sum' : 'series') : it.t === 'scale' ? 'select' : it.t === 'sleep' ? 'text' : it.t === 'intake' ? 'text' : it.t;
      if (base.t === 'select' && it.t === 'scale') base.o = V1COND.slice();
      ['lo', 'hi', 'dhi', 'src'].forEach(p => { if (it[p] !== undefined) base[p] = it[p]; else if (['lo', 'hi', 'dhi'].includes(p)) delete base[p]; });
      if (it.u && base.t !== 'text') { base.u = it.u; units.add(it.u); }
      if (arr(it.o).length && !(it.k === 'stool' && it.t === 'select')) base.o = it.o.slice();
      if (arr(it.sv).length) base.sv = it.sv.slice();
      if (it.l && it.l !== V1LABEL[it.k]) base.l = it.l;
      return base;
    };
    let items;
    if (by('tube') || by('oral') || by('water')) {
      items = BASE.map(k => {
        if (k !== 'diet') return by(k) ? conv(by(k)) : mk(k);
        const d = mk('diet'), tb = by('tube');
        if (tb && arr(tb.sv).length) d.tube[0].sv = tb.sv.slice();
        const wt = by('water'); if (wt && arr(wt.sv).length) d.tube[1].sv = wt.sv.slice();
        foods.forEach(f => { if (!(f.n in V1UNIT) && !FNAME[f.n]) { d.oral.splice(-1, 0, { id: 'x_' + f.n, n: f.n, u: f.u || '', sv: arr(f.sv).length ? f.sv.slice() : f.u === 'ml' ? range(50, 1000, 50) : f.u ? range(1, 10, 1) : [] }); if (f.u) units.add(f.u); } });
        return d;
      });
      its.forEach(it => { if (BASE.includes(it.k) || ['tube', 'water', 'oral', 'yogurt'].includes(it.k)) return; const c = conv(it); c.on = used.has(it.k) || !LIB[it.k]; items.push(c); });
    } else {
      items = its.map(conv);
      BASE.forEach(k => { if (!items.some(i => i.k === k)) items.push(mk(k, false)); });
    }
    const nm = { ...m, items, order: m.order || mi + 1, at: m.at || 1 };
    if (!m.name && !Object.keys(out).length && !arr(m.meds).length && !arr(m.conds).length) nm.auto = true;
    db.members.push(nm);
  });
  db.visits = arr(o.visits).filter(v => v && v.id).map(v => ({ at: 1, ...v }));
  db.units = [...units]; return db;
}
function normalize(d) { const b = Object.assign(blank(), d); ['members', 'visits', 'rx', 'units'].forEach(k => { b[k] = arr(b[k]); }); b.daily = obj(b.daily); b.tomb = obj(b.tomb); return b; }
function load() {
  try {
    const s = ls.get(KEY); if (s) { DB = normalize(JSON.parse(s)); return; }
    const o = ls.get(OLD); if (o) { const d = JSON.parse(o); if (d && Array.isArray(d.members)) { DB = fromV1(d); flush(); } }
  } catch (e) { /* 읽을 수 없으면 새로 시작 */ }
  if (!DB.members.length) { DB.members = [{ id: uid(), name: '', items: preset('care'), conds: [], meds: [], fam: [], order: 1, auto: true, at: 1 }]; flush(); }
}

/* ---------- 합치기 (백업 가져오기, 다른 기기) ---------- */
function mergeDay(a, b) {
  if (!a) return b; const v = { ...a.v }, f = { ...obj(a.f) };
  Object.keys(obj(b.v)).forEach(k => { const ta = f[k] || (k in v ? a.at || 0 : -1), tb = obj(b.f)[k] || b.at || 0; if (tb > ta) { v[k] = b.v[k]; f[k] = tb; } });
  const mine = Object.keys(v).some(k => (f[k] || 0) > (obj(b.f)[k] || (k in obj(b.v) ? b.at || 0 : -1))); /* 이 기기에만 있는 새 값이 있으면 다시 올리도록 */
  const at = Math.max(a.at || 0, b.at || 0); return { v, f, at: mine && (b.at || 0) >= (a.at || 0) ? at + 1 : at };
}
function recs() {
  const o = new Map();
  DB.members.forEach(m => { if (!m.auto) o.set('m.' + m.id, { at: m.at || 1, body: m }); });
  Object.entries(DB.daily).forEach(([mid, dd]) => Object.entries(obj(dd)).forEach(([d, x]) => o.set('d.' + mid + '.' + d, { at: x.at || 1, body: { v: x.v, f: obj(x.f) } })));
  DB.visits.forEach(v => o.set('v.' + v.id, { at: v.at || 1, body: v })); DB.rx.forEach(v => o.set('r.' + v.id, { at: v.at || 1, body: v }));
  if (DB.unitsAt) o.set('units', { at: DB.unitsAt, body: { list: DB.units } });
  Object.entries(DB.tomb).forEach(([k, at]) => { const c = o.get(k); if (!c || c.at <= at) o.set(k, { at, del: true, body: null }); });
  return o;
}
function take(key, r) { /* 들어온 기록 하나를 합침 */
  const at = +r.at || 0, body = r.body, [t, id, d] = key.split('.');
  if (r.del) {
    if ((DB.tomb[key] || 0) >= at) return; const cur = recs().get(key); if (cur && !cur.del && cur.at > at) return;
    DB.tomb[key] = at;
    if (t === 'm') DB.members = DB.members.filter(m => m.id !== id); else if (t === 'd') { if (DB.daily[id]) delete DB.daily[id][d]; } else if (t === 'v') DB.visits = DB.visits.filter(x => x.id !== id); else if (t === 'r') DB.rx = DB.rx.filter(x => x.id !== id);
    return;
  }
  if ((DB.tomb[key] || 0) >= at || !body) return;
  const put = l => { const c = DB[l].find(x => x.id === id); if (!c) DB[l] = [...DB[l], { ...body, id, at }]; else if ((c.at || 0) < at) DB[l] = DB[l].map(x => x.id === id ? { ...body, id, at } : x); };
  if (t === 'units') { if (at > (DB.unitsAt || 0)) { DB.units = arr(body.list); DB.unitsAt = at; } }
  else if (t === 'm') { put('members'); DB.members = DB.members.filter(m => !m.auto).sort((a, b) => (a.order || 0) - (b.order || 0)); }
  else if (t === 'v') put('visits'); else if (t === 'r') put('rx');
  else if (t === 'd' && d) { const dd = DB.daily[id] = DB.daily[id] || {}; dd[d] = mergeDay(dd[d], { v: obj(body.v), f: obj(body.f), at }); }
}
function importBackup(txt) {
  let d = JSON.parse(txt); if (!d || !Array.isArray(d.members)) throw new Error('bad');
  d = d.ver === 2 ? normalize(d) : fromV1(d);
  const keep = DB; DB = d; const inc = recs(); DB = keep;
  inc.forEach((r, k) => { if (!r.del) { if (DB.tomb[k]) { r = { ...r, at: Math.max(r.at, DB.tomb[k] + 1) }; } take(k, r); } });
  changed();
}

/* ---------- 내 Claude 계정에 저장 (켰을 때만) ---------- */
const FLAG = 'fh_cloud';
const Cloud = {
  state: 'none', /* none: 이 환경에서 안 됨, ask, off, wait, on, err */
  col: null, seen: new Map(), t: null, busy: false, ready: false, again: false, unsub: null,
  set(s) { if (this.state !== s) { this.state = s; subs.forEach(f => f(++ver)); } },
  async start() {
    try {
      if (!window.claude || !claude.use) return;
      const [db, user] = await Promise.all([claude.use('db'), claude.use('user')]); if (!db || !user) return;
      const id = await user.id(); if (!id) return;
      this.col = db.collection('data/users/' + id);
      const f = ls.get(FLAG); if (f === '1') return this.on(); if (f === '0') return this.set('off');
      const s = await this.col.limit(1).get(); if (!s.empty) return this.on();
      this.set('ask');
    } catch (e) { this.set(this.col ? 'ask' : 'none'); }
  },
  on() {
    if (!this.col || this.unsub) return; ls.set(FLAG, '1'); this.set('wait');
    this.unsub = this.col.onSnapshot(s => {
      s.docChanges().forEach(c => { const r = c.doc.data(); if (c.type === 'removed' || !r) return; if (!s.metadata.fromCache || !this.seen.has(c.doc.id)) { if (!c.doc.metadata.hasPendingWrites) this.seen.set(c.doc.id, r.at); } take(c.doc.id, r); });
      changed(false);
      if (!s.metadata.fromCache) { this.ready = true; if (this.state !== 'on') this.set('on'); this.kick(); }
    }, () => { this.unsub = null; this.ready = false; this.set('err'); });
  },
  off() { ls.set(FLAG, '0'); if (this.unsub) this.unsub(); this.unsub = null; this.ready = false; this.set('off'); },
  kick() { if (!this.ready) return; clearTimeout(this.t); this.t = setTimeout(() => this.push(), 900); },
  async push() {
    if (this.busy) { this.again = true; return; } this.busy = true;
    try {
      for (const [k, r] of recs()) {
        const s = this.seen.get(k); if (s != null && s >= r.at) continue; if (!this.ready) break;
        await this.col.doc(k).set(r.del ? { at: r.at, del: true } : { at: r.at, body: clone(r.body) }); this.seen.set(k, r.at);
      }
      if (this.ready) this.set('on');
    } catch (e) { this.set('err'); if (e && (e.code === 'unavailable' || e.code === 'resource_exhausted')) { clearTimeout(this.t); this.t = setTimeout(() => this.push(), 20000); } }
    this.busy = false; if (this.again) { this.again = false; this.kick(); }
  }
};

/* ---------- 값 다루기 ---------- */
const has = (it, v) => {
  if (v == null || v === '') return false; if (Array.isArray(v)) return v.length > 0; if (typeof v === 'string') return v.trim() !== '';
  if (it && it.t === 'diet') return arr(v.tube).length > 0 || Object.values(obj(v.oral)).some(x => x && x.v !== '' && x.v != null);
  if (it && it.t === 'times') return arr(v.c).length > 0 || +v.x > 0;
  if (it && it.t === 'stool') return v.n != null || arr(v.s).length > 0 || !!v.m; return true;
};
const out1 = (it, x) => x != null && ((num(it.lo) != null && x < +it.lo) || (num(it.hi) != null && x > +it.hi));
const isSer = it => it.t === 'bp' || it.t === 'series';
const rds = v => arr(v).filter(Boolean).slice().sort((a, b) => String(a.t).localeCompare(String(b.t)));
const rdT = (it, r) => it.t === 'bp' ? r.s + '/' + r.d : String(r.v);
const rdHot = (it, r) => it.t === 'bp' ? out1(it, +r.s) || (num(it.dhi) != null && +r.d > +it.dhi) : out1(it, +r.v);
const medSlots = m => { const o = []; arr(m && m.meds).forEach(r => { if (!r || !r.a) return; const ts = String(r.c || '').split(/[,·/]|\s및\s/).map(s => s.trim()).filter(Boolean); ts.length ? ts.forEach(t => o.push(r.a + ' · ' + t)) : o.push(r.a); }); return o; };
const optsOf = (it, m) => { if (it.src === 'meds') { const o = medSlots(m); if (o.length) return o; } return arr(it.o); };
const daily = (it, v) => { /* 하루 숫자 하나로 볼 수 있는 항목 */
  if (!has(it, v)) return null; if (it.t === 'sum') return r1(total(v)); if (it.t === 'count') return +v; if (it.t === 'times') return arr(v.c).length + (+v.x || 0); if (it.t === 'stool') return +v.n || 0; return null;
};
const foodName = (it, sec, id, r) => (arr(it[sec]).find(f => f.id === id) || {}).n || (r && r.n) || '음식';
function dietSum(it, v) { /* 음식별 하루 합계 */
  const o = [], t = new Map(); v = obj(v);
  arr(v.tube).forEach(r => { const k = r.f + '|' + r.u, c = t.get(k) || { sec: 'tube', id: r.f, n: foodName(it, 'tube', r.f, r), u: r.u || '', v: 0, c: 0 }; c.v = r1(c.v + (+r.v || 0)); c.c++; t.set(k, c); });
  o.push(...t.values());
  const ord = arr(it.oral).map(f => f.id), idx = k => { const i = ord.indexOf(k); return i < 0 ? 99 : i; };
  Object.entries(obj(v.oral)).sort((a, b) => idx(a[0]) - idx(b[0])).forEach(([id, r]) => { if (r && r.v !== '' && r.v != null) o.push({ sec: 'oral', id, n: foodName(it, 'oral', id, r), u: r.u || '', v: r.v }); });
  return o;
}
function short(it, v) { /* 표·복사용 한 줄 */
  if (!has(it, v)) return '-';
  if (isSer(it)) return rds(v).map(r => rdT(it, r) + (r.t ? '(' + r.t + ')' : '')).join(', ');
  if (it.t === 'diet') return dietSum(it, v).map(x => (x.sec === 'tube' ? '콧줄 ' : '') + x.n + ' ' + x.v + x.u).join(', ');
  if (it.t === 'checks') return v.join('·'); if (it.t === 'select' || it.t === 'text') return String(v);
  let s = daily(it, v) + (it.u || ''); if (it.t === 'stool') s += (arr(v.s).length ? ' ' + v.s.join('·') : '') + (v.m ? ' (' + v.m + ')' : ''); return s;
}
load();
window.FH = { get db() { return DB; }, get saveOk() { return saveOk; }, subs, Cloud, LIB, BASE, PRESETS, TYPES, UNITS, SLOTS, mk, preset, ls, flush, changed, member, day, dayV, setVal, setMember, addMember, putRow, delRow, delMember, setUnits, importBackup, fromV1,
  pad, fmt, today, nowT, pd, addD, md, wd, dot, between, uid, r1, num, clone, obj, arr, range, has, out1, isSer, rds, rdT, rdHot, medSlots, optsOf, daily, dietSum, foodName, short, total };
Cloud.start();
})();
