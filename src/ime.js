// ---- ime.js ----
// The IME lab: troubleshoot the Intune Management Extension on a simulated Windows laptop. Each case gives the toolkit
// an engineer uses on a real desk: the IME logs in a CMTrace-style viewer, the registry, services, files, the settings
// in the Intune admin centre, and an error code lookup. The learner finds the evidence, names the cause and picks the
// fix; the laptop then shows what happens next. Nothing connects to a real device.
Object.assign(ICONS, {
  ime: 'M3 4h18v12H3zM8 20h8M12 16v4M9.5 7.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5zM11.3 11.3l2.4 2.4',
  doc: 'M6 3h8l4 4v14H6zM14 3v4h4M9 12h6M9 16h6',
  reg: 'M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM15 15h4v4h-4z',
  cog: 'M12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6zM12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9 7 7M17 17l2.1 2.1M4.9 19.1 7 17M17 7l2.1-2.1',
  folder: 'M3 6h6l2 2h10v11H3z',
  wrench: 'M15 4a5 5 0 0 0-4.6 7L4 17.4 6.6 20l6.4-6.4A5 5 0 0 0 20 9l-3 1-2-2 1-3z',
  pin: 'M12 17v5M8 3h8l-1 6 3 3H6l3-3z',
  help: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM9.5 9a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .9-1 1.6v.6M12 17h.01'
});
const IME_DAY = '12-21-2026';

// ---------- reference: the logs, the error codes and the field guide ----------
const IME_STD_LOGS = ['IntuneManagementExtension', 'AppWorkload', 'AppActionProcessor', 'AgentExecutor', 'HealthScripts', 'ClientHealth', 'Win32AppInventory', 'Sensor', 'ClientCertCheck', 'DeviceHealthMonitoring'];
const IME_LOGINFO = {
  IntuneManagementExtension: ['The main log: check-ins, which apps and scripts arrived, and what was sent back to Intune.', 'Start here: is the IME running and checking in?'],
  AppWorkload: ['Win32 and Store apps: requirements, download, the install command, the exit code, detection and the status.', 'Any app that will not install.'],
  AppActionProcessor: ['Detection and applicability checks for each app.', 'Requirements and detection in more detail.'],
  AgentExecutor: ['PowerShell runs: platform scripts and app scripts, with their output and exit codes.', 'A platform script failed or did something odd.'],
  HealthScripts: ['Remediations: each detection and remediation run, with output and exit codes.', 'A remediation reports the wrong thing.'],
  ClientHealth: ['The IME\'s own health checks.', 'The IME itself seems unwell.'],
  Win32AppInventory: ['The app inventory the IME collects.', 'Discovered apps look wrong.'],
  Sensor: ['Usage data the IME collects for reports.', 'Rarely needed.'],
  ClientCertCheck: ['Checks of the device certificate the IME uses.', 'Check-ins fail with certificate errors.'],
  DeviceHealthMonitoring: ['App and device reliability data.', 'Rarely needed.']
};
// [code, decimal, name, meaning, what to do]. The lookup also turns decimals, including the negative ones the registry stores, into hex.
const IME_CODES = [
  ['0x87D1041C', null, 'Not detected after the install', 'The installer finished with a success code, but the detection rule did not find the app.', 'Compare the detection rule with what the installer wrote: the Uninstall key, the file path and version, the 32-bit or 64-bit view, or a detection script\'s output.'],
  ['0x80070643', 1603, 'Fatal error during installation', 'Windows Installer failed. The code alone says nothing about why.', 'Open the MSI\'s verbose log, search for "Return value 3" and read the lines above it.'],
  ['0x80070652', 1618, 'Another installation is in progress', 'Windows Installer is busy with another install.', 'Keep 1618 as Retry in the return codes. In classic Autopilot, do not mix MSI line-of-business apps with Win32 apps.'],
  ['0x80070666', 1638, 'Another version of this product is already installed', 'An older version of the same product is in the way.', 'Supersede the old app with Uninstall previous version, or remove it first.'],
  ['0x80070BC2', 3010, 'Success, restart required (soft reboot)', 'Installed; a restart finishes the job.', 'Keep 3010 mapped to Soft reboot, one of the five default return codes.'],
  ['0x80070669', 1641, 'Success, the installer started a restart (hard reboot)', 'Installed, and the installer is restarting the device.', 'Keep 1641 mapped to Hard reboot, a default return code.'],
  ['0x800706AB', 1707, 'Installation completed successfully', 'A Windows Installer success code.', 'A default Success return code.'],
  ['0x80070642', 1602, 'The user cancelled the installation', 'Someone or something cancelled setup.', 'Check for prompts: Intune installs must be silent.'],
  ['0x80070653', 1619, 'The installation package could not be opened', 'Usually a wrong file name or path in the install command, or a damaged package.', 'Check that the install command matches the file inside the .intunewin.'],
  ['0x80070659', 1625, 'The installation is forbidden by system policy', 'A policy blocks this install.', 'Check AppLocker, App Control for Business and Windows Installer policies.'],
  ['0x80070661', 1633, 'The package is not supported on this processor type', 'An x64 or Arm64 package on the wrong architecture.', 'Fix the requirement rule, or provide the right package.'],
  ['0x80070785', 1925, 'MSI error 1925: not enough privileges to install for all users', 'Seen inside an MSI log. The installer\'s exit code is 1603.', 'Install per-machine apps as System, not as the user.'],
  ['0x80070002', 2, 'The system cannot find the file specified', 'The install command names a file that is not where it expects.', 'Check the setup file name and the working folder.'],
  ['0x80070005', 5, 'Access is denied', 'The installer did not have the rights it needed.', 'Install as System. Check antivirus exclusions for the IME folders.'],
  ['0x80070070', 112, 'There is not enough space on the disk', 'The download or install ran out of disk space.', 'Free some space, then clear the GRS wait if it cannot wait.'],
  ['0x800705B4', 1460, 'This operation returned because the timeout period expired', 'Something waited longer than its time limit.', 'For an install: check the install command is silent and the installation time required is realistic.'],
  ['0x80D02002', null, 'Delivery Optimization: the download saw no progress within the defined period', 'No data arrived within the time allowed.', 'Check the proxy and firewall: the Intune and Delivery Optimization endpoints need unauthenticated access and no TLS inspection.'],
  ['0x80072EE7', 12007, 'The server name could not be resolved', 'DNS could not find the server.', 'Check DNS and the network connection.'],
  ['0x80072EFD', 12029, 'A connection with the server could not be established', 'The connection was refused or blocked.', 'A firewall or proxy is blocking the address.'],
  ['0x80072F8F', 12175, 'A security error occurred (secure channel)', 'The TLS connection failed: often TLS inspection, or a wrong clock.', 'Exempt the Intune addresses from TLS inspection; check the device\'s time.'],
  ['0x00000000', 0, 'Success', 'The operation completed. For a detection script, exit 0 also needs output to count as detected.', 'Nothing to fix.']
];
const IME_TIMERS = ['The IME checks for new Win32 app assignments every hour, and when its service or the laptop restarts.', 'It evaluates required apps again about every 8 hours.',
  'After a failure it waits 24 hours (the global re-evaluation schedule, GRS), then retries at its next evaluation: 24 to 32 hours in practice.', 'Exit codes mapped to Retry, such as 1618, are tried three times, five minutes apart.',
  'Platform scripts run once, and again only when the script or its policy changes. If one fails, the IME retries it at the next three check-ins.', 'A sync from Settings or the Intune admin centre starts an MDM check-in, not an IME one. Restarting the IME service makes it check in now.'];
