// ---- missions.js ----
// The mission engine and the six guided lessons.
// Checks: conOk p (nothing red), conRules p (every rule green), conf p key 'a|b', conHas p key v, conNot p key v, conMin p key n, conMax p key n, conLen p key n,
// conFld p key (no issue on that field), conMade p (saved or created), roleOk (no serious risk), roleClean (no risk at all), roleJob who, roleAll,
// roleHas who role, roleNot who role, roleAt who role scope, roleType who role type, roleSet key value, cli taskId, ime caseId (an IME lab case closed). The last item of each check is its text.
const mCons = m => m.cons || (m.con ? [m.con] : []);
function missionState(m, which) {
  const s = m.setup || {}; const cons = mCons(m);
  const conForm = (p, o) => Object.assign(o && o.base === 'rec' ? conRec(p) : conDefaults(p), JSON.parse(JSON.stringify((o && o.set) || {})));
  const sc = s.cons || (m.con ? { [m.con]: s.con } : {});
  const st = { con: Object.fromEntries(cons.map(p => [p, conForm(p, sc[p])])), made: {}, roles: null, cli: {}, ime: {} };
  if (m.roles) st.roles = Object.assign(rolesFresh(), { b: copyB(s.b || ROLES_START), set: Object.assign({}, RSET_DEF, s.set) });
  (m.cli || []).forEach(id => { st.cli[id] = false; });
  (m.ime || []).forEach(id => { st.ime[id] = false; });
  if (which === 'sol') {
    const o = m.sol || {}; const oc = o.cons || (m.con ? { [m.con]: o.con } : {});
    cons.forEach(p => { if (oc[p]) st.con[p] = conForm(p, oc[p]); });
    m.checks.filter(k => k[0] === 'conMade').forEach(k => { st.made[k[1]] = true; });
    if (m.roles) { st.roles.b = copyB(o.b || ROLES_SOL); st.roles.set = Object.assign({}, RSET_DEF, o.set || RSET_SOL); }
    (m.cli || []).forEach(id => { st.cli[id] = true; });
    (m.ime || []).forEach(id => { st.ime[id] = true; });
  }
  return st;
}
const oneOf = (v, list) => String(loc(list)).split('|').includes(String(v));
function missionEval(m, st, C) {
  return m.checks.map(k => {
    let ok = false; const f = st.con && st.con[k[1]]; const RS = st.roles;
    switch (k[0]) {
      case 'conOk': ok = !Object.values(conIssuesFor(k[1], f)).some(x => x.lvl === 'bad'); break;
      case 'conRules': ok = CON[k[1]].rule(f).every(x => x[1] === 'ok' || x[1] === true); break;
      case 'conf': ok = oneOf(f[k[2]], k[3]); break;
      case 'conHas': ok = (f[k[2]] || []).includes(k[3]); break;
      case 'conNot': ok = !(f[k[2]] || []).includes(k[3]); break;
      case 'conMin': ok = +f[k[2]] >= k[3]; break;
      case 'conMax': ok = +f[k[2]] <= k[3]; break;
      case 'conLen': ok = (f[k[2]] || []).length >= k[3]; break;
      case 'conFld': ok = !conIssuesFor(k[1], f)[k[2]]; break;
      case 'conMade': ok = !!(st.made && st.made[k[1]]); break;
      case 'roleOk': ok = !!RS && !rolesRisks(RS).some(r => r[0] === 'bad'); break;
      case 'roleClean': ok = !!RS && !rolesRisks(RS).length; break;
      case 'roleJob': ok = !!RS && roleJobs(RS.b, k[1]).every(j => j.via.length); break;
      case 'roleAll': ok = !!RS && rolesAllJobs(RS.b); break;
      case 'roleHas': ok = !!RS && RS.b.some(x => x.w === k[1] && x.r === k[2]); break;
      case 'roleNot': ok = !!RS && !RS.b.some(x => x.w === k[1] && x.r === k[2]); break;
      case 'roleAt': ok = !!RS && RS.b.some(x => x.w === k[1] && x.r === k[2] && x.at === k[3]); break;
      case 'roleType': ok = !!RS && RS.b.some(x => x.w === k[1] && x.r === k[2] && x.t === k[3]); break;
      case 'roleSet': ok = !!RS && (typeof k[2] === 'number' ? +RS.set[k[1]] <= k[2] : !!RS.set[k[1]] === k[2]); break;
      case 'cli': ok = !!(st.cli && st.cli[k[1]]); break;
      case 'ime': ok = !!(st.ime && st.ime[k[1]]); break;
    }
    return { ok, text: k[k.length - 1] };
  });
}

