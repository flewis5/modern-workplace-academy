// ---- videos.js ----
// Video tutorials that play inside the academy, with chapters, captions, an optional voice-over (the device's own text to speech) and a transcript.
// Three kinds: hand-made explainers, a walkthrough of every admin centre screen built from its real settings,
// and a fix-it video for every fault ticket. Nothing is downloaded: every frame is drawn from the academy's own data.
Object.assign(ICONS, {
  videos: 'M3 5h18v14H3zM10 9l5 3-5 3z', pause: 'M9 5v14M15 5v14', cc: 'M3 6h18v12H3zM7 10.5h4M13 10.5h4M7 14h6M15 14h2',
  vol: 'M4 9h4l5-4v14l-5-4H4zM16.5 9.5a3.5 3.5 0 0 1 0 5M19 7a7 7 0 0 1 0 10', full: 'M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5',
  back: 'M11 7l-5 5 5 5M18 7l-5 5 5 5', fwd: 'M13 7l5 5-5 5M6 7l5 5-5 5'
});
const VID_KINDS = [['explain', 'Explainers'], ['walk', 'Walkthroughs'], ['fix', 'Fix-it videos']];
const VID_KIND1 = { explain: 'Explainer', walk: 'Walkthrough', fix: 'Fix-it video' };
const VID_AREA = () => Object.assign({ job: 'The job' }, TAB_NAME, TK_PROV);
const vS = () => { if (!S.vid) S.vid = { cur: '', kind: 'explain', area: 'all', cc: true, voice: false, speed: 1, watched: {} }; if (!S.vid.watched) S.vid.watched = {}; return S.vid; };

