// ---- console.js ----
// The admin centre framework used by the Identity, Devices, Apps, Updates, Collaboration, Security and Cloud PC tabs:
// wizard pages with the real setting names, live checks, review, save, then simulated events against what you built.
const conDefs = p => CON[p].fields();
function conDefaults(p) { const f = {}; conDefs(p).forEach(d => { f[d.k] = Array.isArray(d.def) ? d.def.slice() : typeof d.def === 'string' ? loc(d.def) : d.def; }); return f; }
function conRec(p) { const f = {}; conDefs(p).forEach(d => { f[d.k] = Array.isArray(d.rec) ? d.rec.slice() : typeof d.rec === 'string' ? loc(d.rec) : d.rec; }); return f; }
const cForm = p => { if (!S.con.forms[p]) S.con.forms[p] = conDefaults(p); else { const d = conDefaults(p); Object.keys(d).forEach(k => { if (!(k in S.con.forms[p])) S.con.forms[p][k] = d[k]; }); } return S.con.forms[p]; };
function conIssues(p) { return conIssuesFor(p, cForm(p)); }
function conIssuesFor(p, f) { const out = {}; conDefs(p).forEach(d => { if (d.show && !d.show(f)) return; const r = d.chk && d.chk(f); if (r) out[d.k] = { lvl: r[0], msg: r[1], sec: d.sec, label: d.label }; }); return out; }
const curGroup = () => CON_GROUPS[S.tab] ? S.tab : 'identity';
const groupProds = g => CON_GROUPS[g];
const curP = () => { const g = curGroup(); const ps = groupProds(g); let p = S.con.pick[g]; if (!ps.includes(p)) p = S.con.pick[g] = ps[0]; return p; };
const secOf = p => { S.con.at = S.con.at || {}; return clamp(S.con.at[p] || 0, 0, CON[p].secs.length - 1); };
function conField(p, d, f, iss) {
  if (d.show && !d.show(f)) return '';
  const v = f[d.k]; const id = 'cf-' + d.k; const is = S.con.checked ? iss[d.k] : null; let ctl;
  if (d.type === 'text') ctl = `<input id="${id}" data-cf="${d.k}" value="${esc(v)}" placeholder="${esc(loc(d.ph || ''))}" autocomplete="off" spellcheck="false">`;
  else if (d.type === 'num') ctl = `<input id="${id}" type="number" data-cf="${d.k}" data-num value="${esc(v)}" min="${d.min}" max="${d.max}" inputmode="numeric">`;
  else if (d.type === 'sel') ctl = `<select id="${id}" data-cf="${d.k}">${d.opts.map(([a, b]) => `<option value="${esc(a)}" ${String(v) === String(a) ? 'selected' : ''}>${esc(loc(b))}</option>`).join('')}</select>`;
  else if (d.type === 'radio') ctl = `<div class="opts" role="radiogroup" aria-label="${esc(loc(d.label))}">${d.opts.map(([a, b]) => `<label><input type="radio" name="${id}" data-cf="${d.k}" value="${esc(a)}" ${v === a ? 'checked' : ''}> ${esc(loc(b))}</label>`).join('')}</div>`;
  else if (d.type === 'chk') ctl = `<label class="chk"><input id="${id}" type="checkbox" data-cf="${d.k}" ${v ? 'checked' : ''}> ${esc(loc(d.l))}</label>`;
  else ctl = `<div class="opts col" role="group" aria-label="${esc(loc(d.label))}">${d.opts.map(([a, b]) => `<label><input type="checkbox" data-cfm="${d.k}" value="${esc(a)}" ${v.includes(a) ? 'checked' : ''}> ${esc(loc(b))}</label>`).join('')}</div>`;
  const open = S.con.show[p + ':' + d.k];
  const lab = ['text', 'num', 'sel'].includes(d.type) ? `<label for="${id}">${esc(loc(d.label))}</label>` : `<span class="fl">${esc(loc(d.label))}</span>`;
  const side = d.why ? `<button class="st qbtn ${is ? is.lvl : ''}" data-a="cWhy" data-k="${d.k}" aria-label="Why ${esc(loc(d.label))} matters" aria-expanded="${!!open}">?</button>` : is ? `<span class="st ${is.lvl}" aria-hidden="true">${is.lvl === 'bad' ? '✕' : '!'}</span>` : S.con.checked ? '<span class="st ok" aria-hidden="true">✓</span>' : '<span></span>';
  return `<div class="fld ${is ? is.lvl : ''}">${lab}<div class="ctl">${ctl}</div>${side}${is ? `<div class="msg ${is.lvl}">${esc(loc(is.msg))}</div>` : ''}${open && d.why ? `<div class="why">${esc(loc(d.why))}</div>` : ''}</div>`;
}
function ruleList(p, f) { return `<ul class="rule5s">${CON[p].rule(f).map(([n, ok, t]) => `<li class="${ok === 'ok' || ok === true ? 'ok' : ok === 'part' ? 'part' : 'no'}"><b>${esc(loc(n))}</b><span>${esc(loc(t))}</span></li>`).join('')}</ul>`; }
const conVerb = p => CON[p].verb || 'Create';
const conDoneWord = p => CON[p].doneWord || 'Created';
function conReview(p) {
  const f = cForm(p); const iss = conIssues(p); const defs = conDefs(p); const bad = Object.values(iss).filter(x => x.lvl === 'bad'); const warn = Object.values(iss).filter(x => x.lvl === 'warn');
  const val = d => { const v = f[d.k]; if (d.type === 'chk') return v ? 'Yes' : 'No'; if (d.type === 'multi') return v.length ? v.map(x => loc(optName(d.opts, x))).join('; ') : 'None'; if (d.opts) return loc(optName(d.opts, v)) || 'Not set'; return v === '' ? 'Not set' : String(v); };
  return `<h2>${esc(CON[p].secs[CON[p].secs.length - 1][1])}</h2>
    ${bad.length ? `<div class="status bad">${bad.length} problem${bad.length > 1 ? 's' : ''} to fix first.</div>` : warn.length ? `<div class="status warn">Ready, with ${warn.length} warning${warn.length > 1 ? 's' : ''}. Each one is a real risk: fix them or be ready to explain why not.</div>` : '<div class="status ok">All checks pass.</div>'}
    <ul class="checks">${Object.entries(iss).map(([k, x]) => `<li class="${x.lvl === 'warn' ? 'warn' : ''}"><b>${esc(loc(x.label))}</b>: ${esc(loc(x.msg))} <button class="linkb" data-a="cGo" data-k="${k}">Fix</button></li>`).join('')}</ul>
    <div class="kv" style="margin-top:12px">${defs.filter(d => !d.show || d.show(f)).map(d => `<span>${esc(loc(d.label))}</span><b>${esc(val(d))}</b>`).join('')}</div>
    <div class="row" style="margin-top:12px"><button class="b primary" data-a="cCreate" ${bad.length ? 'disabled' : ''}>${esc(conVerb(p))}</button></div>`;
}
let conTimer = null;
const CON_SUB_END = 'Each screen follows the admin centre\'s own pages and setting names. The starting values are the kind a busy team leaves behind, some unsafe: fix them against the brief, save, then test what you built.';
// The portal each screen lives in: a coloured dot and the address.
const PORTALS = {
  entra: ['Microsoft Entra admin centre', 'entra.microsoft.com'], m365: ['Microsoft 365 admin centre', 'admin.microsoft.com'], intune: ['Microsoft Intune admin centre', 'intune.microsoft.com'],
  exo: ['Exchange admin centre', 'admin.exchange.microsoft.com'], spo: ['SharePoint admin centre', '{tenant}-admin.sharepoint.com'], teams: ['Microsoft Teams admin centre', 'admin.teams.microsoft.com'],
  purview: ['Microsoft Purview portal', 'purview.microsoft.com'], defender: ['Microsoft Defender portal', 'security.microsoft.com'], azure: ['Microsoft Azure portal', 'portal.azure.com']
};
function conView(g) {
  const p = curP(); const P = CON[p]; const secs = P.secs; const i = secOf(p); const sec = secs[i][0]; const f = cForm(p); const iss = conIssues(p); const G = GROUP_TEXT[g];
  const cnt = {}; Object.values(iss).forEach(x => { cnt[x.sec] = cnt[x.sec] || { bad: 0, warn: 0 }; cnt[x.sec][x.lvl]++; });
  const ph = S.con.phase[p] || 'form'; let body;
  if (ph === 'creating' && !conTimer) S.con.phase[p] = 'form';
  if (ph === 'creating') body = `<div class="conform"><h2>Applying</h2><ul class="log">${(S.con.log || []).map((x, j, a) => `<li class="${j < a.length - 1 ? 'done' : ''}">${esc(x)}</li>`).join('')}</ul></div>`;
  else if (ph === 'done') body = conDone(p);
  else body = `<div class="conbody"><nav class="connav" aria-label="Wizard pages">${secs.map(([id, l], j) => { const n = cnt[id]; return `<button class="${id === sec ? 'on' : ''}" data-a="cSec" data-i="${j}">${l}${S.con.checked && n && n.bad ? `<i class="bad">${n.bad}</i>` : S.con.checked && n && n.warn ? `<i class="warn">${n.warn}</i>` : ''}</button>`; }).join('')}</nav>
      <div class="conform">${sec === 'review' ? conReview(p) : `<h2>${esc(secs[i][1])}</h2><p class="ghint">Press ? to see why a setting matters. "Show me" fills this page with the safe answer for the brief.</p>${conDefs(p).filter(d => d.sec === sec).map(d => conField(p, d, f, iss)).join('')}`}</div>
      <aside class="consum"><h3>${esc(P.ruleTitle)}</h3>${ruleList(p, f)}<p class="muted">Live: it changes as you fill in the form.</p></aside></div>
      <div class="confoot"><div class="row"><button class="b" data-a="cSec" data-i="${Math.max(0, i - 1)}" ${i === 0 ? 'disabled' : ''}>Previous</button>${sec === 'review' ? '' : `<button class="b primary" data-a="cSec" data-i="${i + 1}">Next: ${esc(secs[i + 1][1])}</button>`}</div>
      <div class="row"><button class="b" data-a="cShow">Show me</button><button class="b" data-a="cCheck">${S.con.checked ? 'Hide checks' : 'Check my settings'}</button><button class="b" data-a="cSolve">Fill all for the brief</button><button class="b ghost" data-a="cReset">Reset</button></div></div>`;
  const PT = PORTALS[P.portal] || PORTALS.intune;
  return `<div class="page">${missionBar()}
    <div class="bhead"><div><h1>${esc(G.h1)}</h1><p class="sub">${esc(loc(G.sub))} ${esc(CON_SUB_END)}</p></div></div>
    <div class="seg conpick" role="group" aria-label="Screen">${groupProds(g).map(x => `<button class="${p === x ? 'on' : ''}" data-a="cProv" data-p="${x}"><span class="pdot ${CON[x].portal}"></span> ${esc(CON[x].label)}${S.done['con:' + x] ? ' ✓' : ''}</button>`).join('')}</div>
    <div class="status info" style="margin-top:12px"><b>The brief:</b> ${esc(loc(P.brief))}<div class="row" style="margin-top:8px"><button class="b sm" data-a="vGo" data-id="w:${p}">${icon('play')} Watch the walkthrough</button></div></div>
    <div class="con"><div class="conbar"><b><span class="pdot ${P.portal}"></span> ${esc(PT[0])}</b><span class="crumb">${esc(loc(P.crumb))}</span><span class="pill info sim">Simulation: not connected</span></div>${body}</div>
    ${P.day ? `<section class="block" style="margin-top:22px"><h2>When this lands on your desk</h2><p class="sub">${esc(loc(P.day))}</p></section>` : ''}
    <section class="block" style="margin-top:22px"><h2>Other ways to do it</h2><p class="sub">The admin centre is the best way to learn. At scale, teams also use these.</p>
      <div class="scroll"><table class="stack"><thead><tr><th>Tool</th><th>What it does</th><th>When it helps</th></tr></thead><tbody>${G.tools.map(v => `<tr><td><b>${esc(loc(v[0]))}</b></td><td>${esc(loc(v[1]))}</td><td>${esc(loc(v[2]))}</td></tr>`).join('')}</tbody></table></div></section>
  </div>`;
}
Object.keys({ identity: 1, devices: 1, apps: 1, updates: 1, collab: 1, security: 1, euc: 1 }).forEach(g => { VIEWS[g] = () => conView(g); });
function conDone(p) {
  const f = cForm(p); const iss = conIssues(p); const P = CON[p]; const act = S.con.act[p]; const warns = Object.values(iss);
  return `<div class="conform"><div class="bhead"><div><h2>${esc(conDoneWord(p))}</h2><span class="muted">${esc(P.label)}: ${warns.length ? warns.length + ' warning' + (warns.length > 1 ? 's' : '') + ' left' : 'all checks pass'}</span></div><span class="pill ${warns.length ? 'warn' : 'ok'}">${warns.length ? 'Works, with risks' : 'Ready for production'}</span></div>
    <div class="two" style="margin-top:8px"><div><h3>${esc(P.ruleTitle)}</h3>${ruleList(p, f)}</div>
      <div><h3>Now put it to the test</h3><p class="muted">Each button plays out a real-world event against your settings.</p>
        <div class="acts">${P.acts.map(a => `<button class="b ${a[3] || ''}" data-a="cAct" data-k="${a[0]}">${icon(a[2])} ${esc(loc(a[1]))}</button>`).join('')}</div></div></div>
    ${act ? `<div class="simres ${act.res.lvl}" style="margin-top:14px"><div class="bhead"><h3 style="margin:0">${esc(loc(act.res.title))}</h3><span class="pill ${act.res.lvl}">${act.res.lvl === 'ok' ? 'Passed' : act.res.lvl === 'warn' ? 'Passed with risks' : 'Failed'}</span></div><ul class="log">${act.res.lines.map(l => `<li>${esc(loc(l))}</li>`).join('')}</ul></div>` : ''}
    ${warns.length ? `<h3>Still to fix</h3><ul class="checks">${Object.entries(iss).map(([k, x]) => `<li class="${x.lvl === 'warn' ? 'warn' : ''}"><b>${esc(loc(x.label))}</b>: ${esc(loc(x.msg))}</li>`).join('')}</ul>` : ''}
    <div class="row" style="margin-top:14px"><button class="b" data-a="cBack">Back to the settings</button><button class="b ghost" data-a="cReset">Start again from the defaults</button></div></div>`;
}
Object.assign(ACT, {
  cProv: el => { S.con.pick[curGroup()] = el.dataset.p; render(); },
  cSec: el => { S.con.at = S.con.at || {}; S.con.at[curP()] = +el.dataset.i; render(); const c = $('.con'); if (c && c.getBoundingClientRect().top < 0) c.scrollIntoView({ behavior: 'smooth' }); },
  cWhy: el => { const k = curP() + ':' + el.dataset.k; S.con.show[k] = !S.con.show[k]; render(); },
  cCheck: () => { S.con.checked = !S.con.checked; render(); },
  cShow: () => { const p = curP(); const i = secOf(p); const sec = CON[p].secs[i][0]; if (sec === 'review') { toast('Nothing to fill on this page'); return; } const rec = conRec(p); const f = cForm(p); conDefs(p).filter(d => d.sec === sec).forEach(d => { f[d.k] = JSON.parse(JSON.stringify(rec[d.k])); }); toast('Filled ' + CON[p].secs[i][1] + ' for the brief. Press ? to see why.'); render(); },
  cSolve: () => { const p = curP(); S.con.forms[p] = conRec(p); S.con.at = S.con.at || {}; S.con.at[p] = CON[p].secs.length - 1; toast('Every page filled for the brief. Review it, then ' + conVerb(p).toLowerCase() + ' it.'); render(); },
  cReset: () => { const p = curP(); S.con.forms[p] = conDefaults(p); S.con.at = S.con.at || {}; S.con.at[p] = 0; S.con.phase[p] = 'form'; delete S.con.act[p]; render(); },
  cGo: el => { const p = curP(); const d = conDefs(p).find(x => x.k === el.dataset.k); const i = CON[p].secs.findIndex(x => x[0] === d.sec); S.con.at = S.con.at || {}; if (i >= 0) S.con.at[p] = i; S.con.checked = true; render(); const e = document.getElementById('cf-' + d.k) || $('[data-cf="' + d.k + '"]') || $('[data-cfm="' + d.k + '"]'); if (e) e.focus(); },
  cBack: () => { S.con.phase[curP()] = 'form'; render(); },
  cCreate: () => {
    const p = curP(); const tab = S.tab; const f = cForm(p); const lines = CON[p].created(f).map(loc); let i = 0; S.con.phase[p] = 'creating'; S.con.log = []; delete S.con.act[p];
    const finish = () => { clearTimeout(conTimer); conTimer = null; S.con.phase[p] = 'done'; S.done['con:' + p] = true; render(); };
    const tick = () => { if (S.con.phase[p] !== 'creating' || curP() !== p || S.tab !== tab) { finish(); return; } S.con.log.push(lines[i++]); render(); conTimer = setTimeout(i < lines.length ? tick : finish, i < lines.length ? 240 : 380); };
    conTimer = setTimeout(tick, 120); render();
  },
  cAct: el => { const p = curP(); const k = el.dataset.k; S.con.act[p] = { k, res: CON[p][k](cForm(p)) }; render(); const r = $('.conform .simres'); if (r) r.scrollIntoView({ behavior: 'smooth', block: 'nearest' }); }
});
ON_CHANGE.push(el => {
  if (el.dataset.cf) { const f = cForm(curP()); f[el.dataset.cf] = el.type === 'checkbox' ? el.checked : el.hasAttribute('data-num') ? (parseFloat(el.value) || 0) : el.value; if (textLike(el)) softRender(); else render(); return true; }
  if (el.dataset.cfm) { const f = cForm(curP()); const arr = f[el.dataset.cfm]; const i = arr.indexOf(el.value); if (el.checked && i < 0) arr.push(el.value); if (!el.checked && i >= 0) arr.splice(i, 1); render(); return true; }
  return false;
});
ON_INPUT.push(el => { if (el.dataset.cf && textLike(el)) { const f = cForm(curP()); f[el.dataset.cf] = el.hasAttribute('data-num') ? (parseFloat(el.value) || 0) : el.value; return true; } return false; });