const IME_REGINFO = [['Win32Apps\\{user ID}\\{app ID}_{revision}', 'The last result for each Win32 app. The user ID is all zeros for device assignments (System context).'],
  ['Win32Apps\\{user ID}\\GRS\\{hash}', 'The 24-hour wait after a failure: a value named after the app holds the time of the failure.'],
  ['Policies\\{user ID}\\{policy ID}', 'Platform script results: Result and ErrorCode.'],
  ['HKLM\\SOFTWARE\\Microsoft\\Windows\\CurrentVersion\\Uninstall', 'What installers registered: product codes and versions for detection rules. 32-bit apps register under WOW6432Node.']];
const IME_FOLDERS = [[IME_LOGDIR, 'The IME logs. Open them with CMTrace, or collect them from the Intune admin centre with Collect diagnostics.'],
  [IME_DIR, 'The agent itself, with Content\\Incoming for downloads and Content\\Staging for decrypted content.'],
  ['C:\\Windows\\IMECache', 'Unzipped content: the install command runs here. Emptied after the install.'],
  ['Antivirus exclusions', 'Microsoft recommends excluding the Content folder and C:\\Windows\\IMECache from scanning, so files are not locked mid-install.']];
const IME_FIRST = ['Is the IME running, and when did it last write to IntuneManagementExtension.log?', 'Find the app or policy ID (it is in the Intune admin centre\'s address bar) and search for it in AppWorkload.log, HealthScripts.log or AgentExecutor.log.',
  'Follow the steps in order: requirements, download, install command, exit code, detection, status. Find the first one that went wrong.', 'The exit code says that it failed; the installer\'s own log says why.',
  'Negative numbers in the registry are error codes in decimal: convert them to hex.', 'Fix the cause first, then clear the GRS wait if the user cannot wait.'];

// ---------- the data, parsed ----------
const IME_PARSED = {};
function imeParse(s) {
  if (IME_PARSED[s]) return IME_PARSED[s];
  return (IME_PARSED[s] = String(s || '').split('\n').filter(l => l.trim()).map(l => { const a = l.indexOf('|'), b = l.indexOf('|', a + 1); return { t: l.slice(0, a).trim(), f: l.slice(a + 1, b), x: l.slice(b + 1) }; }));
}
function imeFiller(c, key) {
  const app = c.kind === 'Win32 app' || c.kind === 'Autopilot';
  const F = {
    IntuneManagementExtension: app ? '08:58:11||[Agent] Service started.\n08:58:12||[Agent] Checking in with Intune.\n08:58:13||[Win32App] Got 5 Win32 apps for this device and its signed-in user. 1 needs processing.\n08:58:13||[Win32App] Handing it to the app workload. Details are in AppWorkload.log.\n09:58:14||[Agent] Checking in with Intune.'
      : c.kind === 'Remediation' ? '06:58:11||[Agent] Checking in with Intune.\n06:58:12||[HealthScripts] Got 3 remediations for this device. Schedules updated. Details are in HealthScripts.log.\n06:58:12||[Win32App] Got 4 Win32 apps for this device and its signed-in user. Nothing to do.'
        : '08:58:11||[Agent] Service started.\n08:58:12||[Agent] Checking in with Intune.\n08:58:13||[Win32App] Got 4 Win32 apps for this device and its signed-in user. Nothing to do.',
    AppWorkload: '08:58:14||[Win32App][V3Processor] Processing 4 apps. All detected: nothing to install.',
    AppActionProcessor: '08:58:14||[AppActionProcessor] Evaluating detection and applicability for the assigned apps.\n08:58:15||[AppActionProcessor] The result for each app is in AppWorkload.log.',
    AgentExecutor: '11-30 09:02:11||[AgentExecutor] Running a platform script in a 64-bit PowerShell host, as System.\n11-30 09:02:12||[AgentExecutor] Exit code 0. Result reported to Intune.',
    HealthScripts: '07:00:02||[HS] Remediation \'Clear Teams cache\': detection output "Cache under 1 GB", exit code 0: no issue.\n07:00:03||[HS] Remediation \'Restart Print Spooler\': detection output "Spooler running", exit code 0: no issue.',
    ClientHealth: '08:58:20||[ClientHealth] Health check: the service is running and checking in.',
    Win32AppInventory: '09:05:40||[Win32AppInventory] Inventory collected: 87 apps. Changes sent to Intune.',
    Sensor: '09:10:02||[Sensor] Usage data collected and sent.',
    ClientCertCheck: '08:58:11||[ClientCertCheck] The device certificate is present and valid.',
    DeviceHealthMonitoring: '09:12:30||[DeviceHealthMonitoring] Collecting app and boot reliability data.'
  };
  let s = F[key] || ''; if (c.stale) s = s.split('\n').map(l => /^\d\d-\d\d /.test(l) ? l : c.stale + ' ' + l).join('\n');
  return imeParse(s);
}
const imeFixed = st => st.fx === 'ok';
const imeLogKeys = c => IME_STD_LOGS.concat(Object.keys(c.logs || {}).filter(k => !IME_STD_LOGS.includes(k)));
function imeLogMeta(c, k) {
  if (IME_STD_LOGS.includes(k)) return { name: k + '.log', dir: IME_LOGDIR, comp: () => k };
  if (k.indexOf('EV:') === 0) return { name: 'Event Viewer: ' + k.slice(3), dir: 'Windows Logs', comp: x => x.split(' ')[0] };
  if (k.indexOf('Proxy:') === 0) return { name: k.slice(6) + ' proxy log', dir: 'From the network team', comp: () => (c.logc || {})[k] || 'Proxy' };
  const i = k.lastIndexOf('\\'); return { name: k.slice(i + 1), dir: k.slice(0, i), comp: () => '' };
}
function imeLogLines(c, st, k) {
  const base = c.logs && c.logs[k] ? imeParse(c.logs[k]) : imeFiller(c, k);
  const tail = imeFixed(st) ? (c.done && c.done.logs && c.done.logs[k] ? imeParse(c.done.logs[k]) : []) : st.fx === 'fail' && c.again && c.again.log === k && c.again.lines ? imeParse(c.again.lines) : [];
  return base.map((l, i) => Object.assign({ id: 'L:' + k + ':' + i }, l)).concat(tail.map((l, i) => Object.assign({ id: 'L:' + k + ':n' + i, nw: true }, l)));
}
const imeDate = (c, t) => { const day = c.day || IME_DAY; return /^\d\d-\d\d /.test(t) ? [t.slice(0, 5) + '-' + day.slice(6), t.slice(6)] : [day, t]; };
const imeThread = x => { let h = 0; for (let i = 0; i < x.length; i++) h = (h * 31 + x.charCodeAt(i)) >>> 0; const n = 4 + h % 60; return n + ' (0x' + n.toString(16).toUpperCase().padStart(4, '0') + ')'; };
function imeRegAll(c, st) {
  let keys = [{ p: IME_KEY, v: [] }, { p: IME_W32, v: [] }, imeUninst('{3D7B2A61-5C8E-4F90-A1B2-C3D4E5F6A7B8}', 'Contoso Agent', '4.8.0'), imeUninst('{8A1C4E27-9D3B-4F65-B2E8-0C7F5A9D1E36}', 'Contoso Timesheets', '2.1.4')].concat(c.reg || []);
  const d = imeFixed(st) && c.done && c.done.reg;
  if (d) { keys = keys.filter(k => !(d.del || []).includes(k.p)); (d.set || []).forEach(n => { const i = keys.findIndex(k => k.p === n.p); if (i >= 0) keys[i] = Object.assign({}, keys[i], { v: n.v }); else keys.push(n); }); }
  return keys;
}
const IME_SVCS = [['IntuneManagementExtension', 'Microsoft Intune Management Extension', 'Running', 'Automatic', 'Local System', 'Installs Win32 apps and runs platform scripts and remediations for Intune.'],
  ['dmwappushservice', 'Device Management Wireless Application Protocol (WAP) Push message Routing Service', 'Running', 'Manual (Trigger Start)', 'Local System', 'Routes Intune push messages to the MDM client.'],
  ['DoSvc', 'Delivery Optimization', 'Running', 'Automatic (Delayed Start)', 'Network Service', 'Downloads updates and app content, from peers where allowed.'],
  ['msiserver', 'Windows Installer', 'Stopped', 'Manual', 'Local System', 'Installs MSI packages. Runs only while an install is in progress, and only one install at a time.'],
  ['wuauserv', 'Windows Update', 'Running', 'Manual (Trigger Start)', 'Local System', 'Finds and installs Windows updates.'],
  ['BITS', 'Background Intelligent Transfer Service', 'Stopped', 'Manual', 'Local System', 'Background downloads for Windows and some apps.']];
