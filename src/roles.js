// ---- roles.js ----
// The admin roles lab: who holds which Microsoft Entra and Intune role, at what scope, active or eligible in PIM.
// A checker answers "can this person do this job?" and a risk list flags standing, excess and missing access.
const ROLES = {
  ga: { n: 'Global Administrator', k: 'entra', priv: true, d: 'Everything in the tenant, including every other role. The keys to the kingdom.' },
  pra: { n: 'Privileged Role Administrator', k: 'entra', priv: true, d: 'Assigns admin roles to anyone, and manages PIM. Nearly as powerful as Global Administrator.' },
  gr: { n: 'Global Reader', k: 'entra', d: 'Reads every setting a Global Administrator can see, and changes nothing.' },
  ua: { n: 'User Administrator', k: 'entra', priv: true, au: true, d: 'Creates and manages users and groups, resets passwords for non-admins, manages licences.' },
  hd: { n: 'Helpdesk Administrator', k: 'entra', au: true, daily: true, d: 'Resets passwords for non-admin users and reads BitLocker recovery keys.' },
  auth: { n: 'Authentication Administrator', k: 'entra', au: true, daily: true, d: 'Resets passwords and authentication methods (MFA) for non-admin users.' },
  pauth: { n: 'Privileged Authentication Administrator', k: 'entra', priv: true, d: 'Resets passwords and methods for anyone, including Global Administrators.' },
  la: { n: 'License Administrator', k: 'entra', au: true, d: 'Assigns and removes licences, and manages group-based licensing.' },
  grp: { n: 'Groups Administrator', k: 'entra', au: true, d: 'Creates and manages groups and their settings.' },
  cda: { n: 'Cloud Device Administrator', k: 'entra', priv: true, d: 'Manages devices in Entra ID, reads BitLocker keys and Windows LAPS passwords.' },
  ia: { n: 'Intune Administrator', k: 'entra', priv: true, d: 'Full control of Intune, reads BitLocker keys and Windows LAPS passwords.' },
  ca: { n: 'Conditional Access Administrator', k: 'entra', priv: true, d: 'Creates and changes Conditional Access policies.' },
  sa: { n: 'Security Administrator', k: 'entra', priv: true, d: 'Manages security settings in Entra and Microsoft Defender, including Conditional Access.' },
  sr: { n: 'Security Reader', k: 'entra', d: 'Reads security reports, alerts and settings, and BitLocker keys.' },
  exo: { n: 'Exchange Administrator', k: 'entra', priv: true, d: 'Full control of Exchange Online.' },
  spo: { n: 'SharePoint Administrator', k: 'entra', priv: true, d: 'Full control of SharePoint and OneDrive, including sharing settings.' },
  teams: { n: 'Teams Administrator', k: 'entra', priv: true, d: 'Full control of Teams policies, meetings and calling.' },
  w365: { n: 'Windows 365 Administrator', k: 'entra', priv: true, d: 'Manages Cloud PCs and their provisioning policies.' },
  'i-hdo': { n: 'Help Desk Operator (Intune role)', k: 'intune', d: 'Remote tasks on users and devices: sync, restart, reset passcode and more.' },
  'i-app': { n: 'Application Manager (Intune role)', k: 'intune', d: 'Adds, assigns and manages apps.' },
  'i-pol': { n: 'Policy and Profile Manager (Intune role)', k: 'intune', d: 'Creates and assigns compliance and configuration policies.' },
  'i-laps': { n: 'LAPS rotation (custom Intune role)', k: 'intune', d: 'Has the "Rotate local admin password" permission, which no built-in Intune role includes.' }
};
// site: the task can be done for the {city2} office only, with a role scoped to the administrative unit or scope tag.
const RTASKS = {
  pw: { n: 'Reset a staff member\'s password', roles: ['hd', 'auth', 'ua', 'pauth', 'ga'], site: true },
  mfa: { n: 'Reset a staff member\'s MFA methods', roles: ['auth', 'pauth', 'ga'], site: true },
  bitlocker: { n: 'Read a BitLocker recovery key', roles: ['hd', 'cda', 'ia', 'sa', 'sr', 'gr', 'ga'] },
  sync: { n: 'Sync or restart a laptop from Intune', roles: ['i-hdo', 'ia', 'ga'], site: true },
  app: { n: 'Add and assign an app in Intune', roles: ['i-app', 'ia', 'ga'] },
  policy: { n: 'Create a compliance or configuration policy', roles: ['i-pol', 'ia', 'ga'] },
  laps: { n: 'Read a Windows LAPS password', roles: ['cda', 'ia', 'ga'] },
  rotate: { n: 'Rotate a local admin password (remote action)', roles: ['i-laps'] },
  ca: { n: 'Change Conditional Access policies', roles: ['ca', 'sa', 'ga'] },
  w365: { n: 'Manage Cloud PCs', roles: ['w365', 'ia', 'ga'] },
  mailbox: { n: 'Create a shared mailbox and grant access', roles: ['exo', 'ga'] },
  teams: { n: 'Change Teams meeting policies', roles: ['teams', 'ga'] },
  spo: { n: 'Change SharePoint sharing settings', roles: ['spo', 'ga'] },
  alerts: { n: 'Read security alerts and reports', roles: ['sr', 'sa', 'gr', 'ga'] },
  secfix: { n: 'Change security policies in Microsoft Defender', roles: ['sa', 'ga'] },
  lic: { n: 'Assign licences', roles: ['la', 'ua', 'ga'], site: true },
  groups: { n: 'Manage group membership', roles: ['grp', 'ua', 'ga'], site: true },
  readall: { n: 'Read every admin setting for the audit', roles: ['gr', 'ga'] },
  roles: { n: 'Assign admin roles to people', roles: ['pra', 'ga'] },
  tenant: { n: 'Recover the tenant when every other admin is locked out', roles: ['ga'] }
};
const PEOPLE = {
  sd: { n: 'Service desk', job: 'First and second line for every office', needs: [['pw', 'all'], ['mfa', 'all'], ['bitlocker', 'all'], ['sync', 'all']] },
  site: { n: '{city2} IT coordinator', job: 'Password resets for {city2} staff only', needs: [['pw', 'site']] },
  desk: { n: 'Desktop engineers', job: 'Package apps, build policies, read LAPS passwords', needs: [['app', 'all'], ['policy', 'all'], ['laps', 'all']] },
  mw: { n: 'Modern Workplace engineer', job: 'Intune, Conditional Access, Cloud PCs, LAPS rotation', needs: [['app', 'all'], ['policy', 'all'], ['ca', 'all'], ['w365', 'all'], ['laps', 'all'], ['rotate', 'all']] },
  collab: { n: 'Collaboration engineer', job: 'Exchange, Teams and SharePoint', needs: [['mailbox', 'all'], ['teams', 'all'], ['spo', 'all']] },
  sec: { n: 'Security analyst', job: 'Reads alerts every day; changes Defender and Conditional Access policy now and then', needs: [['alerts', 'all'], ['secfix', 'all'], ['ca', 'all']] },
  ops: { n: 'IT operations lead', job: 'Licences and groups', needs: [['lic', 'all'], ['groups', 'all']] },
  msp: { n: 'Out-of-hours partner (MSP)', job: 'Night and weekend password resets, watches alerts', needs: [['pw', 'all'], ['alerts', 'all']] },
  aud: { n: 'External auditor', job: 'Reads everything for the annual audit', needs: [['readall', 'all']] },
  head: { n: 'Head of IT', job: 'Approves admin access, reads everything, last resort', needs: [['readall', 'all'], ['roles', 'all'], ['tenant', 'all']] },
  bg: { n: 'Break-glass accounts (2)', job: 'Emergency access when everything else fails', needs: [['tenant', 'all']] }
};
const RB = (w, r, at, t) => ({ w, r, at: at || 'all', t: t || 'active' });
const ROLES_START = [RB('sd', 'ua'), RB('site', 'ua'), RB('desk', 'ia'), RB('mw', 'ga'), RB('collab', 'exo'), RB('collab', 'teams'), RB('collab', 'spo'), RB('sec', 'sa'), RB('ops', 'ua'), RB('msp', 'ga'), RB('aud', 'ga'), RB('head', 'ga'), RB('bg', 'ga', 'all', 'eligible')];
const ROLES_SOL = [RB('sd', 'hd'), RB('sd', 'auth'), RB('sd', 'i-hdo'), RB('site', 'hd', 'site'), RB('desk', 'i-app'), RB('desk', 'i-pol'), RB('desk', 'cda', 'all', 'eligible'), RB('mw', 'ia', 'all', 'eligible'), RB('mw', 'ca', 'all', 'eligible'), RB('mw', 'i-laps'),
  RB('collab', 'exo', 'all', 'eligible'), RB('collab', 'teams', 'all', 'eligible'), RB('collab', 'spo', 'all', 'eligible'), RB('sec', 'sr'), RB('sec', 'sa', 'all', 'eligible'), RB('ops', 'la'), RB('ops', 'grp'), RB('msp', 'hd'), RB('msp', 'sr'), RB('aud', 'gr'), RB('head', 'gr'), RB('head', 'ga', 'all', 'eligible'), RB('bg', 'ga')];
