// ---- basics.js ----
// Twelve plain-English steps for anyone new to Modern Workplace work, each with something to try.
const opt = (list, v) => list.map(o => `<option value="${o[0]}" ${String(v) === String(o[0]) ? 'selected' : ''}>${esc(loc(o[1]))}</option>`).join('');
const BX = [
  { t: 'What the job is', w: 'job',
    lede: 'A Modern Workplace engineer keeps people working: they can sign in, their laptop is safe and up to date, their apps install, their mail and files are where they expect, and company data stays inside. Almost all of it runs on Microsoft 365, managed from a browser.',
    like: 'You are the facilities team for a building that exists in the cloud: doors, keys, desks, post room and filing cabinets.',
    points: ['Identity: Microsoft Entra ID. Devices and apps: Intune. Mail: Exchange Online. Files: SharePoint and OneDrive. Meetings and chat: Teams. Security and data: Defender and Purview.', 'If you have worked on a service desk, you already know the requests. Now you learn the settings behind them.', 'Each tab in this academy is one part of that job.'] },
  { t: 'The tenant and the admin centres', w: 'tenant',
    lede: 'A tenant is your organisation\'s own copy of Microsoft 365. It has a built-in name ({tenant}.onmicrosoft.com) and your own domains, such as {dom}. Each part of it has an admin centre in the browser.',
    like: 'The tenant is the building; each admin centre is a different control room in it.',
    points: ['People sign in as firstname.lastname@{dom}: the company domain, not onmicrosoft.com.', 'The main admin centres: admin.microsoft.com, entra.microsoft.com and intune.microsoft.com. The Handbook tab lists them all.', 'Use a separate admin account for admin work, with its role switched on only when you need it.'] },
  { t: 'Users, groups and licences', w: 'groups',
    lede: 'Each person is a user. Groups collect users so that access, apps and licences are given once to the group. Licences decide which services a person gets: a mailbox, Teams, Office apps, Intune.',
    like: 'A user is a staff pass, a group is a team list on the wall, and a licence decides which floors the pass opens.',
    points: ['Group-based licensing: join the licence group, get the licence. Leave it, and the licence is freed.', 'Microsoft 365 groups come with a mailbox, a SharePoint site and a team in Teams.', 'Dynamic groups add people automatically from their details, such as their department.'] },
  { t: 'How a sign-in works', w: 'signin',
    lede: 'Every sign-in goes through the same steps: who are you, prove it, are you allowed in from here, on this device? Knowing the steps is how you read a sign-in log.',
    like: 'Reception checks your name, your pass, and whether your visit is allowed today, every time you come in.',
    points: ['The sign-in log records each step with an error code when something fails.', 'Tokens keep people signed in, renewed quietly in the background.', 'Revoking sessions throws those tokens away, which is why leavers need it.'] },
  { t: 'MFA: weakest to strongest', w: 'mfa',
    lede: 'Multifactor authentication adds a second proof after the password. Not all methods are equal: some can be stolen by moving a phone number, others cannot even be phished.',
    like: 'A password is a key that can be copied. A passkey is a key that only fits the real door, and does not work on a fake one.',
    points: ['Text messages and voice calls follow the phone number, so SIM swaps steal them.', 'Microsoft Authenticator asks you to type a number shown on the sign-in screen: number matching stops "tired tap" approvals.', 'Passkeys and Windows Hello for Business are phishing-resistant.'] },
  { t: 'Conditional Access: if this, then that', w: 'ca',
    lede: 'Conditional Access looks at each sign-in, who, what app, which device, from where, and decides: let them in, ask for MFA, require a healthy device, or block.',
    like: 'A smart door that lets staff in with a badge, asks visitors for ID, and only lets the cleaners into certain rooms after hours.',
    points: ['Policies are built in report-only first, then switched on.', 'Two break-glass accounts are left out of every policy, in case a mistake locks everyone out.', 'The sign-in log shows which policies applied to each sign-in.'] },
  { t: 'Devices: joined, managed, protected', w: 'join',
    lede: 'Company laptops are joined to Entra ID and managed by Intune, which delivers settings, apps and security. Personal phones are usually not managed at all: instead, the work apps on them are protected.',
    like: 'A company laptop is a company car you service. A personal phone is someone\'s own car: you only lock the company briefcase inside it.',
    points: ['New laptops arrive through Windows Autopilot: out of the box, one sign-in, ready.', 'Entra joined is the modern default. Hybrid joined is for companies still tied to on-premises Active Directory.', 'App protection keeps company data inside Outlook, Teams and OneDrive on personal phones.'] },
  { t: 'Compliance: is this device healthy?', w: 'compliance',
    lede: 'A compliance policy checks things like encryption, Windows version and antivirus. Conditional Access then lets only compliant devices reach company data.',
    like: 'An MOT for laptops: pass, and you can drive on company roads.',
    points: ['Compliance checks; configuration profiles set. Different jobs.', 'A grace period stops people being blocked the moment something slips.', 'BitLocker is checked at boot, so a restart is often the fix.'] },
  { t: 'Apps: required or available', w: 'assign',
    lede: 'Intune installs apps in two ways: required apps install by themselves, available apps wait in Company Portal for people to choose.',
    like: 'Required is the desk that comes with a chair. Available is the stationery cupboard: help yourself.',
    points: ['Required works with user or device groups. Available is for user groups.', 'Win32 apps must install silently, because nobody can click "Next" on an Intune install.', 'Microsoft 365 Apps has its own app type in Intune.'] },
  { t: 'Updates: rings and deadlines', w: 'rings',
    lede: 'Microsoft releases Windows security updates every month on Patch Tuesday. Update rings release them to a small group first, then everyone, and deadlines make sure they actually install.',
    like: 'A tasting menu: the pilot tries each dish first, and the kitchen only serves everyone once nobody is ill.',
    points: ['Pilot at 0 days, early after a few days, broad after about a week.', 'Deadlines force the install; a grace period protects people back from leave.', 'A new Windows 11 version arrives every autumn.'] },
  { t: 'Mail, files and sharing', w: 'share',
    lede: 'Exchange handles mail, SharePoint holds team files, OneDrive holds personal files, and Teams brings them together. Sharing links decide who outside can open a file.',
    like: 'An "Anyone" link is leaving the file on a park bench. "Specific people" is posting it, signed for.',
    points: ['Shared mailboxes need no licence below 50 GB; people get Full Access to read and Send As to reply.', 'Every team in Teams has a SharePoint site behind it.', 'The safe default link is "Specific people".'] },
  { t: 'The rhythm of the job', w: 'rhythm',
    lede: 'Around the tickets there is a rhythm: daily checks, weekly reviews, Patch Tuesday every month, access reviews every quarter, and the Windows upgrade every year.',
    like: 'Like running a garden: a little every day, a bigger job each season, and a plan for the year.',
    points: ['Read Service health and the Message center every day.', 'Most of the job repeats, so write runbooks, and automate what you can.', 'The Day to day tab has the runbooks.'] }
];
const BX_JOB = [['join', 'A new starter on Monday', 'Entra admin centre: create the user, licence group, groups, a Temporary Access Pass.', 'identity'], ['laptop', 'A laptop for someone working from home', 'Intune: Windows Autopilot and the Enrollment Status Page.', 'devices'], ['app', 'Install an app for everyone', 'Intune: a Win32 app, required for all devices.', 'apps'], ['mail', 'A shared mailbox for Accounts Payable', 'Exchange admin centre: shared mailbox, Full Access and Send As.', 'collab'], ['patch', 'This month\'s security updates', 'Intune: update rings, deadlines and the quality update report.', 'updates'], ['lost', 'A lost laptop', 'Entra and Intune: revoke sessions, locate, wipe.', 'devices'], ['share', 'A client cannot open a shared file', 'SharePoint admin centre: sharing settings for the tenant and the site.', 'collab'], ['card', 'Stop card numbers being emailed out', 'Purview: a data loss prevention policy.', 'security']];
const BX_MFA = [['sms', 'Text message (SMS)', 1, ['Guessed passwords'], ['SIM swap', 'Phishing pages', 'Interception']], ['voice', 'Voice call', 1, ['Guessed passwords'], ['SIM swap', 'Phishing pages']], ['push', 'Microsoft Authenticator with number matching', 3, ['Guessed passwords', 'SIM swap', 'MFA fatigue'], ['Real-time phishing proxies']], ['passkey', 'Passkey (FIDO2) or Windows Hello for Business', 5, ['Guessed passwords', 'SIM swap', 'MFA fatigue', 'Phishing pages'], []]];
const BX_SIGNIN = [['Priya opens Outlook', 'Outlook sends her to the Microsoft sign-in page.'], ['Entra ID checks who she is', 'Her passkey, or her password and then MFA.'], ['Conditional Access decides', 'Her user, the app, her device\'s compliance, her location and the sign-in risk are checked against every policy.'], ['Entra ID issues tokens', 'Short-lived access tokens, and a refresh token that renews them quietly while her session lasts.'], ['Outlook opens her mailbox', 'Exchange accepts the token. Revoking sessions later throws the refresh token away.'], ['Everything is logged', 'The sign-in log records each step, with an error code if anything failed.']];
const BXW = {
  job: () => { const k = S.bx.job || 'join'; const j = BX_JOB.find(x => x[0] === k) || BX_JOB[0];
    return `<label class="f"><span>A request lands in the queue</span><select data-bx="job">${opt(BX_JOB.map(x => [x[0], x[1]]), k)}</select></label>
      <div class="status info"><b>Where it is done:</b> ${esc(loc(j[2]))}</div><div class="row"><button class="b sm" data-a="tab" data-t="${j[3]}">Open ${esc(TAB_NAME[j[3]])}</button></div>`; },
  tenant: () => { const C = CTRY(); const v = S.bx.upn != null ? S.bx.upn : 'Priya.Shah@' + C.tenant + '.onmicrosoft.com'; const ok = /^[a-z0-9._'-]+@[a-z0-9.-]+$/i.test(v); const dom = ok && v.toLowerCase().endsWith('@' + C.dom); const lower = v === v.toLowerCase();
    const res = !ok ? ['bad', 'Not a valid sign-in name.'] : !dom ? ['warn', 'Valid, but use the company domain: @' + C.dom + '. The onmicrosoft.com domain is the fallback, not for people.'] : !lower ? ['warn', 'Use lower case, as the house format does.'] : ['ok', 'A good sign-in name.'];
    return `<label class="f"><span>Type a sign-in name (UPN)</span><input id="bxUpn" value="${esc(v)}" autocomplete="off" spellcheck="false"></label><div class="status ${res[0]}" id="bxUpnRes">${esc(res[1])}</div><p class="small muted">Try priya.shah@${esc(C.dom)}.</p>`; },
  groups: () => { const g = S.bx.g || {}; const lic = !!g.lic, team = !!g.team;
    return `<label class="chk"><input type="checkbox" data-bx="g.lic" ${lic ? 'checked' : ''}> Priya is in LIC-M365-E3</label><label class="chk"><input type="checkbox" data-bx="g.team" ${team ? 'checked' : ''}> Priya is in Finance Team (a Microsoft 365 group)</label>
      <table class="smallt"><tbody><tr><td>Microsoft 365 E3 licence</td><td><span class="pill ${lic ? 'ok' : 'bad'}">${lic ? 'Assigned by the group' : 'None'}</span></td></tr><tr><td>Mailbox, Teams, Office apps</td><td><span class="pill ${lic ? 'ok' : 'bad'}">${lic ? 'Yes' : 'No'}</span></td></tr><tr><td>The Finance team and its files</td><td><span class="pill ${team ? 'ok' : 'bad'}">${team ? 'Yes' : 'No'}</span></td></tr></tbody></table>
      <p class="small muted">Untick the licence group, as you would for a leaver: the licence goes back to the pool.</p>`; },
  signin: () => { const i = clamp(S.bx.hop || 0, 0, BX_SIGNIN.length - 1); const h = BX_SIGNIN[i];
    return `<ol class="hops">${BX_SIGNIN.map((x, j) => `<li class="${j === i ? 'on' : j < i ? 'done' : ''}">${esc(x[0])}</li>`).join('')}</ol><div class="status info"><b>${i + 1}. ${esc(h[0])}.</b> ${esc(h[1])}</div>
      <div class="row"><button class="b sm" data-a="bxHop" data-d="-1" ${i === 0 ? 'disabled' : ''}>Back</button><button class="b sm primary" data-a="bxHop" data-d="1" ${i === BX_SIGNIN.length - 1 ? 'disabled' : ''}>Next step</button></div>`; },
  mfa: () => { const k = S.bx.mfa || 'sms'; const m = BX_MFA.find(x => x[0] === k) || BX_MFA[0];
    return `<label class="f"><span>Sign-in method</span><select data-bx="mfa">${opt(BX_MFA.map(x => [x[0], x[1]]), k)}</select></label>
      <div class="strength" role="img" aria-label="Strength ${m[2]} of 5">${[1, 2, 3, 4, 5].map(n => `<span class="${n <= m[2] ? 'on' : ''}"></span>`).join('')}</div>
      <p class="small"><b>Stops:</b> ${esc(lst(m[3]))}.</p><p class="small"><b>Does not stop:</b> ${m[4].length ? esc(lst(m[4])) : 'the usual attacks: it only works on the real sign-in page'}.</p>`; },
  ca: () => { const u = S.bx.cu || 'staff', d = S.bx.cd || 'comp', l = S.bx.cl || 'home';
    let res;
    if (u === 'bg') res = ['ok', 'Excluded from every policy: in, with its FIDO2 key. The whole team gets an alert.'];
    else if (l === 'abroad' && u !== 'admin') res = ['bad', 'Blocked: sign-ins from outside the allowed countries need the travel exception (error 53003).'];
    else if (u === 'admin' && d !== 'comp') res = ['bad', 'Blocked: admins must use a compliant device and a phishing-resistant method.'];
    else if (u === 'admin') res = ['ok', 'In, after a passkey: admins need phishing-resistant MFA.'];
    else if (d === 'unknown' && u === 'staff') res = ['warn', 'MFA, then web access only: no downloads on an unmanaged device.'];
    else if (d === 'personal') res = ['ok', 'MFA, then only the protected apps (Require app protection policy).'];
    else if (u === 'guest') res = ['ok', 'MFA, through their own organisation or yours.'];
    else res = ['ok', l === 'office' ? 'In: MFA on a compliant device. Frequent sign-ins rarely prompt.' : 'In: MFA, compliant device.'];
    return `<div class="form2"><label>Who<select data-bx="cu">${opt([['staff', 'A member of staff'], ['admin', 'An admin'], ['guest', 'A guest'], ['bg', 'A break-glass account']], u)}</select></label>
      <label>Device<select data-bx="cd">${opt([['comp', 'Company laptop, compliant'], ['personal', 'Personal phone, protected apps'], ['unknown', 'Someone else\'s computer']], d)}</select></label>
      <label>Where<select data-bx="cl">${opt([['office', 'The office'], ['home', 'At home'], ['abroad', 'A country the company does not work in']], l)}</select></label></div>
      <div class="status ${res[0]}">${esc(res[1])}</div><p class="small muted">A typical baseline: MFA for all, stronger for admins, compliant or protected devices, and country rules.</p>`; },
  join: () => { const k = S.bx.jn || 'laptop'; const R0 = { laptop: ['ok', 'Microsoft Entra joined through Autopilot, managed by Intune.'], phone: ['ok', 'Not enrolled: app protection for Outlook, Teams and OneDrive.'], cphone: ['ok', 'Enrolled as a corporate device (Apple Business Manager or Android Enterprise), managed by Intune.'], old: ['warn', 'Hybrid joined (on-premises AD and Entra ID), until it is replaced or rebuilt as Entra joined.'], kiosk: ['ok', 'Autopilot self-deploying mode: no user during setup, a kiosk or shared profile.'] }[k];
    return `<label class="f"><span>The device</span><select data-bx="jn">${opt([['laptop', 'A new company laptop'], ['phone', 'Someone\'s own iPhone'], ['cphone', 'A company iPhone'], ['old', 'An old laptop joined to the office domain'], ['kiosk', 'A reception kiosk']], k)}</select></label><div class="status ${R0[0]}">${esc(R0[1])}</div>`; },
  compliance: () => { const c = S.bx.co || {}; const fails = [!c.bl && 'BitLocker off', !c.up && 'Windows out of date', !c.av && 'Defender off'].filter(Boolean);
    return `<label class="chk"><input type="checkbox" data-bx="co.bl" ${c.bl ? 'checked' : ''}> BitLocker on</label><label class="chk"><input type="checkbox" data-bx="co.up" ${c.up ? 'checked' : ''}> Windows 11 24H2 or later</label><label class="chk"><input type="checkbox" data-bx="co.av" ${c.av ? 'checked' : ''}> Defender on and up to date</label>
      <div class="status ${fails.length ? 'bad' : 'ok'}">${fails.length ? 'Not compliant: ' + esc(lst(fails)) + '. After a day\'s grace, Conditional Access blocks Microsoft 365 on this laptop.' : 'Compliant: Conditional Access lets it reach company data.'}</div>`; },
  assign: () => { const t = S.bx.at || 'req', g = S.bx.ag || 'user';
    const res = t === 'req' ? ['ok', g === 'user' ? 'Installs on every device the people in the group sign in to.' : 'Installs on every device in the group, whoever signs in.'] : g === 'user' ? ['ok', 'Appears in Company Portal for people in the group, to install when they choose.'] : ['bad', 'Available assignments need user groups: nobody sees it in Company Portal.'];
    return `<div class="form2"><label>Assignment<select data-bx="at">${opt([['req', 'Required'], ['avail', 'Available for enrolled devices']], t)}</select></label><label>Group<select data-bx="ag">${opt([['user', 'A user group'], ['device', 'A device group']], g)}</select></label></div><div class="status ${res[0]}">${esc(res[1])}</div>`; },
  rings: () => { const d = clamp(+(S.bx.rd != null ? S.bx.rd : 7), 0, 30), dl = clamp(+(S.bx.rl != null ? S.bx.rl : 3), 0, 14);
    const rows = [['Pilot', 0], ['Early', Math.min(3, d)], ['Broad', d]];
    return `<label class="f"><span>Broad ring deferral: ${d} days</span><input type="range" min="0" max="30" value="${d}" data-bx="rd" data-n aria-label="Broad ring deferral in days"></label><label class="f"><span>Deadline: ${dl} days</span><input type="range" min="0" max="14" value="${dl}" data-bx="rl" data-n aria-label="Deadline in days"></label>
      <table class="smallt"><thead><tr><th>Ring</th><th>Offered</th><th>Forced by</th></tr></thead><tbody>${rows.map(r => `<tr><td>${r[0]}</td><td>Day ${r[1]}</td><td>Day ${r[1] + dl}</td></tr>`).join('')}</tbody></table>
      <div class="status ${d === 0 ? 'warn' : d > 14 ? 'warn' : 'ok'}">${d === 0 ? 'Broad gets updates the same day as the pilot: no time to catch a bad one.' : d > 14 ? 'Known security holes stay open for weeks.' : 'Time for the pilot to find problems, and a deadline to close the tail.'}</div>`; },
  share: () => { const k = S.bx.sl || 'anyone'; const R0 = { anyone: ['bad', 'Anyone who has the link, including whoever it is forwarded to. No sign-in, no record of who.'], org: ['warn', 'Anyone in the company. Fine for internal documents, not for anything sensitive.'], specific: ['ok', 'Only the people you name, after they sign in. Forwarded, it is useless to anyone else.'], existing: ['ok', 'Only people who already have access. Good for sending a reminder link.'] }[k];
    return `<label class="f"><span>Link type</span><select data-bx="sl">${opt([['anyone', 'Anyone with the link'], ['org', 'People in Contoso'], ['specific', 'Specific people'], ['existing', 'People with existing access']], k)}</select></label><div class="status ${R0[0]}">${esc(R0[1])}</div>`; },
  rhythm: () => { const R0 = S.bx.rh || {}; return `<div class="rhythm">${RHYTHM.slice(0, 3).map((r, i) => `<div><b>${r[0]}</b>${r[1].map((t, j) => `<label class="chk"><input type="checkbox" data-bx="rh.${i}-${j}" ${R0[i + '-' + j] ? 'checked' : ''}> ${esc(loc(t))}</label>`).join('')}</div>`).join('')}</div><p class="small muted">Tick what you already do in your current job: much of it carries straight over.</p>`; }
};
VIEWS.basics = () => {
  const i = clamp(S.bx.i || 0, 0, BX.length - 1); const b = BX[i]; const done = S.done.basics;
  return `<div class="page">
    <div class="bhead"><div><h1>Basics: Modern Workplace in plain English</h1><p class="sub">Twelve short steps for anyone new to the work. Each has a plain-English explanation, an analogy and something to try.</p></div><span class="pill ${done ? 'ok' : 'info'}">Step ${i + 1} of ${BX.length}</span></div>
    <div class="bxnav">${BX.map((x, j) => `<button class="${j === i ? 'on' : ''} ${j < i ? 'done' : ''}" data-a="bxGo" data-i="${j}" title="${esc(x.t)}" aria-label="Step ${j + 1}: ${esc(x.t)}">${j + 1}</button>`).join('')}</div>
    <section class="block two bx-grid">
      <div class="panel"><h2>${i + 1}. ${esc(b.t)}</h2><p class="lede bx-text">${esc(loc(b.lede))}</p><p class="like"><b>Think of it like this.</b> ${esc(b.like)}</p><ul class="points">${b.points.map(p => `<li>${esc(loc(p))}</li>`).join('')}</ul>
        <div class="row" style="margin-top:12px">${i > 0 ? `<button class="b" data-a="bxGo" data-i="${i - 1}">Previous</button>` : ''}${i < BX.length - 1 ? `<button class="b primary" data-a="bxGo" data-i="${i + 1}">Next: ${esc(BX[i + 1].t)}</button>` : `<button class="b primary" data-a="bxFinish">${done ? 'Basics done: on to the lessons' : 'Finish the basics'}</button>`}</div></div>
      <div class="panel bxw"><h3>Try it</h3>${BXW[b.w]()}</div>
    </section>
  </div>`;
};
Object.assign(ACT, {
  bxGo: el => { S.bx.i = +el.dataset.i; render(); window.scrollTo({ top: 0 }); },
  bxFinish: () => { if (S.done.basics) { S.tut = { stage: 'zero' }; go('tutorial'); return; } S.done.basics = true; render(); toast('Basics done. Next: the guided lessons in the Tutorial tab.'); },
  bxHop: el => { S.bx.hop = clamp((S.bx.hop || 0) + (+el.dataset.d), 0, BX_SIGNIN.length - 1); render(); }
});
ON_CHANGE.push(el => {
  if (!el.dataset.bx) return false; const k = el.dataset.bx; const v = el.type === 'checkbox' ? el.checked : el.value;
  if (k.indexOf('.') > 0) { const [a, b] = k.split('.'); S.bx[a] = S.bx[a] || {}; S.bx[a][b] = v; } else S.bx[k] = el.hasAttribute('data-n') ? +v : v;
  render(); return true;
});
ON_INPUT.push(el => {
  if (el.id === 'bxUpn') { S.bx.upn = el.value; save(); const C = CTRY(); const v = el.value; const ok = /^[a-z0-9._'-]+@[a-z0-9.-]+$/i.test(v); const dom = ok && v.toLowerCase().endsWith('@' + C.dom);
    const res = !ok ? ['bad', 'Not a valid sign-in name.'] : !dom ? ['warn', 'Valid, but use the company domain: @' + C.dom + '. The onmicrosoft.com domain is the fallback, not for people.'] : v !== v.toLowerCase() ? ['warn', 'Use lower case, as the house format does.'] : ['ok', 'A good sign-in name.'];
    const st = $('#bxUpnRes'); if (st) { st.className = 'status ' + res[0]; st.textContent = res[1]; } return true; }
  if (el.dataset.bx && el.type === 'range') { S.bx[el.dataset.bx] = +el.value; const lab = el.closest('label') && el.closest('label').querySelector('span'); if (lab) lab.textContent = lab.textContent.replace(/\d+ days/, el.value + ' days'); return true; }
  return false;
});