function imeSvcs(c, st) {
  return IME_SVCS.map(s => { const o = (imeFixed(st) && c.done && c.done.svc && c.done.svc[s[0]]) || (c.svc && c.svc[s[0]]); const r = s.slice(); if (o) { r[2] = o[0]; r[3] = o[1]; } r.clue = !!(c.svc && c.svc[s[0]] && c.svc[s[0]][2]); return r; });
}
function imeFiles(c, st) {
  let f = [{ p: IME_DIR, k: 'dir', s: 'The IME agent' }, { p: IME_DIR + '\\Microsoft.Management.Services.IntuneWindowsAgent.exe', s: 'The IME service' }, { p: IME_DIR + '\\AgentExecutor.exe', s: 'Runs PowerShell for the IME' },
    { p: IME_DIR + '\\Content\\Incoming', k: 'dir', s: 'Downloads arrive here' }, { p: IME_DIR + '\\Content\\Staging', k: 'dir', s: 'Decrypted content' },
    { p: 'C:\\Windows\\IMECache', k: 'dir', s: 'Unzipped content: the install command runs here' }, { p: IME_LOGDIR, k: 'dir', s: 'The IME logs: open them in the Logs tool' }].concat(c.files || []);
  const d = imeFixed(st) && c.done && c.done.files;
  if (d) { f = f.filter(x => !(d.del || []).includes(x.p)); (d.set || []).forEach(n => { const i = f.findIndex(x => x.p === n.p); if (i >= 0) f[i] = Object.assign({}, f[i], n); else f.push(n); }); }
  return f;
}
function imeCfgRows(c, st) {
  const d = imeFixed(st) && c.done ? c.done : {};
  return c.cfg.rows.map((r, i) => { const nv = d.cfg && d.cfg[r[1]]; return { i, sec: r[0], l: r[1], v: nv != null ? nv : r[2], clue: r[3] === '!', ch: nv != null }; })
    .concat((d.cfgAdd || []).map((r, j) => ({ i: 'a' + j, sec: r[0], l: r[1], v: r[2], clue: false, ch: true })));
}
// Every piece of evidence that explains the fault, by id: L log line, R registry key, V service, F file, C setting.
function imeClues(c) {
  const ids = [];
  Object.keys(c.logs || {}).forEach(k => imeParse(c.logs[k]).forEach((l, i) => { if (l.f.indexOf('!') >= 0) ids.push('L:' + k + ':' + i); }));
  (c.reg || []).forEach(r => { if (r.c) ids.push('R:' + r.p); });
  Object.keys(c.svc || {}).forEach(n => { if (c.svc[n][2]) ids.push('V:' + n); });
  (c.files || []).forEach(f => { if (f.c) ids.push('F:' + f.p); });
  c.cfg.rows.forEach((r, i) => { if (r[3] === '!') ids.push('C:' + i); });
  return ids;
}
const imeNeeds = c => c.fix.map((f, i) => i).filter(i => c.fix[i][1] === 'need');
function imeCheckFix(c, picks) {
  const bad = picks.filter(i => c.fix[i] && c.fix[i][1] === 'no'); const miss = imeNeeds(c).filter(i => !picks.includes(i));
  const msg = bad.length ? '' : miss.length ? (miss.length === imeNeeds(c).length && c.again && c.again.msg ? c.again.msg : c.fix[miss[0]][4]) : '';
  return { ok: !bad.length && !miss.length, bad, miss, msg };
}
// The error code lookup: hex, a positive decimal or the negative decimal the registry stores.
function imeLookup(s) {
  s = String(s || '').trim().replace(/^(error|exit code|code)\s*/i, ''); if (!s) return null;
  let n = null;
  if (/^0x[0-9a-f]{1,8}$/i.test(s)) n = parseInt(s, 16) >>> 0; else if (/^-?\d{1,10}$/.test(s)) { const v = Number(s); if (v >= -2147483648 && v <= 4294967295) n = v >>> 0; }
  if (n == null) return { err: 'Type a code such as 0x87D1041C, 1603 or -2016345060.' };
  const hx = v => '0x' + (v >>> 0).toString(16).toUpperCase().padStart(8, '0');
  const hr = n < 0x10000 ? (0x80070000 | n) >>> 0 : n; const w32 = (hr & 0xFFFF0000) >>> 0 === 0x80070000 ? hr & 0xFFFF : null;
  const row = IME_CODES.find(r => r[0] === hx(n)) || IME_CODES.find(r => r[0] === hx(hr)) || (n === 0 ? IME_CODES.find(r => r[0] === '0x00000000') : null);
  return { n, hex: hx(n), hr: hx(hr), signed: n | 0, w32, row };
}