// ---------- explainers: drawn as diagrams, one beat at a time ----------
// nodes: id: [x, y, label, sub, icon]. beats: c caption, s nodes to show, a arrows [from, to] to add, h nodes to highlight, ok / bad nodes to mark.
const EXPLAINERS = [
  { id: 'day', area: 'job', level: 'Beginner', mods: ['m1', 'm18'], title: 'A day in the life of a Modern Workplace engineer', desc: 'What the job actually looks like, from the morning checks to the projects.',
    nodes: { you: [500, 290, 'You', 'Modern Workplace engineer', 'users'], mon: [165, 120, 'Health checks', 'service health, alerts', 'eye'], q: [165, 460, 'Ticket queue', 'by priority', 'bell'], chg: [835, 120, 'Changes', 'piloted, then rolled out', 'refresh'], msg: [500, 70, 'Message center', 'what Microsoft changes', 'mail'], proj: [835, 460, 'Projects', 'Windows 26H2, passkeys', 'bolt'] },
    beats: [{ c: 'A Modern Workplace engineer runs the tools people use all day: sign-in, laptops, phones, apps, email, files and meetings, almost all of it on Microsoft 365.', s: ['you'], h: ['you'] },
      { c: 'The day starts with health checks: Microsoft 365 service health, overnight alerts, and anything that failed, such as app installs.', s: ['mon'], a: [['you', 'mon']], h: ['mon'] },
      { c: 'Then the queue. Tickets are worked by priority, which is impact times urgency: a whole team locked out comes before one broken printer.', s: ['q'], a: [['q', 'you']], h: ['q'] },
      { c: 'Most tickets repeat: a new starter, a shared mailbox, an MFA reset, a laptop that will not enrol. Runbooks make them quick and consistent.', h: ['q'] },
      { c: 'Changes come next: a new policy, an app update, a new Conditional Access rule. Each one goes to a pilot group before it reaches everyone.', s: ['chg'], a: [['you', 'chg']], h: ['chg'] },
      { c: 'Microsoft changes something every month. The Message center tells you what is coming, so nothing lands as a surprise.', s: ['msg'], a: [['msg', 'you']], h: ['msg'] },
      { c: 'Around all of that sit projects: moving to Windows 11 26H2, rolling out passkeys, retiring an old file server.', s: ['proj'], a: [['you', 'proj']], h: ['proj'] },
      { c: 'The real skill is judgement. The setting that fixes one ticket can break a thousand laptops, so pilot first, then roll out, and write down what you did.', h: ['you'], ok: ['you'] }] },
  { id: 'signin', area: 'identity', level: 'Beginner', mods: ['m3'], title: 'How a sign-in works', desc: 'From opening Outlook to the token that lets you in, and where MFA and Conditional Access fit.',
    nodes: { user: [165, 120, 'Priya', 'opens Outlook', 'users'], app: [165, 450, 'Outlook', 'needs a token', 'mail'], entra: [500, 120, 'Entra ID', 'who is she?', 'identity'], mfa: [835, 120, 'MFA', 'Authenticator or passkey', 'key'], ca: [835, 450, 'Conditional Access', 'checks the conditions', 'shield'], token: [500, 450, 'Access token', 'about an hour', 'check'] },
    beats: [{ c: 'Priya opens Outlook on her laptop. Before it shows any mail, Outlook needs proof of who she is.', s: ['user', 'app'], a: [['user', 'app']], h: ['app'] },
      { c: 'Outlook sends her to Microsoft Entra ID, the identity service behind every Microsoft 365 sign-in.', s: ['entra'], a: [['app', 'entra']], h: ['entra'] },
      { c: 'Entra checks the account: does it exist, is it enabled, and is the password or passkey right?', h: ['entra'] },
      { c: 'Then a second factor: an approval in Microsoft Authenticator, Windows Hello or a passkey. Something she has, not just something she knows.', s: ['mfa'], a: [['entra', 'mfa']], h: ['mfa'] },
      { c: 'Conditional Access looks at the conditions: who she is, which app, which device, where she is, and how risky the sign-in looks.', s: ['ca'], a: [['mfa', 'ca']], h: ['ca'] },
      { c: 'Her laptop is compliant and she used MFA, so access is granted. An unknown device might be blocked, or asked for more.', h: ['ca'], ok: ['ca'] },
      { c: 'Entra issues a token. Outlook uses it to open her mailbox, and quietly renews it without asking her again.', s: ['token'], a: [['ca', 'token'], ['token', 'app']], h: ['token'], ok: ['token'] },
      { c: 'When a sign-in fails, the sign-in logs in Entra show which step said no, with an error code. That is where every sign-in ticket starts.', h: ['entra'] }] },
  { id: 'jml', area: 'identity', level: 'Beginner', mods: ['m2', 'm21'], title: 'Joiners, movers and leavers', desc: 'How an identity is born, changes and ends, and where access goes wrong.',
    nodes: { hr: [165, 120, 'HR system', 'start date, role, manager', 'users'], acct: [500, 120, 'Account', 'in Entra ID', 'identity'], grp: [835, 120, 'Groups', 'access by role', 'users'], lic: [835, 450, 'Licence', 'from a licence group', 'key'], dev: [500, 450, 'Laptop', 'Autopilot, day one', 'laptop'], leave: [165, 450, 'Leaver', 'close every door', 'alert'] },
    beats: [{ c: 'Every identity starts in HR: a name, a start date, a job and a manager.', s: ['hr'], h: ['hr'] },
      { c: 'The account is created in Microsoft Entra ID, by hand, by script, or automatically from the HR system.', s: ['acct'], a: [['hr', 'acct']], h: ['acct'] },
      { c: 'Access comes from groups based on the role. Never copy another person\'s access: that is how access spreads.', s: ['grp'], a: [['acct', 'grp']], h: ['grp'] },
      { c: 'A licence group gives Microsoft 365, which creates the mailbox and lets the laptop enrol.', s: ['lic'], a: [['grp', 'lic']], h: ['lic'] },
      { c: 'The laptop is ready on day one through Autopilot, and a Temporary Access Pass lets her set up passwordless sign-in.', s: ['dev'], a: [['acct', 'dev']], h: ['dev'], ok: ['dev'] },
      { c: 'A mover changes role: add the new groups and remove the old ones. Movers who keep everything are how access piles up over the years.', h: ['grp'] },
      { c: 'The leaver is the risky part: block sign-in, revoke sessions, remove sign-in methods, check forwarding, convert the mailbox and keep it for legal.', s: ['leave'], a: [['leave', 'acct']], h: ['leave'], bad: ['leave'] },
      { c: 'Lifecycle workflows can run all of this on the HR dates, so it happens every time, not just when someone remembers.', h: ['hr'], ok: ['leave'] }] },
  { id: 'autopilot', area: 'devices', level: 'Engineer', mods: ['m6', 'm34'], title: 'Autopilot: from box to desk', desc: 'How a laptop goes from the manufacturer to a ready desktop without IT touching it.',
    nodes: { oem: [165, 120, 'Manufacturer', 'registers the laptop', 'laptop'], intune: [500, 120, 'Intune', 'Autopilot profile', 'devices'], box: [835, 120, 'New laptop', 'shipped to her home', 'play'], oobe: [835, 450, 'Setup', 'Entra sign-in and MFA', 'key'], esp: [500, 450, 'Status page', 'waits for essentials', 'clock'], desk: [165, 450, 'Desktop', 'ready to work', 'check'] },
    beats: [{ c: 'When the company orders laptops, the manufacturer or reseller registers each one with Windows Autopilot, using its hardware hash.', s: ['oem', 'intune'], a: [['oem', 'intune']], h: ['oem'] },
      { c: 'In Intune, a deployment profile decides how setup looks: Microsoft Entra joined, standard user, which screens to skip, and how to name the device.', h: ['intune'] },
      { c: 'The laptop ships straight to the new starter\'s home. IT never touches it.', s: ['box'], a: [['intune', 'box']], h: ['box'] },
      { c: 'She switches it on and connects to Wi-Fi. Windows recognises it as a company device and shows the company\'s own sign-in page.', s: ['oobe'], a: [['box', 'oobe']], h: ['oobe'] },
      { c: 'She signs in with her work account and MFA. The laptop joins Microsoft Entra ID and enrols in Intune.', h: ['oobe'], ok: ['oobe'] },
      { c: 'The Enrollment Status Page holds her there until the essentials are in: security policies, Wi-Fi, VPN and the apps the company chose.', s: ['esp'], a: [['oobe', 'esp']], h: ['esp'] },
      { c: 'Then the desktop appears, ready to work, with OneDrive signing in by itself.', s: ['desk'], a: [['esp', 'desk']], h: ['desk'], ok: ['desk'] },
      { c: 'No hardware hash? Autopilot device preparation does the same job from her sign-in instead, with the apps chosen in a single policy.', h: ['intune'] }] },
  { id: 'updates', area: 'updates', level: 'Engineer', mods: ['m8', 'm39'], title: 'How an update reaches a laptop', desc: 'Patch Tuesday, rings, deferrals and deadlines, and the emergency lane.',
    nodes: { pt: [165, 120, 'Patch Tuesday', 'second Tuesday', 'shield'], pilot: [500, 120, 'Pilot ring', 'IT, no deferral', 'users'], broad: [835, 120, 'Broad ring', 'everyone, a week later', 'users'], late: [835, 450, 'Late ring', 'finance, month end', 'clock'], dl: [500, 450, 'Deadline', 'install and restart', 'alert'], rep: [165, 450, 'Reports', 'who is behind', 'eye'] },
    beats: [{ c: 'On the second Tuesday of each month, Microsoft releases security updates for Windows: Patch Tuesday.', s: ['pt'], h: ['pt'] },
      { c: 'The pilot ring, usually IT\'s own laptops, gets them straight away. If something breaks, it breaks for IT first.', s: ['pilot'], a: [['pt', 'pilot']], h: ['pilot'] },
      { c: 'A few days later the broad ring follows. The deferral in its update ring holds the update back until the pilot has proved it.', s: ['broad'], a: [['pilot', 'broad']], h: ['broad'] },
      { c: 'Teams that cannot be disturbed at certain times, such as finance at month end, can be a little later, but never unpatched for long.', s: ['late'], a: [['broad', 'late']], h: ['late'] },
      { c: 'A deadline makes sure every device installs and restarts in the end, with a grace period so nobody is restarted in the middle of work.', s: ['dl'], a: [['late', 'dl'], ['broad', 'dl']], h: ['dl'] },
      { c: 'Reports show which devices are behind and why: switched off, out of disk space, or failing to install.', s: ['rep'], a: [['dl', 'rep']], h: ['rep'], ok: ['rep'] },
      { c: 'Something exploited right now? An expedite policy sends one urgent update to everyone in days, and hotpatch applies most monthly updates without a restart.', h: ['pt'] }] },
  { id: 'mam', area: 'apps', level: 'Engineer', mods: ['m9'], title: 'Protecting data on a personal phone', desc: 'App protection without enrolment: company data protected, personal phone left alone.',
    nodes: { phone: [165, 120, 'Personal iPhone', 'not enrolled', 'phone'], outlook: [500, 290, 'Outlook', 'work account', 'mail'], app: [835, 120, 'App protection', 'Intune policy', 'shield'], ca: [835, 450, 'Conditional Access', 'app protection required', 'key'], data: [165, 450, 'Company data', 'stays in managed apps', 'check'], wipe: [500, 70, 'Selective wipe', 'company data only', 'trash'] },
    beats: [{ c: 'Sam reads work email on his own iPhone. The company does not manage his phone, and should not.', s: ['phone'], h: ['phone'] },
      { c: 'He signs in to Outlook with his work account. Outlook is a managed app, so Intune can protect the data inside it.', s: ['outlook'], a: [['phone', 'outlook']], h: ['outlook'] },
      { c: 'An app protection policy applies to the work account in Outlook, Teams and OneDrive: a PIN, encrypted data, and no copying into personal apps.', s: ['app'], a: [['app', 'outlook']], h: ['app'] },
      { c: 'Conditional Access requires an app protection policy on phones, so work email only opens in apps that are protected.', s: ['ca'], a: [['ca', 'outlook']], h: ['ca'] },
      { c: 'He can copy between Outlook and Teams, but not into a personal notes app or his own cloud storage.', s: ['data'], a: [['outlook', 'data']], h: ['data'], ok: ['data'] },
      { c: 'When he leaves, a selective wipe removes only the company data. His photos and messages are never touched.', s: ['wipe'], a: [['wipe', 'outlook']], h: ['wipe'], ok: ['phone'] }] },
  { id: 'pim', area: 'identity', level: 'Senior', mods: ['m12'], title: 'Least privilege and PIM', desc: 'Why nobody should be an admin all the time, and how Privileged Identity Management fixes it.',
    nodes: { admin: [165, 120, 'Admin account', 'eligible, not active', 'users'], pim: [500, 120, 'PIM', 'request activation', 'key'], mfa: [835, 120, 'MFA and reason', 'approval if needed', 'shield'], role: [835, 450, 'Role active', 'for a few hours', 'check'], log: [500, 450, 'Audit log', 'who, when, why', 'eye'], bg: [165, 450, 'Break-glass', 'permanent, watched', 'alert'] },
    beats: [{ c: 'Permanent Global Administrators are the biggest risk in any tenant: one phished admin is the whole company.', s: ['admin'], h: ['admin'], bad: ['admin'] },
      { c: 'With Privileged Identity Management, admins are eligible for roles instead of holding them all the time.', h: ['admin'], ok: ['admin'] },
      { c: 'When the job needs it, they activate the role in PIM.', s: ['pim'], a: [['admin', 'pim']], h: ['pim'] },
      { c: 'Activation asks for MFA and a reason and, for the most powerful roles, someone else\'s approval.', s: ['mfa'], a: [['pim', 'mfa']], h: ['mfa'] },
      { c: 'The role is active for a few hours, then removes itself. Nobody stays an admin by accident.', s: ['role'], a: [['mfa', 'role']], h: ['role'], ok: ['role'] },
      { c: 'Every activation is logged: who, when, which role and why. Access reviews check that eligibility is still needed.', s: ['log'], a: [['role', 'log']], h: ['log'] },
      { c: 'Two break-glass accounts keep permanent Global Administrator, excluded from Conditional Access and watched with alerts, for the day everything else fails.', s: ['bg'], h: ['bg'] }] },
  { id: 'dlp', area: 'security', level: 'Senior', mods: ['m14'], title: 'Sensitivity labels and data loss prevention', desc: 'Labels protect the file; DLP watches what people do with it.',
    nodes: { file: [500, 290, 'Contract.docx', 'contains card numbers', 'copy'], label: [165, 120, 'Sensitivity label', 'Confidential, encrypted', 'shield'], dlp: [835, 120, 'DLP policy', 'recognises card data', 'search'], mail: [835, 450, 'Email to Gmail', 'blocked', 'mail'], teams: [165, 450, 'Teams chat', 'policy tip first', 'users'], rep: [500, 70, 'Alerts', 'for the security team', 'bell'] },
    beats: [{ c: 'A contract with customer card numbers sits in SharePoint. Two tools protect it: sensitivity labels and data loss prevention.', s: ['file'], h: ['file'] },
      { c: 'A sensitivity label marks it Confidential and can encrypt it, so only the right people can open it, wherever the file goes.', s: ['label'], a: [['label', 'file']], h: ['label'], ok: ['file'] },
      { c: 'A data loss prevention policy recognises the card numbers themselves, whatever the file is called.', s: ['dlp'], a: [['dlp', 'file']], h: ['dlp'] },
      { c: 'Someone tries to email it to a personal Gmail address. DLP blocks the message.', s: ['mail'], a: [['file', 'mail']], h: ['mail'], bad: ['mail'] },
      { c: 'In a Teams chat, a policy tip warns them before they share, and explains the rule in plain words.', s: ['teams'], a: [['file', 'teams']], h: ['teams'] },
      { c: 'Every match is logged, and serious ones raise an alert for the security team.', s: ['rep'], a: [['dlp', 'rep']], h: ['rep'] },
      { c: 'Start DLP in simulation mode, read what it would have done, then switch it on.', h: ['dlp'], ok: ['dlp'] }] },
  { id: 'zt', area: 'security', level: 'Architect', mods: ['m15'], title: 'Zero Trust in Microsoft 365', desc: 'The three principles, and the products that put them into practice.',
    nodes: { verify: [165, 120, 'Verify explicitly', 'every request', 'check'], least: [500, 120, 'Least privilege', 'just enough, just in time', 'key'], breach: [835, 120, 'Assume breach', 'limit the damage', 'alert'], id: [165, 450, 'Entra ID', 'MFA, Conditional Access', 'identity'], dev: [500, 450, 'Intune', 'compliant devices', 'devices'], data: [835, 450, 'Purview', 'labels and DLP', 'shield'] },
    beats: [{ c: 'Zero Trust means never trusting a request just because it comes from inside the network. Every request proves itself.', s: ['verify', 'least', 'breach'] },
      { c: 'Verify explicitly: every sign-in is checked for who it is, which device, where from, and how risky it looks.', h: ['verify'] },
      { c: 'Microsoft Entra ID does that with MFA, phishing-resistant methods and Conditional Access.', s: ['id'], a: [['id', 'verify']], h: ['id'] },
      { c: 'Intune adds the device: only compliant, encrypted, up-to-date devices get full access.', s: ['dev'], a: [['dev', 'verify']], h: ['dev'] },
      { c: 'Least privilege: people get just enough access, and admins get roles just in time through PIM.', h: ['least'], a: [['id', 'least']] },
      { c: 'Assume breach: design as if an attacker is already inside. Limit what any one account can reach, and watch for the signs.', h: ['breach'] },
      { c: 'Purview protects the data itself, with sensitivity labels and data loss prevention, so it stays protected wherever it goes.', s: ['data'], a: [['data', 'breach']], h: ['data'] },
      { c: 'Zero Trust is not a product. It is these three principles applied to identity, devices, apps and data, one step at a time.', ok: ['verify', 'least', 'breach'] }] },
  { id: 'vdi', area: 'euc', level: 'Architect', mods: ['m16', 'm46'], title: 'Cloud PC or virtual desktop?', desc: 'When to choose Windows 365, when to choose Azure Virtual Desktop, and what both need.',
    nodes: { w365: [165, 120, 'Windows 365', 'one Cloud PC each', 'euc'], price: [165, 450, 'Fixed price', 'per user, per month', 'key'], avd: [835, 120, 'Virtual Desktop', 'Azure, shared hosts', 'euc'], pay: [835, 450, 'Pay as you run', 'autoscale at night', 'clock'], fsl: [500, 450, 'FSLogix', 'profile follows people', 'users'], mgmt: [500, 120, 'Intune', 'managed like laptops', 'devices'] },
    beats: [{ c: 'Some people need a Windows desktop that is not a laptop: contractors, call centres, people on their own devices.' },
      { c: 'Windows 365 gives each person their own Cloud PC, always on, for a fixed monthly price.', s: ['w365'], h: ['w365'] },
      { c: 'That suits contractors and hybrid staff: simple to buy, simple to run, and a cost you can predict.', s: ['price'], a: [['w365', 'price']], h: ['price'] },
      { c: 'Azure Virtual Desktop runs shared session hosts in your Azure subscription, with many people on each host at once.', s: ['avd'], h: ['avd'] },
      { c: 'You pay for the machines while they run, so autoscale switches hosts off at night. It suits shift work and large numbers.', s: ['pay'], a: [['avd', 'pay']], h: ['pay'] },
      { c: 'Because people land on a different host each day, FSLogix profile containers bring their profile with them.', s: ['fsl'], a: [['fsl', 'avd']], h: ['fsl'] },
      { c: 'Both are managed by Intune like any laptop: the same compliance, apps and updates.', s: ['mgmt'], a: [['mgmt', 'w365'], ['mgmt', 'avd']], h: ['mgmt'] },
      { c: 'One person, one desktop: Windows 365. Many people sharing in shifts: Azure Virtual Desktop.', ok: ['w365', 'avd'] }] },
  { id: 'ime', area: 'apps', level: 'Engineer', mods: ['m51'], title: 'How the IME installs a Win32 app', desc: 'From the assignment in Intune to Installed or Failed: every step the Intune Management Extension takes, and where each one is logged.',
    nodes: { intune: [165, 120, 'Intune', 'the app and its rules', 'apps'], ime: [500, 120, 'The IME', 'checks in every hour', 'laptop'], req: [835, 120, 'Requirements', 'or Not applicable', 'check'],
      dl: [835, 290, 'Download', 'Delivery Optimization', 'globe'], run: [500, 290, 'Install command', 'silent, as System', 'play'], codes: [165, 290, 'Exit code', 'return codes', 'key'],
      det: [165, 460, 'Detection rule', 'the real test', 'eye'], rep: [500, 460, 'Status', 'AppWorkload.log', 'doc'], grs: [835, 460, 'Failed?', 'wait 24 hours', 'clock'] },
    beats: [{ c: 'A Win32 app is assigned in Intune. Its install command, return codes, requirements and detection rule travel with it.', s: ['intune'], h: ['intune'] },
      { c: 'On the laptop, the Intune Management Extension checks in every hour, and when its service or the laptop restarts. A sync from Settings starts an MDM check-in, not this one.', s: ['ime'], a: [['intune', 'ime']], h: ['ime'] },
      { c: 'First it checks the requirements. If one is not met, the app is Not applicable: nothing downloads, and it is not a failure.', s: ['req'], a: [['ime', 'req']], h: ['req'] },
      { c: 'The content downloads with Delivery Optimization, then is decrypted and unzipped into C:\\Windows\\IMECache. Proxies must let it through without asking for a sign-in.', s: ['dl'], a: [['req', 'dl']], h: ['dl'] },
      { c: 'The install command runs, as System unless the app says User. Nobody can click anything, so it must be silent.', s: ['run'], a: [['dl', 'run']], h: ['run'] },
      { c: 'The exit code is matched against the return codes: 0 and 1707 succeed, 3010 and 1641 restart, 1618 retries. A code with no mapping counts as a failure.', s: ['codes'], a: [['run', 'codes']], h: ['codes'] },
      { c: 'Then the detection rule decides. Exit code 0 but not detected is still a failure: 0x87D1041C.', s: ['det'], a: [['codes', 'det']], h: ['det'] },
      { c: 'The result goes back to Intune, and every step is written to AppWorkload.log in the IME logs folder.', s: ['rep'], a: [['det', 'rep']], h: ['rep'], ok: ['rep'] },
      { c: 'If it failed, the app waits in the global re-evaluation schedule for 24 hours before the IME tries again. Fix the cause first, then clear the wait if you must.', s: ['grs'], a: [['rep', 'grs']], h: ['grs'], bad: ['grs'] },
      { c: 'To troubleshoot, follow the same steps in the logs and find the first one that went wrong. The IME lab lets you practise on a simulated laptop.', h: ['ime', 'rep'] }] }
];