const RSET_DEF = { pimMfa: false, pimJust: false, pimApprove: false, pimMax: 8, review: false, bgAlert: false };
const RSET_SOL = { pimMfa: true, pimJust: true, pimApprove: true, pimMax: 4, review: true, bgAlert: true };
const RSET_TEXT = { pimMfa: 'Require MFA (phishing-resistant) on activation', pimJust: 'Require a justification and ticket number on activation', pimApprove: 'Global Administrator activation needs approval from a second person', review: 'Quarterly access review of every privileged role', bgAlert: 'Alert the whole team when a break-glass account signs in' };
const copyB = b => JSON.parse(JSON.stringify(b));
function rolesFresh() { return { b: copyB(ROLES_START), set: Object.assign({}, RSET_DEF), add: { w: 'sd', r: 'hd', at: 'all', t: 'active' }, chk: { w: 'sd', task: 'pw', tgt: 'all' } }; }
function rolesMerge(v) { const f = rolesFresh(); if (!v || typeof v !== 'object') return f; return { b: Array.isArray(v.b) ? v.b.filter(x => ROLES[x.r] && PEOPLE[x.w]) : f.b, set: Object.assign(f.set, v.set || {}), add: Object.assign(f.add, v.add || {}), chk: Object.assign(f.chk, v.chk || {}) }; }
const roleScopeName = (r, at) => ROLES[r].k === 'intune' ? (at === 'site' ? 'Scope tag: {city2} devices' : 'All devices (Default scope tag)') : (at === 'site' ? 'Administrative unit: {city2} staff' : 'Directory');
const canScopeSite = r => ROLES[r].k === 'intune' || !!ROLES[r].au;
// Can person w do task k for target tgt ('all' or 'site')? Returns the assignments that allow it.
function roleCan(b, w, k, tgt) {
  const T = RTASKS[k];
  return b.filter(x => x.w === w && T.roles.includes(x.r) && (x.at === 'all' || (tgt === 'site' && T.site)));
}
function roleJobs(b, w) { return PEOPLE[w].needs.map(([k, tgt]) => ({ k, tgt, via: roleCan(b, w, k, tgt) })); }
// Global Administrator is judged by its own rules, and read-only or low-impact jobs are not counted as excess.
const EXCESS_SKIP = ['readall', 'alerts', 'bitlocker', 'sync'];
function roleExcess(b0, w) {
  const needs = PEOPLE[w].needs; const out = []; const b = b0.filter(x => x.r !== 'ga');
  Object.keys(RTASKS).forEach(k => { if (EXCESS_SKIP.includes(k)) return; const need = needs.find(n => n[0] === k);
    if (!need) { if (roleCan(b, w, k, 'all').length) out.push(RTASKS[k].n.toLowerCase()); }
    else if (need[1] === 'site' && roleCan(b, w, k, 'all').filter(x => x.at === 'all').length) out.push(RTASKS[k].n.toLowerCase() + ' for every office, not just {city2}'); });
  return out;
}
function rolesRisks(st) {
  const b = st.b, s = st.set, out = [];
  const pn = w => loc(PEOPLE[w].n);
  if (!b.some(x => x.w === 'bg' && x.r === 'ga' && x.at === 'all' && x.t === 'active')) out.push(['bad', 'The break-glass accounts must hold Global Administrator permanently (active, not eligible): they are for when PIM, MFA or Conditional Access is broken.']);
  Object.keys(PEOPLE).filter(w => w !== 'bg').forEach(w => { if (b.some(x => x.w === w && x.r === 'ga' && x.t === 'active')) out.push(['bad', pn(w) + ' holds Global Administrator permanently.']); });
  if (b.some(x => x.w === 'msp' && ['ga', 'pra', 'pauth'].includes(x.r))) out.push(['bad', 'The partner has top-level admin rights. Use granular delegated admin privileges (GDAP) with only the roles they need, for a set time.']);
  if (b.some(x => x.w === 'aud' && x.r !== 'gr')) out.push(['bad', 'The auditor can change things. Auditors need Global Reader, and only for the audit.']);
  const gaN = new Set(b.filter(x => x.r === 'ga' && x.w !== 'bg').map(x => x.w)).size + 2;
  if (gaN > 4) out.push(['warn', gaN + ' accounts can be Global Administrator, counting the two break-glass accounts. Keep it under five.']);
  b.filter(x => x.w !== 'bg' && x.t === 'active' && ROLES[x.r].priv && x.r !== 'ga').forEach(x => out.push(['warn', pn(x.w) + ': make ' + ROLES[x.r].n + ' eligible in PIM. It is powerful and not needed every hour.']));
  Object.keys(PEOPLE).filter(w => w !== 'bg').forEach(w => { const ex = roleExcess(b, w); if (ex.length) out.push(['warn', pn(w) + ' can also ' + (ex.length > 2 ? ex.slice(0, 2).join(', ') + ' and ' + (ex.length - 2) + ' more thing' + (ex.length > 3 ? 's' : '') : lst(ex)) + ', which the job does not need.']); });
  if (!s.pimMfa) out.push(['warn', 'PIM: activating a role does not ask for MFA.']);
  if (!s.pimJust) out.push(['warn', 'PIM: activations do not record a reason or a ticket.']);
  if (!s.pimApprove) out.push(['warn', 'PIM: anyone eligible can become Global Administrator with no second person involved.']);
  if (+s.pimMax > 8) out.push(['warn', 'PIM: roles stay active for ' + s.pimMax + ' hours after activation. Keep it to a working session.']);
  if (!s.review) out.push(['warn', 'Nobody reviews who still needs these roles.']);
  if (!s.bgAlert) out.push(['warn', 'Nobody would notice a break-glass sign-in.']);
  return out;
}
const rolesAllJobs = b => Object.keys(PEOPLE).every(w => roleJobs(b, w).every(j => j.via.length));
const RTASK_TGT = k => RTASKS[k].site;