// ---------- state ----------
function imeS() {
  if (!S.ime || typeof S.ime !== 'object') S.ime = {};
  const I = S.ime; if (!I.c || typeof I.c !== 'object') I.c = {}; if (!I.fresh || typeof I.fresh !== 'object') I.fresh = {};
  if (!IME_CASES.some(c => c.id === I.cur)) I.cur = IME_CASES[0].id;
  if (!['logs', 'reg', 'svc', 'files', 'intune', 'codes'].includes(I.tool)) I.tool = 'logs';
  return I;
}
const imeCase = id => IME_CASES.find(c => c.id === (id || imeS().cur)) || IME_CASES[0];
function imeCS(id) { const I = imeS(); if (!I.c[id] || typeof I.c[id] !== 'object') I.c[id] = { ev: '', dx: null, dxOk: false, pick: [], fx: '', res: null, tries: 0, done: false }; if (!Array.isArray(I.c[id].pick)) I.c[id].pick = []; return I.c[id]; }
const imeDoneId = id => { const st = S.ime && S.ime.c && S.ime.c[id]; return !!(st && st.done); };
const imeDoneCount = () => IME_CASES.filter(c => imeDoneId(c.id)).length;
function imeGoCase(id) { const I = imeS(); const c = imeCase(id); I.cur = c.id; I.sel = ''; I.msg = null; I.q = ''; I.key = ''; I.log = 'IntuneManagementExtension'; I.file = ''; }
function imeCheckDone(c) {
  const st = imeCS(c.id);
  if (st.ev && st.dxOk && st.fx === 'ok' && !st.done) { st.done = true; imeS().fresh[c.id] = true; setTimeout(() => toast('Case closed: ' + loc(c.title)), 60); }
}
// Load the full answer (used by "Show the solution" and by missions).
function imeSolveCase(id, quiet) {
  const c = imeCase(id); const I = imeS(); const cl = imeClues(c)[0];
  I.c[c.id] = { ev: cl, dx: c.a, dxOk: true, pick: imeNeeds(c), fx: 'ok', res: imeCheckFix(c, imeNeeds(c)), tries: 0, done: true, shown: !quiet };
  I.fresh[c.id] = true;
  if (I.cur === c.id) { I.sel = cl; I.msg = null; if (cl.indexOf('L:') === 0) { I.tool = 'logs'; I.log = cl.slice(2, cl.lastIndexOf(':')); } }
}
function imeResetCase(id) { const I = imeS(); delete I.c[id]; delete I.fresh[id]; if (I.cur === id) { I.sel = ''; I.msg = null; I.q = ''; } }

// ---------- views ----------
const IME_TOOLS = [['logs', 'Logs', 'doc'], ['reg', 'Registry', 'reg'], ['svc', 'Services', 'cog'], ['files', 'Files', 'folder'], ['intune', 'Intune admin centre', 'laptop'], ['codes', 'Error lookup', 'search']];
const imeHi = (x, q) => { x = loc(x); if (!q) return esc(x); const re = new RegExp('(' + q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + ')', 'ig'); return x.split(re).map((p, i) => i % 2 ? `<mark>${esc(p)}</mark>` : esc(p)).join(''); };
const imeSev = f => f.indexOf('e') >= 0 ? 'e' : f.indexOf('w') >= 0 ? 'w' : '';

