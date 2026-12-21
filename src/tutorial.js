// ---- tutorial.js ----
// The tutorial: from no experience to architect, in five stages. Each stage says what you will be able to do,
// then lists what to read, build, fix, type and run, with the next thing to do at the top.
const STAGE_TEXT = {
  zero: { n: 'No experience', blurb: 'Never worked in Microsoft 365 admin? Start here: plain-English basics, then six guided lessons that tell you exactly what to click and type.',
    can: 'explain users, groups, licences, sign-in, MFA, devices and sharing in plain English, and build a user, a compliance policy, an Office deployment, a shared mailbox, a least-privilege role and your first PowerShell commands by following the steps.' },
  Beginner: { n: 'Beginner', blurb: 'Service desk and 2nd line. You can find your way round: now do the everyday jobs on your own, with the checks to guide you.',
    can: 'handle joiners, leavers, shared mailboxes, lost devices and MFA resets on your own, read a sign-in log, and fix the most common tickets.' },
  Engineer: { n: 'Engineer', blurb: 'Modern Workplace or EUC engineer. You build and run the estate.',
    can: 'build Autopilot, compliance, Conditional Access, Win32 apps, app protection, remediations, update rings and Cloud PCs, run the day-to-day runbooks, and script the routine jobs in PowerShell.' },
  Senior: { n: 'Senior', blurb: 'Senior engineer or team lead. You harden, troubleshoot the hard ones and protect the data.',
    can: 'harden Windows with LAPS, BitLocker and attack surface reduction, design admin roles with PIM, investigate a compromised account, run Windows upgrades, and tune DLP and labels with evidence.' },
  Architect: { n: 'Architect', blurb: 'You design the whole estate, and can defend every decision.',
    can: 'design a Zero Trust baseline, the first-day experience, a patching service, data protection and the desktop strategy, and answer architect-level interview questions with confidence.' }
};
function tutStages() {
  const mk = (label, sub, done, a, attrs) => ({ label, sub, done: !!done, a, attrs });
  const mods = l => MODULES.filter(m => m.stage === l).map(m => mk(loc(m.title), m.mins + ' minute read and a quiz', modDone(m), 'tutMod', `data-m="${m.id}"`));
  const miss = l => MISSIONS.filter(m => m.level === l).map(m => mk(loc(m.title), loc(m.client), S.missionsDone[m.id], 'startMission', `data-m="${m.id}"`));
  const tix = l => TICKETS.filter(x => x.level === l).map(x => mk(loc(x.title), TK_PROV[x.prov] + ' ticket', S.tickets[x.id] === 'solved', 'tutTicket', `data-t="${x.id}"`));
  const clis = l => CLI_TASKS.filter(x => x.level === l).map(x => mk(loc(x.t), 'PowerShell: ' + CLI_AREAS.find(a => a[0] === x.area)[1], S.cli.done[x.id], 'tutCli', `data-t="${x.id}"`));
  const ivs = l => IVQ.filter(q => q.level === l).map(q => mk(loc(q.q), q.topic + ': answer out loud, then mark it', S.iv[q.id] === 'know', 'tutIv', `data-i="${q.id}"`));
  const vids = l => EXPLAINERS.filter(x => x.level === l).map(x => mk(x.title, 'Explainer video, ' + vClock(vidLen(vidById('x:' + x.id))) + ' with captions', vS().watched['x:' + x.id], 'vGo', `data-id="x:${x.id}"`));
  const imes = l => IME_CASES.filter(c => c.level === l).map(c => mk(loc(c.title), 'IME lab: ' + c.kind + ' case on a simulated laptop', imeDoneId(c.id), 'imeOpen', `data-c="${c.id}"`));
  const G = (h, items, more) => ({ h, items, more });
  const zero = { k: 'zero', groups: [G('Learn the words', [mk('Basics: twelve short steps', 'Modern Workplace in plain English, with something to try at every step', S.done.basics, 'tab', 'data-t="basics"')]),
    G('Watch first', vids('Beginner'), { a: 'tab', attrs: 'data-t="videos"', t: 'Open Videos' }),
    G('Follow a lesson', LESSONS.map(m => mk('Lesson ' + m.n + ': ' + loc(m.title), loc(m.story).split('. ')[0].replace(/\.?$/, '.'), S.missionsDone[m.id], 'startMission', `data-m="${m.id}"`)))] };
  const levels = LEVELS.map(l => ({ k: l, groups: [G('Read', mods(l), { a: 'tab', attrs: 'data-t="academy"', t: 'Open the academy' }), G('Watch', l === 'Beginner' ? [] : vids(l), { a: 'tab', attrs: 'data-t="videos"', t: 'Open Videos' }), G('Build', miss(l), { a: 'tutLevel', attrs: `data-l="${l}"`, t: 'See all in Missions' }), G('Fix', tix(l), { a: 'tutLevel', attrs: `data-l="${l}"`, t: 'See all in Missions' }), G('Type', clis(l), { a: 'tab', attrs: 'data-t="cli"', t: 'Open the PowerShell lab' }), G('Troubleshoot on a laptop', imes(l), { a: 'tab', attrs: 'data-t="ime"', t: 'Open the IME lab' })]
    .concat(l === 'Engineer' ? [G('Run the day to day', RUNBOOKS.map(r => mk(r.t, r.when, rbDone(r), 'tutRb', `data-r="${r.id}"`)), { a: 'tab', attrs: 'data-t="daily"', t: 'Open Day to day' })] : [])
    .concat(l === 'Senior' ? [G('Least privilege', [mk('The admin roles lab: every job possible, no risks left', 'Admin roles tab', S.done.roles, 'tab', 'data-t="roles"')])] : [])
    .concat([G('Prove it in an interview', ivs(l), { a: 'tab', attrs: 'data-t="interview"', t: 'Open Interview prep' })])
    .filter(g => g.items.length) }));
  const st = [zero].concat(levels);
  st.forEach(x => { Object.assign(x, STAGE_TEXT[x.k]); const all = [].concat(...x.groups.map(g => g.items)); x.total = all.length; x.done = all.filter(i => i.done).length; });
  return st;
}
function tutNext(st) { for (const x of st) for (const g of x.groups) { const i = g.items.find(y => !y.done); if (i) return Object.assign({ stage: x.n }, i); } return null; }
const tItem = i => `<button class="titem ${i.done ? 'done' : ''}" data-a="${i.a}" ${i.attrs}><span class="tk" aria-hidden="true">${i.done ? '✓' : ''}</span><span><b>${esc(i.label)}</b><small>${esc(i.sub)}</small></span>${i.done ? '<span class="sr">Done</span>' : ''}</button>`;
VIEWS.tutorial = () => {
  const st = tutStages(); const nx = tutNext(st);
  const cur = st.find(x => x.k === (S.tut && S.tut.stage)) || st.find(x => x.done < x.total) || st[st.length - 1];
  const body = `<div class="bhead"><div><h2>${esc(cur.n)}</h2><p class="sub">${esc(cur.blurb)}</p></div><span class="pill ${cur.done === cur.total ? 'ok' : 'info'}">${cur.done} of ${cur.total} done</span></div>
    <p class="like"><b>By the end of this stage you can</b> ${esc(cur.can)}</p>
    ${cur.groups.map(g => { const left = g.items.filter(i => !i.done); const shown = (left.length ? left : g.items).slice(0, cur.k === 'zero' ? 12 : 4);
      return `<div class="tgroup"><h3>${esc(g.h)} <small class="muted">${g.items.length - left.length} of ${g.items.length}</small></h3><div class="tlist">${shown.map(tItem).join('')}</div>${g.more && g.items.length > shown.length ? `<button class="b sm" data-a="${g.more.a}" ${g.more.attrs}>${esc(g.more.t)} (${g.items.length})</button>` : ''}</div>`; }).join('')}`;
  return `<div class="page">
    <div class="bhead"><div><h1>Tutorial: from no experience to architect</h1><p class="sub">Five stages, from your first day to designing the whole estate. Each one says what you will be able to do, then what to read, build, fix, type and run. Work through in order, or start at your level.</p></div>
      ${nx ? `<button class="b primary" data-a="${nx.a}" ${nx.attrs}>${icon('play')} Next: ${esc(nx.label)}</button>` : '<span class="pill ok">Every stage done</span>'}</div>
    <div class="stages" role="tablist" aria-label="Stages">${st.map((x, i) => `<button role="tab" aria-selected="${x.k === cur.k}" class="stg ${x.k === cur.k ? 'on' : ''} ${x.done === x.total ? 'done' : ''}" data-a="tutStage" data-k="${x.k}"><span class="sn">${x.done === x.total ? '✓' : i + 1}</span><b>${esc(x.n)}</b><span class="gprog"><span style="width:${x.total ? Math.round(100 * x.done / x.total) : 0}%"></span></span><small class="muted">${x.done} of ${x.total}</small></button>`).join('')}</div>
    <section class="block panel tstage">${body}</section>
  </div>`;
};