// ================= LESSONS =================
// A lesson is a mission with steps. Each step has an instruction, an optional tip and the checks that tick it off.
const LESSONS = [
  { id: 'l1', go: ['identity'], con: 'id-new', title: 'Create your first user',
    story: 'Every job in Microsoft 365 starts with a person. Set up a new starter properly, one page of the form at a time.',
    steps: [{ t: 'Basics: set the user principal name to priya.shah@{dom} and the display name to Priya Shah.', tip: 'The UPN is how she signs in. It uses the company domain, in the house format.', c: [['conFld', 'id-new', 'upn'], ['conFld', 'id-new', 'disp']] },
      { t: 'Still on Basics: auto-generate the password.', tip: 'Nobody needs to know it: she will sign in with a Temporary Access Pass.', c: [['conf', 'id-new', 'pw', 'auto']] },
      { t: 'Properties: job title Finance Analyst, department Finance, manager Tom Hughes, usage location {ulN}.', tip: 'Department drives a dynamic group, so spell it exactly.', c: [['conFld', 'id-new', 'job'], ['conFld', 'id-new', 'dept'], ['conFld', 'id-new', 'mgr'], ['conFld', 'id-new', 'ul']] },
      { t: 'Assignments: licence through the LIC-M365-E3 group, plus the Finance Team and Finance mailbox groups only.', tip: 'Untick VPN users and IT Admins: her role needs neither.', c: [['conf', 'id-new', 'licm', 'group'], ['conFld', 'id-new', 'groups']] },
      { t: 'First sign-in: a one-time Temporary Access Pass from Monday 08:00, lasting 8 hours, handed over by Tom.', tip: 'She uses it once to set up Authenticator and a passkey.', c: [['conf', 'id-new', 'tap', 'true'], ['conFld', 'id-new', 'tapStart'], ['conFld', 'id-new', 'tapLife'], ['conFld', 'id-new', 'tapOnce'], ['conFld', 'id-new', 'hand']] },
      { t: 'Open Review + create and press Create.', tip: 'If Create is greyed out, a red problem is left: press Fix next to it.', c: [['conMade', 'id-new']] }],
    learn: 'A clean joiner: the right name, a group licence, only the access the role needs, and no password ever sent.' },
  { id: 'l2', go: ['devices'], con: 'dev-comp', title: 'Your first compliance policy',
    story: 'Compliance decides which laptops count as safe enough to reach company data. Define it for Contoso\'s Windows laptops.',
    steps: [{ t: 'Device Health: require BitLocker, Secure Boot and code integrity.', tip: 'These are checked by Windows at every boot.', c: [['conf', 'dev-comp', 'bl', 'req'], ['conf', 'dev-comp', 'sb', 'req'], ['conf', 'dev-comp', 'ci', 'req']] },
      { t: 'Device Properties: minimum OS version 10.0.26100, which is Windows 11, version 24H2.', tip: 'Anything older is out of support for Enterprise.', c: [['conFld', 'dev-comp', 'minos']] },
      { t: 'System Security: require the TPM, and tick all five Defender and firewall checks.', c: [['conf', 'dev-comp', 'tpm', 'req'], ['conLen', 'dev-comp', 'def', 5]] },
      { t: 'Defender for Endpoint: turn the connector on, and set the machine risk score to Medium.', tip: 'A device with an active threat then loses access until it is clean.', c: [['conf', 'dev-comp', 'mde', 'true'], ['conf', 'dev-comp', 'risk', 'med']] },
      { t: 'Actions for noncompliance: 1 day of grace with an email, and devices with no policy count as Not compliant.', c: [['conFld', 'dev-comp', 'grace'], ['conf', 'dev-comp', 'email', 'true'], ['conf', 'dev-comp', 'nopol', 'nc']] },
      { t: 'Assign it to All users, then open Review + create and press Create.', c: [['conf', 'dev-comp', 'assign', 'allu|alld'], ['conMade', 'dev-comp']] }],
    learn: 'You defined compliant. Conditional Access can now say "compliant devices only", and mean something.' },
  { id: 'l3', go: ['apps'], con: 'app-m365', title: 'Deploy Microsoft 365 Apps',
    story: 'Office is the app everyone uses. Deploy it to every Windows laptop the modern way.',
    steps: [{ t: 'Configure app suite: Word, Excel, PowerPoint, Outlook, OneNote and Teams. Untick Access, Publisher and Skype for Business.', tip: 'Publisher reached end of support in October 2026, and Skype for Business Online was retired in 2021.', c: [['conFld', 'app-m365', 'apps'], ['conHas', 'app-m365', 'apps', 'onenote']] },
      { t: 'Properties: 64-bit, Monthly Enterprise Channel, latest version.', c: [['conf', 'app-m365', 'arch', '64'], ['conf', 'app-m365', 'chan', 'mec'], ['conf', 'app-m365', 'ver', 'latest']] },
      { t: 'Still on Properties: remove the old MSI versions of Office, accept the licence terms for users, and no shared computer activation.', c: [['conf', 'app-m365', 'remove', 'true'], ['conf', 'app-m365', 'eula', 'true'], ['conf', 'app-m365', 'sca', 'false']] },
      { t: 'Assignments: required for All devices.', c: [['conf', 'app-m365', 'assign', 'alld']] },
      { t: 'Open Review + create and press Create.', c: [['conMade', 'app-m365']] }],
    learn: 'Microsoft 365 Apps, 64-bit, on a predictable monthly channel, replacing old Office cleanly.' },
  { id: 'l4', go: ['collab'], con: 'col-shmbx', title: 'Set up a shared mailbox',
    story: 'The most common Microsoft 365 request of all. Do it once properly and the tickets that follow disappear.',
    steps: [{ t: 'Basics: display name Accounts Payable, address invoices@{dom}.', c: [['conFld', 'col-shmbx', 'name'], ['conFld', 'col-shmbx', 'email']] },
      { t: 'Permissions: Full Access and Send as for Aisha, Ben and Chloe only, with automapping on.', tip: 'Give them to people directly: automapping does not work through groups.', c: [['conFld', 'col-shmbx', 'full'], ['conFld', 'col-shmbx', 'sendas'], ['conf', 'col-shmbx', 'automap', 'true']] },
      { t: 'Sent items and sign-in: copy sent items to the mailbox, block sign-in, and no licence.', c: [['conf', 'col-shmbx', 'sentAs', 'true'], ['conf', 'col-shmbx', 'block', 'true'], ['conf', 'col-shmbx', 'lic', 'none']] },
      { t: 'Open Review + create and press Create.', c: [['conMade', 'col-shmbx']] }],
    learn: 'Full Access to read it, Send as to reply from it, sent items kept together, and no back door.' },
  { id: 'l5', go: ['roles'], roles: true, title: 'Least privilege for the service desk',
    story: 'The service desk has User Administrator, which is too much in some ways and not enough in others. Give them exactly what the job needs.',
    steps: [{ t: 'Remove User Administrator from the Service desk.', tip: 'Find the Service desk card and press Remove next to it.', c: [['roleNot', 'sd', 'ua']] },
      { t: 'Add Helpdesk Administrator and Authentication Administrator for the Service desk: Directory scope, Active.', tip: 'Passwords, MFA resets and BitLocker keys, for non-admin users only.', c: [['roleHas', 'sd', 'hd'], ['roleHas', 'sd', 'auth']] },
      { t: 'Add the Help Desk Operator Intune role for the Service desk, so they can sync and restart laptops.', c: [['roleHas', 'sd', 'i-hdo']] },
      { t: 'Check the Service desk card: every job should now have a tick.', tip: 'Use "Can they do it?" to see which role allows each job.', c: [['roleJob', 'sd']] },
      { t: 'Now the {city2} IT coordinator: add Helpdesk Administrator scoped to the {city2} staff administrative unit, and remove User Administrator.', tip: 'Administrative units limit a role to the people in them.', c: [['roleAt', 'site', 'hd', 'site'], ['roleNot', 'site', 'ua']] }],
    learn: 'The smallest role that does the job, scoped as tightly as it can be. That is least privilege.' },
  { id: 'l6', go: ['cli'], cli: ['ps1', 'ps2'], title: 'Your first PowerShell commands',
    story: 'PowerShell does the same jobs as the admin centres, for one person or a thousand. Two commands to start: connect, then look someone up.',
    steps: [{ t: 'Task "Connect to Microsoft Graph": type the command and press Run and check.', tip: 'Stuck? Press Show a hint, or Show an answer and read it before you run it.', c: [['cli', 'ps1']] },
      { t: 'Pick the task "Look up a user", and run it.', tip: 'Get-MgUser only returns a few properties unless you ask for more with -Property.', c: [['cli', 'ps2']] }],
    learn: 'Connect-MgGraph with only the scopes you need, then Get-MgUser. Every Graph job starts the same way.' }
];
LESSONS.forEach((m, i) => {
  Object.assign(m, { level: 'Lesson', n: i + 1, client: 'Lesson ' + (i + 1) + ' of ' + LESSONS.length, reqs: m.steps.map(s => s.t), hint: 'Follow the steps in the lesson bar.',
    setup: m.setup || (m.con ? { con: { base: 'def' } } : {}), sol: Object.assign(m.con ? { con: { base: 'rec' } } : {}, m.sol || {}),
    checks: [].concat(...m.steps.map(s => s.c.map(c => c.concat([s.t])))) });
});