function imeLogsView(c, st, I) {
  const keys = imeLogKeys(c); if (!keys.includes(I.log)) I.log = keys[0];
  const k = I.log, M = imeLogMeta(c, k); const all = imeLogLines(c, st, k); const q = (I.q || '').trim();
  const lines = all.filter(l => (!I.err || imeSev(l.f)) && (!q || loc(l.x).toLowerCase().indexOf(q.toLowerCase()) >= 0));
  const last = l => { const [d, t] = imeDate(c, l.t); return (d === (c.day || IME_DAY) ? 'today ' : d.slice(0, 5) + ' ') + t.slice(0, 5); };
  after.push(() => { const box = $('.ime-files'), on = box && $('.ime-files .on'); if (box && on && box.scrollWidth > box.clientWidth) box.scrollLeft = Math.max(0, on.offsetLeft - box.offsetLeft - 12); });
  const group = (h, list) => list.length ? `<span class="ime-fg">${esc(h)}</span>` + list.map(x => { const L = imeLogLines(c, st, x); const m = imeLogMeta(c, x); return `<button class="${x === k ? 'on' : ''}" data-a="imeLog" data-k="${esc(x)}" title="${esc(loc(m.dir))}">${icon('doc')}<b>${esc(loc(m.name))}</b><small>${L.length ? last(L[L.length - 1]) : 'empty'}</small></button>`; }).join('') : '';
  return `<div class="ime-logs"><nav class="ime-files" aria-label="Log files">${group('IME logs', keys.filter(x => IME_STD_LOGS.includes(x)))}${group('Other logs', keys.filter(x => !IME_STD_LOGS.includes(x)))}</nav>
    <div class="ime-cm"><div class="ime-cmbar"><b>${esc(loc(M.name))}</b><span class="mono">${esc(loc(M.dir))}</span></div>
      <div class="ime-find"><label class="ime-q">${icon('search')}<input id="imeQ" type="search" value="${esc(I.q || '')}" placeholder="Find in this log: an app ID, exit code, GRS, Detection" aria-label="Find in this log" autocomplete="off"></label>
        <button class="b sm ${I.err ? 'on' : ''}" data-a="imeErr" aria-pressed="${!!I.err}">Errors and warnings only</button><span class="muted small">${lines.length} of ${all.length} lines</span></div>
      <div class="ime-grid" role="table" aria-label="Log lines"><div class="ime-gh" role="row"><span>Log text</span><span>Component</span><span>Date/Time</span><span>Thread</span></div>
        ${lines.map(l => { const [d, t] = imeDate(c, l.t); const sv = imeSev(l.f); return `<button role="row" class="ime-gr ${sv ? 'sev-' + sv : ''} ${I.sel === l.id ? 'on' : ''} ${l.nw ? 'nw' : ''}" data-a="imeSel" data-id="${esc(l.id)}"><span class="ime-t">${l.nw ? '<i class="pill info">new</i> ' : ''}${imeHi(l.x, q)}</span><span class="ime-c">${esc(M.comp(l.x))}</span><span class="ime-d">${d} ${t}</span><span class="ime-th">${imeThread(l.x)}</span></button>`; }).join('') || '<p class="muted" style="padding:12px">No lines match.</p>'}</div></div></div>`;
}
function imeRegView(c, st, I) {
  const keys = imeRegAll(c, st); const byP = Object.fromEntries(keys.map(k => [k.p, k]));
  const all = new Set(); keys.forEach(k => { const parts = k.p.split('\\'); for (let i = 1; i <= parts.length; i++) all.add(parts.slice(0, i).join('\\')); });
  const kids = p => [...all].filter(x => x.lastIndexOf('\\') === p.length && x.indexOf(p + '\\') === 0).sort((a, b) => a.toLowerCase() < b.toLowerCase() ? -1 : 1);
  if (!I.key || !all.has(I.key)) I.key = keys.find(k => (c.reg || []).some(r => r.p === k.p)) ? (c.reg || []).find(r => all.has(r.p)).p : IME_W32;
  const rows = []; const walk = (p, d) => { rows.push([p, d]); kids(p).forEach(x => walk(x, d + 1)); }; walk('HKLM', 0);
  const name = p => p === 'HKLM' ? 'HKEY_LOCAL_MACHINE' : p.slice(p.lastIndexOf('\\') + 1);
  const sel = byP[I.key]; const vals = sel && sel.v.length ? sel.v : [['(Default)', 'REG_SZ', '(value not set)']];
  return `<div class="ime-reg"><div class="ime-addr mono">Computer\\${esc(I.key.replace(/^HKLM/, 'HKEY_LOCAL_MACHINE'))}</div>
    <div class="ime-regbody"><div class="ime-tree" role="tree" aria-label="Registry keys">${rows.map(([p, d]) => `<button role="treeitem" class="${p === I.key ? 'on' : ''}" style="--d:${d}" data-a="imeSel" data-id="R:${esc(p)}" data-key="${esc(p)}">${icon('folder')}<span>${esc(name(p))}</span></button>`).join('')}</div>
      <div class="ime-vals"><div class="ime-vh"><span>Name</span><span>Type</span><span>Data</span></div>${vals.map(v => `<div class="ime-vr"><span>${esc(v[0])}</span><span>${esc(v[1])}</span><span class="mono">${esc(loc(v[2]))}</span></div>`).join('')}</div></div></div>`;
}
function imeSvcView(c, st, I) {
  return `<div class="ime-svc"><div class="ime-sh"><span>Name</span><span>Status</span><span>Startup type</span><span>Log on as</span></div>${imeSvcs(c, st).map(s => `<button class="ime-sr ${I.sel === 'V:' + s[0] ? 'on' : ''}" data-a="imeSel" data-id="V:${s[0]}"><span><b>${esc(s[1])}</b><small class="mono">${esc(s[0])}</small></span><span><i class="pill ${s[2] === 'Running' ? 'ok' : s[3] === 'Disabled' ? 'bad' : ''}">${esc(s[2])}</i></span><span>${esc(s[3])}</span><span>${esc(s[4])}</span></button>`).join('')}</div>`;
}
function imeFilesView(c, st, I) {
  return `<div class="ime-fl">${imeFiles(c, st).map(f => `<button class="ime-fr ${I.sel === 'F:' + f.p ? 'on' : ''}" data-a="imeSel" data-id="F:${esc(f.p)}">${icon(f.k === 'dir' || f.k === 'drive' ? 'folder' : f.k === 'cmd' ? 'cli' : 'doc')}<span><b class="mono">${esc(loc(f.p))}</b><small>${esc(loc([f.s, f.d ? 'modified ' + f.d : ''].filter(Boolean).join(', ')))}</small></span></button>`).join('')}</div>`;
}
function imeIntuneView(c, st, I) {
  const rows = imeCfgRows(c, st); const secs = [...new Set(rows.map(r => r.sec))];
  return `<div class="ime-int"><div class="ime-intop"><span class="pdot intune"></span><b>Microsoft Intune admin center</b><span class="mono">intune.microsoft.com</span></div>
    <div class="ime-crumb">Home &gt; ${esc(loc(c.cfg.path)).replace(/ &gt; /g, ' &gt; ')}</div><h3>${esc(loc(c.cfg.t))} <small class="muted">${esc(c.cfg.ty)}</small></h3>
    ${secs.map(s => `<h4>${esc(s)}</h4><div class="ime-kv">${rows.filter(r => r.sec === s).map(r => `<button class="ime-kr ${I.sel === 'C:' + r.i ? 'on' : ''} ${r.ch ? 'ch' : ''}" data-a="imeSel" data-id="C:${r.i}"><span>${esc(loc(r.l))}</span><span>${r.ch ? '<i class="pill ok">changed</i> ' : ''}${esc(loc(r.v))}</span></button>`).join('')}</div>`).join('')}</div>`;
}
function imeCodesView(c, st, I) {
  const r = imeLookup(I.code); const quick = ['0x87D1041C', '1603', '1618', '1638', '3010', '0x80D02002', '-2016345060'];
  return `<div class="ime-codes"><label class="ime-q big">${icon('search')}<input id="imeCode" value="${esc(I.code || '')}" placeholder="0x87D1041C, 1603 or -2016345060" aria-label="Error code" autocomplete="off" inputmode="text"></label>
    <div class="row">${quick.map(q => `<button class="b sm" data-a="imeCodeGo" data-v="${q}">${q}</button>`).join('')}</div>
    ${r ? r.err ? `<p class="muted">${esc(r.err)}</p>` : `<div class="ime-res"><div class="ime-conv"><span><small>Hex</small><b class="mono">${r.hex}</b></span><span><small>Decimal</small><b class="mono">${r.n}</b></span><span><small>As the registry stores it</small><b class="mono">${r.signed}</b></span>${r.w32 != null ? `<span><small>Windows error</small><b class="mono">${r.w32}</b></span>` : ''}${r.hr !== r.hex ? `<span><small>As an HRESULT</small><b class="mono">${r.hr}</b></span>` : ''}</div>
      ${r.row ? `<h3>${esc(r.row[2])}</h3><p>${esc(r.row[3])}</p><p><b>What to do.</b> ${esc(r.row[4])}</p>` : '<p class="muted">Not in this list. Search Microsoft Learn for the hex code, and read the installer\'s own log.</p>'}</div>` : '<p class="muted">Codes come in three forms: hex (0x80070643), the installer\'s decimal exit code (1603), and the negative decimal the registry stores (-2147023293). Type any of them.</p>'}</div>`;
}
// The bottom pane, as in CMTrace: details of whatever is selected, and the button to mark it as the evidence.
function imeDetail(c, st, I) {
  const id = I.sel || ''; if (!id) return `<div class="ime-det muted">Select a log line, a registry key, a service, a file or a setting to see it in full here.</div>`;
  const t = id.slice(0, 1), rest = id.slice(2); let body = '';
  if (t === 'L') { const k = rest.slice(0, rest.lastIndexOf(':')); const l = imeLogLines(c, st, k).find(x => x.id === id); if (!l) return ''; const [d, tm] = imeDate(c, l.t); const M = imeLogMeta(c, k);
    const codes = [...new Set((loc(l.x).match(/0x[0-9A-F]{8}|lpExitCode:? \d+|exit code:? -?\d+|error status: \d+|"ErrorCode":-?\d+/gi) || []).map(x => x.match(/0x[0-9A-F]{8}|-?\d+$/i)[0]))].filter(x => x.replace('-', '').length >= 3);
    body = `<pre class="ime-full">${esc(loc(l.x))}</pre><p class="small muted">${esc(loc(M.name))}, ${d} ${tm}${M.comp(l.x) ? ', component ' + esc(M.comp(l.x)) : ''}</p>${codes.length ? `<div class="row">${codes.map(x => `<button class="b sm" data-a="imeCodeGo" data-v="${x}">${icon('search')} Look up ${x}</button>`).join('')}</div>` : ''}`; }
  else if (t === 'R') { const k = imeRegAll(c, st).find(x => x.p === rest); body = `<pre class="ime-full">${esc(rest.replace(/^HKLM/, 'HKEY_LOCAL_MACHINE'))}${k && k.v.length ? '\n' + k.v.map(v => '  ' + v[0] + ' (' + v[1] + ') = ' + loc(v[2])).join('\n') : '\n  (no values)'}</pre>`;
    const codes = k ? (k.v.map(v => (String(v[2]).match(/"ErrorCode":(-?\d+)/) || [])[1]).filter(x => x && x !== '0')) : []; if (codes.length) body += `<div class="row">${codes.map(x => `<button class="b sm" data-a="imeCodeGo" data-v="${x}">${icon('search')} Look up ${x}</button>`).join('')}</div>`; }
  else if (t === 'V') { const s = imeSvcs(c, st).find(x => x[0] === rest); if (!s) return ''; body = `<p><b>${esc(s[1])}</b> <span class="mono">(${esc(s[0])})</span></p><p>${esc(s[5])}</p><p class="small muted">Status ${esc(s[2])}, startup type ${esc(s[3])}, logs on as ${esc(s[4])}.</p>`; }
  else if (t === 'F') { const f = imeFiles(c, st).find(x => x.p === rest); if (!f) return ''; body = `<p class="mono"><b>${esc(loc(f.p))}</b></p>${f.x ? `<pre class="ime-full">${esc(loc(f.x))}</pre>` : `<p class="small muted">${esc(loc(f.s || ''))}</p>`}${f.log ? `<p><button class="b sm" data-a="imeLog" data-k="${esc(f.log)}">${icon('doc')} Open it in the log viewer</button></p>` : ''}`; }
  else if (t === 'C') { const r = imeCfgRows(c, st).find(x => 'C:' + x.i === id); if (!r) return ''; body = `<p class="small muted">${esc(r.sec)}</p><p><b>${esc(loc(r.l))}</b></p><pre class="ime-full">${esc(loc(r.v))}</pre>`; }
  const found = st.ev === id; const m = I.msg;
  return `<div class="ime-det">${body}<div class="row" style="margin-top:8px">${found ? `<span class="pill ok">${icon('check')} Evidence found</span>` : st.ev ? '' : `<button class="b primary sm" data-a="imePin">${icon('pin')} This explains the fault</button>`}</div>
    ${m && !found ? `<p class="why ${m.ok ? '' : 'no'}">${esc(m.t)}</p>` : ''}</div>`;
}
function imeEvLabel(c, st, id) {
  const t = id.slice(0, 1), rest = id.slice(2);
  if (t === 'L') { const k = rest.slice(0, rest.lastIndexOf(':')); const l = imeLogLines(c, st, k).find(x => x.id === id); return imeLogMeta(c, k).name + ': ' + (l ? loc(l.x) : ''); }
  if (t === 'R') return 'Registry: ' + rest.replace(/^HKLM/, 'HKEY_LOCAL_MACHINE');
  if (t === 'V') return 'Services: ' + rest;
  if (t === 'F') return 'File: ' + rest;
  const r = c.cfg.rows[+rest]; return 'Intune admin centre: ' + (r ? r[1] + ': ' + r[2] : '');
}
function imeTicketCard(c, st) {
  return `<section class="block panel ime-ticket"><div class="bhead"><div><small class="muted">${esc(c.level)} case, ${esc(c.kind)}</small><h2 style="margin-top:2px">${esc(loc(c.title))}</h2></div>
    <div class="row">${st.done ? `<span class="pill ok">${icon('check')} ${st.shown ? 'Solution shown' : 'Case closed'}</span>` : ''}<button class="b sm" data-a="imeHint">${st.hint ? 'Hide the hint' : 'Show a hint'}</button><button class="b sm ghost" data-a="imeSolve">Show the solution</button><button class="b sm ghost" data-a="imeReset">Start again</button></div></div>
    <p class="ime-quote">${esc(loc(c.ticket))}</p><p class="small muted"><b>${esc(loc(c.who))}</b>, ${esc(loc(c.dept))}. Laptop <span class="mono">${esc(c.dev)}</span>. ${esc(loc(c.brief))}</p>
    ${st.hint ? `<p class="why"><b>Hint.</b> ${esc(loc(c.hint))}</p>` : ''}</section>`;
}
function imeSteps(c, st) {
  const s = [[!!st.ev, 'Find the evidence', st.ev ? 'Found: ' + imeEvLabel(c, st, st.ev) : 'Use the toolkit below. When a line, key, service, file or setting explains the fault, select it and press "This explains the fault".'],
    [st.dxOk, 'Name the cause', st.dxOk ? loc(c.o[c.a]) : 'Answer the question below.'], [st.fx === 'ok', 'Fix it and check', st.fx === 'ok' ? 'Fixed, and the laptop proves it.' : 'Choose the fixes, then apply them. The laptop shows what happens next.']];
  return `<ol class="ime-steps">${s.map(([ok, h, d], i) => `<li class="${ok ? 'ok' : ''}"><span class="n">${ok ? icon('check') : i + 1}</span><span><b>${h}</b><small>${esc(d)}</small></span></li>`).join('')}</ol>`;
}
function imeDxView(c, st) {
  return `<section class="block panel"><h3 style="margin-top:0">${icon('help')} 2. ${esc(loc(c.q))}</h3><div class="quiz">${c.o.map((o, i) => `<button class="qo ${st.dx === i ? (i === c.a ? 'right' : 'wrong') : ''}" data-a="imeDx" data-i="${i}" ${st.dxOk ? 'disabled' : ''}>${esc(loc(o))}</button>`).join('')}</div>
    ${st.dx != null ? st.dxOk ? `<p class="why"><b>Correct.</b> ${esc(loc(c.why))}</p>` : `<p class="why no"><b>Not quite.</b> Look again at the evidence, then try another answer.</p>` : ''}</section>`;
}
function imeFixView(c, st) {
  const locked = st.fx === 'ok'; const r = st.res;
  return `<section class="block panel"><h3 style="margin-top:0">${icon('wrench')} 3. What will you do? <small class="muted">Choose every fix you need, and nothing that would make things worse.</small></h3>
    <div class="ime-fix">${c.fix.map((f, i) => { const on = st.pick.includes(i); const res = r && on ? (f[1] === 'no' ? 'bad' : 'ok') : ''; return `<label class="ime-fo ${on ? 'on' : ''} ${locked || (r && r.ok === false && on) ? res : ''}"><input type="checkbox" data-imefix="${i}" ${on ? 'checked' : ''} ${locked ? 'disabled' : ''}><span><b>${esc(loc(f[0]))}</b> <i class="pill">${esc(f[3])}</i>${(locked && on) || (r && !r.ok && on && f[1] === 'no') ? `<small>${esc(loc(f[2]))}</small>` : ''}</span></label>`; }).join('')}</div>
    <div class="row" style="margin-top:10px">${locked ? '' : `<button class="b primary" data-a="imeApply">${icon('play')} Apply and check the laptop</button>`}</div>
    ${r ? r.ok ? `<p class="why"><b>Fixed.</b> The new lines on the laptop prove it: look for the ones marked new in the logs, and the changed settings.</p>` : `<p class="why no"><b>Not fixed yet.</b> ${r.bad.length ? 'At least one choice would make things worse; its reason is shown above.' : esc(loc(r.msg))}</p>` : ''}</section>`;
}
function imeClosed(c, st) {
  const mods = (c.mods || []).map(m => MODULES.find(x => x.id === m)).filter(Boolean);
  return `<section class="block panel ime-closed"><div class="bhead"><h2>${icon('check')} Case closed</h2><div class="row"><button class="b sm" data-a="vGo" data-id="f:${c.id}">${icon('play')} Watch the fix-it video</button><button class="b primary sm" data-a="imeNext">Next case</button></div></div>
    <p class="lede" style="font-size:16px">${esc(loc(c.learn))}</p><h3>The steps, in order</h3><ol class="notes">${c.sol.map(s => `<li>${esc(loc(s))}</li>`).join('')}</ol>
    ${codeBox('In PowerShell, on the device or with Graph', loc(c.cli))}
    ${mods.length ? `<p class="row" style="margin-top:10px">${mods.map(m => `<button class="b sm" data-a="vMod" data-m="${m.id}">${icon('academy')} Read: ${esc(loc(m.title))}</button>`).join('')}</p>` : ''}</section>`;
}
function imeGuide() {
  const flow = [['Check-in', 'Every hour, and at restart'], ['Requirements', 'Not met: Not applicable'], ['Download', 'Delivery Optimization'], ['Install', 'System or user, silent'], ['Exit code', 'Matched to return codes'], ['Detection', 'The real test of success'], ['Status', 'Sent to Intune']];
  return `<section class="block panel ime-guide"><h2 style="margin-top:0">How the IME works, and where to look</h2>
    <ol class="ime-flow">${flow.map(([h, s]) => `<li><b>${h}</b><small>${s}</small></li>`).join('')}<li class="grs"><b>Failed?</b><small>Wait 24 hours (GRS)</small></li></ol>
    <div class="two"><div><h3>Five checks before anything else</h3><ol class="notes">${IME_FIRST.map(x => `<li>${esc(x)}</li>`).join('')}</ol><h3>Timings worth knowing</h3><ul class="notes">${IME_TIMERS.map(x => `<li>${esc(x)}</li>`).join('')}</ul></div>
      <div><h3>The logs</h3><div class="tablewrap"><table class="tbl"><thead><tr><th>Log</th><th>What it records</th></tr></thead><tbody>${IME_STD_LOGS.map(k => `<tr><td class="mono">${k}.log</td><td>${esc(IME_LOGINFO[k][0])}</td></tr>`).join('')}</tbody></table></div>
        <p class="small muted">All in ${esc(IME_LOGDIR)}. AppWorkload.log arrived with Intune service release 2408; on older IME versions, app installs were logged in IntuneManagementExtension.log.</p>
        <h3>The registry</h3><ul class="notes">${IME_REGINFO.map(([k, d]) => `<li><span class="mono">${esc(k)}</span>: ${esc(d)}</li>`).join('')}</ul><p class="small muted">Under ${esc(IME_KEY)}.</p>
        <h3>The folders</h3><ul class="notes">${IME_FOLDERS.map(([k, d]) => `<li><span class="mono">${esc(k)}</span>: ${esc(d)}</li>`).join('')}</ul></div></div>
    <p class="small muted">Log wording changes between IME versions. Search for the key words (the app ID, "exit code", "Detection", "GRS") rather than whole sentences. The logs in this lab are simplified to teach the steps.</p></section>`;
}
VIEWS.ime = () => {
  const I = imeS(); const c = imeCase(); const st = imeCS(c.id); const nd = imeDoneCount();
  const tool = I.tool; const body = { logs: imeLogsView, reg: imeRegView, svc: imeSvcView, files: imeFilesView, intune: imeIntuneView, codes: imeCodesView }[tool](c, st, I);
  return `<div class="page">${missionBar()}
    <div class="bhead"><div><h1>IME lab</h1><p class="sub">Troubleshoot Win32 apps, platform scripts and remediations the way you would at a real desk. Read the Intune Management Extension's logs, the registry and the services on a simulated laptop, find the evidence, name the cause and fix it. Nothing connects to a real device.</p></div>
      <div class="row"><span class="pill ${nd === IME_CASES.length ? 'ok' : 'info'}">${nd} of ${IME_CASES.length} cases closed</span><button class="b sm" data-a="vGo" data-id="x:ime">${icon('play')} How the IME installs an app</button><button class="b sm ${I.guide ? 'on' : ''}" data-a="imeGuide" aria-pressed="${!!I.guide}">${icon('handbook')} Field guide</button></div></div>
    ${I.guide ? imeGuide() : ''}
    <div class="ime-wrap">
      <nav class="ime-cases panel" aria-label="Cases">${LEVELS.map(l => { const L = IME_CASES.filter(x => x.level === l); return L.length ? `<h4>${l}</h4>` + L.map(x => `<button class="${x.id === c.id ? 'on' : ''}" data-a="imeCase" data-c="${x.id}"><span class="tick ${imeDoneId(x.id) ? 'ok' : ''}">${imeDoneId(x.id) ? icon('check') : ''}</span><span><b>${esc(loc(x.title))}</b><small>${esc(x.kind)}</small></span></button>`).join('') : ''; }).join('')}</nav>
      <div class="ime-main">
        <label class="ime-pick"><span class="muted small">Case</span><select id="imePick" aria-label="Choose a case">${LEVELS.map(l => `<optgroup label="${l}">${IME_CASES.filter(x => x.level === l).map(x => `<option value="${x.id}" ${x.id === c.id ? 'selected' : ''}>${imeDoneId(x.id) ? '✓ ' : ''}${esc(loc(x.title))}</option>`).join('')}</optgroup>`).join('')}</select></label>
        ${imeTicketCard(c, st)}
        ${imeSteps(c, st)}
        <section class="ime-kit" aria-label="The laptop"><div class="ime-dev"><span class="ime-dots"><i></i><i></i><i></i></span><b>${icon('laptop')} ${esc(c.dev)}</b><span>Windows 11 Enterprise, 24H2. Remote session as an IT admin.</span></div>
          <div class="ime-tools" role="tablist">${IME_TOOLS.map(([k, l, ic]) => `<button role="tab" class="${tool === k ? 'on' : ''}" aria-selected="${tool === k}" data-a="imeTool" data-t="${k}">${icon(ic)}${l}</button>`).join('')}</div>
          <div class="ime-body">${body}</div>${tool === 'codes' ? '' : imeDetail(c, st, I)}</section>
        <div class="two ime-work">${imeDxView(c, st)}${imeFixView(c, st)}</div>
        ${st.done ? imeClosed(c, st) : ''}
      </div></div></div>`;
};