// ---------- the catalogue ----------
let VID_CACHE = null;
function vidList() {
  if (VID_CACHE) return VID_CACHE;
  const lvOf = p => { const ls = MISSIONS.filter(m => mCons(m).includes(p)).map(m => LEVELS.indexOf(m.level)).filter(i => i >= 0); return LEVELS[ls.length ? Math.min(...ls) : 1]; };
  VID_CACHE = EXPLAINERS.map(x => ({ id: 'x:' + x.id, kind: 'explain', title: x.title, area: x.area, level: x.level, desc: x.desc, x }))
    .concat(CON_ALL.map(p => ({ id: 'w:' + p, kind: 'walk', title: CON[p].label, area: conGroupOf(p), level: lvOf(p), desc: CON[p].brief, p })))
    .concat(TICKETS.map(t => ({ id: 'f:' + t.id, kind: 'fix', title: t.title, area: t.prov, level: t.level, desc: t.ticket, t })))
    .concat(IME_CASES.map(c => ({ id: 'f:' + c.id, kind: 'fix', title: c.title, area: 'ime', level: c.level, desc: c.ticket, t: imeTicket(c) })));
  return VID_CACHE;
}
const vidById = id => vidList().find(v => v.id === id);

// ---------- beats ----------
const capDur = s => Math.min(14, Math.max(2.8, 1.3 + String(s).length / 15));
const sentences = s => String(s).replace(/\s+/g, ' ').trim().split(/(?<=[.!?])\s+(?=["A-Z0-9])/).filter(Boolean);
function vidTimeline(beats) { let t = 0; beats.forEach(b => { b.dur = b.dur || capDur(b.cap); b.t0 = t; t += b.dur; }); return t; }
const vClone = f => JSON.parse(JSON.stringify(f));
function vValText(d, v) {
  if (d.type === 'chk') return v ? 'ticked' : 'not ticked';
  if (d.type === 'multi') return v.length ? v.map(x => loc(optName(d.opts, x))).join(', ') : 'nothing selected';
  if (d.opts) return '"' + loc(optName(d.opts, v)) + '"';
  return v === '' ? 'empty' : '"' + v + '"';
}
function vidWalk(p) {
  const P = CON[p]; const defs = conDefs(p); const rec = conRec(p); const f = conDefaults(p); const PT = PORTALS[P.portal] || PORTALS.intune; const B = [];
  B.push({ k: 'title', chap: 'The brief', cap: loc(P.label) + ': a walkthrough in the ' + PT[0] + '.', dur: 4 });
  sentences(loc(P.brief)).forEach((s, i) => B.push({ k: 'brief', cap: s, i }));
  B.push({ k: 'form', chap: 'Where it lives', sec: P.secs[0][0], f: vClone(f), cap: 'Open the ' + PT[0] + ' at ' + loc(PT[1]) + ', then go to ' + loc(P.crumb).replace(/ > /g, ', then ') + '.' });
  P.secs.forEach(([sid, sl]) => {
    if (sid === 'review') return;
    let first = true;
    defs.filter(d => d.sec === sid).forEach(d => {
      if (d.show && !d.show(f)) return;
      if (JSON.stringify(f[d.k]) === JSON.stringify(rec[d.k])) return;
      const iss = conIssuesFor(p, f)[d.k]; const before = vClone(f); f[d.k] = vClone(rec[d.k]); const after = vClone(f);
      const lab = loc(d.label).replace(/\?$/, '');
      B.push({ k: 'form', chap: first ? sl : '', sec: sid, f: before, f2: after, focus: d.k, set: true, cap: (first ? sl + '. ' : '') + (iss ? lab + ': ' + loc(iss.msg) + '. ' : '') + (d.type === 'chk' ? (rec[d.k] ? 'Tick "' + loc(d.l) + '".' : 'Untick "' + loc(d.l) + '".') : 'Set ' + lab + ' to ' + vValText(d, rec[d.k]) + '.') });
      B.push({ k: 'form', sec: sid, f: after, focus: d.k, good: true, cap: loc(d.why) });
      first = false;
    });
  });
  const rules = P.rule(f); const verb = loc(conVerb(p));
  B.push({ k: 'review', chap: 'Review', f: vClone(f), cap: 'Review: every check passes. ' + lst(rules.map(r => loc(r[0]))) + '.' });
  const lines = P.created(f).map(loc);
  B.push({ k: 'create', f: vClone(f), lines, cap: 'Press ' + verb + '. ' + lines[0] + '.', dur: Math.max(capDur(lines[0]) + 1, 2 + lines.length * 0.8) });
  P.acts.slice(0, 2).forEach((a, i) => { const r = P[a[0]](f); B.push({ k: 'act', chap: i ? '' : 'Put it to the test', label: loc(a[1]), res: r, cap: loc(a[1]) + '. ' + loc(r.title) + ': ' + r.lines.map(loc).join(' ') }); });
  B.push({ k: 'end', chap: 'Your turn', cap: 'Now do it yourself. The screen starts from the same unsafe values, and the checks tell you how you are doing.', try: { a: 'vTry', id: p }, dur: 5 });
  return B;
}
function vidFix(t) {
  const B = []; const ev = loc(t.evidence).split('\n');
  B.push({ k: 'title', chap: 'The ticket', cap: 'Fix it: ' + loc(t.title) + (t.ime ? '. An IME lab case at ' : '. A ' + TK_PROV[t.prov] + ' ticket at ') + t.level + ' level.', dur: 4 });
  B.push({ k: 'ticket', cap: 'The ticket says: ' + loc(t.ticket).replace(/^"|"$/g, '') });
  B.push({ k: 'evidence', chap: 'The evidence', lines: ev, cap: 'Before changing anything, read the evidence. Look for the pattern, the error code and the time.', dur: Math.max(5, 2 + ev.length * 0.9) });
  B.push({ k: 'q', chap: 'What is wrong?', cap: loc(t.q) + ' Pause the video and choose before the answer appears.', dur: 7 });
  B.push({ k: 'answer', cap: 'The answer: ' + loc(t.opts[t.a]) + '.' });
  sentences(loc(t.why)).forEach((s, i) => B.push({ k: 'why', chap: i ? '' : 'Why', i, cap: s }));
  sentences(loc(t.fix.portal)).forEach((s, i) => B.push({ k: 'portal', chap: i ? '' : 'Fix it in the admin centre', i, cap: s }));
  const code = loc(t.fix.cli);
  B.push({ k: 'cli', chap: 'Or in PowerShell', code, cap: 'The same in PowerShell, or on the device. You can copy it from the ticket.', dur: Math.max(6, 2.5 + code.length / 45) });
  B.push(t.ime ? { k: 'end', chap: 'Your turn', cap: 'Now open the case in the IME lab and work through it on the laptop: the logs, the registry and the fix are waiting.', try: { a: 'imeOpen', c: t.ime }, dur: 5 }
    : { k: 'end', chap: 'Your turn', cap: 'Now open the ticket yourself and work through it: the evidence and the fix are waiting.', try: { a: 'tutTicket', t: t.id }, dur: 5 });
  return B;
}
function vidExplain(x) {
  const B = [{ k: 'title', chap: 'Introduction', cap: x.title + '. ' + x.desc, dur: 5 }];
  let last = ''; x.beats.forEach((b, i) => { const n = (b.h || b.s || [])[0]; const ch = n && x.nodes[n] ? x.nodes[n][2] : i === 0 ? 'The idea' : ''; const chap = ch && ch !== last ? ch : ''; if (chap) last = ch; B.push({ k: 'dia', chap: i === 0 ? (chap || 'The idea') : chap, i, cap: b.c }); });
  B.push({ k: 'end', chap: 'Next', cap: x.mods && x.mods.length ? 'To go further, read the academy module, then try a mission on the same topic.' : 'Next, try a mission on the same topic.', try: { a: 'vMod', m: (x.mods || [])[0] || '' }, dur: 5 });
  return B;
}
const VID_BEATS = {};
function vidBeats(v) { const key = CTRY().key + ':' + v.id; if (!VID_BEATS[key]) { const B = v.kind === 'walk' ? vidWalk(v.p) : v.kind === 'fix' ? vidFix(v.t) : vidExplain(v.x); vidTimeline(B); VID_BEATS[key] = B; } return VID_BEATS[key]; }
const vidLen = v => { const B = vidBeats(v); const l = B[B.length - 1]; return l.t0 + l.dur; };
const vClock = s => { s = Math.max(0, Math.round(s)); return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); };
function vidChapters(B) { return B.map((b, i) => [b.chap, b.t0, i]).filter(c => c[0]); }
function vidTranscript(v) { return vidBeats(v).map(b => '[' + vClock(b.t0) + '] ' + b.cap).join('\n'); }

// ---------- drawing a frame ----------
function vFieldCtl(d, v) {
  if (d.type === 'chk') return `<span class="vchk ${v ? 'on' : ''}">${v ? '✓' : ''}</span> ${esc(loc(d.l))}`;
  if (d.type === 'multi') return d.opts.map(o => `<span class="vopt"><span class="vchk ${v.includes(o[0]) ? 'on' : ''}">${v.includes(o[0]) ? '✓' : ''}</span> ${esc(loc(o[1]))}</span>`).join('');
  if (d.type === 'radio') return d.opts.map(o => `<span class="vopt"><span class="vrad ${v === o[0] ? 'on' : ''}"></span> ${esc(loc(o[1]))}</span>`).join('');
  if (d.type === 'sel') return `<span class="vsel">${esc(loc(optName(d.opts, v)) || 'Not set')}<i>▾</i></span>`;
  return `<span class="vtxt"><span class="vv">${esc(String(v))}</span><i class="vcaret"></i></span>`;
}
function vDrawWalk(b, v) {
  const p = v.p; const P = CON[p]; const PT = PORTALS[P.portal] || PORTALS.intune;
  const top = `<div class="vs-top"><span class="pdot ${P.portal}"></span><b>${esc(PT[0])}</b><span class="vs-url">${esc(loc(PT[1]))}</span></div><div class="vs-crumb">${esc(loc(P.crumb))}</div>`;
  if (b.k === 'title' || b.k === 'brief') {
    const bs = sentences(loc(P.brief));
    return top + `<div class="vs-card vs-briefcard"><small>${esc(VID_KIND1.walk)} · ${esc(TAB_NAME[conGroupOf(p)] || '')}</small><h2>${esc(loc(P.label))}</h2>${b.k === 'brief' ? `<p>${bs.map((s, i) => `<span class="${i === b.i ? 'on' : i < b.i ? 'past' : ''}">${esc(s)} </span>`).join('')}</p>` : `<p class="muted">${esc(PT[0])}</p>`}</div>`;
  }
  if (b.k === 'act') return top + `<div class="vs-body"><div class="vs-form"><h3>${esc(loc(conDoneWord(p)))}</h3><p class="muted">${esc(b.label)}</p><div class="simres ${b.res.lvl}"><div class="bhead"><h3 style="margin:0">${esc(loc(b.res.title))}</h3><span class="pill ${b.res.lvl}">${b.res.lvl === 'ok' ? 'Passed' : b.res.lvl === 'warn' ? 'Passed with risks' : 'Failed'}</span></div><ul class="log">${b.res.lines.map(l => `<li>${esc(loc(l))}</li>`).join('')}</ul></div></div>${vSide(p, b.f || conRec(p))}</div>`;
  if (b.k === 'end') return top + vEndCard(b);
  const f = b.f2 && VP.sub ? b.f2 : b.f; const iss = conIssuesFor(p, f);
  if (b.k === 'review' || b.k === 'create') {
    const defs = conDefs(p).filter(d => !d.show || d.show(f));
    const lines = b.k === 'create' ? `<ul class="vs-log">${b.lines.map((l, i) => `<li data-i="${i}" class="${i === 0 ? 'show' : ''}">${esc(l)}</li>`).join('')}</ul>` : '';
    return top + `<div class="vs-body"><div class="vs-form"><h3>${esc(P.secs[P.secs.length - 1][1])}</h3><div class="status ok">All checks pass.</div>${b.k === 'review' ? `<div class="kv vs-kv">${defs.map(d => `<span>${esc(loc(d.label))}</span><b>${esc(vValText(d, f[d.k]).replace(/^"|"$/g, ''))}</b>`).join('')}</div>` : lines}<div class="vs-btnrow"><span class="vs-btn primary" data-tgt="1">${esc(loc(conVerb(p)))}</span></div></div>${vSide(p, f)}</div>`;
  }
  const secs = P.secs; const fields = conDefs(p).filter(d => d.sec === b.sec && (!d.show || d.show(f)));
  return top + `<div class="vs-body"><nav class="vs-nav">${secs.map(([id, l]) => `<span class="${id === b.sec ? 'on' : ''}">${esc(l)}</span>`).join('')}</nav>
    <div class="vs-form" id="vsform"><h3>${esc((secs.find(s => s[0] === b.sec) || ['', ''])[1])}</h3>${fields.map(d => { const is = iss[d.k]; const on = d.k === b.focus; return `<div class="vf ${on ? 'on' : ''} ${on && b.good ? 'good' : ''} ${is ? is.lvl : ''}" data-k="${d.k}"><span class="vl">${esc(loc(d.label))}</span><span class="vctl ${d.type}">${vFieldCtl(d, f[d.k])}</span>${is ? `<span class="vmsg ${is.lvl}">${is.lvl === 'bad' ? '✕' : '!'} ${esc(loc(is.msg))}</span>` : ''}</div>`; }).join('')}</div>${vSide(p, f)}</div>`;
}
function vSide(p, f) { return `<aside class="vs-side"><h4>${esc(loc(CON[p].ruleTitle))}</h4><ul>${CON[p].rule(f).map(([n, ok]) => `<li class="${ok === 'ok' || ok === true ? 'ok' : ok === 'part' ? 'part' : 'no'}">${esc(loc(n))}</li>`).join('')}</ul></aside>`; }
function vEndCard(b) {
  const t = b.try || {}; const btn = t.a === 'vTry' ? `<button class="b primary" data-a="vTry" data-p="${t.id}">${icon('play')} Try it yourself</button>` : t.a === 'imeOpen' ? `<button class="b primary" data-a="imeOpen" data-c="${t.c}">${icon('ime')} Open the case</button>` : t.a === 'tutTicket' ? `<button class="b primary" data-a="tutTicket" data-t="${t.t}">${icon('play')} Open the ticket</button>` : t.m ? `<button class="b primary" data-a="vMod" data-m="${t.m}">${icon('academy')} Read the module</button>` : '';
  const nx = vNextId(); return `<div class="vs-card vs-end"><h2>Your turn</h2><p>${esc(b.cap)}</p><div class="row" style="justify-content:center">${btn}${nx ? `<button class="b" data-a="vPick" data-id="${nx}">Next video</button>` : ''}<button class="b ghost" data-a="vReplay">Watch again</button></div></div>`;
}
function vDrawFix(b, v) {
  const t = v.t; const head = `<div class="vs-top"><span class="pdot fixdot"></span><b>${t.ime ? 'IME lab case' : 'Fault ticket'}</b><span class="vs-url">${esc(TK_PROV[t.prov] || 'Intune Management Extension')} · ${esc(t.level)}</span></div>`;
  if (b.k === 'title' || b.k === 'ticket') return head + `<div class="vs-card"><small>${esc(VID_KIND1.fix)}</small><h2>${esc(loc(t.title))}</h2>${b.k === 'ticket' ? `<p class="vs-quote"><span class="vv" data-full="${esc(loc(t.ticket))}"></span><i class="vcaret"></i></p>` : ''}</div>`;
  if (b.k === 'evidence') return head + `<div class="vs-term"><div class="vs-termhead">Evidence</div><pre>${b.lines.map((l, i) => `<span data-i="${i}">${esc(l)}\n</span>`).join('')}</pre></div>`;
  if (b.k === 'q' || b.k === 'answer') return head + `<div class="vs-card vs-qcard"><h3>${esc(loc(t.q))}</h3>${t.opts.map((o, i) => `<div class="vs-qo ${b.k === 'answer' ? (i === t.a ? 'right' : 'dim') : ''}"><b>${'ABCD'[i]}</b> ${esc(loc(o))}</div>`).join('')}${b.k === 'q' ? '<div class="vs-think"><i></i></div>' : ''}</div>`;
  if (b.k === 'why') { const ss = sentences(loc(t.why)); return head + `<div class="vs-card vs-qcard"><div class="vs-qo right"><b>✓</b> ${esc(loc(t.opts[t.a]))}</div><p class="vs-why">${ss.map((s, i) => `<span class="${i === b.i ? 'on' : i < b.i ? 'past' : ''}">${esc(s)} </span>`).join('')}</p></div>`; }
  if (b.k === 'portal') { const ss = sentences(loc(t.fix.portal)); return head + `<div class="vs-card"><h3>In the admin centre</h3><ol class="vs-steps">${ss.map((s, i) => `<li class="${i === b.i ? 'on' : i < b.i ? 'past' : ''}">${esc(s)}</li>`).join('')}</ol></div>`; }
  if (b.k === 'cli') return head + `<div class="vs-term"><div class="vs-termhead">PowerShell</div><pre><span class="vv" data-full="${esc(b.code)}"></span><i class="vcaret"></i></pre></div>`;
  return head + vEndCard(b);
}
const VXW = 290, VXH = 110;
const vxFit = (s, max, k) => Math.max(14, Math.min(max, Math.floor((VXW - 92) / (String(s).length * k))));
function vArrow(n1, n2) {
  const dx = n2[0] - n1[0], dy = n2[1] - n1[1]; const k = (hw, hh) => Math.min(hw / Math.max(Math.abs(dx), 1e-6), hh / Math.max(Math.abs(dy), 1e-6));
  const s = k(VXW / 2 + 8, VXH / 2 + 8); const e = k(VXW / 2 + 14, VXH / 2 + 14);
  return [n1[0] + dx * s, n1[1] + dy * s, n2[0] - dx * e, n2[1] - dy * e];
}
function vDrawExplain(b, v) {
  const x = v.x;
  if (b.k === 'title') return `<div class="vs-card vs-xtitle"><small>${esc(VID_KIND1.explain)} · ${esc(x.level)}</small><h2>${esc(x.title)}</h2><p>${esc(x.desc)}</p></div>`;
  if (b.k === 'end') return vEndCard(b);
  const upto = x.beats.slice(0, b.i + 1); const shown = new Set(); const arrows = []; const mark = {};
  upto.forEach((bb, j) => { (bb.s || []).forEach(n => shown.add(n)); (bb.a || []).forEach(a => { shown.add(a[0]); shown.add(a[1]); arrows.push({ a, fresh: j === b.i }); }); (bb.ok || []).forEach(n => { mark[n] = 'ok'; shown.add(n); }); (bb.bad || []).forEach(n => { mark[n] = 'bad'; shown.add(n); }); });
  const cur = x.beats[b.i]; const hi = new Set(cur.h || []);
  const prev = new Set(); upto.slice(0, -1).forEach(bb => { (bb.s || []).concat(bb.ok || [], bb.bad || []).forEach(n => prev.add(n)); (bb.a || []).forEach(a => { prev.add(a[0]); prev.add(a[1]); }); });
  const nodes = Object.entries(x.nodes).filter(([id]) => shown.has(id)).map(([id, n]) => { const fresh = !prev.has(id);
    return `<g class="vx-node ${hi.has(id) ? 'hi' : ''} ${mark[id] || ''} ${fresh ? 'fresh' : ''}" transform="translate(${n[0] - VXW / 2} ${n[1] - VXH / 2})"><rect width="${VXW}" height="${VXH}" rx="20"/><g transform="translate(20 31) scale(2)"><path class="vx-ic" d="${ICONS[n[4]] || ''}"/></g><text x="76" y="47" class="vx-l" style="font-size:${vxFit(n[2], 25, 0.58)}px">${esc(n[2])}</text><text x="76" y="80" class="vx-s" style="font-size:${vxFit(n[3], 19, 0.52)}px">${esc(n[3])}</text></g>`; }).join('');
  const arr = arrows.map(({ a, fresh }) => { const c = vArrow(x.nodes[a[0]], x.nodes[a[1]]); return `<line class="vx-arr ${fresh ? 'fresh' : ''}" x1="${c[0].toFixed(1)}" y1="${c[1].toFixed(1)}" x2="${c[2].toFixed(1)}" y2="${c[3].toFixed(1)}" marker-end="url(#vxm)"/>`; }).join('');
  return `<svg class="vx" viewBox="0 0 1000 560" role="img" aria-label="${esc(x.title)}"><defs><marker id="vxm" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z"/></marker></defs>${arr}${nodes}</svg>`;
}

// ---------- the player ----------
const VP = { id: '', key: '', beats: [], total: 0, t: 0, playing: false, raf: 0, last: 0, bi: -1, sub: 0, speaking: false, utter: null, drag: false, auto: false };
function vLoad(id) {
  const v = vidById(id); if (!v) return; const key = CTRY().key + ':' + id; if (VP.key === key && VP.beats.length) return;
  const keepT = VP.id === id ? VP.t : 0; vStop(); VP.id = id; VP.key = key; VP.beats = vidBeats(v); VP.total = vidLen(v); VP.t = Math.min(keepT, VP.total); VP.bi = -1; VP.sub = 0;
}
function vStop() { VP.playing = false; cancelAnimationFrame(VP.raf); vHush(); }
function vHush() { try { if ('speechSynthesis' in window) speechSynthesis.cancel(); } catch (e) { } VP.speaking = false; VP.utter = null; }
function vVoiceFor() { try { const vs = speechSynthesis.getVoices(); const want = CTRY().key === 'us' ? 'en-US' : 'en-GB'; return vs.find(x => x.lang === want && /natural|neural|online/i.test(x.name)) || vs.find(x => x.lang === want) || vs.find(x => /^en/i.test(x.lang)) || null; } catch (e) { return null; } }
function vSay(text) {
  vHush(); if (!vS().voice || !('speechSynthesis' in window)) return;
  try { const u = new SpeechSynthesisUtterance(text); u.lang = CTRY().key === 'us' ? 'en-US' : 'en-GB'; const vv = vVoiceFor(); if (vv) u.voice = vv; u.rate = Math.min(1.6, Math.max(0.7, vS().speed)); u.onend = u.onerror = () => { if (VP.utter === u) VP.speaking = false; }; VP.utter = u; VP.speaking = true; speechSynthesis.speak(u); } catch (e) { VP.speaking = false; }
}
function vPlay() {
  if (!VP.beats.length) return; if (VP.t >= VP.total - 0.05) { VP.t = 0; VP.bi = -1; }
  VP.playing = true; VP.last = performance.now(); const b = VP.beats[vBeatAt(VP.t)]; if (b) vSay(b.cap);
  cancelAnimationFrame(VP.raf); VP.raf = requestAnimationFrame(vTick); vUI();
}
function vPause() { vStop(); vUI(); }
const vBeatAt = t => { const B = VP.beats; let i = 0; while (i < B.length - 1 && B[i + 1].t0 <= t) i++; return i; };
function vTick(ts) {
  if (!VP.playing) return; if (!document.getElementById('vstage')) { vStop(); return; }
  const dt = Math.min(0.25, (ts - VP.last) / 1000) * vS().speed; VP.last = ts;
  const b = VP.beats[VP.bi]; const end = b ? b.t0 + b.dur : VP.total;
  let speakingNow = false; try { speakingNow = VP.speaking && speechSynthesis.speaking; } catch (e) { }
  if (!(vS().voice && speakingNow && VP.t + dt >= end - 0.05)) VP.t += dt;
  if (VP.t >= VP.total) { VP.t = VP.total; vDraw(); vEnded(); return; }
  vDraw(); VP.raf = requestAnimationFrame(vTick);
}
function vEnded() { VP.playing = false; vHush(); const st = vS(); st.watched[VP.id] = 1; save(); vUI(); const s = document.getElementById('vstage'); if (s) s.classList.add('ended'); }
function vDraw(force) {
  const st = document.getElementById('vstage'); if (!st || !VP.beats.length) return; const v = vidById(VP.id);
  const i = vBeatAt(VP.t); const b = VP.beats[i]; const prog = Math.max(0, Math.min(1, (VP.t - b.t0) / b.dur)); const sub = b.f2 && prog > 0.42 ? 1 : 0;
  if (i !== VP.bi || sub !== VP.sub || force) {
    const changed = i !== VP.bi; VP.bi = i; VP.sub = sub;
    const html = v.kind === 'walk' ? vDrawWalk(b, v) : v.kind === 'fix' ? vDrawFix(b, v) : vDrawExplain(b, v);
    const c = st.querySelector('.vs-content'); c.innerHTML = html; c.dataset.k = b.k; st.classList.toggle('atend', b.k === 'end');
    const cap = st.querySelector('.vs-cap'); cap.textContent = b.cap; cap.hidden = !vS().cc;
    if (changed && VP.playing && !force) vSay(b.cap);
    if (changed && sub === 0 && b.set) { const cur = st.querySelector('.vs-cursor'); if (cur) cur.classList.remove('click'); }
    if (sub === 1) { const cur = st.querySelector('.vs-cursor'); if (cur) { cur.classList.remove('click'); void cur.offsetWidth; cur.classList.add('click'); } }
    vAim(st, b); if (changed) vChapUI(i);
    if (vS().watched[VP.id] !== 1 && VP.t > VP.total * 0.9) { vS().watched[VP.id] = 1; save(); }
  }
  vAnim(st, b, prog);
  const tm = document.getElementById('vtime'); if (tm) tm.textContent = vClock(VP.t) + ' / ' + vClock(VP.total);
  const sk = document.getElementById('vseek'); if (sk && !VP.drag) { sk.value = Math.round(VP.t / VP.total * 1000); sk.style.setProperty('--pc', (VP.t / VP.total * 100).toFixed(2) + '%'); }
}
function vAnim(st, b, prog) {
  const typeIt = el => { if (!el) return; const full = el.dataset.full != null ? el.dataset.full : null; if (full == null) return; const n = Math.round(full.length * Math.min(1, prog / 0.75)); if (el.textContent.length !== n) el.textContent = full.slice(0, n); };
  if (b.k === 'ticket' || b.k === 'cli') typeIt(st.querySelector('.vs-content .vv[data-full]'));
  if (b.k === 'evidence' || b.k === 'create') { const items = st.querySelectorAll(b.k === 'evidence' ? '.vs-term pre span' : '.vs-log li'); const n = Math.ceil(items.length * Math.min(1, prog / 0.8 + 0.01)); items.forEach((el, j) => el.classList.toggle('show', j < n)); }
  if (b.k === 'form' && b.set && VP.sub === 1) { const el = st.querySelector('.vf.on .vtxt .vv'); if (el) { if (el.dataset.full == null) el.dataset.full = el.textContent; const p2 = Math.min(1, (prog - 0.42) / 0.35); const n = Math.round(el.dataset.full.length * p2); if (el.textContent.length !== n) el.textContent = el.dataset.full.slice(0, n); } }
  if (b.k === 'q') { const th = st.querySelector('.vs-think i'); if (th) th.style.width = (prog * 100).toFixed(1) + '%'; }
}
function vAim(st, b) {
  const cur = st.querySelector('.vs-cursor'); if (!cur) return;
  const tgt = st.querySelector('.vf.on .vctl') || st.querySelector('[data-tgt]');
  if (!tgt) { cur.classList.add('away'); return; }
  const form = st.querySelector('#vsform'); const fld = st.querySelector('.vf.on');
  if (form && fld) { const top = fld.offsetTop - form.offsetTop; if (top + fld.offsetHeight > form.scrollTop + form.clientHeight || top < form.scrollTop) form.scrollTop = Math.max(0, top - form.clientHeight / 3); }
  const r = tgt.getBoundingClientRect(); const s = st.getBoundingClientRect();
  cur.classList.remove('away'); cur.style.transform = `translate(${Math.round(r.left - s.left + Math.min(r.width * 0.25, 60))}px, ${Math.round(r.top - s.top + Math.min(r.height / 2, 18))}px)`;
}
function vSeekTo(t, quiet) { VP.t = Math.max(0, Math.min(VP.total, t)); const s = document.getElementById('vstage'); if (s) s.classList.remove('ended'); vDraw(true); if (VP.playing && !quiet && VP.beats[VP.bi]) vSay(VP.beats[VP.bi].cap); }
function vUI() {
  const pb = document.getElementById('vplay'); if (pb) { pb.innerHTML = icon(VP.playing ? 'pause' : 'play'); pb.setAttribute('aria-label', VP.playing ? 'Pause' : 'Play'); }
  const st = document.getElementById('vstage'); if (st) st.classList.toggle('playing', VP.playing);
  const cc = document.getElementById('vcc'); if (cc) cc.setAttribute('aria-pressed', String(!!vS().cc));
  const vo = document.getElementById('vvoice'); if (vo) vo.setAttribute('aria-pressed', String(!!vS().voice));
}
function vChapUI(i) { document.querySelectorAll('.vchaps button').forEach(el => { const j = +el.dataset.i; const B = VP.beats; let k = j; while (k + 1 < B.length && !B[k + 1].chap) k++; el.classList.toggle('on', i >= j && i <= k); }); document.querySelectorAll('.vtrans li').forEach(el => el.classList.toggle('on', +el.dataset.i === i)); }
function vBind() {
  const st = document.getElementById('vstage'); if (!st) return; vLoad(vS().cur);
  st.onkeydown = e => { if (e.key === ' ' || e.key === 'k') { e.preventDefault(); VP.playing ? vPause() : vPlay(); } else if (e.key === 'ArrowRight') { e.preventDefault(); vSeekTo(VP.t + 5); } else if (e.key === 'ArrowLeft') { e.preventDefault(); vSeekTo(VP.t - 5); } };
  vDraw(true); vUI();
  if (VP.auto) { VP.auto = false; vPlay(); } else if (VP.playing) { VP.last = performance.now(); cancelAnimationFrame(VP.raf); VP.raf = requestAnimationFrame(vTick); }
}
function vNextId() { const L = vFiltered(); const i = L.findIndex(v => v.id === VP.id); return i >= 0 && i < L.length - 1 ? L[i + 1].id : ''; }
function vFiltered() { const st = vS(); return vidList().filter(v => v.kind === st.kind && (st.area === 'all' || v.area === st.area)); }

// ---------- the view ----------
VIEWS.videos = () => {
  const st = vS(); const all = vidList(); const list = vFiltered(); if (!st.cur || !vidById(st.cur)) st.cur = (list[0] || all[0]).id;
  const v = vidById(st.cur); const B = vidBeats(v); const AN = VID_AREA();
  const areas = [...new Set(all.filter(x => x.kind === st.kind).map(x => x.area))];
  const watched = all.filter(x => st.watched[x.id]).length;
  after.push(vBind);
  return `<div class="page">
    <div class="bhead"><div><h1>Video tutorials</h1><p class="sub">${all.length} videos that play right here: ${EXPLAINERS.length} explainers, a walkthrough of all ${CON_ALL.length} admin centre screens and a fix-it video for every one of the ${TICKETS.length} fault tickets. Each has chapters, captions, a transcript and an optional voice-over read by your device.</p></div><span class="pill info">${watched} of ${all.length} watched</span></div>
    <div class="vwrap">
      <div class="vplayer" id="vplayer">
        <div class="vstage" id="vstage" tabindex="0" aria-label="Video: ${esc(loc(v.title))}. Press space to play or pause."><div class="vs-content"></div><div class="vs-cursor away" aria-hidden="true"></div><div class="vs-cap" aria-live="polite"></div><button class="vs-big" data-a="vToggle" aria-label="Play">${icon('play')}</button></div>
        <div class="vctrl">
          <button class="vbtn" id="vplay" data-a="vToggle" aria-label="Play">${icon('play')}</button>
          <button class="vbtn" data-a="vBack" aria-label="Back 10 seconds">${icon('back')}</button>
          <button class="vbtn" data-a="vFwd" aria-label="Forward 10 seconds">${icon('fwd')}</button>
          <span class="vtime" id="vtime">0:00 / ${vClock(vidLen(v))}</span>
          <div class="vbar"><input type="range" id="vseek" min="0" max="1000" step="1" value="0" aria-label="Seek">${vidChapters(B).map(c => `<i style="left:${(c[1] / vidLen(v) * 100).toFixed(2)}%"></i>`).join('')}</div>
          <select id="vspeed" aria-label="Speed">${[0.75, 1, 1.25, 1.5].map(x => `<option value="${x}" ${+st.speed === x ? 'selected' : ''}>${x}×</option>`).join('')}</select>
          <button class="vbtn" id="vcc" data-a="vCC" aria-pressed="${!!st.cc}" aria-label="Captions">${icon('cc')}</button>
          <button class="vbtn" id="vvoice" data-a="vVoice" aria-pressed="${!!st.voice}" aria-label="Voice-over">${icon('vol')}</button>
          <button class="vbtn" data-a="vFull" aria-label="Full screen">${icon('full')}</button>
        </div>
      </div>
      <aside class="vside">
        <small class="muted">${esc(VID_KIND1[v.kind])} · ${esc(AN[v.area] || '')} · ${esc(v.level)} · ${vClock(vidLen(v))}</small>
        <h2 style="margin:4px 0 6px">${esc(loc(v.title))}</h2><p class="sub" style="margin:0 0 10px">${esc(loc(v.desc))}</p>
        <div class="vchaps"><h3>Chapters</h3>${vidChapters(B).map(c => `<button data-a="vChap" data-i="${c[2]}"><span>${vClock(c[1])}</span> ${esc(c[0])}</button>`).join('')}</div>
        ${'speechSynthesis' in window ? '' : '<p class="muted">Voice-over is not available in this browser: captions still work.</p>'}
      </aside>
    </div>
    <details class="vtrans block"><summary>Transcript</summary><ol>${B.map((b, i) => `<li data-i="${i}"><button class="linkb" data-a="vChap" data-i="${i}">${vClock(b.t0)}</button> ${esc(b.cap)}</li>`).join('')}</ol></details>
    <section class="block" style="margin-top:18px">
      <div class="seg" role="group" aria-label="Kind of video">${VID_KINDS.map(([k, l]) => `<button class="${st.kind === k ? 'on' : ''}" data-a="vKind" data-k="${k}">${esc(l)} <small>${all.filter(x => x.kind === k).length}</small></button>`).join('')}</div>
      <div class="vchips"><button class="vchip ${st.area === 'all' ? 'on' : ''}" data-a="vArea" data-k="all">All areas</button>${areas.map(a => `<button class="vchip ${st.area === a ? 'on' : ''}" data-a="vArea" data-k="${a}">${esc(AN[a] || a)}</button>`).join('')}</div>
      <div class="vgrid">${list.map(x => `<button class="vcard ${x.id === v.id ? 'on' : ''}" data-a="vPick" data-id="${x.id}"><span class="vthumb ${x.kind} ${x.kind === 'walk' ? 'p-' + CON[x.p].portal : ''}">${icon(x.kind === 'walk' ? 'play' : x.kind === 'fix' ? 'alert' : 'videos')}<em>${vClock(vidLen(x))}</em>${st.watched[x.id] ? '<b class="vseen">✓ Watched</b>' : ''}</span><span class="vct"><b>${esc(loc(x.title))}</b><small>${esc(AN[x.area] || '')} · ${esc(x.level)}</small></span></button>`).join('')}</div>
    </section>
  </div>`;
};
function vidForModule(mid) { const x = EXPLAINERS.find(e => (e.mods || []).includes(mid)); return x ? `<p><button class="b sm" data-a="vGo" data-id="x:${x.id}">${icon('play')} Watch the explainer: ${esc(x.title)}</button></p>` : ''; }
Object.assign(ACT, {
  vPick: el => { vS().cur = el.dataset.id; VP.auto = true; render(); const p = document.getElementById('vplayer'); if (p && p.getBoundingClientRect().top < 0) p.scrollIntoView({ behavior: 'smooth' }); },
  vGo: el => { const v = vidById(el.dataset.id); if (!v) return; const st = vS(); st.cur = v.id; st.kind = v.kind; st.area = 'all'; VP.auto = true; go('videos'); },
  vKind: el => { const st = vS(); st.kind = el.dataset.k; st.area = 'all'; render(); },
  vArea: el => { vS().area = el.dataset.k; render(); },
  vToggle: () => { VP.playing ? vPause() : vPlay(); },
  vBack: () => vSeekTo(VP.t - 10),
  vFwd: () => vSeekTo(VP.t + 10),
  vChap: el => { const b = VP.beats[+el.dataset.i]; if (b) { vSeekTo(b.t0 + 0.01); if (!VP.playing) vPlay(); } },
  vCC: () => { const st = vS(); st.cc = !st.cc; save(); const c = document.querySelector('.vs-cap'); if (c) c.hidden = !st.cc; vUI(); },
  vVoice: () => { const st = vS(); st.voice = !st.voice; save(); if (st.voice && VP.playing && VP.beats[VP.bi]) vSay(VP.beats[VP.bi].cap); else vHush(); vUI(); toast(st.voice ? 'Voice-over on: read by your device' : 'Voice-over off'); },
  vFull: () => { const p = document.getElementById('vplayer'); if (!p) return; try { if (document.fullscreenElement) document.exitFullscreen(); else if (p.requestFullscreen) p.requestFullscreen(); else toast('Full screen is not available here'); } catch (e) { toast('Full screen is not available here'); } },
  vReplay: () => { vSeekTo(0); vPlay(); },
  vTry: el => { const p = el.dataset.p; const g = conGroupOf(p); vStop(); S.con.pick[g] = p; go(g); },
  vMod: el => { vStop(); if (el.dataset.m) S.mod = el.dataset.m; go(el.dataset.m ? 'academy' : 'missions'); }
});
ON_CHANGE.push(el => { if (el.id === 'vseek') { VP.drag = false; vSeekTo(+el.value / 1000 * VP.total); return true; } if (el.id === 'vspeed') { vS().speed = +el.value || 1; save(); if (VP.playing && VP.beats[VP.bi]) vSay(VP.beats[VP.bi].cap); return true; } return false; });
ON_INPUT.push(el => { if (el.id === 'vseek') { VP.drag = true; vHush(); vSeekTo(+el.value / 1000 * VP.total, true); el.style.setProperty('--pc', (+el.value / 10).toFixed(1) + '%'); return true; } return false; });
document.addEventListener('fullscreenchange', () => { setTimeout(() => { const st = document.getElementById('vstage'); if (st) { VP.bi = -1; vDraw(true); } }, 120); });
window.addEventListener('resize', () => { const st = document.getElementById('vstage'); if (st && VP.beats[VP.bi]) vAim(st, VP.beats[VP.bi]); });