// ================= THE LESSON BAR =================
// Shown at the top of the tab a lesson works in: the step to do now, and every step with a tick.
const stepOk = (s, st, C) => missionEval({ checks: s.c.map(c => c.concat([''])) }, st, C).every(x => x.ok);
function lessonBar(m) {
  const st = liveState(); const C = CTRY(); const ok = m.steps.map(s => stepOk(s, st, C)); const cur = ok.indexOf(false); const n = ok.filter(Boolean).length;
  const nextL = LESSONS[LESSONS.findIndex(x => x.id === m.id) + 1];
  return `<div class="lbar" role="region" aria-label="Lesson">
    <div class="lhead"><span>${icon('tutorial')} <b>Lesson ${m.n} of ${LESSONS.length}:</b> ${esc(loc(m.title))}</span><span class="pill ${cur < 0 ? 'ok' : 'info'}">${n} of ${m.steps.length} steps</span><button class="b sm ghost" data-a="lessonLeave">Leave the lesson</button></div>
    ${cur < 0 ? `<div class="status ok">Lesson complete. ${esc(loc(m.learn))}</div><div class="row"><button class="b primary" data-a="lessonNext">${nextL ? 'Next lesson: ' + esc(loc(nextL.title)) : 'On to the Beginner stage'}</button><button class="b" data-a="tab" data-t="tutorial">Back to the tutorial</button></div>`
    : `<div class="lnow"><span class="lno">Step ${cur + 1}</span><div><b>${esc(loc(m.steps[cur].t))}</b>${m.steps[cur].tip ? `<p class="muted">${esc(loc(m.steps[cur].tip))}</p>` : ''}</div></div>
      <div class="row"><button class="b sm primary" data-a="lessonShow">Show me this step</button><button class="b sm ghost" data-a="lessonRestart">Start the lesson again</button></div>`}
    <ol class="lsteps">${m.steps.map((s, i) => `<li class="${ok[i] ? 'ok' : i === cur ? 'now' : ''}">${esc(loc(s.t))}</li>`).join('')}</ol>
  </div>`;
}
Object.assign(ACT, {
  tutStage: el => { S.tut = { stage: el.dataset.k }; render(); },
  tutMod: el => { S.mod = el.dataset.m; go('academy'); },
  tutLevel: el => { S.mLevel = el.dataset.l; S.tLevel = el.dataset.l; S.mArea = 'all'; S.tProv = 'all'; S.mHide = false; S.tHide = false; go('missions'); },
  tutTicket: el => { S.tLevel = 'all'; S.tProv = 'all'; S.openTicket = el.dataset.t; go('missions'); const e = $('#ticket'); if (e) e.scrollIntoView({ block: 'start' }); },
  tutCli: el => { S.cli.task = el.dataset.t; go('cli'); },
  tutRb: el => { S.daily.rb = el.dataset.r; go('daily'); },
  tutIv: el => { const q = IVQ.find(x => x.id === el.dataset.i); S.ivTopic = q ? q.topic : 'all'; S.ivOpen = el.dataset.i; go('interview'); const e = $('#iv-' + el.dataset.i); if (e) e.scrollIntoView({ block: 'center' }); },
  lessonLeave: () => { S.mission = null; render(); },
  lessonRestart: () => { const m = curMission(); if (!m) return; applyMissionState(missionState(m, 'setup'), m); render(); toast('Back to the start of the lesson.'); },
  lessonNext: () => { const m = curMission(); const nx = LESSONS[LESSONS.findIndex(x => x.id === (m && m.id)) + 1];
    if (nx) { ACT.startMission({ dataset: { m: nx.id } }); return; } S.mission = null; S.tut = { stage: 'Beginner' }; go('tutorial'); toast('Every lesson done. On to the Beginner stage.'); },
  // Fill in the current step for the learner, then point at where it happened.
  lessonShow: () => {
    const m = curMission(); if (!m || !m.steps) return; const st = liveState(); const C = CTRY();
    const step = m.steps.find(s => !stepOk(s, st, C)); if (!step) return; const k0 = step.c.find(k => !stepOk({ c: [k] }, st, C)) || step.c[0];
    if (k0[0] === 'conMade') { const p = k0[1]; S.con.at = S.con.at || {}; S.con.at[p] = CON[p].secs.length - 1; S.con.pick[conGroupOf(p)] = p; S.con.phase[p] = 'form'; go(conGroupOf(p)); toast('This is the last page: press ' + conVerb(p) + '.'); return; }
    if (k0[0] === 'cli') { const t = CLI_TASKS.find(x => x.id === k0[1]); S.cli.task = t.id; S.cli.cmd[t.id] = cliRef(t); go('cli'); toast('The command is typed in for you: read it, then press Run and check.'); return; }
    if (k0[0].indexOf('role') === 0) {
      const sol = ROLES_SOL; step.c.forEach(k => { const [type, w, r, at] = k;
        if (type === 'roleNot') S.roles.b = S.roles.b.filter(x => !(x.w === w && x.r === r));
        if (type === 'roleHas' || type === 'roleAt') { if (!S.roles.b.some(x => x.w === w && x.r === r && (type !== 'roleAt' || x.at === at))) { const s0 = sol.find(x => x.w === w && x.r === r) || RB(w, r, at); S.roles.b.push(Object.assign({}, s0, type === 'roleAt' ? { at } : {})); } }
        if (type === 'roleJob') sol.filter(x => x.w === w).forEach(x => { if (!S.roles.b.some(y => y.w === x.w && y.r === x.r)) S.roles.b.push(Object.assign({}, x)); }); });
      go('roles'); toast('Done for you. Read the card to see what changed.'); return; }
    const p = k0[1]; const rec = conRec(p); const f = cForm(p);
    step.c.forEach(k => { if (k[1] === p && k[2] in rec) f[k[2]] = JSON.parse(JSON.stringify(rec[k[2]])); });
    const d = conDefs(p).find(x => x.k === k0[2]); const i = d ? CON[p].secs.findIndex(x => x[0] === d.sec) : -1;
    S.con.at = S.con.at || {}; if (i >= 0) S.con.at[p] = i; S.con.pick[conGroupOf(p)] = p; S.con.phase[p] = 'form';
    go(conGroupOf(p)); toast('Filled in for you. Read what changed, then carry on with the next step.');
  }
});
