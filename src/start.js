// ---- start.js ----
// The start page: what the academy is, where to begin for each level, and what is inside.
const START_TABS = [
  ['tutorial', 'Tutorial', 'Five stages from no experience to architect, with the next step always at the top.'],
  ['basics', 'Basics', 'Twelve plain-English steps with something to try in each.'],
  ['videos', 'Videos', 'Video tutorials with captions and a voice-over: explainers, a walkthrough of every admin centre screen and a fix-it video for every fault ticket.'],
  ['identity', 'Identity', 'New starters, leavers, Conditional Access, sign-in methods, guests, password reset, dynamic groups and licensing in Microsoft Entra.'],
  ['devices', 'Devices', 'Autopilot and device preparation, enrolment, iPhones, compliance, hardening, Defender, Windows Hello, OneDrive backup and filters in Intune.'],
  ['apps', 'Apps', 'Win32 packaging and upgrades, Microsoft 365 Apps, Store apps, Edge, app protection for personal phones, and remediations.'],
  ['updates', 'Updates', 'Update rings, Windows 11 26H2, expedited updates and hotpatch, drivers and Office update channels.'],
  ['collab', 'Collaboration', 'Shared mailboxes, distribution lists, rooms, mail flow rules, outbound spam, external sharing and Teams policies.'],
  ['security', 'Security & data', 'Data loss prevention, sensitivity labels, retention, audit searches and Endpoint Privilege Management.'],
  ['euc', 'Cloud PC & VDI', 'Windows 365, Azure Virtual Desktop, FSLogix profiles, autoscale and Remote Help.'],
  ['roles', 'Admin roles', 'Least privilege with Entra and Intune roles, administrative units and PIM.'],
  ['cli', 'PowerShell lab', 'Graph, Exchange, device and Intune commands, checked as you type them.'],
  ['ime', 'IME lab', 'Fix broken app installs, scripts and remediations on a simulated laptop: real IME logs, registry keys and services.'],
  ['handbook', 'Handbook', 'The searchable reference: portals, modules, logs, error codes, licensing, dates and more.'],
  ['daily', 'Day to day', 'Runbooks for the requests that fill the week, and the rhythm of checks.'],
  ['missions', 'Missions', 'Client briefs at four levels, and real-world fault tickets to diagnose.'],
  ['academy', 'Academy', 'Short modules with an analogy, the points that matter and a quiz.'],
  ['interview', 'Interview prep', 'Questions from service desk to architect, with model answers.']
];
const START_LEVELS = [
  ['zero', 'No experience', 'Curious about IT, or moving from another field', 'Start with Basics, then six guided lessons that tell you what to click.'],
  ['Beginner', 'Beginner', 'Service desk and 2nd line', 'Joiners, leavers, shared mailboxes, MFA resets, lost devices, sign-in logs.'],
  ['Engineer', 'Engineer', 'Modern Workplace or EUC engineer', 'Autopilot, compliance, Conditional Access, packaging, updates, Cloud PCs, PowerShell.'],
  ['Senior', 'Senior', 'Senior engineer or team lead', 'Hardening, privileged access, incidents, Windows upgrades, data protection.'],
  ['Architect', 'Architect', 'Modern Workplace architect', 'Zero Trust, the first-day experience, patching as a service, the desktop strategy.']
];
VIEWS.start = () => {
  const st = tutStages(); const nx = tutNext(st); const pc = progress();
  const counts = [[CON_ALL.length, 'admin centre simulations'], [MISSIONS.length, 'client missions'], [TICKETS.length, 'fault tickets'], [CLI_TASKS.length, 'PowerShell tasks'], [MODULES.length, 'academy modules'], [vidList().length, 'video tutorials'], [IVQ.length, 'interview questions'], [RUNBOOKS.length, 'runbooks'], [HB.reduce((n, s) => n + s.rows.length, 0), 'handbook entries'], [IME_CASES.length, 'IME troubleshooting cases'], [LESSONS.length, 'guided lessons'], [IME_CODES.length, 'error codes explained']];
  return `<div class="page">
    <section class="hero"><div class="herotext"><span class="kicker">8/24 Elite IT Services</span><h1>Modern Workplace Academy</h1>
      <p class="lede">Learn, practise and look up everything a Modern Workplace or EUC engineer does: from your first week on the service desk to designing the whole Microsoft 365 estate. Real setting names, real-world scenarios, and a handbook to keep open while you work.</p>
      <div class="row"><button class="b primary hb-lg" data-a="${nx ? nx.a : 'tab'}" ${nx ? nx.attrs : 'data-t="tutorial"'}>${icon('play')} ${pc ? 'Carry on: ' + esc(nx ? nx.label : 'Tutorial') : 'Start the tutorial'}</button><button class="b hb-lg" data-a="tab" data-t="handbook">${icon('handbook')} Open the handbook</button></div>
      <p class="small muted">Everything here is a simulation: nothing connects to a tenant or a device. Your progress is saved in this browser.</p></div>
      <div class="heroart" aria-hidden="true">${startArt()}</div></section>
    <div class="stats">${counts.map(c => `<div><b>${c[0]}</b><span>${esc(c[1])}</span></div>`).join('')}</div>
    <section class="block"><h2>Start at your level</h2><p class="sub">Pick where you are now. You can move between levels at any time.</p>
      <div class="levels">${START_LEVELS.map(([k, n, who, what]) => { const x = st.find(y => y.k === k); return `<button class="lvcard lv-${k.toLowerCase()}" data-a="tutStageGo" data-k="${k}"><b>${esc(n)}</b><span class="who">${esc(who)}</span><span>${esc(what)}</span><span class="gprog"><span style="width:${x && x.total ? Math.round(100 * x.done / x.total) : 0}%"></span></span><small class="muted">${x ? x.done + ' of ' + x.total + ' done' : ''}</small></button>`; }).join('')}</div></section>
    <section class="block"><h2>The career path</h2><p class="sub">What changes as you move up: the tools stay the same, the decisions get bigger.</p>
      <ol class="cpath">${[['Service desk', 'Fix one person\'s problem: passwords, MFA, access, devices, mail.'], ['Engineer', 'Build what everyone uses: Autopilot, policies, apps, updates.'], ['Senior', 'Protect and troubleshoot: hardening, privileged access, incidents, upgrades.'], ['Architect', 'Design the estate and the roadmap, and defend every decision.']].map((x, i) => `<li><span class="pn">${i + 1}</span><b>${esc(x[0])}</b><span>${esc(x[1])}</span></li>`).join('')}</ol></section>
    <section class="block"><h2>What is inside</h2><p class="sub">Every tab, and what it is for.</p>
      <div class="tabcards">${START_TABS.map(([id, n, d]) => `<button class="tabcard" data-a="tab" data-t="${id}">${icon(id)}<span><b>${esc(n)}</b><small>${esc(d)}</small></span></button>`).join('')}</div></section>
    <section class="block two">
      <div class="panel"><h2>Use it as your handbook</h2><p>Working already? Keep the Handbook tab open: search an error code, a log path, a cmdlet or a licence question. The Day to day tab has the runbooks for the common requests, each with the PowerShell, and both download as Markdown for your own notes.</p><div class="row"><button class="b" data-a="tab" data-t="handbook">Handbook</button><button class="b" data-a="tab" data-t="daily">Day to day</button></div></div>
      <div class="panel"><h2>Getting ready for an interview?</h2><p>Interview prep has questions for every level with model answers and the words to mention. The missions and tickets give you real stories to tell: what you did, why, and how you checked it.</p><div class="row"><button class="b" data-a="tab" data-t="interview">Interview prep</button><button class="b" data-a="tab" data-t="missions">Missions</button></div></div>
    </section>
    <section class="block"><p class="small muted">Product facts were checked against Microsoft's documentation on ${esc(META.checked)}; the sources are listed in the Academy tab. Names and domains (Contoso, ${esc(CTRY().dom)}) are examples. Use Settings to switch between the UK and US versions.</p></section>
  </div>`;
};
function startArt() {
  // An abstract picture of the stack: identity on top, devices, apps and data underneath, joined by policy.
  const rows = [['Identity', 'Entra ID', 0], ['Devices', 'Intune', 1], ['Apps', 'Microsoft 365', 2], ['Data', 'Purview', 3]];
  return `<svg viewBox="0 0 320 300" role="img"><defs><linearGradient id="hg" x1="0" x2="1" y1="0" y2="1"><stop offset="0" stop-color="#2f5fd0"/><stop offset="1" stop-color="#6d4ad6"/></linearGradient></defs>
    <rect x="20" y="16" width="280" height="268" rx="22" fill="url(#hg)" opacity=".12"/>
    ${rows.map(([a, b, i]) => `<g transform="translate(44 ${40 + i * 60})"><rect width="232" height="44" rx="12" class="ha-box"/><circle cx="24" cy="22" r="9" class="ha-dot d${i}"/><text x="44" y="20" class="ha-t">${a}</text><text x="44" y="35" class="ha-s">${b}</text></g>`).join('')}
    <path d="M268 62 v180" class="ha-line"/><text x="160" y="290" text-anchor="middle" class="ha-s">One policy layer across all of it</text></svg>`;
}
Object.assign(ACT, { tutStageGo: el => { S.tut = { stage: el.dataset.k }; go('tutorial'); } });