VIEWS.roles = () => {
  const st = S.roles; const b = st.b; const risks = rolesRisks(st); const bad = risks.filter(r => r[0] === 'bad').length;
  const blocked = Object.keys(PEOPLE).reduce((n, w) => n + roleJobs(b, w).filter(j => !j.via.length).length, 0);
  const A = st.add; if (!canScopeSite(A.r)) A.at = 'all';
  const C = st.chk; if (!RTASKS[C.task].site) C.tgt = 'all';
  const via = roleCan(b, C.w, C.task, C.tgt);
  const roleOpts = k => Object.entries(ROLES).filter(([, R0]) => R0.k === k).map(([id, R0]) => `<option value="${id}" ${A.r === id ? 'selected' : ''}>${esc(R0.n)}</option>`).join('');
  return `<div class="page">${missionBar()}
    <div class="bhead"><div><h1>Admin roles: least privilege</h1><p class="sub">Give each person the smallest role that does their job, scoped as tightly as it allows, and make the powerful ones eligible in Privileged Identity Management (PIM) so they are switched on for a few hours when needed. Contoso has Microsoft Entra ID P2 for the IT team, which PIM needs. Start from the mess the last admin left behind.</p></div><span class="pill ${bad ? 'bad' : risks.length ? 'warn' : 'ok'}">${bad ? bad + ' serious, ' : ''}${risks.length} risk${risks.length === 1 ? '' : 's'}, ${blocked} job${blocked === 1 ? '' : 's'} blocked</span></div>
    <div class="two" style="margin-bottom:22px">
      <section class="panel"><h2>Add an assignment</h2>
        <div class="form2"><label>Who<select data-rb="add.w">${Object.entries(PEOPLE).map(([id, P]) => `<option value="${id}" ${A.w === id ? 'selected' : ''}>${esc(loc(P.n))}</option>`).join('')}</select></label>
        <label>Role<select data-rb="add.r"><optgroup label="Microsoft Entra roles">${roleOpts('entra')}</optgroup><optgroup label="Intune roles">${roleOpts('intune')}</optgroup></select></label>
        <label>Scope<select data-rb="add.at"><option value="all" ${A.at === 'all' ? 'selected' : ''}>${esc(loc(roleScopeName(A.r, 'all')))}</option>${canScopeSite(A.r) ? `<option value="site" ${A.at === 'site' ? 'selected' : ''}>${esc(loc(roleScopeName(A.r, 'site')))}</option>` : ''}</select></label>
        <label>Assignment type<select data-rb="add.t"><option value="active" ${A.t === 'active' ? 'selected' : ''}>Active (always on)</option><option value="eligible" ${A.t === 'eligible' ? 'selected' : ''}>Eligible (activate in PIM when needed)</option></select></label></div>
        <p class="small muted">${esc(ROLES[A.r].d)}${canScopeSite(A.r) ? '' : ' This role can only be assigned across the whole directory.'}</p>
        <div class="row"><button class="b primary" data-a="rAdd">Add assignment</button></div></section>
      <section class="panel"><h2>Can they do it?</h2>
        <div class="form2"><label>Who<select data-rb="chk.w">${Object.entries(PEOPLE).map(([id, P]) => `<option value="${id}" ${C.w === id ? 'selected' : ''}>${esc(loc(P.n))}</option>`).join('')}</select></label>
        <label>Job<select data-rb="chk.task">${Object.entries(RTASKS).map(([id, T]) => `<option value="${id}" ${C.task === id ? 'selected' : ''}>${esc(T.n)}</option>`).join('')}</select></label>
        ${RTASKS[C.task].site ? `<label>For<select data-rb="chk.tgt"><option value="all" ${C.tgt === 'all' ? 'selected' : ''}>Anyone in Contoso</option><option value="site" ${C.tgt === 'site' ? 'selected' : ''}>${esc(loc('{city2} staff and devices'))}</option></select></label>` : ''}</div>
        <div class="status ${via.length ? 'ok' : 'bad'}" style="margin-top:10px">${via.length ? `<b>Yes.</b> Through ${esc(lst(via.map(x => ROLES[x.r].n + (x.t === 'eligible' ? ' (after activating it in PIM)' : ''))))}.` : `<b>No.</b> ${esc(lst(RTASKS[C.task].roles.slice(0, 3).map(r => ROLES[r].n)))} would allow it${RTASKS[C.task].roles.length > 3 ? ', among others' : ''}.`}</div>
        <p class="small muted">Who can do this at all: ${esc(lst(RTASKS[C.task].roles.map(r => ROLES[r].n)))}.</p></section>
    </div>
    <section class="block"><div class="bhead"><h2>The team</h2><div class="row"><button class="b" data-a="rSolve">Show a solution</button><button class="b ghost" data-a="rReset">Reset to the mess</button></div></div>
      <div class="people">${Object.entries(PEOPLE).map(([w, P]) => { const jobs = roleJobs(b, w); const mine = b.map((x, i) => [x, i]).filter(([x]) => x.w === w);
        return `<div class="card person"><div class="row" style="justify-content:space-between;margin:0;padding:0"><h3 style="margin:0">${esc(loc(P.n))}</h3>${jobs.every(j => j.via.length) ? '<span class="pill ok">Can do the job</span>' : '<span class="pill bad">Blocked</span>'}</div><p class="small muted">${esc(loc(P.job))}</p>
          <div class="chips">${jobs.map(j => `<span class="chip ${j.via.length ? 'ok' : 'no'}" title="${esc(RTASKS[j.k].n)}">${j.via.length ? '✓' : '✕'} ${esc(RTASKS[j.k].n)}${j.tgt === 'site' ? esc(loc(' ({city2})')) : ''}</span>`).join('')}</div>
          <ul class="assigns">${mine.map(([x, i]) => `<li><b>${esc(ROLES[x.r].n)}</b><span class="small muted">${esc(loc(roleScopeName(x.r, x.at)))}</span><span class="tg ${x.t}">${x.t === 'active' ? 'Active' : 'Eligible'}</span><button class="linkb" data-a="rType" data-i="${i}">${x.t === 'active' ? 'Make eligible' : 'Make active'}</button><button class="linkb" data-a="rDel" data-i="${i}" aria-label="Remove ${esc(ROLES[x.r].n)}">Remove</button></li>`).join('') || '<li class="muted">No roles</li>'}</ul></div>`; }).join('')}</div></section>
    <div class="two">
      <section class="panel"><h2>Risks</h2>${risks.length ? `<ul class="checks">${risks.map(r => `<li class="${r[0] === 'warn' ? 'warn' : ''}">${esc(loc(r[1]))}</li>`).join('')}</ul>` : '<div class="status ok">No risks: least privilege, with PIM done properly.</div>'}</section>
      <section class="panel"><h2>Privileged Identity Management</h2><p class="small muted">Role settings for eligible assignments, and the guard rails around them.</p>
        ${Object.entries(RSET_TEXT).map(([k, t]) => `<label class="chk"><input type="checkbox" data-rs="${k}" ${st.set[k] ? 'checked' : ''}> ${esc(t)}</label>`).join('')}
        <label class="fl" for="rsMax" style="margin-top:10px;display:block">Maximum activation duration (hours)</label><input id="rsMax" type="number" min="1" max="24" data-rs="pimMax" value="${esc(st.set.pimMax)}" style="max-width:120px"></section>
    </div>
    <section class="block"><h2>Which role does what</h2><p class="sub">The built-in roles a Modern Workplace team uses most. Intune roles are assigned in Intune (Tenant administration > Roles) and scoped with scope tags; Entra roles can be scoped to administrative units where marked.</p>
      <div class="scroll"><table class="stack"><thead><tr><th>Role</th><th>What it is for</th><th>Jobs in this lab</th><th>Scope to an office</th></tr></thead><tbody>${Object.entries(ROLES).map(([id, R0]) => `<tr><td><b>${esc(R0.n)}</b>${R0.priv ? ' <span class="pill warn">Privileged</span>' : ''}</td><td>${esc(R0.d)}</td><td>${esc(lst(Object.values(RTASKS).filter(T => T.roles.includes(id)).map(T => T.n.toLowerCase())) || 'None here')}</td><td>${canScopeSite(id) ? (R0.k === 'intune' ? 'Scope tag' : 'Administrative unit') : 'No'}</td></tr>`).join('')}</tbody></table></div></section>
  </div>`;
};
Object.assign(ACT, {
  rAdd: () => { const A = S.roles.add; if (S.roles.b.some(x => x.w === A.w && x.r === A.r && x.at === A.at)) { toast('That assignment already exists'); return; } S.roles.b.push(RB(A.w, A.r, A.at, A.t)); toast('Added: ' + ROLES[A.r].n + ' for ' + loc(PEOPLE[A.w].n)); render(); },
  rDel: el => { const i = +el.dataset.i; const x = S.roles.b[i]; if (!x) return; S.roles.b.splice(i, 1); toast('Removed ' + ROLES[x.r].n + ' from ' + loc(PEOPLE[x.w].n)); render(); },
  rType: el => { const x = S.roles.b[+el.dataset.i]; if (!x) return; x.t = x.t === 'active' ? 'eligible' : 'active'; render(); },
  rSolve: () => { S.roles.b = copyB(ROLES_SOL); S.roles.set = Object.assign({}, RSET_SOL); toast('A least-privilege solution is loaded. Read why each person has what they have.'); render(); },
  rReset: () => { S.roles.b = copyB(ROLES_START); S.roles.set = Object.assign({}, RSET_DEF); render(); },
  doneRoles: () => { S.done.roles = true; render(); }
});
ON_CHANGE.push(el => {
  if (el.dataset.rb) { const [a, k] = el.dataset.rb.split('.'); S.roles[a][k] = el.value; render(); return true; }
  if (el.dataset.rs) { const k = el.dataset.rs; S.roles.set[k] = el.type === 'checkbox' ? el.checked : clamp(parseInt(el.value, 10) || 1, 1, 24); render(); return true; }
  return false;
});
// The lab counts as done once there are no risks at all and every job can be done.
const rolesDoneCheck = () => { if (!S.done.roles && rolesAllJobs(S.roles.b) && !rolesRisks(S.roles).length) { S.done.roles = true; setTimeout(() => toast('Admin roles lab complete: least privilege, every job covered.'), 50); } };