// ---------- actions ----------
let imeT = null;
const imeSoon = () => { clearTimeout(imeT); imeT = setTimeout(render, 200); };
Object.assign(ACT, {
  imeOpen: el => { if (typeof vStop === 'function') vStop(); imeGoCase(el.dataset.c); go('ime'); },
  imeCase: el => { imeGoCase(el.dataset.c); render(); const m = $('.ime-main'); if (m && m.scrollIntoView && window.innerWidth < 860) try { m.scrollIntoView({ block: 'start' }); } catch (e) { } },
  imeTool: el => { const I = imeS(); I.tool = el.dataset.t; render(); },
  imeLog: el => { const I = imeS(); I.tool = 'logs'; I.log = el.dataset.k; I.sel = ''; I.msg = null; render(); },
  imeSel: el => { const I = imeS(); I.sel = el.dataset.id; I.msg = null; if (el.dataset.key) I.key = el.dataset.key; render(); },
  imePin: () => {
    const I = imeS(), c = imeCase(), st = imeCS(c.id); if (!I.sel) return;
    if (imeClues(c).includes(I.sel)) { st.ev = I.sel; I.msg = null; toast('Evidence found'); imeCheckDone(c); }
    else { st.evTries = (st.evTries || 0) + 1; const l = I.sel.indexOf('L:') === 0 ? imeLogLines(c, st, I.sel.slice(2, I.sel.lastIndexOf(':'))).find(x => x.id === I.sel) : null;
      I.msg = { ok: false, t: (l && imeSev(l.f) === 'e' ? 'That is a symptom: it shows that something failed, not why. Look for the line or setting that explains it.' : 'Not this one: it does not explain the fault.') + (st.evTries >= 2 ? ' Hint: ' + loc(c.hint) : '') }; }
    render();
  },
  imeDx: el => { const c = imeCase(), st = imeCS(c.id); const i = +el.dataset.i; st.dx = i; st.dxOk = i === c.a; if (st.dxOk) toast('Correct'); imeCheckDone(c); render(); },
  imeApply: () => {
    const c = imeCase(), st = imeCS(c.id); if (!st.pick.length) { toast('Tick at least one fix first.'); return; }
    const r = imeCheckFix(c, st.pick); st.tries = (st.tries || 0) + 1; st.res = r; st.fx = r.ok ? 'ok' : 'fail';
    if (r.ok) toast('Fixed: the laptop shows the result'); imeCheckDone(c); render();
  },
  imeHint: () => { const st = imeCS(imeCase().id); st.hint = !st.hint; render(); },
  imeSolve: () => { const c = imeCase(); imeSolveCase(c.id); render(); toast('The solution is filled in: read each step.'); },
  imeReset: () => { imeResetCase(imeCase().id); render(); toast('Back to the start of this case.'); },
  imeNext: () => { const i = IME_CASES.indexOf(imeCase()); const n = IME_CASES.slice(i + 1).concat(IME_CASES.slice(0, i)).find(x => !imeDoneId(x.id)) || IME_CASES[(i + 1) % IME_CASES.length]; imeGoCase(n.id); render(); window.scrollTo({ top: 0 }); },
  imeErr: () => { const I = imeS(); I.err = !I.err; render(); },
  imeCodeGo: el => { const I = imeS(); I.tool = 'codes'; I.code = el.dataset.v; render(); },
  imeGuide: () => { const I = imeS(); I.guide = !I.guide; render(); }
});
ON_CHANGE.push(el => {
  if (el.dataset && el.dataset.imefix != null) { const c = imeCase(), st = imeCS(c.id); if (st.fx === 'ok') return true; const i = +el.dataset.imefix; st.pick = el.checked ? [...new Set(st.pick.concat([i]))].sort((a, b) => a - b) : st.pick.filter(x => x !== i); st.res = null; render(); return true; }
  if (el.id === 'imePick') { imeGoCase(el.value); render(); return true; }
  return false;
});
ON_INPUT.push(el => { if (el.id === 'imeQ') { imeS().q = el.value; imeSoon(); return true; } if (el.id === 'imeCode') { imeS().code = el.value; imeSoon(); return true; } return false; });

// ---------- for the fix-it videos: each case as a ticket ----------
function imeTicket(c) {
  const ids = imeClues(c); const st = { fx: '' };
  const ev = ids.slice(0, 4).map(id => { const t = id.slice(0, 1); if (t === 'L') { const k = id.slice(2, id.lastIndexOf(':')); const l = imeLogLines(c, st, k).find(x => x.id === id); const [, tm] = imeDate(c, l.t); return imeLogMeta(c, k).name + '  ' + tm + '  ' + l.x; } return imeEvLabel(c, st, id); });
  const needs = imeNeeds(c).map(i => c.fix[i]);
  return { id: c.id, prov: 'ime', level: c.level, title: c.title, ticket: c.ticket, evidence: ev.join('\n'), q: c.q, opts: c.o, a: c.a, why: c.why, fix: { portal: needs.map(f => f[0].replace(/\.?$/, '.') + ' ' + f[2]).join(' '), cli: c.cli }, ime: c.id };
}
