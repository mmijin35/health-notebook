/* 화면 (React + htm: 빌드 없이 이 파일을 바로 고칠 수 있어요) */
(() => {
const { useState, useEffect, useRef, useReducer, useMemo } = React, tpl = htm.bind(React.createElement), html = (...a) => { const r = tpl(...a); return Array.isArray(r) ? React.createElement(React.Fragment, null, ...r) : r; };
const F = FH, { arr, obj, num, uid, md, wd, dot, today, nowT, addD, has, isSer, rds, rdT, rdHot, optsOf, daily, dietSum, short, LIB, BASE, TYPES, r1, total, clone, range } = F;
const IP = {
 heart:'M19 14c1.5-1.5 3-3.2 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.8 0-3 .5-4.5 2-1.5-1.5-2.7-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4 3 5.5l7 7ZM3.2 12H8l1.5-3 3 6 1.5-3h6.8', pulse:'M22 12h-4l-3 9L9 3l-3 9H2', thermo:'M14 4v10.5a4 4 0 1 1-4 0V4a2 2 0 0 1 4 0Z',
 drop:'M12 22a7 7 0 0 0 7-7c0-2-1-3.9-3-5.5S12.5 5.5 12 2.5c-.5 3-2 4.9-4 6.5S5 13 5 15a7 7 0 0 0 7 7Z', lung:'M12 4v8M7 7c-2 1.5-4 5-4 9 0 2 1 3 2.5 3S9 18 9 16v-6c0-1.5-1-3-2-3ZM17 7c2 1.5 4 5 4 9 0 2-1 3-2.5 3S15 18 15 16v-6c0-1.5 1-3 2-3Z',
 tube:'M5 3v8a7 7 0 0 0 14 0V7M19 7a2 2 0 1 0 0-4 2 2 0 0 0 0 4', utensils:'M3 2v7c0 1.1.9 2 2 2h2a2 2 0 0 0 2-2V2M6 2v20M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7', pill:'m10.5 20.5 10-10a4.95 4.95 0 1 0-7-7l-10 10a4.95 4.95 0 1 0 7 7ZM8.5 8.5l7 7',
 moon:'M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z', smile:'M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20ZM8 14s1.5 2 4 2 4-2 4-2M9 9h.01M15 9h.01', toilet:'M7 12h13a1 1 0 0 1 1 1 5 5 0 0 1-5 5h-.6l.7 3H8l.6-3A6 6 0 0 1 4 12h3ZM7 12V3H4v9', wave:'M2 12c2-3 4-3 6 0s4 3 6 0 4-3 6 0M2 18c2-3 4-3 6 0s4 3 6 0 4-3 6 0M2 6c2-3 4-3 6 0s4 3 6 0 4-3 6 0',
 bandage:'M4 14 14 4a4 4 0 0 1 6 6L10 20a4 4 0 0 1-6-6ZM10 10h.01M14 14h.01M10 14h.01M14 10h.01', zap:'M13 2 3 14h9l-1 8 10-12h-9l1-8Z', scale:'M3 7a4 4 0 0 1 4-4h10a4 4 0 0 1 4 4v10a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4ZM8 9a5 5 0 0 1 8 0ZM12 9l1-2', sugar:'M12 20a6 6 0 1 0 0-12 6 6 0 0 0 0 12ZM12 2v4M12 11v3l2 1',
 walk:'M13 6a2 2 0 1 0 0-4 2 2 0 0 0 0 4M9 20l3-6 3 2v5M6 12l2-4 4-1 3 3 3 1', note:'M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7ZM14 2v6h6M8 13h8M8 17h5', clip:'M9 2h6v4H9ZM15 4h3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h3M9 14l2 2 4-4', star:'m12 2 3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1Z',
 check:'M20 6 9 17l-5-5', chart:'M3 3v18h18M7 15l4-4 3 3 5-6', hosp:'M12 6v4M10 8h4M14 22v-4a2 2 0 0 0-4 0v4M6 22V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v17M6 12H4a2 2 0 0 0-2 2v8h20v-8a2 2 0 0 0-2-2h-2', user:'M12 13a5 5 0 1 0 0-10 5 5 0 0 0 0 10M20 21a8 8 0 0 0-16 0', siren:'M7 18v-6a5 5 0 1 1 10 0v6M4 21h16v-3H4ZM12 2v1M3 9h1M20 9h1',
 plus:'M12 5v14M5 12h14', minus:'M5 12h14', left:'m15 18-6-6 6-6', right:'m9 18 6-6-6-6', up:'m18 15-6-6-6 6', down:'m6 9 6 6 6-6', x:'M18 6 6 18M6 6l12 12', edit:'M12 20h9M16.4 3.6a2.1 2.1 0 1 1 3 3L7 19l-4 1 1-4Z', trash:'M3 6h18M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2',
 gear:'M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6ZM19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-2.9 1.2V21a2 2 0 1 1-4 0v-.1A1.7 1.7 0 0 0 7 19.7l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1A1.7 1.7 0 0 0 3 14H3a2 2 0 1 1 0-4h.1A1.7 1.7 0 0 0 4.300 7l-.1-.1a2 2 0 1 1 2.800-2.800l.1.1A1.7 1.7 0 0 0 10 3.100V3a2 2 0 1 1 4 0v.1a1.700 1.700 0 0 0 2.900 1.200l.1-.1a2 2 0 1 1 2.800 2.800l-.1.1A1.700 1.700 0 0 0 20.900 10H21a2 2 0 1 1 0 4h-.1a1.700 1.700 0 0 0-1.500 1Z',
 cam:'M4 7h3l2-3h6l2 3h3a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2ZM12 17a4 4 0 1 0 0-8 4 4 0 0 0 0 8', cal:'M5 4h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2ZM16 2v4M8 2v4M3 10h18', copy:'M11 9h9a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-9a2 2 0 0 1-2-2v-9a2 2 0 0 1 2-2ZM5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1', alert:'m21.700 18-8-14a2 2 0 0 0-3.400 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.700-3ZM12 9v4M12 17h.01', dna:'M2 15c6.700-6 13.300 0 20-6M2 9c6.700 6 13.300 0 20 6', save:'M12 3v12M7 10l5 5 5-5M5 21h14'
};
const ICONS = ['heart', 'pulse', 'thermo', 'drop', 'lung', 'tube', 'utensils', 'pill', 'moon', 'smile', 'toilet', 'wave', 'bandage', 'zap', 'scale', 'sugar', 'walk', 'note', 'clip', 'star'];
const I = ({ n }) => html`<svg className="i" viewBox="0 0 24 24" aria-hidden="true"><path d=${IP[n] || IP.clip} /></svg>`;
const Ico = ({ n }) => html`<span className="ico"><${I} n=${n} /></span>`;

/* ---------- 공통 ---------- */
let UI = {}; /* toast, open(sheet), close */
const caps = {}; const cap = n => caps[n] = caps[n] || (async () => { try { return window.claude && claude.use ? await claude.use(n) : null; } catch (e) { return null; } })();
/* Claude 밖(깃허브 페이지 등): 휴대폰은 공유 창, 그 밖에는 내려받기 */
async function saveHere(filename, data) {
  if (/Android|iPhone|iPad|iPod/i.test(navigator.userAgent) && navigator.canShare) {
    const file = new File([data], filename, { type: data.type });
    if (navigator.canShare({ files: [file] })) try { await navigator.share({ files: [file] }); return true; } catch (e) { if (e && e.name === 'AbortError') { UI.toast('저장하지 않았어요.'); return false; } }
  }
  const a = document.createElement('a'), url = URL.createObjectURL(data); a.href = url; a.download = filename; document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(url), 60000); return true;
}
async function saveFile(filename, data) { const d = await cap('downloads'); if (!d && !window.claude) return saveHere(filename, data); if (!d) { UI.toast('여기서는 파일을 저장할 수 없어요. Claude에 로그인한 상태로 열어 주세요.'); return false; } try { await d.save({ filename, data }); return true; } catch (e) { UI.toast('저장하지 않았어요.'); return false; } }
const Opt = ({ on, onClick, children, ...p }) => html`<button type="button" className="opt" aria-pressed=${!!on} onClick=${onClick} ...${p}>${on && html`<${I} n="check" />`}${children}</button>`;
const Link = ({ i, onClick, children }) => html`<button type="button" className="link" onClick=${onClick}><${I} n=${i || 'edit'} />${children}</button>`;
/* 선택값 + 직접 입력 */
function Pick({ v, sv, u, ph, onPick, label }) {
  const [dir, setDir] = useState(false), [tx, setTx] = useState(''), has0 = v !== '' && v != null;
  if (!arr(sv).length || dir) { const done = () => { if (dir) setDir(false); }; return html`<input inputMode="decimal" aria-label=${label} autoFocus=${dir} placeholder=${u || '숫자'} value=${dir ? tx : has0 ? v : ''} onChange=${e => { const s = e.target.value.replace(',', '.'); if (dir) setTx(s); else if (/^\d*\.?\d*$/.test(s)) onPick(s === '' ? '' : s.endsWith('.') ? s : +s); }} onBlur=${() => { if (dir) { const x = num(tx); if (x != null) onPick(x); } else if (typeof v === 'string' && v) onPick(num(v) ?? ''); done(); }} onKeyDown=${e => e.key === 'Enter' && e.target.blur()} />`; }
  const l = has0 && !sv.includes(+v) ? [...sv, +v].sort((a, b) => a - b) : sv;
  return html`<select aria-label=${label} value=${has0 ? String(v) : ''} onChange=${e => { const s = e.target.value; if (s === 'x') { setTx(''); setDir(true); } else onPick(s === '' ? '' : +s); }}><option value="">${ph}</option>${l.map(x => html`<option key=${x} value=${String(x)}>${x}${u ? ' ' + u : ''}</option>`)}<option value="x">직접 입력</option></select>`;
}
function Text({ v, onSave, area, ...p }) { /* 치는 대로 저장 */
  const [t, setT] = useState(v || ''), last = useRef(v || ''); useEffect(() => { if ((v || '') !== last.current) { last.current = v || ''; setT(v || ''); } }, [v]);
  const ch = e => { setT(e.target.value); last.current = e.target.value; onSave(e.target.value); };
  return area ? html`<textarea value=${t} onChange=${ch} ...${p} />` : html`<input value=${t} onChange=${ch} ...${p} />`;
}

/* ---------- 항목 입력 (오늘 화면과 사진 확인 화면이 함께 씀) ---------- */
function Editor({ it, v, set, m }) {
  const [t, setT] = useState(''), [a, setA] = useState(''), [b, setB] = useState(''), [fd, setFd] = useState(null), dref = useRef();
  const time = html`<input type="time" aria-label="시간" value=${t || nowT()} onChange=${e => setT(e.target.value)} />`, plus = html`<button className="btn pri sq" aria-label="추가"><${I} n="plus" /></button>`;
  const push = (row, sort) => { const l = [...arr(v), { t: t || nowT(), ...row }]; set(rds(l)); setT(''); setA(''); setB(''); };
  const bad = () => UI.toast('숫자를 입력해 주세요');
  if (it.t === 'bp') return html`<form className="add" onSubmit=${e => { e.preventDefault(); const s = num(a), d = num(b); if (s == null || d == null) return bad(); push({ s, d }); e.target.querySelector('button').focus(); }}>${time}
    <input inputMode="numeric" aria-label="수축기" placeholder="수축기" value=${a} onChange=${e => { setA(e.target.value); if (/^[12]\d\d$/.test(e.target.value)) dref.current.focus(); }} /><span>/</span><input ref=${dref} inputMode="numeric" aria-label="이완기" placeholder="이완기" value=${b} onChange=${e => setB(e.target.value)} />${plus}</form>`;
  if (it.t === 'series' || it.t === 'sum') return html`<form className="add" onSubmit=${e => { e.preventDefault(); const x = num(a); if (x == null) return bad(); push({ v: x }); }}>${time}<${Pick} label=${it.l} v=${a} sv=${it.sv} u=${it.u} ph=${(it.u || '값') + ' 선택'} onPick=${setA} />${plus}</form>`;
  if (it.t === 'checks') { const o = optsOf(it, m), s = arr(v); return html`<div className="opts">${o.map(x => html`<${Opt} key=${x} on=${s.includes(x)} onClick=${() => set(s.includes(x) ? s.filter(y => y !== x) : [...s, x])}>${x}<//>`)}</div>`; }
  if (it.t === 'select') return html`<div className="opts">${optsOf(it, m).map(x => html`<${Opt} key=${x} on=${v === x} onClick=${() => set(v === x ? null : x)}>${x}<//>`)}</div>`;
  if (it.t === 'count') return html`<div className="line">하루 총<${Pick} label=${it.l + ' 하루 총 횟수'} v=${v} sv=${it.sv} u=${it.u} ph="횟수 선택" onPick=${x => set(x === '' ? null : x)} /></div>`;
  if (it.t === 'times') { const o = obj(v), c = arr(o.c); return html`<div className="opts">${optsOf(it, m).map(x => html`<${Opt} key=${x} on=${c.includes(x)} onClick=${() => set({ ...o, c: c.includes(x) ? c.filter(y => y !== x) : [...c, x] })}>${x}<//>`)}</div>
    <div className="line">추가로<${Pick} label="추가 횟수" v=${+o.x || ''} sv=${it.sv} u=${it.u || '회'} ph="추가 없음" onPick=${x => set({ ...o, c, x: x === '' ? 0 : x })} /></div>`; }
  if (it.t === 'stool') { const o = obj(v), s = arr(o.s); return html`<div className="line">하루 총<${Pick} label="배변 횟수" v=${o.n} sv=${it.sv} u=${it.u || '회'} ph="횟수 선택" onPick=${x => set({ ...o, n: x === '' ? null : x })} /></div>
    <div className="opts">${optsOf(it, m).map(x => html`<${Opt} key=${x} on=${s.includes(x)} onClick=${() => set({ ...o, s: s.includes(x) ? s.filter(y => y !== x) : [...s, x] })}>${x}<//>`)}</div>
    <div className="line">메모<${Text} v=${o.m} onSave=${x => set({ ...o, m: x })} placeholder="예) 양이 많음, 색이 검음" aria-label="배변 메모" /></div>`; }
  if (it.t === 'diet') {
    const o = { tube: arr(obj(v).tube), oral: obj(obj(v).oral) }, tf = arr(it.tube), f = tf.find(x => x.id === fd) || tf[0];
    const setO = (x, n) => { const r = { ...o.oral }; if (n === '' || n == null) delete r[x.id]; else r[x.id] = { n: x.n, u: x.u, v: n }; set({ ...o, oral: r }); };
    const old = Object.entries(o.oral).filter(([id]) => !arr(it.oral).some(x => x.id === id));
    return html`${tf.length > 0 && html`<div className="dgrp"><h4>경관식 (콧줄)</h4>
      <div className="opts">${tf.map(x => html`<${Opt} key=${x.id} on=${x.id === f.id} onClick=${() => { setFd(x.id); setA(''); }}>${x.n}<//>`)}</div>
      <form className="add" style=${{ flexWrap: 'nowrap' }} onSubmit=${e => { e.preventDefault(); const x = num(a); if (x == null) return UI.toast(f.n + ' 양을 골라 주세요'); set({ ...o, tube: rds([...o.tube, { id: uid(), f: f.id, n: f.n, u: f.u, t: t || nowT(), v: x }]) }); setA(''); setT(''); }}>${time}<${Pick} key=${f.id} label=${f.n + ' 양'} v=${a} sv=${f.sv} u=${f.u} ph=${f.n + ' 양'} onPick=${setA} />${plus}</form></div>`}
      <div className="dgrp"><h4>경구식 <span className="sub">하루 동안 드신 양</span></h4>
      ${arr(it.oral).map(x => { const c = o.oral[x.id], cv = c && c.v, st = x.u === 'ml' ? (x.sv && x.sv.length > 1 ? r1(x.sv[1] - x.sv[0]) : 50) : (x.sv && x.sv.length > 1 ? r1(x.sv[1] - x.sv[0]) : 1), n = num(cv) || 0;
        return x.u ? html`<div className="frow" key=${x.id}><span className="n">${x.n}<small>${x.u}</small></span><button type="button" className="ib" aria-label=${x.n + ' 줄이기'} disabled=${!n} onClick=${() => setO(x, n - st > 0 ? r1(n - st) : null)}><${I} n="minus" /></button><${Pick} label=${x.n + ' 하루 양'} v=${typeof cv === 'number' ? cv : ''} sv=${x.sv} u=${x.u} ph="안 드심" onPick=${y => setO(x, y)} /><button type="button" className="ib" aria-label=${x.n + ' 늘리기'} onClick=${() => setO(x, r1(n + st))}><${I} n="plus" /></button></div>`
          : html`<div className="frow tx" key=${x.id}><span className="n">${x.n}</span><${Text} v=${cv == null ? '' : String(cv)} onSave=${y => setO(x, y)} placeholder="무엇을 얼마나" aria-label=${x.n} /></div>`; })}
      ${old.map(([id, r]) => html`<div className="frow tx" key=${id} style=${{ gridTemplateColumns: 'minmax(0,1fr) 44px' }}><span>${r.n} ${r.v}${r.u} <small className="sub">예전 음식</small></span><button type="button" className="ib" aria-label=${r.n + ' 지우기'} onClick=${() => setO({ id }, null)}><${I} n="x" /></button></div>`)}</div>`;
  }
  return html`<${Text} area v=${v} onSave=${set} placeholder=${it.ph || '자유롭게 적어 주세요'} aria-label=${it.l} />`;
}
function Result({ it, v, set, m }) {
  if (it.t === 'text') return null;
  if (!has(it, v)) return html`<div className="res none">아직 기록 전</div>`;
  const rm = (l, r) => l.filter(x => x !== r), del = (fn, n) => set && html`<button type="button" aria-label=${n + ' 지우기'} onClick=${fn}><${I} n="x" /></button>`;
  if (isSer(it) || it.t === 'sum') { const l = rds(v); return html`<div className="res">${it.t === 'sum' ? html`<span className="k">하루 합계</span><span className="big">${r1(total(v))} ${it.u}</span>` : html`<span className="k">잰 시간 순서 · ${l.length}회${it.u ? ' · ' + it.u : ''}</span>`}
    <div className="rds">${l.map((r, i) => html`<span key=${i} className=${'rd ' + (rdHot(it, r) && isSer(it) ? 'hot ' : '') + (set ? '' : 'p')}><small>${r.t}</small><b>${rdT(it, r)}</b>${del(() => set(rm(v, r)), rdT(it, r))}</span>`)}</div></div>`; }
  if (it.t === 'diet') { const s = dietSum(it, v), tb = s.filter(x => x.sec === 'tube'), or = s.filter(x => x.sec === 'oral'); return html`<div className="res"><span className="k full">하루 합계</span>
    ${tb.map(x => html`<span key=${x.id + x.u} className="full"><span className="k">경관식 ${x.n} </span><span className="big">${x.v}${x.u}</span> <span className="k">${x.c}번</span></span>`)}
    ${tb.length > 0 && html`<div className="rds">${rds(v.tube).map(r => html`<span className=${'rd' + (set ? '' : ' p')} key=${r.id}><small>${r.t} ${F.foodName(it, 'tube', r.f, r)}</small><b>${r.v}</b>${del(() => set({ ...v, tube: rm(v.tube, r) }), r.n)}</span>`)}</div>`}
    ${or.length > 0 && html`<span className="k full">경구식</span>`}${or.map(x => html`<span key=${x.id}><span className="k">${x.n} </span><span className=${'big' + (x.u ? '' : ' t')}>${x.v}${x.u}</span></span>`)}</div>`; }
  if (it.t === 'checks') return html`<div className="res"><span className="k">체크 ${v.length}/${Math.max(optsOf(it, m).length, v.length)}</span><span className="big t">${v.join(' · ')}</span></div>`;
  if (it.t === 'select') return html`<div className="res"><span className="big t">${v}</span></div>`;
  const o = obj(v); return html`<div className="res"><span className="k">하루 총</span><span className="big">${daily(it, v)}${it.u || '회'}</span>${it.t === 'times' && html`<span>${[...arr(o.c), +o.x ? '추가 ' + o.x + '회' : ''].filter(Boolean).join(' · ')}</span>`}${it.t === 'stool' && html`<span>${arr(o.s).join(' · ')}</span>${o.m && html`<span className="full">${o.m}</span>`}`}</div>`;
}
const rangeTxt = it => { const lo = num(it.lo), hi = num(it.hi); return lo == null && hi == null ? '' : '정상 ' + (lo ?? '') + '~' + (hi ?? '') + (it.t === 'bp' && num(it.dhi) != null ? ' / 이완기 ~' + it.dhi : ''); };
const isHot = (it, v) => isSer(it) && arr(v).some(r => rdHot(it, r));
const editName = it => it.t === 'diet' ? '음식·선택값 편집' : it.t === 'bp' ? '범위·단위 편집' : it.t === 'text' ? null : it.t === 'select' || it.t === 'checks' ? '선택값 편집' : '선택값·단위 편집';

/* ---------- 오늘 ---------- */
const closed0 = () => { try { return JSON.parse(F.ls.get('fh_ui_closed') || '[]'); } catch (e) { return []; } };
function Today({ m, date, setDate }) {
  const [cl, setCl] = useState(closed0), its = arr(m.items).filter(i => i.on), v = F.dayV(m.id, date), done = its.filter(i => has(i, v[i.k])).length, isT = date === today();
  const save = l => { setCl(l); F.ls.set('fh_ui_closed', JSON.stringify(l)); };
  const set = (it, x) => { const old = v[it.k], less = q => it.t === 'diet' ? arr(obj(q).tube).length : arr(q).length; F.setVal(m.id, date, it.k, x); if ((isSer(it) || it.t === 'sum' || it.t === 'diet') && less(x) < less(old)) UI.toast('지웠어요', () => F.setVal(m.id, date, it.k, old)); };
  const hot = its.filter(i => isHot(i, v[i.k])), up = F.Cloud.state;
  const allDays = Object.keys(obj(F.db.daily[m.id])).length, bk = up !== 'on' && up !== 'wait' && allDays >= 3 && Date.now() - (F.db.backupAt || 0) > 7 * 864e5;
  return html`
  ${!m.name && html`<form className="card" onSubmit=${e => { e.preventDefault(); const n = e.target.n.value.trim(); if (n) F.setMember(m.id, { name: n }); }}><label className="lab">누구의 기록인가요?<div className="add"><input name="n" required placeholder="예) 아버지" /><button className="btn pri">저장</button></div></label></form>`}
  <div className="day"><button className="ib" aria-label="전날" onClick=${() => setDate(addD(date, -1))}><${I} n="left" /></button>
    <label><${I} n="cal" />${isT ? '오늘 ' : ''}${md(date)} (${wd(date)})<input type="date" aria-label="날짜 선택" value=${date} max=${today()} onChange=${e => { const d = e.target.value; if (d) setDate(d > today() ? today() : d); }} /></label>
    <button className="ib" aria-label="다음 날" disabled=${isT} onClick=${() => setDate(addD(date, 1))}><${I} n="right" /></button>${!isT && html`<button className="btn" onClick=${() => setDate(today())}>오늘</button>`}</div>
  <div className="pair"><button className="btn pri" onClick=${() => UI.open(html`<${PhotoSheet} m=${m} date=${date} setDate=${setDate} />`)}><${I} n="cam" />사진으로 입력</button><button className="btn" onClick=${() => UI.open(html`<${BlankSheet} m=${m} />`)}><${I} n="note" />A4 기록지 받기</button></div>
  ${up === 'ask' && html`<div className="note"><${I} n="save" /><div><b>아이폰과 컴퓨터에서 같은 기록을 볼까요?</b><span>지금은 이 기기에만 저장돼요. 켜면 내 Claude 계정에 비공개로 저장돼서, 기기를 바꾸거나 브라우저를 정리해도 남아요.</span><div className="opts"><button className="btn pri" onClick=${() => F.Cloud.on()}>계정에 저장하기</button><button className="btn" onClick=${() => F.Cloud.off()}>이 기기에만</button></div></div></div>`}
  ${!F.saveOk && html`<div className="note hot"><${I} n="alert" /><div>이 브라우저에 저장하지 못했어요. 설정에서 백업 파일을 받아 두세요.</div></div>`}
  ${bk && html`<div className="note warn"><${I} n="save" /><div><span>${F.db.backupAt ? '마지막 백업이 일주일 넘었어요.' : '아직 백업한 적이 없어요.'}</span><div><button className="btn" onClick=${backup}>지금 백업</button></div></div></div>`}
  ${hot.length > 0 && html`<div className="note hot"><${I} n="alert" /><div>정상 범위 밖: ${hot.map(i => i.l + ' ' + rds(v[i.k]).filter(r => rdHot(i, r)).map(r => rdT(i, r) + ' (' + r.t + ')').join(', ')).join(' / ')}</div></div>`}
  <div className="prog">${done}/${its.length} 항목 기록<span className="bar"><i style=${{ width: (its.length ? done / its.length * 100 : 0) + '%' }} /></span><button className="link" onClick=${() => save(cl.length >= its.length ? [] : its.map(i => i.k))}>${cl.length >= its.length ? '모두 펼치기' : '모두 접기'}</button></div>
  <div className="grid">${its.map(it => { const open = !cl.includes(it.k), x = v[it.k]; return html`<section className=${'card' + (isHot(it, x) ? ' hot' : '')} key=${it.k}>
    <button className="ch" aria-expanded=${open} onClick=${() => save(open ? [...cl, it.k] : cl.filter(k => k !== it.k))}><${Ico} n=${it.ic} /><h3>${it.l}</h3><span className="chev"><${I} n="down" /></span></button>
    ${(open || (it.t === 'text' && has(it, x))) && html`<${Editor} key=${date + m.id} it=${it} v=${x} m=${m} set=${y => set(it, y)} />`}
    <${Result} it=${it} v=${x} m=${m} set=${y => set(it, y)} />
    ${open && editName(it) && html`<div className="foot"><span className="sub">${rangeTxt(it)}</span><${Link} onClick=${() => UI.open(html`<${ItemEdit} mid=${m.id} k=${it.k} />`)}>${editName(it)}<//></div>`}</section>`; })}</div>
  ${!its.length && html`<div className="card">체크 항목이 없어요. 오른쪽 위 설정에서 항목을 켜 주세요.</div>`}`;
}

/* ---------- A4 기록지 ---------- */
function BlankSheet({ m }) {
  const [u, setU] = useState(null), cv = useRef();
  useEffect(() => { let url, dead; Paper.draw(m).then(async c => { cv.current = c; url = URL.createObjectURL(await Paper.blobOf(c, .8)); if (!dead) setU(url); }).catch(() => UI.toast('기록지를 만들지 못했어요')); return () => { dead = 1; if (url) URL.revokeObjectURL(url); }; }, []);
  return html`<${Head} t="A4 건강 기록지" /><div className="form"><p className="sub">켜 둔 항목으로 만들어져요. 종이에서만 빼거나 넣고 싶은 항목은 설정의 항목 편집에서 바꿀 수 있어요. PDF를 저장한 뒤 A4로 인쇄하세요.</p>
    ${u ? html`<img className="pv" src=${u} alt="인쇄할 건강 기록지 미리보기" />` : html`<div className="note"><span className="spin" />기록지를 만들고 있어요</div>`}
    <div className="acts"><button className="btn pri" disabled=${!u} onClick=${async () => { if (await saveFile('오늘의 건강 기록지.pdf', await Paper.pdf(cv.current))) UI.toast('저장했어요'); }}><${I} n="save" />PDF 저장</button></div></div>`;
}
const AIERR = { not_granted: 'Claude 사용을 허용해야 사진을 읽을 수 있어요. 페이지를 새로 열고 다시 눌러 허용해 주세요.', images_unavailable: '지금 화면에서는 사진을 보낼 수 없어요. Claude 앱이나 claude.ai에서 열어 주세요.', rate_limited: 'Claude 사용 한도에 걸렸어요. 잠시 뒤에 다시 해 주세요.', image_rejected: '이 사진은 읽을 수 없어요. 다시 찍어 주세요.', session_expired: '다시 로그인한 뒤 해 주세요.', sampling_disabled: '이 계정에서는 사진 읽기를 쓸 수 없어요.' };
function PhotoSheet({ m, date, setDate }) {
  const [st, setSt] = useState('pick'), [err, setErr] = useState(''), [r, setR] = useState(null), [url, setUrl] = useState(''), ctl = useRef(), inp = useRef();
  useEffect(() => () => { if (ctl.current) ctl.current.abort(); }, []); useEffect(() => () => { if (url) URL.revokeObjectURL(url); }, [url]);
  const its = arr(m.items).filter(i => i.on);
  const fill = (res, d) => { const v = F.dayV(m.id, d), rows = {}; Object.keys(res.values).forEach(k => { const it = its.find(i => i.k === k); rows[k] = { on: true, v: Paper.merge(it, clone(v[k]), clone(res.values[k])), was: has(it, v[k]) }; }); return { res, d, rows, unsure: res.unsure }; };
  const read = async f => {
    if (!f) return; setErr(''); setSt('busy'); ctl.current = new AbortController();
    try {
      const s = await cap('sample'); if (!s) throw { code: 'images_unavailable' };
      const lim = await s.limits().catch(() => null); if (!lim || !lim.images) throw { code: 'images_unavailable' };
      let ph; try { ph = await Paper.photo(f, lim.images.maxCount); } catch (e) { throw { code: 'image_rejected' }; } setUrl(ph.url);
      const out = await s.json(Paper.prompt(m, date), { images: ph.images, modelTier: 'complex', signal: ctl.current.signal });
      if (out && out.error) { setErr('건강 기록지로 보이지 않아요. 종이 전체가 나오게 다시 찍어 주세요.'); return setSt('pick'); }
      const c = Paper.clean(m, out); if (!Object.keys(c.values).length) { setErr('적힌 값을 찾지 못했어요. 밝은 곳에서 종이 전체가 나오게 다시 찍어 주세요.'); return setSt('pick'); }
      const d = c.date && c.date <= today() ? c.date : date; setR(fill(c, d)); setSt('check');
    } catch (e) { if (e && e.code === 'cancelled') return; setErr(AIERR[e && e.code] || '사진을 읽지 못했어요. 다시 해 주세요.'); setSt('pick'); }
  };
  if (st === 'busy') return html`<${Head} t="기록지 읽는 중" /><div className="form"><div className="note"><span className="spin" /><div>Claude가 적힌 값을 읽고 있어요. 1~2분 걸릴 수 있어요.</div></div>${url && html`<img className="pv" src=${url} alt="찍은 기록지" />`}<div className="acts"><button className="btn" onClick=${() => { ctl.current.abort(); setSt('pick'); }}>그만두기</button></div></div>`;
  if (st === 'check') {
    const ks = its.filter(i => r.rows[i.k]), miss = r.unsure.filter(k => !r.rows[k]).map(k => its.find(i => i.k === k).l), n = ks.filter(i => r.rows[i.k].on).length;
    const row = (k, p) => setR(q => ({ ...q, rows: { ...q.rows, [k]: { ...q.rows[k], ...p } } }));
    const apply = () => { const old = F.dayV(m.id, r.d), use = ks.filter(i => r.rows[i.k].on); use.forEach(i => F.setVal(m.id, r.d, i.k, r.rows[i.k].v)); setDate(r.d); UI.close(); UI.toast(md(r.d) + ' 기록에 ' + use.length + '개 항목을 넣었어요', () => use.forEach(i => F.setVal(m.id, r.d, i.k, old[i.k]))); };
    return html`<${Head} t="읽은 값 확인" /><div className="form"><p className="sub">종이와 맞는지 확인한 뒤 저장하세요. 저장하기 전에는 기록에 들어가지 않아요.</p>
      <details><summary className="link">찍은 사진 보기</summary><img className="pv" src=${url} alt="찍은 기록지" /></details>
      <label className="lab">기록할 날짜${!r.res.date && ' (종이에서 날짜를 읽지 못했어요)'}<input type="date" max=${today()} value=${r.d} onChange=${e => e.target.value && setR(fill(r.res, e.target.value))} /></label>
      ${miss.length > 0 && html`<div className="note warn"><${I} n="alert" /><div>읽지 못한 항목: ${miss.join(', ')}. 저장한 뒤 직접 적어 주세요.</div></div>`}
      ${ks.map(it => html`<${CheckRow} key=${it.k + r.d} it=${it} m=${m} row=${r.rows[it.k]} unsure=${r.unsure.includes(it.k)} put=${p => row(it.k, p)} />`)}
      <div className="acts"><button className="btn left" onClick=${() => setSt('pick')}>다시 찍기</button><button className="btn pri" disabled=${!n} onClick=${apply}>${n}개 항목 저장</button></div></div>`;
  }
  return html`<${Head} t="기록지 사진으로 입력" /><div className="form">${err && html`<div className="note hot"><${I} n="alert" /><div>${err}</div></div>`}
    <p>이 앱에서 받은 A4 기록지를 찍으면 Claude가 적힌 값을 읽어 와요. 저장하기 전에 확인하고 고칠 수 있어요.</p><p className="sub">밝은 곳에서 종이 네 모서리가 다 나오게, 위에서 똑바로 찍어 주세요. 사진은 읽을 때만 Claude에 보내고 앱에 저장하지 않아요. 내 Claude 사용량이 조금 쓰여요.</p>
    <input ref=${inp} type="file" accept="image/*" hidden onChange=${e => { const f = e.target.files[0]; e.target.value = ''; read(f); }} />
    <div className="acts"><button className="btn pri" style=${{ flex: 1 }} onClick=${() => inp.current.click()}><${I} n="cam" />사진 찍기 또는 고르기</button></div></div>`;
}
function CheckRow({ it, m, row, unsure, put }) {
  const [ed, setEd] = useState(unsure);
  return html`<div className="sub2" style=${row.on ? null : { opacity: .5 }}><div className="li"><b className="g">${it.l}</b>${unsure && html`<span className="badge w">확인 필요</span>`}${row.was && html`<span className="badge">이미 적은 값과 합침</span>`}<button className="sw" role="switch" aria-checked=${row.on} aria-label=${it.l + ' 넣기'} onClick=${() => put({ on: !row.on })} /></div>
    ${it.t === 'text' && !ed ? html`<div className="res">${row.v}</div>` : html`<${Result} it=${it} v=${row.v} m=${m} set=${ed ? v => put({ v }) : null} />`}${ed ? html`<${Editor} it=${it} v=${row.v} m=${m} set=${v => put({ v })} />` : html`<div className="foot"><span /><${Link} onClick=${() => setEd(true)}>고치기<//></div>`}</div>`;
}

/* ---------- 통계 ---------- */
const days = n => Array.from({ length: n }, (_, i) => addD(today(), i - n + 1));
const tmin = t => { const [h, mi] = String(t || '0:0').split(':').map(Number); return (h || 0) * 60 + (mi || 0); };
function Chart({ ds, series, refs, bars, u, label }) { /* series: [{pts:[{x,v,hot,t}], b}] */
  const box = useRef(), [w, setW] = useState(0), [tip, setTip] = useState(null);
  useEffect(() => { const ro = new ResizeObserver(() => box.current && setW(box.current.clientWidth)); ro.observe(box.current); return () => ro.disconnect(); }, []);
  const H = 180, L = 40, R = 10, T = 26, B = 24, n = ds.length, all = series.flatMap(s => s.pts.map(p => p.v)); let lo = bars ? 0 : Math.min(...all, ...refs), hi = Math.max(...all, ...refs); if (lo === hi) { hi += 1; if (!bars) lo -= 1; } const pv = (hi - lo) * .12; hi += pv; if (!bars) lo -= pv;
  const x = i => L + i * (w - L - R) / n, y = v => T + (hi - v) * (H - T - B) / (hi - lo), f = t => hi - lo < 12 ? r1(t) : Math.round(t), step = Math.ceil(n / (w < 520 ? 5 : 8)), bw = Math.max(2, Math.min(22, (w - L - R) / n - 2));
  const hit = e => { const q = e.currentTarget.getBoundingClientRect(), px = e.clientX - q.left; let b = null; series[0].pts.forEach((p, j) => { const d = Math.abs(x(p.x) - px); if (!b || d < b.d) b = { d, p, j }; }); if (b) setTip(b); };
  return html`<div className="chart" ref=${box} onPointerMove=${hit} onPointerDown=${hit} onPointerLeave=${() => setTip(null)}><svg role="img" aria-label=${label}>${w > 20 && html`
    ${(bars ? [0, ...((hi - pv) % 2 && hi - pv < 10 ? [] : [(hi - pv) / 2]), hi - pv] : [lo + pv, (lo + hi) / 2, hi - pv]).map((t, i) => html`<g key=${i}><line x1=${L} x2=${w - R} y1=${y(t)} y2=${y(t)} stroke="var(--line)" /><text x=${L - 6} y=${y(t) + 4} textAnchor="end">${f(t)}</text></g>`)}
    ${refs.map((t, i) => html`<line key=${'r' + i} x1=${L} x2=${w - R} y1=${y(t)} y2=${y(t)} stroke="var(--hot)" strokeDasharray="4 4" opacity=".6" />`)}
    ${ds.map((d, i) => (n - 1 - i) % step === 0 && html`<text key=${d} x=${x(i + .5)} y=${H - 6} textAnchor="middle">${md(d)}</text>`)}
    ${tip && html`<line x1=${x(tip.p.x)} x2=${x(tip.p.x)} y1=${T} y2=${H - B} stroke="var(--mute)" />`}
    ${series.map((s, k) => { const c = s.b ? 'var(--mute)' : 'var(--pri)'; return bars ? s.pts.map((p, i) => html`<path key=${i} d=${`M${x(p.x) - bw / 2} ${y(0)}V${Math.min(y(0), y(p.v) + 4)}q0 -4 4 -4h${Math.max(0, bw - 8)}q4 0 4 4V${y(0)}Z`} fill=${c} />`)
      : html`<g key=${k}><path d=${s.pts.map((p, i) => (i ? 'L' : 'M') + x(p.x) + ' ' + y(p.v)).join('')} fill="none" stroke=${c} strokeWidth="2" strokeLinejoin="round" />${s.pts.map((p, i) => html`<circle key=${i} cx=${x(p.x)} cy=${y(p.v)} r=${s.pts.length > 60 ? 2.5 : 4} fill=${p.hot ? 'var(--hot)' : c} stroke="var(--card)" strokeWidth=${s.pts.length > 60 ? 0 : 1.5} />`)}</g>`; })}`}</svg>
    ${tip && html`<div className="tip" style=${{ left: Math.max(70, Math.min(w - 70, x(tip.p.x))) }}>${tip.p.t} ${series.map(s => s.pts[tip.j] && s.pts[tip.j].v).join('/')}${u}</div>`}</div>`;
}
const RangeSeg = ({ v, set, l }) => html`<div className="seg" role="group" aria-label="기간">${l.map(([n, t]) => html`<button key=${n} aria-pressed=${v === n} onClick=${() => set(n)}>${t}</button>`)}</div>`;
const withPast = (m, ds) => arr(m.items).filter(i => i.on || ds.some(d => has(i, F.dayV(m.id, d)[i.k]))); /* 꺼 둔 항목도 기록이 있으면 보임 */
function Stats({ m }) {
  const [n, setN] = useState(7), ds = days(n), vs = ds.map(d => F.dayV(m.id, d)), rec = vs.filter(v => Object.values(v).some(x => x != null)).length;
  const card = (it, side, body) => html`<section className="card" key=${it.k}><div className="ch"><${Ico} n=${it.ic} /><h3>${it.l}</h3><span className="sub">${side}</span></div>${body}</section>`;
  const none = html`<p className="sub">이 기간에 기록이 없어요.</p>`, KV = l => html`<div className="kv">${l.map(([a, b, h]) => html`<div key=${a}><small>${a}</small><b className=${h ? 'hotx' : ''}>${b}</b></div>`)}</div>`;
  const one = it => {
    const xs = vs.map(v => v[it.k]);
    if (isSer(it)) { const p = []; ds.forEach((d, i) => rds(xs[i]).forEach(r => p.push({ x: i + tmin(r.t) / 1440, r, d, hot: rdHot(it, r), t: md(d) + ' ' + r.t }))); if (!p.length) return card(it, '', none);
      const key = q => it.t === 'bp' ? +q.r.s : +q.r.v, hi = p.reduce((a, q) => key(q) > key(a) ? q : a), lo = p.reduce((a, q) => key(q) < key(a) ? q : a), h = p.filter(q => q.hot).length, refs = [it.lo, it.hi, it.t === 'bp' ? it.dhi : null].map(num).filter(q => q != null);
      return card(it, '점 하나가 한 번 잰 값', html`${it.t === 'bp' && html`<div className="leg"><span><i />수축기</span><span><i className="b" />이완기</span></div>`}<${Chart} ds=${ds} refs=${refs} u=${' ' + (it.u || '')} label=${it.l + ' 추이'} series=${it.t === 'bp' ? [{ pts: p.map(q => ({ ...q, v: +q.r.s })) }, { b: 1, pts: p.map(q => ({ ...q, v: +q.r.d, hot: num(it.dhi) != null && +q.r.d > it.dhi })) }] : [{ pts: p.map(q => ({ ...q, v: +q.r.v })) }]} />${KV([['최고 · ' + hi.t, rdT(it, hi.r)], ['최저 · ' + lo.t, rdT(it, lo.r)], ['잰 횟수', p.length + '회'], ['정상 범위 밖', h + '회', h]])}`); }
    if (['sum', 'count', 'times', 'stool'].includes(it.t)) { const p = []; xs.forEach((v, i) => { const a = daily(it, v); if (a != null) p.push({ x: i + .5, v: a, t: md(ds[i]) }); }); if (!p.length) return card(it, '', none); const q = p.map(z => z.v), l = p[p.length - 1], st = it.t === 'stool' ? optsOf(it, m).map(o => [o, xs.filter(v => arr(obj(v).s).includes(o)).length]).filter(z => z[1]) : [];
      return card(it, '하루 합계', html`<${Chart} bars ds=${ds} refs=${[]} u=${it.u || '회'} label=${it.l + ' 하루 합계'} series=${[{ pts: p }]} />${KV([['최근 · ' + l.t, l.v + (it.u || '')], ['가장 적은 날', Math.min(...q) + (it.u || '')], ['가장 많은 날', Math.max(...q) + (it.u || '')], ['기록한 날', p.length + '일']])}${st.length > 0 && html`<p>${st.map(([o, c]) => o + ' ' + c + '일').join(' · ')}</p>`}`); }
    if (it.t === 'diet') { const all = xs.map(v => dietSum(it, v)), ks = []; all.flat().forEach(x => { if (!ks.some(k => k.id === x.id && k.u === x.u)) ks.push(x); }); if (!ks.length) return card(it, '', none); const rows = ds.map((d, i) => [d, all[i]]).filter(r => r[1].length).reverse();
      return card(it, '음식별 하루 합계', html`<div className="scroll"><table><thead><tr><th>날짜</th>${ks.map(k => html`<th key=${k.id + k.u}>${k.sec === 'tube' ? '콧줄 ' : ''}${k.n.replace('콧줄식사', '식사')}${k.u ? ' (' + k.u + ')' : ''}</th>`)}</tr></thead><tbody>${rows.map(([d, l]) => html`<tr key=${d}><td style=${{ whiteSpace: 'nowrap' }}>${md(d)} (${wd(d)})</td>${ks.map(k => { const x = l.find(z => z.id === k.id && z.u === k.u); return html`<td key=${k.id + k.u}>${x ? x.v : '-'}</td>`; })}</tr>`)}</tbody></table></div>`); }
    if (it.t === 'checks' || it.t === 'select') { const got = xs.filter(v => has(it, v)); if (!got.length) return card(it, '', none); const o = [...new Set([...optsOf(it, m), ...got.flat()])]; return card(it, `기록한 ${got.length}일 중`, html`<div className="form" style=${{ gap: 8 }}>${o.map(q => { const c = got.filter(v => v === q || (Array.isArray(v) && v.includes(q))).length; return html`<div className="brow" key=${q}><span>${q}</span><span className="tr"><i style=${{ width: c / got.length * 100 + '%' }} /></span><span>${c}일</span></div>`; })}</div>`); }
    const t = ds.map((d, i) => [d, xs[i]]).filter(r => has(it, r[1])).reverse(); return card(it, '', t.length ? html`<div>${t.map(([d, x]) => html`<div className="li top0" key=${d}><b className="d">${md(d)}</b><span className="g" style=${{ whiteSpace: 'pre-wrap' }}>${x}</span></div>`)}</div>` : none);
  };
  return html`<div className="hero"><div><h1>통계</h1><p className="sub">최근 ${n}일 중 ${rec}일 기록</p></div><${RangeSeg} v=${n} set=${setN} l=${[[7, '주간'], [30, '월간'], [90, '3개월']]} /></div><div className="grid">${withPast(m, ds).map(one)}</div>`;
}

/* ---------- 병원 ---------- */
const VT = ['외래', '응급실', '입원', '검사', '기타'], Badge = ({ t }) => html`<span className=${'badge ' + (t === '응급실' ? 'er' : t === '입원' ? 'ad' : '')}>${t}</span>`;
const mine = (l, m) => F.db[l].filter(v => v.mid === m.id).sort((a, b) => String(b.date).localeCompare(String(a.date)));
const stay = v => v.type !== '입원' ? '' : v.end ? `${md(v.date)}~${md(v.end)} · ${F.between(v.date, v.end) + 1}일` : `입원 중 · ${F.between(v.date, today()) + 1}일째`;
const rxEnd = r => num(r.days) ? addD(r.date, +r.days - 1) : null;
const medTxt = x => [x.d, x.w, x.m].filter(Boolean).join(' · ');
function Hospital({ m }) {
  const [tab, setTab] = useState('v'), [vf, setVf] = useState('전체'), [q, setQ] = useState('');
  const vs = mine('visits', m), rx = mine('rx', m), next = vs.filter(v => v.next && v.next >= today()).sort((a, b) => a.next.localeCompare(b.next));
  const seg = html`<div className="hero"><h1>병원정보</h1><button className="btn pri" onClick=${() => UI.open(tab === 'v' ? html`<${VisitForm} m=${m} />` : html`<${RxForm} m=${m} />`)}><${I} n="plus" />${tab === 'v' ? '진료 추가' : '처방 추가'}</button></div><${RangeSeg} v=${tab} set=${setTab} l=${[['v', '진료 기록'], ['r', '날짜별 처방약']]} />`;
  if (tab === 'v') { const l = vf === '전체' ? vs : vs.filter(v => v.type === vf); return html`${seg}
    ${next.length > 0 && html`<div className="card"><h3>다가오는 예약</h3><div>${next.map(v => html`<div className="li" key=${v.id}><b className="d">${md(v.next)} (${wd(v.next)})</b><span className="g">${v.hosp} ${v.dept}</span></div>`)}</div></div>`}
    <div className="opts">${['전체', ...VT].map(t => html`<${Opt} key=${t} on=${vf === t} onClick=${() => setVf(t)}>${t}<//>`)}</div>
    ${l.map(v => html`<button className="card vis" key=${v.id} onClick=${() => UI.open(html`<${VisitForm} m=${m} v=${v} />`)}><div className="vt"><b>${dot(v.date)}</b><${Badge} t=${v.type} /><b>${v.hosp || '병원 미입력'}${v.dept ? ' · ' + v.dept : ''}</b></div><div className="sub">${[stay(v), v.reason && '사유: ' + v.reason, v.result && '진단·처치: ' + v.result, v.rx && '처방 변경: ' + v.rx, v.doc && '담당의: ' + v.doc].filter(Boolean).map((t, i) => html`<p key=${i}>${t}</p>`)}</div></button>`)}
    ${!l.length && html`<div className="card"><p className="sub">아직 진료 기록이 없어요.</p></div>`}`; }
  const act = q ? rx.filter(r => r.date <= q && (rxEnd(r) ? q <= rxEnd(r) : r.date === q)) : [], old = vs.filter(v => v.rx && (!q || v.date === q)), list = q ? act : rx, dates = [...new Set([...list, ...old].map(x => x.date))].sort().reverse();
  return html`${seg}<div className="card"><label className="lab">날짜로 찾기<div className="add"><input type="date" value=${q} onChange=${e => setQ(e.target.value)} />${q && html`<button className="btn" onClick=${() => setQ('')}>전체 보기</button>`}</div></label>${q ? html`<p className="sub">${dot(q)}에 처방받았거나, 그날 복용 기간이었던 약이에요.</p>` : rx.length > 0 && html`<div className="opts">${[...new Set(rx.map(r => r.date))].slice(0, 6).map(d => html`<${Opt} key=${d} onClick=${() => setQ(d)}>${md(d)}<//>`)}</div>`}</div>
    ${dates.map(d => html`<section className="card" key=${d}><h3>${dot(d)} (${wd(d)})</h3>${list.filter(r => r.date === d).map(r => html`<div className="sub2" key=${r.id}><div className="vt"><b>${r.hosp || '병원 미입력'}${r.dept ? ' · ' + r.dept : ''}</b>${num(r.days) && html`<span className="badge">${r.days}일분 · ${md(rxEnd(r))}까지</span>`}</div>
      <div>${arr(r.meds).map((x, i) => html`<div className="li" key=${i}><${I} n="pill" /><span className="g"><b>${x.n}</b><small>${medTxt(x)}</small></span></div>`)}</div>${r.note && html`<p className="sub">${r.note}</p>`}
      <div className="foot"><${Link} i="plus" onClick=${() => { const has = arr(m.meds).map(x => x.a), add = arr(r.meds).filter(x => !has.includes(x.n)); if (!add.length) return UI.toast('이미 현재 복용 약에 모두 있어요'); F.setMember(m.id, { meds: [...arr(m.meds), ...add.map(x => ({ a: x.n, b: x.d || '', c: x.w || '', d: x.m || '' }))] }); UI.toast('현재 복용 약에 ' + add.length + '개를 넣었어요', () => F.setMember(m.id, { meds: arr(m.meds) })); }}>현재 복용 약에 넣기<//><${Link} onClick=${() => UI.open(html`<${RxForm} m=${m} r=${r} />`)}>수정<//></div></div>`)}
      ${old.filter(v => v.date === d).map(v => html`<div className="sub2" key=${v.id}><b>${v.hosp || '병원 미입력'} 진료 때 처방 변경</b><p>${v.rx}</p></div>`)}</section>`)}
    ${!dates.length && html`<div className="card"><p className="sub">${q ? '이 날짜에 해당하는 처방이 없어요.' : '처방전이나 약 봉투를 보고 처방 날짜와 약을 적어 두면, 날짜별로 찾아볼 수 있어요.'}</p></div>`}`;
}
const fd = e => { e.preventDefault(); return Object.fromEntries([...new FormData(e.target)].map(([k, v]) => [k, String(v).trim()])); };
const Fld = ({ l, area, ...p }) => html`<label className="lab">${l}${area ? html`<textarea ...${p} />` : html`<input ...${p} />`}</label>`;
const DelBtn = ({ t, onYes }) => html`<button type="button" className="btn danger left" onClick=${() => UI.ask(t, onYes)}><${I} n="trash" />삭제</button>`;
function VisitForm({ m, v }) {
  const o = v || { type: '외래', date: today() }, [ty, setTy] = useState(o.type);
  return html`<${Head} t=${v ? '진료 기록 수정' : '진료 기록 추가'} /><form className="form" onSubmit=${e => { const d = fd(e); if (d.type !== '입원') d.end = ''; if (d.end && d.end < d.date) return UI.toast('퇴원일이 입원일보다 빨라요'); F.putRow('visits', { ...o, ...d, id: o.id || uid(), mid: m.id }); UI.close(); UI.toast('저장했어요'); }}>
    <label className="lab">종류<select name="type" value=${ty} onChange=${e => setTy(e.target.value)}>${VT.map(t => html`<option key=${t}>${t}</option>`)}</select></label>
    <div className="two"><${Fld} l=${ty === '입원' ? '입원일' : '날짜'} type="date" name="date" defaultValue=${o.date} required />${ty === '입원' && html`<${Fld} l="퇴원일" type="date" name="end" defaultValue=${o.end} />`}</div>
    <div className="two"><${Fld} l="병원" name="hosp" defaultValue=${o.hosp} /><${Fld} l="진료과" name="dept" defaultValue=${o.dept} /></div><${Fld} l="담당 의사" name="doc" defaultValue=${o.doc} />
    <${Fld} area l="방문 사유·증상" name="reason" defaultValue=${o.reason} placeholder="예) 38도 이상 열, 가래 늘어남" /><${Fld} area l="진단·처치 결과" name="result" defaultValue=${o.result} />
    <${Fld} l="처방 변경 (자세한 약은 처방약 탭에)" name="rx" defaultValue=${o.rx} /><${Fld} l="다음 예약일" type="date" name="next" defaultValue=${o.next} /><${Fld} area l="메모" name="note" defaultValue=${o.note} />
    <div className="acts">${v && html`<${DelBtn} t="이 진료 기록을 삭제할까요?" onYes=${() => F.delRow('visits', v.id)} />`}<button className="btn pri">저장</button></div></form>`;
}
function RxForm({ m, r }) {
  const o = r || { date: today(), meds: [] }, [ms, setMs] = useState(() => arr(o.meds).length ? o.meds.map(x => ({ ...x, id: uid() })) : [{ id: uid() }]), up = (id, k, v) => setMs(ms.map(x => x.id === id ? { ...x, [k]: v } : x));
  return html`<${Head} t=${r ? '처방 수정' : '처방 추가'} /><form className="form" onSubmit=${e => { const d = fd(e), meds = ms.filter(x => (x.n || '').trim()).map(({ id, ...x }) => x); if (!meds.length) return UI.toast('약 이름을 하나 이상 적어 주세요'); F.putRow('rx', { id: o.id || uid(), mid: m.id, date: d.date, days: num(d.days) || '', hosp: d.hosp, dept: d.dept, note: d.note, meds }); UI.close(); UI.toast('저장했어요'); }}>
    <div className="two"><${Fld} l="처방 날짜" type="date" name="date" defaultValue=${o.date} required /><${Fld} l="며칠분" name="days" inputMode="numeric" defaultValue=${o.days} placeholder="예) 30" /></div>
    <div className="two"><${Fld} l="병원" name="hosp" defaultValue=${o.hosp} /><${Fld} l="진료과" name="dept" defaultValue=${o.dept} /></div>
    ${ms.map((x, i) => html`<div className="sub2" key=${x.id}><div className="add"><input aria-label="약 이름" placeholder="약 이름 (예: 아모디핀정 5mg)" value=${x.n || ''} onChange=${e => up(x.id, 'n', e.target.value)} /><button type="button" className="ib" aria-label="이 약 빼기" onClick=${() => setMs(ms.length > 1 ? ms.filter(y => y.id !== x.id) : [{ id: uid() }])}><${I} n="x" /></button></div><div className="two"><input aria-label="한 번 양" placeholder="한 번 양 (1알)" value=${x.d || ''} onChange=${e => up(x.id, 'd', e.target.value)} /><input aria-label="먹는 때" placeholder="먹는 때 (아침, 저녁)" value=${x.w || ''} onChange=${e => up(x.id, 'w', e.target.value)} /></div><input aria-label="목적이나 메모" placeholder="목적·메모 (혈압약)" value=${x.m || ''} onChange=${e => up(x.id, 'm', e.target.value)} /></div>`)}
    <button type="button" className="btn" onClick=${() => setMs([...ms, { id: uid() }])}><${I} n="plus" />약 추가</button><${Fld} area l="메모" name="note" defaultValue=${o.note} />
    <div className="acts">${r && html`<${DelBtn} t="이 처방을 삭제할까요?" onYes=${() => F.delRow('rx', r.id)} />`}<button className="btn pri">저장</button></div></form>`;
}

/* ---------- 건강정보 ---------- */
const LISTS = { conds: ['현재 앓고 있는 지병', 'heart', [['a', '질환명'], ['b', '진단 시기'], ['c', '메모']]], meds: ['현재 복용 약', 'pill', [['a', '약 이름'], ['b', '용량·횟수'], ['c', '복용 시간 (예: 아침, 저녁)'], ['d', '목적·메모']]], fam: ['가족력', 'dna', [['a', '관계'], ['b', '질환']]] };
const age = b => { if (!b) return ''; const d = F.pd(b), t = new Date(); let a = t.getFullYear() - d.getFullYear(); if (t < new Date(t.getFullYear(), d.getMonth(), d.getDate())) a--; return isFinite(a) ? a + '세' : ''; };
const nm = m => m.name || '이름 없음', who = m => [age(m.birth), m.sex, m.blood && m.blood + '형'].filter(Boolean).join(' · ');
const Basic = ({ m }) => html`<dl><dt>알레르기</dt><dd className=${m.allergy ? 'hotx' : ''}>${m.allergy || '없음 / 미입력'}</dd><dt>다니는 병원</dt><dd>${m.doctor || '-'}</dd><dt>보호자 연락처</dt><dd>${m.contact || '-'}</dd><dt>연명의료</dt><dd>${m.ad || '미정'}${m.adNote ? ' · ' + m.adNote : ''}</dd></dl>`;
const Rows = ({ m, k }) => arr(m[k]).length ? html`<div>${m[k].map((r, i) => html`<div className="li" key=${i}><span className="g"><b>${r.a}</b><small>${[r.b, r.c, r.d].filter(Boolean).join(' · ')}</small></span></div>`)}</div>` : html`<p className="sub">아직 입력하지 않았어요.</p>`;
const Info = ({ m }) => html`<div className="hero"><div><h1>${nm(m)}</h1><p className="sub">${who(m) || '기본 정보를 입력해 주세요'}</p></div><button className="btn" onClick=${() => UI.open(html`<${BasicForm} m=${m} />`)}><${I} n="edit" />기본 정보</button></div><div className="card"><${Basic} m=${m} /></div>
  ${Object.keys(LISTS).map(k => html`<div className="card" key=${k}><div className="ch"><${Ico} n=${LISTS[k][1]} /><h3>${LISTS[k][0]}</h3><button className="link" onClick=${() => UI.open(html`<${ListForm} m=${m} k=${k} />`)}><${I} n="edit" />편집</button></div><${Rows} m=${m} k=${k} /></div>`)}`;
const Sel = ({ l, name, v, o }) => html`<label className="lab">${l}<select name=${name} defaultValue=${v || ''}>${o.map(x => html`<option key=${x} value=${x}>${x || '선택'}</option>`)}</select></label>`;
const BasicForm = ({ m }) => html`<${Head} t="기본 정보" /><form className="form" onSubmit=${e => { F.setMember(m.id, fd(e)); UI.close(); UI.toast('저장했어요'); }}><${Fld} l="이름·호칭" name="name" defaultValue=${m.name} required placeholder="예) 아버지" />
  <div className="two"><${Fld} l="생년월일" type="date" name="birth" defaultValue=${m.birth} /><${Sel} l="성별" name="sex" v=${m.sex} o=${['', '남', '여']} /></div><${Sel} l="혈액형" name="blood" v=${m.blood} o=${['', 'A', 'B', 'O', 'AB', 'A Rh-', 'B Rh-', 'O Rh-', 'AB Rh-']} />
  <${Fld} l="알레르기 (약·음식)" name="allergy" defaultValue=${m.allergy} /><${Fld} l="다니는 병원·주치의" name="doctor" defaultValue=${m.doctor} /><${Fld} l="보호자 연락처" name="contact" defaultValue=${m.contact} /><${Sel} l="연명의료 의향" name="ad" v=${m.ad || '미정'} o=${['미정', '사전연명의료의향서 작성함', '연명의료계획서 작성함', '작성 안 함']} /><${Fld} l="연명의료 메모" name="adNote" defaultValue=${m.adNote} />
  <div className="acts"><button className="btn pri">저장</button></div></form>`;
function ListForm({ m, k }) {
  const [t, , cs] = LISTS[k], [l, setL] = useState(() => [...arr(m[k]).map(x => ({ ...x, id: uid() })), ...(arr(m[k]).length ? [] : [{ id: uid() }])]);
  return html`<${Head} t=${t} /><div className="form">${l.map(r => html`<div className="sub2" key=${r.id}>${cs.map(([c, n], i) => html`<div className="add" key=${c}><input aria-label=${n} placeholder=${n} value=${r[c] || ''} onChange=${e => setL(l.map(x => x.id === r.id ? { ...x, [c]: e.target.value } : x))} />${i === 0 && html`<button type="button" className="ib" aria-label="줄 빼기" onClick=${() => setL(l.filter(x => x.id !== r.id))}><${I} n="x" /></button>`}</div>`)}</div>`)}
    <button className="btn" onClick=${() => setL([...l, { id: uid() }])}><${I} n="plus" />추가</button><div className="acts"><button className="btn pri" onClick=${() => { F.setMember(m.id, { [k]: l.filter(r => (r.a || '').trim()).map(({ id, ...r }) => r) }); UI.close(); UI.toast('저장했어요'); }}>저장</button></div></div>`;
}

/* ---------- 응급요약 ---------- */
function Er({ m }) {
  const [n, setN] = useState(7), ds = days(n).reverse(), its = withPast(m, ds), tb = its.filter(i => i.t !== 'text' && i.t !== 'diet'), di = its.find(i => i.t === 'diet'), vs = mine('visits', m).slice(0, 5);
  const memos = ds.flatMap(d => its.filter(i => i.t === 'text' && has(i, F.dayV(m.id, d)[i.k])).map(i => [d, i.l, F.dayV(m.id, d)[i.k]]));
  const sums = di ? ds.map(d => dietSum(di, F.dayV(m.id, d).diet)) : [], ks = []; sums.flat().forEach(x => { if (!ks.some(k => k.id === x.id && k.u === x.u)) ks.push(x); });
  const cell = (it, v, d) => html`<td key=${d} className=${isHot(it, v) ? 'hot' : ''} style=${{ whiteSpace: 'pre-line' }}>${!has(it, v) ? '-' : isSer(it) ? rds(v).map(r => r.t + ' ' + rdT(it, r)).join('\n') : it.t === 'checks' ? v.length + '/' + Math.max(v.length, optsOf(it, m).length) : it.t === 'stool' ? (+v.n || 0) + '회' + (arr(v.s).length ? '\n' + v.s.join('·') : '') : short(it, v)}</td>`;
  const copy = async () => {
    const L = (t, k) => [t, ...(arr(m[k]).length ? m[k].map(r => '- ' + [r.a, r.b, r.c].filter(Boolean).join(' / ')) : ['- 없음'])], o = [`[${nm(m)} 건강 요약] ${today()}`, who(m), '알레르기: ' + (m.allergy || '없음/미입력')]; if (m.erNote) o.push('', '■ 지금 상태', m.erNote);
    o.push('', ...L('■ 지병', 'conds'), '', ...L('■ 복용 약', 'meds'), '', `■ 최근 ${n}일`); ds.forEach(d => { const v = F.dayV(m.id, d), l = its.filter(i => has(i, v[i.k])).map(i => `- ${i.l}: ${short(i, v[i.k])}`); if (l.length) o.push(`[${md(d)}]`, ...l); });
    if (vs.length) o.push('', '■ 최근 병원', ...vs.map(v => `- ${v.date} ${v.type} ${v.hosp || ''} ${v.result || v.reason || ''}`)); const t = o.filter(x => x != null).join('\n');
    try { await navigator.clipboard.writeText(t); UI.toast('복사했어요'); } catch (e) { UI.open(html`<${Head} t="요약 글" /><textarea readOnly style=${{ minHeight: '60vh' }} defaultValue=${t} />`); }
  };
  return html`<div className="hero"><div><h1>응급요약</h1><p className="sub">의료진에게 이 화면을 보여 주세요 · ${dot(today())}</p></div><button className="btn pri" onClick=${copy}><${I} n="copy" />글로 복사</button></div>
    <div className="card"><div className="vt"><h2>${nm(m)}</h2><span className="sub">${who(m)}</span></div><${Basic} m=${m} /></div>
    <div className="card"><h3>지금 상태 · 최근 변화</h3><${Text} area key=${m.id} v=${m.erNote} onSave=${x => F.setMember(m.id, { erNote: x })} placeholder="예) 3일 전부터 38도 열, 가래 늘어남" aria-label="지금 상태" /></div>
    <div className="grid">${['conds', 'meds', 'fam'].map(k => html`<div className="card" key=${k}><h3>${LISTS[k][0]}</h3><${Rows} m=${m} k=${k} /></div>`)}</div>
    <${RangeSeg} v=${n} set=${setN} l=${[[3, '3일'], [7, '7일'], [30, '30일']]} />
    <div className="card"><h3>최근 상태</h3><div className="scroll"><table><thead><tr><th>항목</th>${ds.map(d => html`<th key=${d}>${md(d)} (${wd(d)})</th>`)}</tr></thead><tbody>${tb.map(it => html`<tr key=${it.k}><td>${it.l}</td>${ds.map(d => cell(it, F.dayV(m.id, d)[it.k], d))}</tr>`)}</tbody></table></div></div>
    ${ks.length > 0 && html`<div className="card"><h3>식사량 (하루 합계)</h3><div className="scroll"><table><thead><tr><th>음식</th>${ds.map(d => html`<th key=${d}>${md(d)}</th>`)}</tr></thead><tbody>${ks.map(k => html`<tr key=${k.id + k.u}><td>${k.sec === 'tube' ? '경관식 ' : ''}${k.n}${k.u ? ' (' + k.u + ')' : ''}</td>${ds.map((d, i) => { const x = sums[i].find(z => z.id === k.id && z.u === k.u); return html`<td key=${d}>${x ? x.v : '-'}</td>`; })}</tr>`)}</tbody></table></div></div>`}
    ${memos.length > 0 && html`<div className="card"><h3>적어 둔 내용</h3><div>${memos.map(([d, l, t]) => html`<div className="li top0" key=${d + l}><b className="d">${md(d)}</b><span className="g" style=${{ whiteSpace: 'pre-wrap' }}><small>${l}</small>${t}</span></div>`)}</div></div>`}
    ${vs.length > 0 && html`<div className="card"><h3>최근 병원</h3><div>${vs.map(v => html`<div className="li top0" key=${v.id}><b className="d">${md(v.date)}</b><span className="g">${v.type} · ${v.hosp} ${v.dept}<small>${[stay(v), v.result || v.reason].filter(Boolean).join(' · ')}</small></span></div>`)}</div></div>`}`;
}

/* ---------- 설정 ---------- */
async function backup() { if (await saveFile(`건강수첩 백업 ${today()}.json`, new Blob([JSON.stringify(F.db)], { type: 'application/json' }))) { F.db.backupAt = Date.now(); F.changed(false); UI.toast('백업 파일을 저장했어요'); } }
function Settings({ m, back }) {
  const [tab, setTab] = useState('i'), inp = useRef(), its = arr(m.items), cs = F.Cloud.state;
  const mv = (i, d) => { const n = [...its], j = i + d; if (j < 0 || j >= n.length) return; [n[i], n[j]] = [n[j], n[i]]; F.setMember(m.id, { items: n }); };
  const left = Object.keys(LIB).filter(k => !its.some(i => i.k === k));
  return html`<div className="hero"><h1>설정</h1><button className="btn" onClick=${back}><${I} n="left" />돌아가기</button></div><${RangeSeg} v=${tab} set=${setTab} l=${[['i', '체크 항목'], ['u', '단위'], ['s', '가족·저장']]} />
  ${tab === 'i' && html`<p className="sub">${nm(m)}의 항목이에요. 스위치로 켜고 끄고, 연필을 눌러 이름·단위·선택값·음식을 고쳐요. 꺼도 기록은 남아요.</p><button className="btn pri" onClick=${() => UI.open(html`<${ItemEdit} mid=${m.id} />`)}><${I} n="plus" />새 항목 만들기</button>
    <div className="card"><div>${its.map((it, i) => html`<div className=${'li' + (it.on ? '' : ' off')} key=${it.k}><div className="ups"><button aria-label=${it.l + ' 위로'} disabled=${!i} onClick=${() => mv(i, -1)}><${I} n="up" /></button><button aria-label=${it.l + ' 아래로'} disabled=${i === its.length - 1} onClick=${() => mv(i, 1)}><${I} n="down" /></button></div><span className="g"><b>${it.l}</b><small>${[TYPES[it.t], it.t !== 'diet' && it.t !== 'bp' && it.u].filter(Boolean).join(' · ')}</small></span><button className="ib" aria-label=${it.l + ' 편집'} onClick=${() => UI.open(html`<${ItemEdit} mid=${m.id} k=${it.k} />`)}><${I} n="edit" /></button><button className="sw" role="switch" aria-checked=${!!it.on} aria-label=${it.l + ' 사용'} onClick=${() => F.setMember(m.id, { items: its.map(x => x.k === it.k ? { ...x, on: !x.on } : x) })} /></div>`)}</div></div>
    ${left.length > 0 && html`<div className="card"><h3>준비된 항목 추가</h3><div className="opts">${left.map(k => html`<button className="opt" key=${k} onClick=${() => { F.setMember(m.id, { items: [...its, F.mk(k)] }); UI.toast(LIB[k].l + ' 항목을 추가했어요'); }}><${I} n="plus" />${LIB[k].l}</button>`)}</div></div>`}`}
  ${tab === 'u' && html`<${Units} />`}
  ${tab === 's' && html`<div className="card"><h3>가족</h3><div>${F.db.members.map(x => html`<div className="li" key=${x.id}><b className="g">${nm(x)}</b><button className="btn" onClick=${() => UI.open(html`<${BasicForm} m=${x} />`)}>이름·정보</button><button className="ib danger" aria-label=${nm(x) + ' 삭제'} disabled=${F.db.members.length < 2} onClick=${() => UI.ask(`${nm(x)}의 기록을 모두 삭제할까요? 되돌릴 수 없어요.`, () => F.delMember(x.id))}><${I} n="trash" /></button></div>`)}</div></div>
    <div className="card"><h3>저장 위치</h3>${cs === 'none' ? html`<p>이 기기에만 저장돼요.</p>` : html`<div className="li"><span className="g"><b>내 Claude 계정에 저장</b><small>${{ on: '켜짐. 아이폰과 컴퓨터에서 같은 기록이 보여요. 나만 볼 수 있어요.', wait: '연결하는 중이에요.', err: '계정에 저장하지 못했어요. 기록은 이 기기에 있어요. 페이지를 다시 열어 주세요.', off: '꺼짐. 이 기기에만 저장돼요.', ask: '꺼짐. 이 기기에만 저장돼요.' }[cs]}</small></span><button className="sw" role="switch" aria-label="내 Claude 계정에 저장" aria-checked=${['on', 'wait', 'err'].includes(cs)} onClick=${() => ['on', 'wait', 'err'].includes(cs) ? F.Cloud.off() : F.Cloud.on()} /></div>`}</div>
    <div className="card"><h3>백업</h3><p className="sub">${F.db.backupAt ? '마지막 백업 ' + dot(F.fmt(new Date(F.db.backupAt))) : '아직 백업한 적이 없어요.'} 이전 앱에서 받은 백업 파일도 가져올 수 있어요.</p><div className="pair"><button className="btn" onClick=${backup}>백업 파일 저장</button><button className="btn" onClick=${() => inp.current.click()}>백업 가져오기</button></div>
      <input ref=${inp} type="file" accept=".json,application/json" hidden onChange=${async e => { const f = e.target.files[0]; e.target.value = ''; if (!f) return; try { F.importBackup(await f.text()); UI.toast('백업을 지금 기록에 합쳤어요'); } catch (x) { UI.toast('백업 파일을 읽을 수 없어요'); } }} /></div>`}`;
}
/* 이름 바꾸기·추가·삭제·순서: 글 목록 */
function ListEdit({ l, set, ph }) {
  const [t, setT] = useState(''), add = () => { const s = t.trim(); if (s && !l.includes(s)) set([...l, s]); setT(''); };
  return html`${l.map((x, i) => html`<div className="erow" key=${i}><input aria-label=${x} value=${x} onChange=${e => set(l.map((y, j) => j === i ? e.target.value : y))} /><button type="button" className="ib" aria-label=${x + ' 위로'} disabled=${!i} onClick=${() => { const n = [...l];[n[i - 1], n[i]] = [n[i], n[i - 1]]; set(n); }}><${I} n="up" /></button><button type="button" className="ib" aria-label=${x + ' 삭제'} onClick=${() => set(l.filter((_, j) => j !== i))}><${I} n="x" /></button></div>`)}
    <div className="add"><input value=${t} placeholder=${ph} aria-label=${ph} onChange=${e => setT(e.target.value)} onKeyDown=${e => { if (e.key === 'Enter' && !e.nativeEvent.isComposing) { e.preventDefault(); add(); } }} /><button type="button" className="btn pri" onClick=${add}>추가</button></div>`;
}
/* 숫자 선택값: 하나씩, 또는 간격으로 */
function NumEdit({ l, set, u }) {
  const [t, setT] = useState(''), [g, setG] = useState(null), add = () => { const x = num(t); if (x == null) return UI.toast('숫자를 적어 주세요'); if (!l.includes(x)) set([...l, x].sort((a, b) => a - b)); setT(''); };
  return html`<div className="opts" style=${{ gap: 6 }}>${l.map(x => html`<span className="rd" key=${x} style=${{ background: 'var(--soft)' }}><b>${x}</b><button type="button" aria-label=${x + ' 삭제'} onClick=${() => set(l.filter(y => y !== x))}><${I} n="x" /></button></span>`)}${!l.length && html`<span className="sub">선택값 없이 숫자를 직접 적어요.</span>`}</div>
    <div className="add"><input inputMode="decimal" value=${t} placeholder=${'추가할 숫자' + (u ? ' (' + u + ')' : '')} aria-label="추가할 숫자" onChange=${e => setT(e.target.value)} onKeyDown=${e => { if (e.key === 'Enter') { e.preventDefault(); add(); } }} /><button type="button" className="btn pri" onClick=${add}>추가</button></div>
    ${g ? html`<div className="sub2"><div className="add">${[['a', '처음'], ['b', '끝'], ['s', '간격']].map(([k, n]) => html`<label className="lab" key=${k}>${n}<input inputMode="decimal" value=${g[k]} onChange=${e => setG({ ...g, [k]: e.target.value })} /></label>`)}</div><button type="button" className="btn" onClick=${() => { const a = num(g.a), b = num(g.b), s = num(g.s); if (a == null || b == null || !(s > 0) || b < a) return UI.toast('처음, 끝, 간격을 확인해 주세요'); if ((b - a) / s > 100) return UI.toast('선택값이 너무 많아요. 간격을 넓혀 주세요'); set(range(a, b, s)); setG(null); }}>이 간격으로 바꾸기</button></div>` : html`<${Link} i="edit" onClick=${() => setG({ a: l[0] ?? '', b: l[l.length - 1] ?? '', s: l.length > 1 ? r1(l[1] - l[0]) : '' })}>간격으로 한 번에 바꾸기<//>`}`;
}
function UnitSel({ v, set, none }) {
  const [nw, setNw] = useState(null), us = F.db.units, add = () => { const s = nw.trim(); if (s) { if (!us.includes(s)) F.setUnits([...us, s]); set(s); } setNw(null); };
  if (nw != null) return html`<div className="add"><input autoFocus aria-label="새 단위" placeholder="새 단위" value=${nw} onChange=${e => setNw(e.target.value)} onKeyDown=${e => { if (e.key === 'Enter' && !e.nativeEvent.isComposing) { e.preventDefault(); add(); } }} /><button type="button" className="btn pri" onClick=${add}>추가</button></div>`;
  return html`<select aria-label="단위" value=${v || ''} onChange=${e => e.target.value === '+' ? setNw('') : set(e.target.value)}><option value="">${none || '단위 없음'}</option>${[...new Set([...us, ...(v ? [v] : [])])].map(x => html`<option key=${x} value=${x}>${x}</option>`)}<option value="+">새 단위 추가</option></select>`;
}
function Units() { const [l, setL] = useState(F.db.units), save = n => { setL(n); F.setUnits([...new Set(n.map(x => x.trim()).filter(Boolean))]); }; return html`<div className="card"><h3>단위 목록</h3><p className="sub">여기 있는 단위를 항목과 음식에서 고를 수 있어요. 지워도 이미 쓰고 있는 항목의 단위는 그대로예요.</p><${ListEdit} l=${l} set=${save} ph="새 단위 (예: 큰술)" /></div>`; }
function Foods({ t, l, set }) {
  const [op, setOp] = useState(null), [nw, setNw] = useState(''), up = (id, p) => set(l.map(f => f.id === id ? { ...f, ...p } : f));
  const add = () => { const n = nw.trim(); if (!n) return; if (l.some(f => f.n === n)) return UI.toast('이미 있는 음식이에요'); const f = { id: 'f_' + uid(), n, u: 'ml', sv: range(50, 1000, 50) }; const e = l.findIndex(x => x.id === 'o_etc'); set(e >= 0 ? [...l.slice(0, e), f, ...l.slice(e)] : [...l, f]); setNw(''); setOp(f.id); };
  return html`<div className="dgrp"><h4>${t}</h4>${l.map((f, i) => html`<div className="sub2" key=${f.id}><div className="li"><span className="g"><b>${f.n}</b><small>${f.u ? f.u + (arr(f.sv).length > 1 ? ' · ' + f.sv[0] + '~' + f.sv[f.sv.length - 1] + ', ' + r1(f.sv[1] - f.sv[0]) + '씩' : '') : '글로 적기'}</small></span><button type="button" className="ib" aria-label=${f.n + ' 위로'} disabled=${!i} onClick=${() => { const n = [...l];[n[i - 1], n[i]] = [n[i], n[i - 1]]; set(n); }}><${I} n="up" /></button><button type="button" className="ib" aria-label=${f.n + ' 편집'} aria-expanded=${op === f.id} onClick=${() => setOp(op === f.id ? null : f.id)}><${I} n="edit" /></button><button type="button" className="ib" aria-label=${f.n + ' 삭제'} onClick=${() => set(l.filter(x => x.id !== f.id))}><${I} n="x" /></button></div>
    ${op === f.id && html`<div className="two"><label className="lab">이름<input value=${f.n} onChange=${e => up(f.id, { n: e.target.value })} /></label><div className="lab">단위<${UnitSel} v=${f.u} none="글로 적기" set=${u => up(f.id, { u, sv: u === f.u ? f.sv : u === 'ml' ? range(50, 1000, 50) : u ? range(1, 10, 1) : [] })} /></div></div>${f.u && html`<div className="lab">선택값<${NumEdit} l=${arr(f.sv)} u=${f.u} set=${sv => up(f.id, { sv })} /></div>`}`}</div>`)}
    <div className="add"><input value=${nw} placeholder="새 음식 (예: 미음)" aria-label=${t + ' 새 음식'} onChange=${e => setNw(e.target.value)} onKeyDown=${e => { if (e.key === 'Enter' && !e.nativeEvent.isComposing) { e.preventDefault(); add(); } }} /><button type="button" className="btn pri" onClick=${add}>추가</button></div></div>`;
}
function ItemEdit({ mid, k }) {
  const m = F.member(mid), src = arr(m.items).find(i => i.k === k), isNew = !src, [it, setIt] = useState(() => src ? clone(src) : { k: 'c' + uid(), on: true, l: '', t: 'series', u: '', ic: 'clip', o: [], sv: [] }), p = q => setIt(x => ({ ...x, ...q })), t = it.t;
  const numSv = ['series', 'sum', 'count', 'times', 'stool'].includes(t), txt = ['select', 'checks', 'times', 'stool'].includes(t), rng = t === 'bp' || t === 'series';
  const save = () => {
    const o = { ...it, l: it.l.trim() }; if (!o.l) return UI.toast('항목 이름을 적어 주세요'); if (txt) { o.o = [...new Set(arr(o.o).map(s => s.trim()).filter(Boolean))]; if (!o.o.length) return UI.toast('선택값을 하나 이상 넣어 주세요'); }
    if (t === 'diet') ['tube', 'oral'].forEach(s => { o[s] = arr(o[s]).map(f => ({ ...f, n: f.n.trim() })).filter(f => f.n); });
    ['lo', 'hi', 'dhi'].forEach(q => { const x = num(o[q]); if (x == null) delete o[q]; else o[q] = x; }); const its = arr(F.member(mid).items); F.setMember(mid, { items: isNew ? [...its, o] : its.map(i => i.k === o.k ? o : i) }); UI.close(); UI.toast('저장했어요');
  };
  const lim = (q, l) => html`<label className="lab">${l}<input inputMode="decimal" value=${it[q] ?? ''} onChange=${e => p({ [q]: e.target.value })} /></label>`;
  return html`<${Head} t=${isNew ? '새 항목' : src.l + ' 편집'} /><div className="form"><label className="lab">항목 이름<input value=${it.l} onChange=${e => p({ l: e.target.value })} placeholder="예) 손발 부기" /></label>
    ${isNew && html`<label className="lab">기록 방식<select value=${t} onChange=${e => p({ t: e.target.value, u: ['count', 'times', 'stool'].includes(e.target.value) ? '회' : it.u, sv: e.target.value === 'count' ? range(0, 20, 1) : e.target.value === 'times' ? range(1, 6, 1) : e.target.value === 'stool' ? range(0, 10, 1) : [], o: e.target.value === 'times' ? F.SLOTS.slice() : it.o })}>${Object.entries(TYPES).filter(([q]) => q !== 'bp' && q !== 'diet').map(([q, n]) => html`<option key=${q} value=${q}>${n}</option>`)}</select></label>`}
    ${(numSv || t === 'bp') && html`<div className="lab">단위<${UnitSel} v=${it.u} set=${u => p({ u })} /></div>`}
    ${t === 'diet' && html`<${Foods} t="경관식 (콧줄)" l=${arr(it.tube)} set=${tube => p({ tube })} /><${Foods} t="경구식" l=${arr(it.oral)} set=${oral => p({ oral })} />`}
    ${it.k === 'med' && html`<div className="li"><span className="g"><b>건강정보의 복용 약으로 체크</b><small>복용 약을 적어 두면 약 이름별로 체크해요. 끄면 아래 선택값을 써요.</small></span><button type="button" className="sw" role="switch" aria-label="복용 약으로 체크" aria-checked=${it.src === 'meds'} onClick=${() => p({ src: it.src === 'meds' ? '' : 'meds' })} /></div>`}
    ${txt && html`<div className="lab">${t === 'times' ? '때 선택값' : t === 'stool' ? '상태 선택값' : '선택값'}<${ListEdit} l=${arr(it.o)} set=${o => p({ o })} ph="새 선택값" /></div>`}
    ${numSv && html`<div className="lab">${t === 'times' ? '추가 횟수 선택값' : '숫자 선택값'}<${NumEdit} l=${arr(it.sv)} u=${it.u} set=${sv => p({ sv })} /></div>`}
    ${rng && html`<div className="two">${lim('lo', t === 'bp' ? '수축기 정상 최소' : '정상 최소')}${lim('hi', t === 'bp' ? '수축기 정상 최대' : '정상 최대')}</div>${t === 'bp' && lim('dhi', '이완기 정상 최대')}<p className="sub">범위를 벗어나면 빨간색으로 보여요. 기준은 주치의와 상의해 정하세요.</p>`}
    <div className="li"><span className="g"><b>A4 기록지에 넣기</b><small>끄면 종이에는 안 나오고 앱에서만 기록해요.</small></span><button type="button" className="sw" role="switch" aria-label="A4 기록지에 넣기" aria-checked=${Paper.onPaper(it)} onClick=${() => p({ paper: !Paper.onPaper(it) })} /></div>
    <div className="lab">아이콘<div className="icp">${ICONS.map(n => html`<button type="button" className="opt" key=${n} aria-label=${n} aria-pressed=${it.ic === n} onClick=${() => p({ ic: n })}><${I} n=${n} /></button>`)}</div></div>
    <div className="acts">${!isNew && html`<${DelBtn} t=${`'${src.l}' 항목을 삭제할까요? 잠시 안 쓰는 거라면 설정에서 끄는 게 좋아요.`} onYes=${() => F.setMember(mid, { items: arr(F.member(mid).items).filter(i => i.k !== k) })} />`}<button className="btn pri" onClick=${save}>저장</button></div></div>`;
}
const MemberForm = ({ pick }) => html`<${Head} t="가족 추가" /><form className="form" onSubmit=${e => { const d = fd(e), id = uid(); F.addMember({ id, name: d.name, items: F.preset(d.p) }); pick(id); UI.close(); }}><${Fld} l="이름·호칭" name="name" required placeholder="예) 어머니" /><label className="lab">시작할 항목<select name="p">${Object.entries(F.PRESETS).map(([k, x]) => html`<option key=${k} value=${k}>${x[0]}</option>`)}</select></label><div className="acts"><button className="btn pri">추가</button></div></form>`;

/* ---------- 틀 ---------- */
const Head = ({ t }) => html`<div className="sh"><h2>${t}</h2><button type="button" className="ib" aria-label="닫기" onClick=${() => UI.close()}><${I} n="x" /></button></div>`;
const TABS = [['today', '오늘', 'clip', Today], ['stats', '통계', 'chart', Stats], ['visits', '병원', 'hosp', Hospital], ['info', '건강정보', 'user', Info], ['er', '응급요약', 'siren', Er]];
function App({ init }) {
  const [, re] = useReducer(x => x + 1, 0), hash = () => TABS.some(t => t[0] === location.hash.slice(1)) ? location.hash.slice(1) : 'today';
  const [tab, setTab] = useState(hash), [set, setSet] = useState(false), [mid, setMid] = useState(() => F.ls.get('fh_ui_mid')), [date, setDate] = useState(init.date || today()), [sh, setSh] = useState(null), [ask, setAsk] = useState(null), [toast, setToast] = useState(null), tt = useRef(), day0 = useRef(today());
  useEffect(() => { F.subs.add(re); const h = () => { setTab(hash()); setSet(false); scrollTo(0, 0); }; addEventListener('hashchange', h);
    const v = () => { if (!document.hidden && day0.current !== today()) { const o = day0.current; day0.current = today(); setDate(d => d === o ? today() : d); } }; document.addEventListener('visibilitychange', v); const k = e => e.key === 'Escape' && (setAsk(null), setSh(null)); addEventListener('keydown', k); return () => { F.subs.delete(re); removeEventListener('hashchange', h); removeEventListener('keydown', k); document.removeEventListener('visibilitychange', v); }; }, []);
  useEffect(() => { document.body.style.overflow = sh || ask ? 'hidden' : ''; }, [sh, ask]);
  UI = { open: setSh, close: () => setSh(null), ask: (t, yes) => setAsk({ t, yes }), toast: (t, undo) => { clearTimeout(tt.current); setToast({ t, undo }); tt.current = setTimeout(() => setToast(null), undo ? 7000 : 3000); } };
  const ms = F.db.members, m = F.member(mid) || ms[0], pick = id => { setMid(id); F.ls.set('fh_ui_mid', id); };
  try { window.claude && claude.hot && claude.hot.snapshot && claude.hot.snapshot(() => ({ date })); } catch (e) { /* 없어도 됨 */ }
  const go = t => { setSet(false); if (location.hash.slice(1) === t) { setTab(t); scrollTo(0, 0); } else location.hash = t; };
  if (!m) return html`<main><div className="card"><h1>가족을 추가해 주세요</h1><button className="btn pri" onClick=${() => F.addMember({ id: uid(), name: '', items: F.preset('care') })}>시작하기</button></div></main>`;
  const Page = TABS.find(t => t[0] === tab)[3];
  return html`<header className="top"><div className="topin"><div className="brand"><span className="dot"><${I} n="heart" /></span>가족 건강수첩<button className="ib" aria-label="설정" aria-pressed=${set} onClick=${() => { setSet(!set); scrollTo(0, 0); }}><${I} n="gear" /></button></div>
    <div className="chips" role="group" aria-label="가족 선택">${ms.map(x => html`<button className="chip" key=${x.id} aria-pressed=${x.id === m.id} onClick=${() => pick(x.id)}><${I} n="user" />${nm(x)}</button>`)}<button className="chip ghost" onClick=${() => setSh(html`<${MemberForm} pick=${pick} />`)}><${I} n="plus" />가족 추가</button></div></div></header>
  <main>${set ? html`<${Settings} m=${m} back=${() => setSet(false)} />` : html`<${Page} key=${tab + m.id} m=${m} date=${date} setDate=${setDate} />`}</main>
  <nav className="tabs" aria-label="메뉴"><div>${TABS.map(([k, l, i]) => html`<button className="tab" key=${k} aria-current=${!set && tab === k ? 'page' : null} onClick=${() => go(k)}><span className="pill"><${I} n=${i} /></span>${l}</button>`)}</div></nav>
  ${sh && html`<div className="sheet"><div className="sc" role="dialog" aria-modal="true">${sh}</div></div>`}
  ${ask && html`<div className="sheet" style=${{ zIndex: 55 }}><div className="sc" role="alertdialog" aria-modal="true"><p style=${{ fontWeight: 600, padding: '8px 0 14px' }}>${ask.t}</p><div className="acts"><button className="btn" onClick=${() => setAsk(null)}>취소</button><button className="btn red" onClick=${() => { ask.yes(); setAsk(null); setSh(null); UI.toast('삭제했어요'); }}>삭제</button></div></div></div>`}
  ${toast && html`<div className="toast" role="status">${toast.t}${toast.undo && html`<button onClick=${() => { toast.undo(); setToast(null); }}>되돌리기</button>`}</div>`}`;
}
const start = d => ReactDOM.createRoot(document.getElementById('app')).render(html`<${App} init=${d || {}} />`);
const hot = window.claude && claude.hot; if (hot && hot.ready) hot.ready(start); else start(hot && hot.data);
})();
