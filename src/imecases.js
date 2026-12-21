// ---- imecases.js ----
// The IME lab's cases: real faults with the Intune Management Extension, each on a simulated Windows laptop.
// A case has the user's ticket, the evidence an engineer would find (log files, registry keys, services, files and
// the settings in the Intune admin centre), the cause, and the fixes to choose from. Log lines are "time|flags|text":
// e is an error (red in CMTrace), w a warning (yellow), ! marks a line that explains the fault. Registry keys, files,
// services and settings use c: 1 or '!' for the same. Log wording is simplified from real IME logs and changes
// between IME versions, so the cases teach the steps and the key words to search for, not exact sentences.
const IMR = String.raw;
const IME_SYS = '00000000-0000-0000-0000-000000000000';
const IME_KEY = 'HKLM\\SOFTWARE\\Microsoft\\IntuneManagementExtension';
const IME_W32 = IME_KEY + '\\Win32Apps';
const IME_UNI = 'HKLM\\SOFTWARE\\Microsoft\\Windows\\CurrentVersion\\Uninstall';
const IME_DIR = 'C:\\Program Files (x86)\\Microsoft Intune Management Extension';
const IME_LOGDIR = 'C:\\ProgramData\\Microsoft\\IntuneManagementExtension\\Logs';
const IME_U = { priya: 'e2a41f7c-3b9d-4c58-a7e1-5d26f0b8c934', jordan: '9c3b7e10-4a2f-4d81-b6c5-28e7f1a0d453', aisha: '5f8d2c61-7e3a-49b0-8c14-a6b2e9d07f38',
  sam: '3a7e9b24-c1f5-4d06-9e82-7b40c5d1a6e9', liam: 'b81c4f09-2d6e-4a73-95f0-c3e8a1b7d260', grace: 'd46a2e1b-8c7f-4b39-a2d5-6f1e9c0b7a84' };
const IME_ID = { exp: 'a1c7e2b4-5f3d-4e8a-9b61-2d7c0f9e4a13', pln: 'c4d29a18-6b7e-4f30-8a95-e1b3c7d05f62', vpn: 'e5f13c7a-9d24-4b68-a0e1-6c8b2f4d9a37',
  pl3: '7b2e5d91-3c4f-4a80-b6d7-9e1a2c5f8b04', vcr: '2f9a6c3e-8b1d-4e57-a3c0-d4b7e9f1a826', cr6: '8d4c1a7f-2e9b-4c63-b5a8-f0e3d6c9b172', cr5: '41b7e2d8-6a3c-4f95-8e1d-c7a0b4f6e923',
  rdr: '6e1f8b3c-4d7a-49e2-b0c5-a8d3f2e7c159', scn: 'f7a3d9e1-5b2c-4806-9c4e-1d8b6a3f7e20', sgn: '0c5e7a2d-9f4b-4e31-a6d8-b3c1e5f9a704', des: '3b8e6f2a-1c9d-4b75-8e40-d2a7c5f1b963',
  prn: '4f2a9c6e-8b3d-4a17-9e52-c1d7b0f3a685', fst: '8c1e4b7a-2d9f-4c36-a5e8-f7b0d3c9e214', agt: '2d7f9a3c-6e1b-4d85-b0c4-a9e2f5d7c831', kfp: '9e3b5d17-4c2a-4f68-b1e9-c7d0a2f6e358' };
// A Win32 app's state key, and the uninstall entry an MSI writes.
const imeAppKey = (u, id, rev, code, when) => ({ p: IME_W32 + '\\' + u + '\\' + id + '_' + rev, v: [['EnforcementStateMessage', 'REG_SZ', '{"EnforcementState":' + (code ? 5000 : 1000) + ',"ErrorCode":' + (code || 0) + '}'], ['LastUpdatedTimeUtc', 'REG_SZ', when]] });
const imeUninst = (code, name, ver, extra) => ({ p: IME_UNI + '\\' + code, v: [['DisplayName', 'REG_SZ', name], ['DisplayVersion', 'REG_SZ', ver], ['Publisher', 'REG_SZ', name.indexOf('Microsoft') === 0 ? 'Microsoft Corporation' : 'Contoso Ltd'], ['UninstallString', 'REG_EXPAND_SZ', 'MsiExec.exe /X' + code]].concat(extra || []) });
const IME_RC = '0 Success, 1707 Success, 3010 Soft reboot, 1641 Hard reboot, 1618 Retry';

const IME_CASES = [
  // ---------------------------------------------------------------- BEGINNER
  { id: 'ime1', level: 'Beginner', kind: 'Win32 app', title: 'Installed, but Intune says it failed',
    dev: 'CTS-5CG3141PQZ', who: 'Priya Shah', dept: 'Finance', app: 'Contoso Expenses 4.2.1',
    ticket: '"Company Portal says Contoso Expenses failed to install, but it is on my laptop and opens fine. Finance now has my laptop on their failed installs report. Can you sort it?"',
    brief: 'Contoso Expenses was updated from 4.1 to 4.2.1 last week. It is assigned as Required to the Finance laptops device group.',
    logs: {
      AppWorkload: IMR`
09:41:02||[Win32App][V3Processor] Processing 1 app for user ${IME_SYS} (device, System context).
09:41:02||[Win32App][ActionProcessor] App ${IME_ID.exp}_2 (Contoso Expenses 4.2.1): intent RequiredInstall. Detection: NotDetected. Applicability: Applicable.
09:41:03||[Win32App][ContentManager] Downloading content for ${IME_ID.exp}_2: 38 MB.
09:41:19||[Win32App][ContentManager] Download complete. Hash validated. Decrypted and unzipped to C:\Windows\IMECache\${IME_ID.exp}_2.
09:41:20||[Win32App][ExecutionManager] Launching the installer in the System context: msiexec /i "ContosoExpenses-4.2.1-x64.msi" /qn /norestart
09:42:31||[Win32App][ExecutionManager] Installer process exited. lpExitCode 0
09:42:31||[Win32App][ExecutionManager] Exit code 0 is mapped to Success in the app's return codes.
09:42:31||[Win32App][DetectionActionHandler] Running detection rule 1 of 1: MSI product code {6F2C1B9E-3A41-4D7B-9E25-1C8A4B7D2F10}.
09:42:31|w!|[Win32App][DetectionActionHandler] MSI product code {6F2C1B9E-3A41-4D7B-9E25-1C8A4B7D2F10} is not installed on this device.
09:42:31|e!|[Win32App][DetectionActionHandler] Detection for app ${IME_ID.exp}_2 resulted in: NotDetected.
09:42:31|e!|[Win32App][ReportingManager] App ${IME_ID.exp}_2: install failed, error code 0x87D1041C. The application was not detected after installation completed successfully.
09:42:32||[Win32App][GRSManager] App ${IME_ID.exp}_2 failed. Recording the failure time for the global re-evaluation schedule (GRS).
09:42:32||[Win32App][ReportingManager] Sending status to Intune for 1 app.`,
      IntuneManagementExtension: IMR`
08:58:11||[Agent] Service started.
08:58:12||[Agent] Checking in with Intune.
08:58:13||[Win32App] Got 4 Win32 apps for this device and its signed-in user. Nothing to do.
09:41:01||[Agent] Checking in with Intune: a new app assignment is waiting.
09:41:01||[Win32App] Got 5 Win32 apps for this device and its signed-in user. 1 needs processing.
09:41:02||[Win32App] Handing app ${IME_ID.exp}_2 to the app workload. Details are in AppWorkload.log.
09:42:33||[Agent] Status sent to Intune.` },
    reg: [imeAppKey(IME_SYS, IME_ID.exp, 2, -2016345060, '12/21/2026 09:42:31'),
      { p: IME_W32 + '\\' + IME_SYS + '\\GRS\\XQ7k2N9vR4mT1pL8sW3cZ6yB0hF5jD2gK9nA4eU7iO0=', v: [[IME_ID.exp + '_2', 'REG_SZ', '12/21/2026 09:42:32']] },
      Object.assign(imeUninst('{0B7E4D2A-91C3-4F6E-8D5A-7E2F1C9B3A64}', 'Contoso Expenses', '4.2.1', [['InstallDate', 'REG_SZ', '20261221']]), { c: 1 })],
    cfg: { t: 'Contoso Expenses 4.2.1', ty: 'Windows app (Win32)', path: 'Apps > Windows > Contoso Expenses 4.2.1', rows: [
      ['Program', 'Install command', 'msiexec /i "ContosoExpenses-4.2.1-x64.msi" /qn /norestart'],
      ['Program', 'Uninstall command', 'msiexec /x "{0B7E4D2A-91C3-4F6E-8D5A-7E2F1C9B3A64}" /qn'],
      ['Program', 'Install behavior', 'System'],
      ['Program', 'Return codes', IME_RC],
      ['Requirements', 'Operating system architecture', 'x64'],
      ['Detection rules', 'Rule 1', 'MSI: product code {6F2C1B9E-3A41-4D7B-9E25-1C8A4B7D2F10}', '!'],
      ['Assignments', 'Required', 'Finance laptops (device group)'],
      ['Device install status', 'CTS-5CG3141PQZ', 'Failed: 0x87D1041C']] },
    q: 'Why does Intune say the install failed?',
    o: ['The detection rule still looks for the 4.1 product code, so Intune cannot see 4.2.1 even though it installed', 'The installer failed with error 0x87D1041C', 'The IME service crashed before it could report success', 'The app needs a restart before Intune can detect it'], a: 0,
    why: 'The installer exited with 0, which the return codes map to Success. Then the detection rule looked for product code {6F2C1B9E-3A41-4D7B-9E25-1C8A4B7D2F10}, which belonged to version 4.1. Version 4.2.1 registered a new product code, {0B7E4D2A-91C3-4F6E-8D5A-7E2F1C9B3A64}, in the Uninstall key. Installed but not detected is exactly what 0x87D1041C means: it is Intune\'s own code, not the installer\'s.',
    fix: [['Change the detection rule to the 4.2.1 product code, {0B7E4D2A-91C3-4F6E-8D5A-7E2F1C9B3A64}', 'need', 'The rule now looks for what the installer really writes, so detection says Detected.', 'Intune', 'Still 0x87D1041C: the detection rule is still looking for version 4.1.'],
      ['Uninstall Contoso Expenses from the laptop and let Intune install it again', 'no', 'It would install cleanly, exit with 0 and fail detection again: the rule is the problem, not the install.', 'Laptop'],
      ['Map exit code 0 to Hard reboot in the return codes', 'no', 'Exit code 0 already means success. A hard reboot mapping would restart laptops for nothing.', 'Intune'],
      ['Restart the Intune Management Extension service on the laptop', 'ok', 'Optional: the IME checks in straight away instead of within the hour.', 'Laptop']],
    done: { logs: { AppWorkload: IMR`
10:06:40||[Win32App][V3Processor] Processing 1 app for user ${IME_SYS} (device, System context).
10:06:40||[Win32App][DetectionActionHandler] Running detection rule 1 of 1: MSI product code {0B7E4D2A-91C3-4F6E-8D5A-7E2F1C9B3A64}.
10:06:40||[Win32App][DetectionActionHandler] Product {0B7E4D2A-91C3-4F6E-8D5A-7E2F1C9B3A64} found, version 4.2.1.
10:06:40||[Win32App][DetectionActionHandler] Detection for app ${IME_ID.exp}_2 resulted in: Detected.
10:06:41||[Win32App][ReportingManager] App ${IME_ID.exp}_2: Installed. Nothing to install.` },
      cfg: { 'Rule 1': 'MSI: product code {0B7E4D2A-91C3-4F6E-8D5A-7E2F1C9B3A64}', 'CTS-5CG3141PQZ': 'Installed' },
      reg: { del: [IME_W32 + '\\' + IME_SYS + '\\GRS\\XQ7k2N9vR4mT1pL8sW3cZ6yB0hF5jD2gK9nA4eU7iO0='], set: [imeAppKey(IME_SYS, IME_ID.exp, 2, 0, '12/21/2026 10:06:41')] } },
    again: { log: 'AppWorkload', lines: IMR`
10:06:40||[Win32App][ExecutionManager] Installer process exited. lpExitCode 0
10:06:40|e|[Win32App][DetectionActionHandler] Detection for app ${IME_ID.exp}_2 resulted in: NotDetected.
10:06:40|e|[Win32App][ReportingManager] App ${IME_ID.exp}_2: install failed, error code 0x87D1041C.` },
    hint: 'Compare what the detection rule looks for (Intune admin centre) with what the installer actually wrote (Registry, the Uninstall key). The uninstall command is a clue too.',
    learn: 'Exit code 0 only means the installer did not complain: Intune decides success with the detection rule. An MSI upgrade usually changes the product code, so update the detection rule every time you update the package.',
    sol: ['Logs, AppWorkload.log: the installer exits with 0, then detection says NotDetected and the status is 0x87D1041C.', 'Intune admin centre: the detection rule still uses the 4.1 product code, but the uninstall command already uses the new one.', 'Registry, the Uninstall key: Contoso Expenses 4.2.1 is installed as {0B7E4D2A-91C3-4F6E-8D5A-7E2F1C9B3A64}.', 'Fix: change the detection rule to the new product code. Restart the IME service if you want it checked straight away.'],
    cli: IMR`# Which product code did the installer write?
Get-ItemProperty HKLM:\SOFTWARE\Microsoft\Windows\CurrentVersion\Uninstall\* |
  Where-Object DisplayName -like 'Contoso Expenses*' |
  Select-Object DisplayName, DisplayVersion, PSChildName

# Ask the IME to check in now
Restart-Service -Name IntuneManagementExtension`, mods: ['m51', 'm35'] },

  { id: 'ime2', level: 'Beginner', kind: 'Win32 app', title: 'Everyone has the app except me',
    dev: 'CTS-5CG2287LMN', who: 'Jordan Lee', dept: 'Projects', app: 'Contoso Planner 2.8',
    ticket: '"Everyone in my team got Contoso Planner this morning, but it is not on my laptop and nothing seems to be installing. I need it for a kick-off tomorrow."',
    brief: 'Contoso Planner 2.8 is assigned as Required to the Project Management user group. The packager added it on Friday.',
    logs: {
      AppWorkload: IMR`
10:20:14||[Win32App][V3Processor] Processing 1 app for user ${IME_U.jordan} (Jordan Lee).
10:20:14||[Win32App][ActionProcessor] App ${IME_ID.pln}_1 (Contoso Planner 2.8): intent RequiredInstall. Checking requirements.
10:20:14||[Win32App][ApplicabilityActionHandler] Operating system architecture x64: met.
10:20:14||[Win32App][ApplicabilityActionHandler] Minimum operating system Windows 10 22H2: met. This device runs Windows 11 24H2.
10:20:14|w!|[Win32App][ApplicabilityActionHandler] Disk space: 9,214 MB free on C:, the app requires 20,480 MB. Requirement not met.
10:20:14|w!|[Win32App][ApplicabilityActionHandler] Applicability for app ${IME_ID.pln}_1 resulted in: RequirementsNotMet.
10:20:14||[Win32App][ReportingManager] App ${IME_ID.pln}_1: Not applicable. Nothing will be downloaded or installed.` },
    reg: [{ p: IME_W32 + '\\' + IME_U.jordan + '\\' + IME_ID.pln + '_1', v: [['EnforcementStateMessage', 'REG_SZ', '{"EnforcementState":3000,"ErrorCode":0}'], ['LastUpdatedTimeUtc', 'REG_SZ', '12/21/2026 10:20:14']] }],
    files: [{ p: 'C:\\ (Local Disk)', k: 'drive', s: '9.0 GB free of 118 GB' },
      { p: 'P:\\Packages\\Contoso Planner 2.8\\System requirements.txt', s: '1 KB', d: '12-18-2026 16:02', x: 'Contoso Planner 2.8: system requirements\n\nWindows 10 22H2 or Windows 11, 64-bit\nDisk: 2 GB free (the installer is about 700 MB)\nMemory: 8 GB', c: 1 }],
    cfg: { t: 'Contoso Planner 2.8', ty: 'Windows app (Win32)', path: 'Apps > Windows > Contoso Planner 2.8', rows: [
      ['Program', 'Install command', 'msiexec /i "ContosoPlanner-2.8.msi" /qn /norestart'],
      ['Program', 'Install behavior', 'System'],
      ['Requirements', 'Operating system architecture', 'x64'],
      ['Requirements', 'Minimum operating system', 'Windows 10 22H2'],
      ['Requirements', 'Disk space required (MB)', '20480', '!'],
      ['Detection rules', 'Rule 1', 'MSI: product code {5C8E2A14-7D3B-4F91-B6A0-E2C9D4F7A315}'],
      ['Assignments', 'Required', 'Project Management (user group)'],
      ['Device install status', 'CTS-5CG2287LMN', 'Not applicable']] },
    q: 'Why has Contoso Planner not installed on Jordan\'s laptop?',
    o: ['The disk space requirement says 20,480 MB, about 20 GB, and the laptop has 9 GB free, so the app is Not applicable', 'The download failed because the disk is full', 'Jordan is not in the assignment group', 'The app only supports Windows 11 23H2'], a: 0,
    why: 'The log checks each requirement in turn: architecture and operating system pass, disk space fails. The vendor asks for 2 GB (2,048 MB), but the packager typed 20480. Not applicable means a requirement said no, so nothing downloads. It is not a failure, and the log proves Jordan is assigned, because the app was evaluated at all.',
    fix: [['Correct the disk space requirement to 2048 MB, what the vendor actually asks for', 'need', 'The requirement now matches the app, so every laptop with 2 GB free can install it.', 'Intune', 'Still Not applicable: the requirement still asks for 20,480 MB.'],
      ['Clear 11 GB of files from Jordan\'s laptop', 'no', 'It would get Jordan going, but every other laptop with less than 20 GB free is still blocked by a typo.', 'Laptop'],
      ['Add Jordan to the assignment group again', 'no', 'Jordan is already assigned: the app was evaluated, then filtered out by a requirement.', 'Intune'],
      ['Restart the Intune Management Extension service', 'ok', 'Optional: the requirements are checked again now instead of at the next check-in.', 'Laptop']],
    done: { logs: { AppWorkload: IMR`
11:02:09||[Win32App][ApplicabilityActionHandler] Disk space: 9,214 MB free on C:, the app requires 2,048 MB. Requirement met.
11:02:09||[Win32App][ApplicabilityActionHandler] Applicability for app ${IME_ID.pln}_1 resulted in: Applicable.
11:02:10||[Win32App][ContentManager] Downloading content for ${IME_ID.pln}_1: 214 MB.
11:03:02||[Win32App][ExecutionManager] Launching the installer in the System context: msiexec /i "ContosoPlanner-2.8.msi" /qn /norestart
11:04:17||[Win32App][ExecutionManager] Installer process exited. lpExitCode 0
11:04:17||[Win32App][DetectionActionHandler] Detection for app ${IME_ID.pln}_1 resulted in: Detected.
11:04:17||[Win32App][ReportingManager] App ${IME_ID.pln}_1: Installed.` },
      cfg: { 'Disk space required (MB)': '2048', 'CTS-5CG2287LMN': 'Installed' },
      reg: { set: [imeAppKey(IME_U.jordan, IME_ID.pln, 1, 0, '12/21/2026 11:04:17'), imeUninst('{5C8E2A14-7D3B-4F91-B6A0-E2C9D4F7A315}', 'Contoso Planner', '2.8.0')] } },
    again: { log: 'AppWorkload', lines: IMR`
11:02:09|w|[Win32App][ApplicabilityActionHandler] Disk space: 9,214 MB free on C:, the app requires 20,480 MB. Requirement not met.
11:02:09|w|[Win32App][ApplicabilityActionHandler] Applicability for app ${IME_ID.pln}_1 resulted in: RequirementsNotMet.` },
    hint: 'Open AppWorkload.log and read the requirement checks one by one. Then compare the failing one with what the vendor asks for (Files).',
    learn: 'Not applicable is not a failure: a requirement rule said no. Read the applicability lines in AppWorkload.log, and set requirements to what the app really needs.',
    sol: ['Logs, AppWorkload.log: architecture and OS pass, then the disk space check fails: 9,214 MB free, 20,480 MB required.', 'Files: the vendor asks for 2 GB free.', 'Intune admin centre: Disk space required (MB) is 20480, a typo for 2048.', 'Fix: set the requirement to 2048 MB.'],
    cli: IMR`# Free space on C: in MB
[math]::Round((Get-PSDrive -Name C).Free / 1MB)

# Check the requirements again now
Restart-Service -Name IntuneManagementExtension`, mods: ['m51'] },

  { id: 'ime3', level: 'Beginner', kind: 'Agent', title: 'Nothing installs any more', stale: '12-15',
    dev: 'CTS-5CG1934QRT', who: 'Aisha Khan', dept: 'Marketing', app: 'Every Win32 app',
    ticket: '"None of the apps I ask for in Company Portal install. They sit on Install pending for ever. It started last week. My laptop is otherwise fine."',
    brief: 'Compliance, Wi-Fi and the other policies still arrive on this laptop. Only Win32 apps and scripts are stuck.',
    logs: {
      IntuneManagementExtension: IMR`
12-15 16:40:02||[Agent] Checking in with Intune.
12-15 16:40:03||[Win32App] Got 5 Win32 apps for this device and its signed-in user. Nothing to do.
12-15 17:02:44|w!|[Agent] Service stop requested by the Service Control Manager.
12-15 17:02:45|w!|[Agent] Intune Management Extension stopped.`,
      AppWorkload: IMR`
12-15 16:40:03||[Win32App][V3Processor] Processing 5 apps. All detected: nothing to install.`,
      ClientHealth: IMR`
12-15 09:00:12||[ClientHealth] Health check: the service is running and checking in.`,
      'C:\\ProgramData\\Contoso\\Tools\\SpeedUp.log': IMR`
12-15 17:02:40||Speed-Up Startup v2 starting.
12-15 17:02:41||Stopped and disabled DiagTrack.
12-15 17:02:45|w!|Stopped and disabled IntuneManagementExtension.
12-15 17:02:46||Stopped and disabled MapsBroker.
12-15 17:02:46||Done. Boot should now be faster.
12-21 08:51:10||Speed-Up Startup v2 starting.
12-21 08:51:11||Services already disabled. Done.` },
    svc: { IntuneManagementExtension: ['Stopped', 'Disabled', 1] },
    files: [{ p: 'C:\\ProgramData\\Contoso\\Tools\\SpeedUp-Startup.ps1', s: '1 KB', d: '12-15-2026 16:58', c: 1, x: IMR`# Speed-Up Startup v2: makes laptops boot faster
# Runs at every sign-in from the scheduled task "Contoso Speed-Up"
$slow = 'DiagTrack', 'IntuneManagementExtension', 'MapsBroker'
foreach ($s in $slow) {
    Stop-Service -Name $s -Force -ErrorAction SilentlyContinue
    Set-Service -Name $s -StartupType Disabled
    Add-Content C:\ProgramData\Contoso\Tools\SpeedUp.log "Stopped and disabled $s."
}` },
      { p: 'C:\\Windows\\System32\\Tasks\\Contoso Speed-Up', s: '4 KB', d: '12-15-2026 16:59', x: 'Scheduled task: Contoso Speed-Up\nAuthor: CTS-5CG1934QRT\\tech.temp (local administrator)\nTrigger: at sign-in of any user\nAction: powershell.exe -ExecutionPolicy Bypass -File C:\\ProgramData\\Contoso\\Tools\\SpeedUp-Startup.ps1\nRun with highest privileges: Yes' },
      { p: 'C:\\ProgramData\\Contoso\\Tools\\SpeedUp.log', s: '1 KB', d: '12-21-2026 08:51', log: 'C:\\ProgramData\\Contoso\\Tools\\SpeedUp.log' }],
    cfg: { t: 'CTS-5CG1934QRT', ty: 'Windows device', path: 'Devices > Windows > CTS-5CG1934QRT', rows: [
      ['Overview', 'Compliance', 'Compliant'],
      ['Overview', 'Last check-in', 'Today, 08:52 (MDM)'],
      ['Managed apps', 'Contoso Reader 11', 'Install pending'],
      ['Managed apps', 'Contoso Design Suite 2026', 'Install pending'],
      ['Managed apps', 'Contoso Expenses 4.2.1', 'Installed: last reported 15 Dec']] },
    q: 'Why do Aisha\'s Company Portal installs never start?',
    o: ['The Intune Management Extension service is stopped and disabled, so nothing installs Win32 apps or runs scripts', 'Company Portal is out of date and needs reinstalling', 'The laptop has dropped out of Intune enrolment', 'Delivery Optimization is turned off'], a: 0,
    why: 'The IME is the agent that installs Win32 apps and runs scripts. Its log stops on 15 December at 17:02, and Services shows it Stopped and Disabled. A "speed-up" script, run at every sign-in from a scheduled task a temporary admin account created, disabled it. Compliance and policies still arrive over the MDM channel, which is why the laptop otherwise looks healthy.',
    fix: [['Set the IME service back to Automatic and start it', 'need', 'The IME starts processing the waiting apps straight away.', 'Laptop', 'Nothing changed: the IME is still disabled, and its log still ends on 15 December.'],
      ['Delete the Speed-Up script and its scheduled task', 'need', 'Otherwise it disables the IME again at the next sign-in.', 'Laptop', 'The IME ran for a few minutes, then Aisha signed in again and the scheduled task disabled it once more.'],
      ['Reset the laptop with Autopilot', 'no', 'Half a day of rebuilding for a two-minute fix.', 'Laptop'],
      ['Uninstall and reinstall Company Portal', 'no', 'Company Portal only shows the apps; the IME does the installing.', 'Laptop'],
      ['Find out who created the tech.temp admin account, and remove it', 'ok', 'Good practice: the script needed admin rights to change a service, and nobody should have a spare admin account.', 'Process']],
    done: { svc: { IntuneManagementExtension: ['Running', 'Automatic'] },
      files: { del: ['C:\\ProgramData\\Contoso\\Tools\\SpeedUp-Startup.ps1', 'C:\\Windows\\System32\\Tasks\\Contoso Speed-Up'] },
      logs: { IntuneManagementExtension: IMR`
10:31:15||[Agent] Service started.
10:31:16||[Agent] Checking in with Intune.
10:31:17||[Win32App] Got 7 Win32 apps for this device and its signed-in user. 2 need processing.
10:31:17||[Win32App] Handing 2 apps to the app workload. Details are in AppWorkload.log.`,
        AppWorkload: IMR`
10:31:18||[Win32App][V3Processor] Processing 2 apps for user ${IME_U.aisha} (Aisha Khan).
10:33:40||[Win32App][ReportingManager] App ${IME_ID.rdr}_1 (Contoso Reader 11): Installed.
10:39:02||[Win32App][ReportingManager] App ${IME_ID.des}_1 (Contoso Design Suite 2026): Installed.` },
      cfg: { 'Contoso Reader 11': 'Installed', 'Contoso Design Suite 2026': 'Installed', 'Contoso Expenses 4.2.1': 'Installed' } },
    again: { msg: 'Nothing changed: the IME log still ends on 15 December, and Services still shows it Stopped and Disabled.' },
    hint: 'When nothing at all installs, look at the agent before the apps. Check the date of the last line in IntuneManagementExtension.log, then look at Services.',
    learn: 'If no Win32 app installs, check the IME first: is it running, and when did it last write to its log? A sync from Settings or the admin centre starts an MDM check-in, not an IME one, so the laptop can look healthy while every app waits.',
    sol: ['Logs, IntuneManagementExtension.log: the last lines are from 15 December, when the service was told to stop.', 'Services: Microsoft Intune Management Extension is Stopped and Disabled.', 'Files: SpeedUp-Startup.ps1 disables it at every sign-in, from a scheduled task.', 'Fix: set the service to Automatic and start it, and remove the script and its task.'],
    cli: IMR`Get-Service -Name IntuneManagementExtension | Select-Object Status, StartType

Set-Service -Name IntuneManagementExtension -StartupType Automatic
Start-Service -Name IntuneManagementExtension

Unregister-ScheduledTask -TaskName 'Contoso Speed-Up' -Confirm:$false
Remove-Item C:\ProgramData\Contoso\Tools\SpeedUp-Startup.ps1`, mods: ['m51', 'm35'] },

  // ---------------------------------------------------------------- ENGINEER
  { id: 'ime4', level: 'Engineer', kind: 'Win32 app', title: 'The VPN update failed, but installed',
    dev: 'CTS-5CG2471ABC', who: 'Ella Morris', dept: 'Sales', app: 'Contoso VPN 7.2',
    ticket: '"Intune shows Contoso VPN 7.2 as failed on 40 laptops after last night\'s rollout. People can open the new VPN client, but it will not connect. Nobody was asked to restart." (From the service desk lead)',
    brief: 'Contoso VPN 7.2 is Required for all company laptops. Someone tidied the app\'s settings in Intune on 18 December.',
    logs: {
      AppWorkload: IMR`
08:12:40||[Win32App][ExecutionManager] Launching the installer in the System context: msiexec /i "ContosoVPN-7.2-x64.msi" /qn /norestart
08:13:52||[Win32App][ExecutionManager] Installer process exited. lpExitCode 3010
08:13:52|e!|[Win32App][ExecutionManager] Admin did NOT set mapping for lpExitCode: 3010 of app: ${IME_ID.vpn}_1
08:13:52|e|[Win32App][ExecutionManager] Exit code 3010 is not in the app's return codes, so the install is treated as failed.
08:13:52|e|[Win32App][ReportingManager] App ${IME_ID.vpn}_1: install failed, error code 0x80070BC2.
08:13:52||[Win32App][ExecutionManager] The result is a failure, so no restart prompt is shown.`,
      'EV:Application': IMR`
08:13:50||MsiInstaller 11707: Product: Contoso VPN 7.2 -- Installation completed successfully.
08:13:51|w!|MsiInstaller 1038: Windows Installer requires a system restart. Product: Contoso VPN 7.2. Type of system restart: 1. Reason for restart: 1.
08:13:51||MsiInstaller 1033: Windows Installer installed the product. Product: Contoso VPN 7.2. Version: 7.2.0. Installation success or error status: 3010.
09:02:18|e|ContosoVPN 210: Tunnel driver 7.2 is installed but not loaded. Restart Windows to finish the update.` },
    reg: [imeAppKey(IME_SYS, IME_ID.vpn, 1, -2147021886, '12/21/2026 08:13:52'), imeUninst('{3E9A7C25-6B1F-4D84-A0E7-C5D2B8F1A946}', 'Contoso VPN', '7.2.0')],
    cfg: { t: 'Contoso VPN 7.2', ty: 'Windows app (Win32)', path: 'Apps > Windows > Contoso VPN 7.2', rows: [
      ['App information', 'Last changed', '18 Dec 2026: return codes edited'],
      ['Program', 'Install command', 'msiexec /i "ContosoVPN-7.2-x64.msi" /qn /norestart'],
      ['Program', 'Install behavior', 'System'],
      ['Program', 'Device restart behavior', 'Determine behavior based on return codes'],
      ['Program', 'Return codes', '0 Success, 1707 Success', '!'],
      ['Detection rules', 'Rule 1', 'MSI: product code {3E9A7C25-6B1F-4D84-A0E7-C5D2B8F1A946}'],
      ['Assignments', 'Required', 'All company laptops (device group)'],
      ['Device install status', 'CTS-5CG2471ABC', 'Failed: 0x80070BC2'],
      ['Device install status', 'All devices', '40 failed, 212 installed']] },
    q: 'Why does Intune show the VPN as failed, and why was nobody asked to restart?',
    o: ['The installer returned 3010, success with a restart needed, and 3010 had been removed from the return codes, so Intune treated it as a failure and never prompted a restart', 'The VPN install failed and must be reinstalled on all 40 laptops', '0x80070BC2 means the download was corrupt', 'The /norestart switch is not allowed in Intune install commands'], a: 0,
    why: '3010 is the standard Windows Installer code for "installed, restart required", and the event log confirms the install succeeded. On 18 December the return codes were trimmed to 0 and 1707, so 3010 matched nothing and counted as a failure: 0x80070BC2 is 3010 written as an HRESULT. Because Intune saw a failure, it never ran the restart behaviour, and the new tunnel driver only loads after a restart.',
    fix: [['Add the default return codes back: 3010 Soft reboot, 1641 Hard reboot and 1618 Retry', 'need', 'Future installs that return 3010 count as success and prompt a restart, following the device restart behaviour.', 'Intune', 'People can connect after restarting, but the next VPN update will "fail" the same way: 3010 still has no mapping.'],
      ['Restart the 40 affected laptops: ask the users, or use the Restart device action in Intune', 'need', 'The new tunnel driver loads, and the VPN connects. Detection already finds 7.2, so Intune reports Installed at the next check.', 'Intune', 'Intune now records the right codes, but the 40 users still cannot connect: their tunnel driver has not loaded yet.'],
      ['Remove /norestart from the install command', 'no', 'Windows Installer could then restart laptops in the middle of a meeting, without warning.', 'Intune'],
      ['Add 3010 to the return codes as Success', 'no', 'Intune would say Installed but never prompt a restart, so the VPN would keep failing until people restart on their own.', 'Intune'],
      ['Check Device restart behavior is "Determine behavior based on return codes"', 'ok', 'It already is: that setting is what turns 3010 into a restart prompt.', 'Intune']],
    done: { logs: { AppWorkload: IMR`
10:58:30||[Win32App][DetectionActionHandler] Detection for app ${IME_ID.vpn}_1 resulted in: Detected.
10:58:30||[Win32App][ReportingManager] App ${IME_ID.vpn}_1: Installed.`,
      'EV:Application': IMR`
10:52:44||ContosoVPN 200: Tunnel driver 7.2 loaded.
10:53:10||ContosoVPN 300: Connected to vpn.contoso.example.` },
      cfg: { 'Return codes': IME_RC, 'CTS-5CG2471ABC': 'Installed', 'All devices': '252 installed', 'Last changed': 'Today: return codes restored' },
      reg: { set: [imeAppKey(IME_SYS, IME_ID.vpn, 1, 0, '12/21/2026 10:58:30')] } },
    again: { log: 'EV:Application', lines: IMR`
10:40:02|e|ContosoVPN 210: Tunnel driver 7.2 is installed but not loaded. Restart Windows to finish the update.` },
    hint: 'Read the exit code in AppWorkload.log, then look it up. Compare it with the return codes in the Intune admin centre, and see what Windows Installer says in the event log.',
    learn: 'Keep the five default return codes on every Win32 app: 0 and 1707 Success, 3010 Soft reboot, 1641 Hard reboot, 1618 Retry. An exit code with no mapping counts as a failure, even when the install worked.',
    sol: ['Logs, AppWorkload.log: the installer exits with 3010, and "Admin did NOT set mapping for lpExitCode: 3010".', 'Logs, Event Viewer: Windows Installer says the install completed and needs a restart.', 'Intune admin centre: the return codes were cut down to 0 and 1707 on 18 December.', 'Fix: restore the default return codes, and restart the 40 laptops so the new driver loads.'],
    cli: IMR`# Restart one laptop remotely (Microsoft Graph, Intune)
Connect-MgGraph -Scopes 'DeviceManagementManagedDevices.PrivilegedOperations.All'
$d = Get-MgDeviceManagementManagedDevice -Filter "deviceName eq 'CTS-5CG2471ABC'"
Restart-MgDeviceManagementManagedDeviceNow -ManagedDeviceId $d.Id

# On the laptop: is a restart pending?
Test-Path 'HKLM:\SOFTWARE\Microsoft\Windows\CurrentVersion\Component Based Servicing\RebootPending'`, mods: ['m51'] },

  { id: 'ime5', level: 'Engineer', kind: 'Win32 app', title: 'Fails with 1603, only on new laptops',
    dev: 'CTS-5CG4102XYZ', who: 'Noah Clarke', dept: 'Operations', app: 'Contoso Planner 3.0',
    ticket: '"Contoso Planner 3.0 installs fine on our older laptops but fails on every one from this month\'s delivery. Intune shows 0x80070643." (From the desktop team)',
    brief: 'The new laptops came from the supplier with a fresh Windows 11 image. The older ones were built from the company\'s old image.',
    logs: {
      AppWorkload: IMR`
11:15:01||[Win32App][ExecutionManager] Launching the installer in the System context: msiexec /i "ContosoPlanner-3.0-x64.msi" /qn /norestart /l*v "C:\Windows\Temp\ContosoPlanner-3.0.log"
11:15:04||[Win32App][ExecutionManager] Installer process exited. lpExitCode 1603
11:15:04|e|[Win32App][ExecutionManager] Admin did NOT set mapping for lpExitCode: 1603 of app: ${IME_ID.pl3}_1
11:15:04|e|[Win32App][ReportingManager] App ${IME_ID.pl3}_1: install failed, error code 0x80070643.`,
      'C:\\Windows\\Temp\\ContosoPlanner-3.0.log': IMR`
11:15:02||=== Verbose logging started: 12/21/2026 11:15:02  Build type: SHIP UNICODE 5.00.10011.00  Calling process: C:\Windows\System32\msiexec.exe ===
11:15:02||Action start 11:15:02: INSTALL.
11:15:02||Action start 11:15:02: AppSearch.
11:15:02||Action ended 11:15:02: AppSearch. Return value 1.
11:15:02||Action start 11:15:02: LaunchConditions.
11:15:03|e!|MSI (s) (5C:A8) [11:15:03:026]: Product: Contoso Planner 3.0 -- This application requires the Microsoft Visual C++ 2015-2022 Redistributable (x64). Install it, then run setup again.
11:15:03|e!|Action ended 11:15:03: LaunchConditions. Return value 3.
11:15:03||Action ended 11:15:03: INSTALL. Return value 3.
11:15:04||MSI (s) (5C:A8) [11:15:04:102]: Product: Contoso Planner 3.0 -- Installation failed.
11:15:04||MSI (s) (5C:A8) [11:15:04:103]: Windows Installer installed the product. Product Name: Contoso Planner. Product Version: 3.0. Product Language: 1033. Manufacturer: Contoso Ltd. Installation success or error status: 1603.
11:15:04||=== Verbose logging stopped: 12/21/2026 11:15:04 ===` },
    reg: [imeAppKey(IME_SYS, IME_ID.pl3, 1, -2147023293, '12/21/2026 11:15:04')],
    files: [{ p: 'C:\\Windows\\Temp\\ContosoPlanner-3.0.log', s: '212 KB', d: '12-21-2026 11:15', log: 'C:\\Windows\\Temp\\ContosoPlanner-3.0.log' }],
    cfg: { t: 'Contoso Planner 3.0', ty: 'Windows app (Win32)', path: 'Apps > Windows > Contoso Planner 3.0', rows: [
      ['Program', 'Install command', 'msiexec /i "ContosoPlanner-3.0-x64.msi" /qn /norestart /l*v "C:\\Windows\\Temp\\ContosoPlanner-3.0.log"'],
      ['Program', 'Install behavior', 'System'],
      ['Program', 'Return codes', IME_RC],
      ['Dependencies', 'Dependencies', 'None'],
      ['Assignments', 'Required', 'All company laptops (device group)'],
      ['Device install status', 'CTS-5CG4102XYZ', 'Failed: 0x80070643'],
      ['Other apps in this tenant', 'Microsoft Visual C++ 2015-2022 Redistributable (x64)', 'Windows app (Win32), no assignments']] },
    q: 'Why does Contoso Planner 3.0 fail on the new laptops?',
    o: ['The MSI\'s launch condition needs the Visual C++ 2015-2022 runtime, which the new laptops do not have, so setup stops with 1603', '1603 means the download was corrupted', 'The install runs as System, and System is not allowed to install MSIs', 'The new laptops need a restart before any app can install'], a: 0,
    why: '1603 only says that an MSI failed. The verbose MSI log says why: search it for "Return value 3" and read the lines just above. The LaunchConditions action failed because the Visual C++ runtime is missing. The old image included it; the supplier\'s new image does not.',
    fix: [['Add the Visual C++ 2015-2022 Redistributable (x64) app as a dependency of Contoso Planner 3.0, set to install automatically', 'need', 'Intune installs the runtime first wherever it is missing, then Planner.', 'Intune', 'Planner still fails on the new laptops: the MSI log shows the same LaunchConditions failure.'],
      ['Install the runtime by hand on each new laptop', 'no', 'It works once, but every future laptop fails until someone remembers.', 'Laptop'],
      ['Change the install behaviour to User', 'no', 'The MSI installs for the whole machine. As the user it would fail for lack of rights, and the runtime would still be missing.', 'Intune'],
      ['Keep the /l*v logging in the install command', 'ok', 'A good habit: without the verbose log you would only have 1603.', 'Intune']],
    done: { logs: { AppWorkload: IMR`
11:48:20||[Win32App][DependencyManager] App ${IME_ID.pl3}_1 depends on ${IME_ID.vcr}_1 (Microsoft Visual C++ 2015-2022 Redistributable (x64)), set to install automatically.
11:48:20||[Win32App][DetectionActionHandler] Dependency ${IME_ID.vcr}_1: NotDetected. Installing it first.
11:48:41||[Win32App][ExecutionManager] Installer process exited. lpExitCode 0
11:48:41||[Win32App][DetectionActionHandler] Detection for app ${IME_ID.vcr}_1 resulted in: Detected.
11:48:42||[Win32App][ExecutionManager] Launching the installer in the System context: msiexec /i "ContosoPlanner-3.0-x64.msi" /qn /norestart /l*v "C:\Windows\Temp\ContosoPlanner-3.0.log"
11:49:55||[Win32App][ExecutionManager] Installer process exited. lpExitCode 0
11:49:55||[Win32App][DetectionActionHandler] Detection for app ${IME_ID.pl3}_1 resulted in: Detected.
11:49:55||[Win32App][ReportingManager] App ${IME_ID.pl3}_1: Installed.` },
      cfg: { Dependencies: 'Microsoft Visual C++ 2015-2022 Redistributable (x64): automatically install', 'CTS-5CG4102XYZ': 'Installed', 'Microsoft Visual C++ 2015-2022 Redistributable (x64)': 'Windows app (Win32), a dependency of Contoso Planner 3.0' },
      reg: { set: [imeAppKey(IME_SYS, IME_ID.pl3, 1, 0, '12/21/2026 11:49:55'), imeUninst('{D2B7F046-1E8C-4A59-9C3D-7F0A5E2B8C61}', 'Contoso Planner', '3.0.0'), { p: IME_UNI + '\\{F1A6C3E9-2B7D-4058-9E41-A3C8D5B0F726}', v: [['DisplayName', 'REG_SZ', 'Microsoft Visual C++ 2015-2022 Redistributable (x64)'], ['Publisher', 'REG_SZ', 'Microsoft Corporation']] }] } },
    again: { log: 'C:\\Windows\\Temp\\ContosoPlanner-3.0.log', lines: IMR`
11:48:31|e|MSI (s) (6A:10) [11:48:31:540]: Product: Contoso Planner 3.0 -- This application requires the Microsoft Visual C++ 2015-2022 Redistributable (x64). Install it, then run setup again.
11:48:31|e|Action ended 11:48:31: LaunchConditions. Return value 3.` },
    hint: 'The exit code tells you that an MSI failed, not why. Open the MSI\'s own log (Files or Logs) and search for "return value 3".',
    learn: 'For any MSI failure, read the verbose log: search for "Return value 3" and read the lines above it. When an app needs a runtime, make the runtime its own Win32 app and add it as a dependency, set to install automatically.',
    sol: ['Logs, AppWorkload.log: the installer exits with 1603 (0x80070643).', 'Logs, ContosoPlanner-3.0.log: LaunchConditions returns value 3, because the Visual C++ 2015-2022 runtime is missing.', 'Intune admin centre: the runtime already exists as a Win32 app, but Planner has no dependencies.', 'Fix: add the runtime as a dependency, set to install automatically.'],
    cli: IMR`# Is the Visual C++ runtime installed?
Get-ItemProperty HKLM:\SOFTWARE\Microsoft\Windows\CurrentVersion\Uninstall\* |
  Where-Object DisplayName -like 'Microsoft Visual C++ 2015-2022*' |
  Select-Object DisplayName, DisplayVersion

# Find the reason in an MSI log
Select-String -Path C:\Windows\Temp\ContosoPlanner-3.0.log -Pattern 'Return value 3' -Context 3,0`, mods: ['m51', 'm35'] },

  { id: 'ime6', level: 'Engineer', kind: 'Win32 app', title: 'The upgrade fails on half the team',
    dev: 'CTS-5CG2219DEF', who: 'Daniel Brooks', dept: 'Sales', app: 'Contoso CRM 6.0',
    ticket: '"We pushed Contoso CRM 6.0 to the sales team yesterday. About half of them have it; the rest get 0x80070666 and are still on the old version." (From the sales operations lead)',
    brief: 'Contoso CRM 5.4 was deployed by Intune as a Win32 app last year. Its assignment was removed on 1 December. The vendor\'s notes say 6.0 is a minor upgrade.',
    logs: {
      AppWorkload: IMR`
13:05:11||[Win32App][ExecutionManager] Launching the installer in the System context: msiexec /i "ContosoCRM-6.0.msi" /qn /norestart /l*v "C:\Windows\Temp\ContosoCRM-6.0.log"
13:05:14||[Win32App][ExecutionManager] Installer process exited. lpExitCode 1638
13:05:14|e|[Win32App][ExecutionManager] Admin did NOT set mapping for lpExitCode: 1638 of app: ${IME_ID.cr6}_1
13:05:14|e|[Win32App][ReportingManager] App ${IME_ID.cr6}_1: install failed, error code 0x80070666.`,
      'C:\\Windows\\Temp\\ContosoCRM-6.0.log': IMR`
13:05:12||=== Verbose logging started: 12/21/2026 13:05:12  Build type: SHIP UNICODE 5.00.10011.00  Calling process: C:\Windows\System32\msiexec.exe ===
13:05:12||MSI (s) (A0:14) [13:05:12:557]: Product {9A3E5C71-2B8D-4F06-A1C4-7E9B2D5F8C30} is already installed, version 5.4.2.
13:05:13|e!|MSI (s) (A0:14) [13:05:13:002]: Product: Contoso CRM 6.0 -- Another version of this product is already installed. Installation of this version cannot continue. To configure or remove the existing version of this product, use Add/Remove Programs on the Control Panel.
13:05:13|e|MSI (s) (A0:14) [13:05:13:004]: Product: Contoso CRM 6.0 -- Installation failed.
13:05:14||MSI (s) (A0:14) [13:05:14:011]: Windows Installer installed the product. Product Name: Contoso CRM. Product Version: 6.0. Product Language: 1033. Manufacturer: Contoso Ltd. Installation success or error status: 1638.
13:05:14||=== Verbose logging stopped: 12/21/2026 13:05:14 ===` },
    reg: [imeAppKey(IME_SYS, IME_ID.cr6, 1, -2147023258, '12/21/2026 13:05:14'), Object.assign(imeUninst('{9A3E5C71-2B8D-4F06-A1C4-7E9B2D5F8C30}', 'Contoso CRM', '5.4.2', [['InstallDate', 'REG_SZ', '20250311']]), { c: 1 })],
    files: [{ p: 'C:\\Windows\\Temp\\ContosoCRM-6.0.log', s: '96 KB', d: '12-21-2026 13:05', log: 'C:\\Windows\\Temp\\ContosoCRM-6.0.log' }],
    cfg: { t: 'Contoso CRM 6.0', ty: 'Windows app (Win32)', path: 'Apps > Windows > Contoso CRM 6.0', rows: [
      ['Program', 'Install command', 'msiexec /i "ContosoCRM-6.0.msi" /qn /norestart /l*v "C:\\Windows\\Temp\\ContosoCRM-6.0.log"'],
      ['Program', 'Return codes', IME_RC],
      ['Supersedence', 'Supersedence', 'None', '!'],
      ['Assignments', 'Required', 'Sales laptops (device group)'],
      ['Device install status', 'CTS-5CG2219DEF', 'Failed: 0x80070666'],
      ['Other apps in this tenant', 'Contoso CRM 5.4', 'Windows app (Win32), no assignments since 1 Dec, uninstall command msiexec /x "{9A3E5C71-2B8D-4F06-A1C4-7E9B2D5F8C30}" /qn']] },
    q: 'Why does 6.0 fail on half the sales team?',
    o: ['Laptops that still have 5.4 block the 6.0 MSI with 1638, and nothing removes the old version first', '0x80070666 means the user cancelled the install', 'The 6.0 package is corrupt and must be uploaded again', '1638 means another install was running, so Intune will retry it'], a: 0,
    why: '1638 is "another version of this product is already installed". The registry shows Contoso CRM 5.4.2 on this laptop, under the same product code the 6.0 MSI uses, so 6.0 cannot install over it; the laptops where it worked never had 5.4. Do not confuse it with 1618, "another installation is in progress", which Intune retries.',
    fix: [['Set 6.0 to supersede the Contoso CRM 5.4 app, with Uninstall previous version set to Yes', 'need', 'Intune runs 5.4\'s uninstall command first, then installs 6.0, on every laptop that still has 5.4.', 'Intune', 'Still 1638: Contoso CRM 5.4 is still installed on this laptop.'],
      ['Add 1638 to the return codes as Retry', 'no', 'Retrying never helps: 5.4 is still there every time.', 'Intune'],
      ['Add 1638 to the return codes as Success', 'no', 'That hides the problem: people keep 5.4 while Intune says 6.0 is installed.', 'Intune'],
      ['Pilot the supersedence on two laptops before the whole team', 'ok', 'Good practice: it proves 5.4\'s uninstall command really works first.', 'Process']],
    done: { logs: { AppWorkload: IMR`
14:10:02||[Win32App][SupersedenceManager] App ${IME_ID.cr6}_1 supersedes ${IME_ID.cr5}_1 (Contoso CRM 5.4) with uninstall. Removing the old version first.
14:10:02||[Win32App][ExecutionManager] Launching the uninstall in the System context: msiexec /x "{9A3E5C71-2B8D-4F06-A1C4-7E9B2D5F8C30}" /qn
14:10:35||[Win32App][ExecutionManager] Uninstall process exited. lpExitCode 0
14:10:35||[Win32App][DetectionActionHandler] Detection for app ${IME_ID.cr5}_1 resulted in: NotDetected. The old version is gone.
14:10:36||[Win32App][ExecutionManager] Launching the installer in the System context: msiexec /i "ContosoCRM-6.0.msi" /qn /norestart /l*v "C:\Windows\Temp\ContosoCRM-6.0.log"
14:12:01||[Win32App][ExecutionManager] Installer process exited. lpExitCode 0
14:12:01||[Win32App][DetectionActionHandler] Detection for app ${IME_ID.cr6}_1 resulted in: Detected.
14:12:01||[Win32App][ReportingManager] App ${IME_ID.cr6}_1: Installed.` },
      cfg: { Supersedence: 'Supersedes Contoso CRM 5.4, Uninstall previous version: Yes', 'CTS-5CG2219DEF': 'Installed' },
      reg: { set: [imeAppKey(IME_SYS, IME_ID.cr6, 1, 0, '12/21/2026 14:12:01'), imeUninst('{9A3E5C71-2B8D-4F06-A1C4-7E9B2D5F8C30}', 'Contoso CRM', '6.0.0', [['InstallDate', 'REG_SZ', '20261221']])] } },
    again: { log: 'AppWorkload', lines: IMR`
14:10:04||[Win32App][ExecutionManager] Installer process exited. lpExitCode 1638
14:10:04|e|[Win32App][ReportingManager] App ${IME_ID.cr6}_1: install failed, error code 0x80070666.` },
    hint: 'Look the exit code up, then read the MSI log. What is already on this laptop? Check the Uninstall key in the registry.',
    learn: 'When a new version cannot install over an old one, use supersedence with Uninstall previous version, rather than retry codes. And learn the difference: 1618 is "busy, try again", 1638 is "another version is in the way".',
    sol: ['Logs, AppWorkload.log: exit code 1638 (0x80070666).', 'Logs, ContosoCRM-6.0.log: another version of this product is already installed.', 'Registry, the Uninstall key: Contoso CRM 5.4.2 is still there.', 'Fix: make 6.0 supersede the 5.4 app, with Uninstall previous version set to Yes.'],
    cli: IMR`# Which version is installed?
Get-ItemProperty HKLM:\SOFTWARE\Microsoft\Windows\CurrentVersion\Uninstall\* |
  Where-Object DisplayName -eq 'Contoso CRM' |
  Select-Object DisplayVersion, PSChildName, InstallDate`, mods: ['m51'] },

  { id: 'ime7', level: 'Engineer', kind: 'Win32 app', title: 'It only installs for admins',
    dev: 'CTS-5CG3058GHI', who: 'Liam Walsh', dept: 'Legal', app: 'Contoso Reader 11',
    ticket: '"Contoso Reader fails for the whole Legal team. It worked perfectly when IT tested it last week." (From Liam, team lead)',
    brief: 'Contoso Reader 11 is Required for the Legal user group. It was tested on 12 December by a member of IT.',
    logs: {
      AppWorkload: IMR`
09:12:33||[Win32App][V3Processor] Processing 1 app for user ${IME_U.liam} (Liam Walsh).
09:12:40|w!|[Win32App][ExecutionManager] Launching the installer in the user's session, as the signed-in user (install behavior: User): msiexec /i "ContosoReader-11.msi" ALLUSERS=1 /qn /l*v "%TEMP%\ContosoReader-11.log"
09:12:44||[Win32App][ExecutionManager] Installer process exited. lpExitCode 1603
09:12:44|e|[Win32App][ExecutionManager] Admin did NOT set mapping for lpExitCode: 1603 of app: ${IME_ID.rdr}_1
09:12:44|e|[Win32App][ReportingManager] App ${IME_ID.rdr}_1: install failed, error code 0x80070643.`,
      'C:\\Users\\liam.walsh\\AppData\\Local\\Temp\\ContosoReader-11.log': IMR`
09:12:41||=== Verbose logging started: 12/21/2026 09:12:41  Build type: SHIP UNICODE 5.00.10011.00  Calling process: C:\Windows\System32\msiexec.exe ===
09:12:41||MSI (s) (7C:30) [09:12:41:211]: The user is not an administrator. Running with the user's own rights.
09:12:42||Action start 09:12:42: InstallValidate.
09:12:43|e!|MSI (s) (7C:30) [09:12:43:870]: Product: Contoso Reader 11 -- Error 1925. You do not have sufficient privileges to complete this installation for all users of the machine. Log on as administrator and then retry this installation.
09:12:43|e|Action ended 09:12:43: InstallValidate. Return value 3.
09:12:44||MSI (s) (7C:30) [09:12:44:015]: Windows Installer installed the product. Product Name: Contoso Reader. Product Version: 11.0. Product Language: 1033. Manufacturer: Contoso Ltd. Installation success or error status: 1603.
09:12:44||=== Verbose logging stopped: 12/21/2026 09:12:44 ===` },
    reg: [imeAppKey(IME_U.liam, IME_ID.rdr, 1, -2147023293, '12/21/2026 09:12:44')],
    files: [{ p: 'C:\\Users\\liam.walsh\\AppData\\Local\\Temp\\ContosoReader-11.log', s: '58 KB', d: '12-21-2026 09:12', log: 'C:\\Users\\liam.walsh\\AppData\\Local\\Temp\\ContosoReader-11.log' }],
    cfg: { t: 'Contoso Reader 11', ty: 'Windows app (Win32)', path: 'Apps > Windows > Contoso Reader 11', rows: [
      ['App information', 'Notes', 'Tested by it.admin (local administrator) on 12 Dec'],
      ['Program', 'Install command', 'msiexec /i "ContosoReader-11.msi" ALLUSERS=1 /qn /l*v "%TEMP%\\ContosoReader-11.log"'],
      ['Program', 'Install behavior', 'User', '!'],
      ['Program', 'Return codes', IME_RC],
      ['Detection rules', 'Rule 1', 'File: C:\\Program Files\\Contoso\\Reader\\Reader.exe exists'],
      ['Assignments', 'Required', 'Legal (user group)'],
      ['Device install status', 'CTS-5CG3058GHI', 'Failed: 0x80070643']] },
    q: 'Why does Contoso Reader fail for everyone except IT?',
    o: ['It installs as the user, but the MSI installs for all users of the machine, which needs admin rights that standard users do not have', 'The users\' accounts are locked', 'The MSI needs a transform file', '1603 means the laptops need a restart'], a: 0,
    why: 'Install behavior User runs the installer as the signed-in person. ALLUSERS=1 and C:\\Program Files need admin rights, so Windows Installer stops with Error 1925 and returns 1603. It worked in testing because the tester was a local administrator. Apps that install for the whole machine install as System.',
    fix: [['Change Install behavior to System', 'need', 'System has the rights to install for every user of the laptop.', 'Intune', 'Still Error 1925: the installer still runs with Liam\'s own rights.'],
      ['Make the Legal team local administrators', 'no', 'Never: it hands every user the keys to the laptop, which is what LAPS and EPM exist to avoid.', 'Laptop'],
      ['Add 1603 to the return codes as Retry', 'no', 'It fails the same way every time.', 'Intune'],
      ['Test every new package as a standard user and as System before it goes live', 'ok', 'It would have caught this before the rollout.', 'Process']],
    done: { logs: { AppWorkload: IMR`
10:05:19||[Win32App][ExecutionManager] Launching the installer in the System context: msiexec /i "ContosoReader-11.msi" ALLUSERS=1 /qn /l*v "C:\Windows\Temp\ContosoReader-11.log"
10:06:02||[Win32App][ExecutionManager] Installer process exited. lpExitCode 0
10:06:02||[Win32App][DetectionActionHandler] Detection for app ${IME_ID.rdr}_1 resulted in: Detected.
10:06:02||[Win32App][ReportingManager] App ${IME_ID.rdr}_1: Installed.` },
      cfg: { 'Install behavior': 'System', 'Install command': 'msiexec /i "ContosoReader-11.msi" ALLUSERS=1 /qn /l*v "C:\\Windows\\Temp\\ContosoReader-11.log"', 'CTS-5CG3058GHI': 'Installed' },
      reg: { set: [imeAppKey(IME_U.liam, IME_ID.rdr, 1, 0, '12/21/2026 10:06:02'), imeUninst('{B5D1E8A3-2C7F-4096-8E4B-1A9C6F3D7E52}', 'Contoso Reader', '11.0.0')] } },
    again: { log: 'C:\\Users\\liam.walsh\\AppData\\Local\\Temp\\ContosoReader-11.log', lines: IMR`
10:05:24|e|MSI (s) (51:2C) [10:05:24:331]: Product: Contoso Reader 11 -- Error 1925. You do not have sufficient privileges to complete this installation for all users of the machine. Log on as administrator and then retry this installation.` },
    hint: 'Which account does the installer run as? AppWorkload.log says, and so does Install behavior in Intune. Then read the MSI log in the user\'s Temp folder.',
    learn: 'Install behavior decides whose rights the installer has. Apps that install for the whole machine use System; User is only for apps that install into the user\'s own profile. Always test as a standard user and as System, never only as an admin.',
    sol: ['Logs, AppWorkload.log: the installer runs in the user\'s session, as Liam, and exits with 1603.', 'Logs, the MSI log in Liam\'s Temp folder: Error 1925, insufficient privileges to install for all users.', 'Intune admin centre: Install behavior is User, and the tester was a local admin.', 'Fix: change Install behavior to System.'],
    cli: IMR`# Test an install as System on a test laptop (Sysinternals PsExec)
psexec.exe -s -i cmd.exe
msiexec /i "ContosoReader-11.msi" ALLUSERS=1 /qn /l*v C:\Windows\Temp\ContosoReader-11.log

# Am I an administrator?
([Security.Principal.WindowsPrincipal][Security.Principal.WindowsIdentity]::GetCurrent()).IsInRole('Administrators')`, mods: ['m51'] },

  { id: 'ime8', level: 'Engineer', kind: 'Win32 app', title: 'Fixed, but it will not try again',
    dev: 'CTS-5CG3376KLM', who: 'Sam Taylor', dept: 'Operations', app: 'Contoso Expenses 4.2.1',
    ticket: '"Contoso Expenses failed on my laptop yesterday afternoon because my disk was full. I have cleared 30 GB since then, but it still has not installed. Expenses are due today."',
    brief: 'Contoso Expenses 4.2.1 is Required for the Operations user group. The detection rule is correct.',
    logs: {
      AppWorkload: IMR`
12-20 14:02:10||[Win32App][ContentManager] Downloading content for ${IME_ID.exp}_2: 38 MB.
12-20 14:02:11|e|[Win32App][ContentManager] Cannot save the content to C:\Program Files (x86)\Microsoft Intune Management Extension\Content\Incoming: there is not enough space on the disk (0x80070070).
12-20 14:02:11|e|[Win32App][ReportingManager] App ${IME_ID.exp}_2: install failed, error code 0x80070070.
12-20 14:02:12||[Win32App][GRSManager] App ${IME_ID.exp}_2 failed. Recording the failure time for the global re-evaluation schedule (GRS).
12-21 09:30:01||[Win32App][V3Processor] Processing 1 app for user ${IME_U.sam} (Sam Taylor).
12-21 09:30:01|w!|[Win32App][GRSManager] App ${IME_ID.exp}_2 is still in GRS. Last failure 12/20/2026 14:02:12. It will not be retried until 24 hours have passed.
12-21 09:30:01|w|[Win32App][ActionProcessor] App ${IME_ID.exp}_2 skipped: waiting for GRS to expire.` },
    reg: [imeAppKey(IME_U.sam, IME_ID.exp, 2, -2147024784, '12/20/2026 14:02:11'),
      { p: IME_W32 + '\\' + IME_U.sam + '\\GRS\\bH3pW8qL1zN6vT4kR9mC2xF7sD0jG5yA8eU3iK6oP1c=', v: [[IME_ID.exp + '_2', 'REG_SZ', '12/20/2026 14:02:12']], c: 1 },
      imeAppKey(IME_U.sam, '5a2c8e17-3f9b-4d60-a4c2-e8b1d7f3c095', 1, 0, '12/02/2026 10:14:51')],
    files: [{ p: 'C:\\ (Local Disk)', k: 'drive', s: '38.1 GB free of 237 GB' }],
    cfg: { t: 'Contoso Expenses 4.2.1', ty: 'Windows app (Win32)', path: 'Apps > Windows > Contoso Expenses 4.2.1', rows: [
      ['Detection rules', 'Rule 1', 'MSI: product code {0B7E4D2A-91C3-4F6E-8D5A-7E2F1C9B3A64}'],
      ['Assignments', 'Required', 'Operations (user group)'],
      ['Device install status', 'CTS-5CG3376KLM', 'Failed: 0x80070070, 20 Dec 14:02']] },
    q: 'Sam has freed up space. Why has Contoso Expenses not tried again?',
    o: ['After the failure, the IME holds the app in its global re-evaluation schedule (GRS) for 24 hours before trying again', 'The disk is still full', 'Sam was removed from the assignment group', 'The content in IMECache is corrupt and must be deleted'], a: 0,
    why: 'The log says it plainly: the app is still in GRS, with yesterday\'s failure time. After a failure the IME waits 24 hours, then retries at its next evaluation of the app, so it can take 24 to 32 hours. The cause is already fixed, so it is safe to clear the wait.',
    fix: [['Delete the app\'s key and its GRS key under Win32Apps for Sam\'s user ID', 'need', 'They hold the failure and the 24-hour timer. With them gone, the IME treats the app as never tried.', 'Laptop', 'The IME checked in, but the log still says the app is in GRS: the timer is still in the registry.'],
      ['Restart the Intune Management Extension service', 'need', 'The IME checks in straight away and evaluates the app again.', 'Laptop', 'The keys are gone, but nothing has happened yet: the IME has not checked in since.'],
      ['Sync the laptop from the Intune admin centre', 'no', 'That starts an MDM check-in, not an IME one, and GRS would still hold the app.', 'Intune'],
      ['Delete the whole IntuneManagementExtension registry key', 'no', 'It resets every app and script on the laptop: a sledgehammer for one app.', 'Laptop']],
    done: { logs: { IntuneManagementExtension: IMR`
10:15:31||[Agent] Service started.
10:15:32||[Agent] Checking in with Intune.
10:15:33||[Win32App] Handing app ${IME_ID.exp}_2 to the app workload. Details are in AppWorkload.log.`,
      AppWorkload: IMR`
10:15:33||[Win32App][V3Processor] Processing 1 app for user ${IME_U.sam} (Sam Taylor).
10:15:33||[Win32App][GRSManager] No GRS entry for app ${IME_ID.exp}_2. Evaluating it now.
10:15:34||[Win32App][ContentManager] Downloading content for ${IME_ID.exp}_2: 38 MB.
10:15:49||[Win32App][ExecutionManager] Launching the installer in the System context: msiexec /i "ContosoExpenses-4.2.1-x64.msi" /qn /norestart
10:16:58||[Win32App][ExecutionManager] Installer process exited. lpExitCode 0
10:16:58||[Win32App][DetectionActionHandler] Detection for app ${IME_ID.exp}_2 resulted in: Detected.
10:16:58||[Win32App][ReportingManager] App ${IME_ID.exp}_2: Installed.` },
      cfg: { 'CTS-5CG3376KLM': 'Installed' },
      reg: { del: [IME_W32 + '\\' + IME_U.sam + '\\GRS\\bH3pW8qL1zN6vT4kR9mC2xF7sD0jG5yA8eU3iK6oP1c='], set: [imeAppKey(IME_U.sam, IME_ID.exp, 2, 0, '12/21/2026 10:16:58'), imeUninst('{0B7E4D2A-91C3-4F6E-8D5A-7E2F1C9B3A64}', 'Contoso Expenses', '4.2.1')] } },
    again: { log: 'AppWorkload', lines: IMR`
10:15:33|w|[Win32App][GRSManager] App ${IME_ID.exp}_2 is still in GRS. Last failure 12/20/2026 14:02:12. It will not be retried until 24 hours have passed.` },
    hint: 'Find the newest lines in AppWorkload.log: what is the IME waiting for? Then look under Win32Apps for Sam\'s user ID in the registry.',
    learn: 'After a failure the IME waits 24 hours before it retries (the global re-evaluation schedule), and in practice 24 to 32 hours. Fix the cause first. Then, if you cannot wait, delete the app\'s key and its GRS key and restart the IME service.',
    sol: ['Logs, AppWorkload.log: the app is still in GRS, with yesterday\'s failure time.', 'Registry: Win32Apps, Sam\'s user ID, GRS holds a key with a value named after the app.', 'Fix: delete the app\'s key and that GRS key, then restart the IME service.'],
    cli: IMR`$user = '3a7e9b24-c1f5-4d06-9e82-7b40c5d1a6e9'   # Sam's object ID, from the log
$app  = 'a1c7e2b4-5f3d-4e8a-9b61-2d7c0f9e4a13'
$base = "HKLM:\SOFTWARE\Microsoft\IntuneManagementExtension\Win32Apps\$user"

# The app's key (any revision), then the GRS key with a value named after the app
Get-ChildItem $base | Where-Object PSChildName -like "$app*" | Remove-Item -Recurse
Get-ChildItem "$base\GRS" | Where-Object { $_.Property -like "$app*" } | Remove-Item -Recurse

Restart-Service -Name IntuneManagementExtension`, mods: ['m51'] },

  { id: 'ime9', level: 'Engineer', kind: 'Platform script', title: 'The script that should keep the printer',
    dev: 'CTS-5CG2560NOP', who: 'Grace Turner', dept: 'Finance', app: 'Add Finance printer (platform script)',
    ticket: '"I deleted the Finance printer by mistake when I was tidying up my printers. Someone said a script adds it back automatically, but it has been a week."',
    brief: 'The team wiki says: "The Add Finance printer script keeps the printer on every Finance laptop."',
    logs: {
      IntuneManagementExtension: IMR`
08:47:02||[Agent] Checking in with Intune.
08:47:03||[PowerShell] Got 1 platform script for user ${IME_U.grace} (Grace Turner).
08:47:03|w!|[PowerShell] Policy ${IME_ID.prn} (Add Finance printer) has already run on this device for this user, with result Success. It runs again only if the script or the policy changes.
08:47:04||[Win32App] Got 4 Win32 apps for this device and its signed-in user. Nothing to do.`,
      AgentExecutor: IMR`
11-03 08:14:20||[AgentExecutor] Running C:\Program Files (x86)\Microsoft Intune Management Extension\Policies\Scripts\${IME_U.grace}_${IME_ID.prn}.ps1 in a 64-bit PowerShell host, as the signed-in user.
11-03 08:14:22||[AgentExecutor] Script output: Printer Finance-MFP added.
11-03 08:14:22||[AgentExecutor] Exit code 0. Result reported to Intune.` },
    reg: [{ p: IME_KEY + '\\Policies\\' + IME_U.grace + '\\' + IME_ID.prn, v: [['Result', 'REG_SZ', 'Success'], ['ErrorCode', 'REG_DWORD', '0x00000000 (0)'], ['LastUpdatedTimeUtc', 'REG_SZ', '11/03/2026 08:14:22']], c: 1 }],
    files: [{ p: 'P:\\Scripts\\Add-FinancePrinter.ps1', s: '1 KB', d: '11-02-2026 17:40', x: IMR`# Adds the Finance multifunction printer for Finance staff
Add-Printer -ConnectionName '\\PRINT01\Finance-MFP'
Write-Output 'Printer Finance-MFP added.'` }],
    cfg: { t: 'Add Finance printer', ty: 'Platform script', path: 'Devices > Scripts and remediations > Platform scripts > Add Finance printer', rows: [
      ['Script settings', 'Script', 'Add-FinancePrinter.ps1'],
      ['Script settings', 'Run this script using the logged on credentials', 'Yes'],
      ['Script settings', 'Enforce script signature check', 'No'],
      ['Script settings', 'Run script in 64 bit PowerShell Host', 'Yes'],
      ['Assignments', 'Included groups', 'Finance (user group)'],
      ['Device status', 'CTS-5CG2560NOP', 'Success, 3 Nov 2026', '!']] },
    q: 'Why has the script not put the printer back?',
    o: ['Platform scripts run once, and run again only if the script or its policy changes, so it ran in November and will not run again', 'The script fails every day because Grace is not an admin', 'Signature checking is blocking the script', 'The IME service is disabled'], a: 0,
    why: 'The IME log says it: the policy already ran for Grace on this laptop, with result Success, on 3 November. A platform script is a one-off, not a schedule, so the wiki is wrong. To keep a setting in place, use a remediation: a detection script that checks and a remediation script that fixes, on a schedule.',
    fix: [['Rebuild it as a remediation: detection checks for the printer, remediation adds it, scheduled daily for Finance', 'need', 'Remediations run on a schedule and put the printer back whenever it goes missing, on every Finance laptop.', 'Intune', 'The printer is back on Grace\'s laptop, but nothing will add it again the next time anyone removes it: the job still has no schedule.'],
      ['For Grace today: delete the script\'s key under Policies and restart the IME, so the script runs once more', 'ok', 'A fine stopgap for one laptop while the remediation rolls out.', 'Laptop'],
      ['Assign the same script to the Finance group again', 'no', 'Same script, same policy ID: the IME still sees it as done.', 'Intune'],
      ['Edit the script every week so it runs again everywhere', 'no', 'A change does make it run again, but that is a schedule built out of admin chores.', 'Intune']],
    done: { logs: { HealthScripts: IMR`
10:22:14||[HS] Remediation 'Keep the Finance printer' (${IME_ID.kfp}_1): running the detection script in a 64-bit PowerShell host, as the signed-in user.
10:22:15||[HS] Detection output: "Finance-MFP missing", exit code 1: issue found. Running the remediation script.
10:22:17||[HS] Remediation output: "Finance-MFP added", exit code 0.
10:22:18||[HS] Post-remediation detection output: "Finance-MFP present", exit code 0: Issue fixed.` },
      cfgAdd: [['Remediations', 'Keep the Finance printer', 'Daily, Finance (user group). CTS-5CG2560NOP: Issue fixed']] },
    again: { msg: 'Nothing re-adds the printer next time: a platform script still cannot run on a schedule.' },
    hint: 'Read IntuneManagementExtension.log for the script\'s policy. Then look at the script\'s key under Policies in the registry: when did it last run?',
    learn: 'A platform script runs once per device or user, and again only if the script or the policy changes; if it fails, the IME retries it at the next three check-ins. For anything that must stay true, use a remediation on a schedule.',
    sol: ['Logs, IntuneManagementExtension.log: the policy has already run with result Success, so it will not run again.', 'Registry: Policies, Grace\'s user ID, the policy\'s key shows Result Success on 3 November.', 'Fix: build a remediation that checks for the printer and adds it, scheduled daily. For Grace today you can also force one more run.'],
    cli: IMR`# Detection script (exit 1 means: issue found)
if (Get-Printer | Where-Object Name -like '*Finance-MFP') { Write-Output 'Finance-MFP present'; exit 0 }
Write-Output 'Finance-MFP missing'; exit 1

# Remediation script
Add-Printer -ConnectionName '\\PRINT01\Finance-MFP'
Write-Output 'Finance-MFP added'`, mods: ['m52'] },

  { id: 'ime10', level: 'Engineer', kind: 'Remediation', title: 'The remediation that never remediates',
    dev: 'CTS-5CG2994QRS', who: 'Chloe Evans', dept: 'IT (EUC engineer)', app: 'Turn off Fast Startup (remediation)',
    ticket: '"We built a remediation to turn off Fast Startup, because it breaks our update rings. Intune says Without issues on all 900 laptops, but Fast Startup is still on for most of them."',
    brief: 'The remediation runs daily at 07:00 for all company laptops.',
    logs: {
      HealthScripts: IMR`
07:00:12||[HS] Remediation 'Turn off Fast Startup' (${IME_ID.fst}_1): running the detection script in a 64-bit PowerShell host, as System.
07:00:13|w!|[HS] Detection output: "Fast Startup is on", exit code 0. Result: no issue. The remediation script does not run.
07:00:13||[HS] Results sent to Intune.` },
    reg: [{ p: 'HKLM\\SYSTEM\\CurrentControlSet\\Control\\Session Manager\\Power', v: [['HiberbootEnabled', 'REG_DWORD', '0x00000001 (1)'], ['HibernateEnabled', 'REG_DWORD', '0x00000001 (1)']] }],
    files: [{ p: 'P:\\Scripts\\Detect-FastStartup.ps1', s: '1 KB', d: '12-10-2026 15:12', c: 1, x: IMR`$v = Get-ItemPropertyValue -Path 'HKLM:\SYSTEM\CurrentControlSet\Control\Session Manager\Power' -Name HiberbootEnabled
if ($v -eq 0) { Write-Output 'Fast Startup is off' } else { Write-Output 'Fast Startup is on' }
exit 0` },
      { p: 'P:\\Scripts\\Disable-FastStartup.ps1', s: '1 KB', d: '12-10-2026 15:14', x: IMR`Set-ItemProperty -Path 'HKLM:\SYSTEM\CurrentControlSet\Control\Session Manager\Power' -Name HiberbootEnabled -Value 0
Write-Output 'Fast Startup turned off'` }],
    cfg: { t: 'Turn off Fast Startup', ty: 'Remediation', path: 'Devices > Scripts and remediations > Remediations > Turn off Fast Startup', rows: [
      ['Settings', 'Detection script', 'Detect-FastStartup.ps1'],
      ['Settings', 'Remediation script', 'Disable-FastStartup.ps1'],
      ['Settings', 'Run this script using the logged-on credentials', 'No'],
      ['Settings', 'Run script in 64-bit PowerShell', 'Yes'],
      ['Assignments', 'Schedule', 'Daily at 07:00, all company laptops'],
      ['Device status', 'CTS-5CG2994QRS', 'Detection status: Without issues. Remediation status: Not run'],
      ['Overview', 'All devices', '900 without issues, 0 with issues, 0 fixed']] },
    q: 'Why does Intune say Without issues when Fast Startup is still on?',
    o: ['The detection script always exits with 0, and exit 0 means "no issue", so the remediation never runs', 'The remediation script needs admin rights it does not have', 'The detection script writes the wrong text, so Intune misreads it', 'Remediations only run once a week'], a: 0,
    why: 'Intune decides on the exit code alone: 0 means no issue, 1 means issue found, which runs the remediation script. This detection script writes "Fast Startup is on" and then exits 0 anyway. The text only appears in the report columns. The registry confirms HiberbootEnabled is still 1.',
    fix: [['Make the detection script exit 1 when Fast Startup is on, and 0 when it is off', 'need', 'Exit 1 is the signal that runs the remediation script.', 'Intune', 'Still Without issues: the detection script still exits 0 either way.'],
      ['Change the output text to "Non-compliant"', 'no', 'Intune ignores the words when deciding: only the exit code counts.', 'Intune'],
      ['Run the remediation script once as a platform script', 'no', 'It would run once. Fast Startup can come back with updates or user changes, and nothing would notice.', 'Intune'],
      ['Keep a short output line in both branches', 'ok', 'It shows in the detection output column and makes the reports easy to read.', 'Intune']],
    done: { logs: { HealthScripts: IMR`
10:35:40||[HS] Remediation 'Turn off Fast Startup' (${IME_ID.fst}_2): running the detection script in a 64-bit PowerShell host, as System.
10:35:41||[HS] Detection output: "Fast Startup is on", exit code 1: issue found. Running the remediation script.
10:35:42||[HS] Remediation output: "Fast Startup turned off", exit code 0.
10:35:43||[HS] Post-remediation detection output: "Fast Startup is off", exit code 0: Issue fixed.` },
      reg: { set: [{ p: 'HKLM\\SYSTEM\\CurrentControlSet\\Control\\Session Manager\\Power', v: [['HiberbootEnabled', 'REG_DWORD', '0x00000000 (0)'], ['HibernateEnabled', 'REG_DWORD', '0x00000001 (1)']] }] },
      files: { set: [{ p: 'P:\\Scripts\\Detect-FastStartup.ps1', s: '1 KB', d: '12-21-2026 10:30', x: IMR`$v = Get-ItemPropertyValue -Path 'HKLM:\SYSTEM\CurrentControlSet\Control\Session Manager\Power' -Name HiberbootEnabled
if ($v -eq 0) { Write-Output 'Fast Startup is off'; exit 0 }
Write-Output 'Fast Startup is on'; exit 1` }] },
      cfg: { 'CTS-5CG2994QRS': 'Detection status: With issues. Remediation status: Issue fixed', 'All devices': '61 without issues, 839 fixed' } },
    again: { log: 'HealthScripts', lines: IMR`
10:35:41|w|[HS] Detection output: "Fast Startup is on", exit code 0. Result: no issue. The remediation script does not run.` },
    hint: 'Read HealthScripts.log: what did the detection script output, and with which exit code? Then read the script itself in Files.',
    learn: 'In a remediation, the detection script\'s exit code decides everything: exit 1 means issue found and runs the remediation, exit 0 means no issue. The output text is only for reports, so write it, but never rely on it.',
    sol: ['Logs, HealthScripts.log: the detection output says "Fast Startup is on", but the exit code is 0.', 'Files: Detect-FastStartup.ps1 ends with exit 0 whatever it finds.', 'Fix: exit 1 when Fast Startup is on, and exit 0 when it is off.'],
    cli: IMR`$v = Get-ItemPropertyValue -Path 'HKLM:\SYSTEM\CurrentControlSet\Control\Session Manager\Power' -Name HiberbootEnabled
if ($v -eq 0) { Write-Output 'Fast Startup is off'; exit 0 }
Write-Output 'Fast Startup is on'; exit 1`, mods: ['m52'] },

  // ---------------------------------------------------------------- SENIOR
  { id: 'ime11', level: 'Senior', kind: 'Win32 app', title: 'Every download fails at one office',
    dev: 'CTS-5CG4410HJK', who: 'Mia Robinson', dept: 'Design, {city2} office', app: 'Every Win32 app at {city2}',
    ticket: '"At the {city2} office every app from Company Portal sits on Downloading, then fails. The same apps install at home and in {city}. Browsing and Teams work fine here." (From the {city2} office manager)',
    brief: 'The {city2} office moved to a new web proxy last week. It asks every connection to sign in.',
    logs: {
      AppWorkload: IMR`
10:30:02||[Win32App][ContentManager] Starting the content download for app ${IME_ID.des}_1 (Contoso Design Suite 2026): 412 MB, with Delivery Optimization, foreground priority.
10:30:03||[Win32App][DOManager] Download job created. Source: swdb01-mscdn.manage.microsoft.com.
10:40:03|w|[Win32App][DOManager] Download job: 0 of 432,013,312 bytes received after 10 minutes.
10:40:04|e!|[Win32App][DOManager] Download job failed: 0x80D02002. The download saw no progress within the defined period.
10:40:04|e|[Win32App][ReportingManager] App ${IME_ID.des}_1: download failed, error code 0x80D02002.`,
      'Proxy:proxy02': IMR`
10:30:03|e!|CTS-5CG4410HJK  CONNECT swdb01-mscdn.manage.microsoft.com:443  407 Proxy Authentication Required  user: (none)
10:30:33|e|CTS-5CG4410HJK  CONNECT swdb01-mscdn.manage.microsoft.com:443  407 Proxy Authentication Required  user: (none)
10:31:02||CTS-5CG4410HJK  CONNECT login.microsoftonline.com:443  200 OK  user: mia.robinson@{dom}
10:31:05||CTS-5CG4410HJK  CONNECT teams.microsoft.com:443  200 OK  user: mia.robinson@{dom}
10:31:40|e|CTS-5CG4410HJK  CONNECT kv601.prod.do.dsp.mp.microsoft.com:443  407 Proxy Authentication Required  user: (none)` },
    logc: { 'Proxy:proxy02': 'Proxy' },
    reg: [imeAppKey(IME_SYS, IME_ID.des, 1, -2133843966, '12/21/2026 10:40:04')],
    files: [{ p: 'netsh winhttp show proxy', k: 'cmd', s: '', x: 'Current WinHTTP proxy settings:\n\n    Proxy Server(s) :  proxy02.corp.example:8080\n    Bypass List     :  (none)' }],
    cfg: { t: 'Contoso Design Suite 2026', ty: 'Windows app (Win32)', path: 'Apps > Windows > Contoso Design Suite 2026', rows: [
      ['Program', 'Install command', 'setup.exe /quiet /norestart'],
      ['Assignments', 'Available for enrolled devices', 'Design (user group), Delivery optimization priority: Content download in foreground'],
      ['Device install status', 'CTS-5CG4410HJK', 'Failed: 0x80D02002'],
      ['Device install status', 'By office', '{city2}: 26 failed. {city} and home workers: 61 installed']] },
    q: 'Why do downloads fail only at the {city2} office?',
    o: ['The {city2} proxy demands a sign-in, and the content download runs as the system with no user to sign in, so not a byte arrives (0x80D02002)', 'The app is too big for Intune', 'Delivery Optimization peers at {city2} have a corrupt copy', 'The laptops\' clocks are wrong'], a: 0,
    why: 'The proxy log shows 407 Proxy Authentication Required for the Win32 content address and the Delivery Optimization service, with no user, while the same laptop\'s browser traffic signs in fine. Intune requires unauthenticated proxy access to its endpoints. The download never starts, so Delivery Optimization gives up with 0x80D02002: no progress within the defined period.',
    fix: [['Ask the network team to let the Intune and Delivery Optimization endpoints through the {city2} proxy without authentication or TLS inspection, as Microsoft\'s network endpoints list them', 'need', 'Microsoft requires unauthenticated access for these: the downloads run without a user\'s credentials.', 'Network', 'Still 407 at the proxy: the content addresses still ask for a sign-in.'],
      ['Turn Delivery Optimization off on the laptops', 'no', 'It loses peer caching, and the proxy would still block the download.', 'Intune'],
      ['Copy the installer to a file share and install it by hand', 'no', 'One app on one laptop; every other Win32 app at {city2} still fails.', 'Laptop'],
      ['Run the Delivery Optimization troubleshooter with -HealthCheck afterwards', 'ok', 'A quick check that the endpoints are now reachable.', 'Laptop']],
    done: { logs: { AppWorkload: IMR`
13:05:20||[Win32App][ContentManager] Starting the content download for app ${IME_ID.des}_1 (Contoso Design Suite 2026): 412 MB, with Delivery Optimization, foreground priority.
13:07:02||[Win32App][DOManager] Download job complete: 432,013,312 bytes in 1 min 42 s, 31% from peers.
13:07:03||[Win32App][ContentManager] Hash validated. Decrypted and unzipped to C:\Windows\IMECache\${IME_ID.des}_1.
13:07:04||[Win32App][ExecutionManager] Launching the installer in the System context: setup.exe /quiet /norestart
13:12:40||[Win32App][ExecutionManager] Installer process exited. lpExitCode 0
13:12:40||[Win32App][DetectionActionHandler] Detection for app ${IME_ID.des}_1 resulted in: Detected.
13:12:40||[Win32App][ReportingManager] App ${IME_ID.des}_1: Installed.`,
      'Proxy:proxy02': IMR`
13:05:21||CTS-5CG4410HJK  CONNECT swdb01-mscdn.manage.microsoft.com:443  200 OK  no authentication: allowed by rule Microsoft-Intune
13:05:22||CTS-5CG4410HJK  CONNECT kv601.prod.do.dsp.mp.microsoft.com:443  200 OK  no authentication: allowed by rule Microsoft-Intune` },
      cfg: { 'CTS-5CG4410HJK': 'Installed', 'By office': '{city2}: 26 installed. {city} and home workers: 61 installed' },
      reg: { set: [imeAppKey(IME_SYS, IME_ID.des, 1, 0, '12/21/2026 13:12:40')] } },
    again: { log: 'Proxy:proxy02', lines: IMR`
13:05:21|e|CTS-5CG4410HJK  CONNECT swdb01-mscdn.manage.microsoft.com:443  407 Proxy Authentication Required  user: (none)` },
    hint: 'Look the error code up first. Then compare what works (browsing) with what fails (downloads): who is signed in for each? The network team\'s proxy log is in the list of logs.',
    learn: 'Win32 app content downloads with Delivery Optimization, without a user\'s credentials. Proxies must let the Intune and Delivery Optimization endpoints through without authentication or TLS inspection, and must allow byte-range requests. Microsoft lists the addresses in "Network endpoints for Microsoft Intune".',
    sol: ['Logs, AppWorkload.log: the download makes no progress and fails with 0x80D02002.', 'Logs, the proxy log: 407 Proxy Authentication Required for the Intune content and Delivery Optimization addresses, with no user, while the browser signs in fine.', 'Fix: the network team exempts the Intune and Delivery Optimization endpoints from proxy authentication and TLS inspection.'],
    cli: IMR`# Which proxy does the system use?
netsh winhttp show proxy

# Delivery Optimization: recent jobs and where the bytes came from
Get-DeliveryOptimizationStatus | Select-Object FileId, Status, BytesFromHttp, BytesFromPeers

# Microsoft's troubleshooter, from the PowerShell Gallery
Install-Script -Name DeliveryOptimizationTroubleshooter
DeliveryOptimizationTroubleshooter.ps1 -HealthCheck`, mods: ['m51'] },

  { id: 'ime12', level: 'Senior', kind: 'Win32 app', title: 'Installing for an hour, then failed',
    dev: 'CTS-5CG3820TUV', who: 'Oliver Grant', dept: 'Facilities', app: 'Contoso Scan Utility 5',
    ticket: '"Contoso Scan Utility shows Installing for about an hour on every laptop, then Failed. Nothing ever appears on screen." (From the facilities manager)',
    brief: 'A new member of the team packaged Contoso Scan Utility 5 from the vendor\'s download on Friday.',
    logs: {
      AppWorkload: IMR`
10:02:11||[Win32App][ExecutionManager] Launching the installer in the System context: setup.exe
10:02:11||[Win32App][ExecutionManager] Waiting for process 6720 (setup.exe) to exit. Time allowed: 60 minutes.
11:02:11|e!|[Win32App][ExecutionManager] setup.exe (process 6720) did not finish within 60 minutes. Ending the process.
11:02:12|e|[Win32App][ReportingManager] App ${IME_ID.scn}_1: install failed: the installation timed out.` },
    reg: [imeAppKey(IME_SYS, IME_ID.scn, 1, -2147023436, '12/21/2026 11:02:12')],
    files: [{ p: 'C:\\Windows\\IMECache\\' + IME_ID.scn + '_1\\setup.exe', s: '96 MB', d: '12-21-2026 10:02' },
      { p: 'C:\\Windows\\IMECache\\' + IME_ID.scn + '_1\\README.txt', s: '2 KB', d: '12-21-2026 10:02', c: 1, x: 'Contoso Scan Utility 5\n\nInteractive install: run setup.exe and follow the wizard.\n\nSilent install for software deployment tools:\n    setup.exe /S\nAdd /log="<path>" to write a log file.\nWithout /S, setup shows its wizard and waits for the user to click Next.' }],
    cfg: { t: 'Contoso Scan Utility 5', ty: 'Windows app (Win32)', path: 'Apps > Windows > Contoso Scan Utility 5', rows: [
      ['Program', 'Install command', 'setup.exe', '!'],
      ['Program', 'Uninstall command', 'uninstall.exe /S'],
      ['Program', 'Installation time required (mins)', '60'],
      ['Program', 'Install behavior', 'System'],
      ['Assignments', 'Required', 'Facilities laptops (device group)'],
      ['Device install status', 'CTS-5CG3820TUV', 'Failed: installation timed out']] },
    q: 'Why does the install sit for an hour and then fail?',
    o: ['The install command has no silent switch, so setup waits for someone to click Next in a session nobody can see, until Intune gives up after 60 minutes', 'The download is slow and needs more than 60 minutes', 'The user cancelled the installer', 'The laptops need a restart before installing'], a: 0,
    why: 'Apps deployed through Intune must install silently, with no prompts. Run as System, setup.exe opens its wizard where nobody can see it and waits for a click. After the 60 minutes in "Installation time required", the IME ends it and reports a time-out. The vendor\'s readme gives the silent switch: /S.',
    fix: [['Change the install command to setup.exe /S /log="C:\\Windows\\Temp\\ContosoScan5.log"', 'need', 'No prompts, and a log to read if it ever fails.', 'Intune', 'Still waiting, then a time-out: setup still opens its wizard with nobody to click.'],
      ['Raise Installation time required to 240 minutes', 'no', 'It would wait four hours for a click that never comes.', 'Intune'],
      ['Change Install behavior to User, so people can click through', 'no', 'Standard users cannot install it, and nobody should babysit installers.', 'Intune'],
      ['Test it as System on a test laptop first, with PsExec -s', 'ok', 'Any prompt or failure shows up before the rollout does.', 'Process']],
    done: { logs: { AppWorkload: IMR`
11:40:03||[Win32App][ExecutionManager] Launching the installer in the System context: setup.exe /S /log="C:\Windows\Temp\ContosoScan5.log"
11:42:19||[Win32App][ExecutionManager] Installer process exited. lpExitCode 0
11:42:19||[Win32App][DetectionActionHandler] Detection for app ${IME_ID.scn}_1 resulted in: Detected.
11:42:19||[Win32App][ReportingManager] App ${IME_ID.scn}_1: Installed.` },
      cfg: { 'Install command': 'setup.exe /S /log="C:\\Windows\\Temp\\ContosoScan5.log"', 'CTS-5CG3820TUV': 'Installed' },
      reg: { set: [imeAppKey(IME_SYS, IME_ID.scn, 1, 0, '12/21/2026 11:42:19')] } },
    again: { log: 'AppWorkload', lines: IMR`
11:40:03||[Win32App][ExecutionManager] Waiting for process 7344 (setup.exe) to exit. Time allowed: 60 minutes.
12:40:03|e|[Win32App][ExecutionManager] setup.exe (process 7344) did not finish within 60 minutes. Ending the process.` },
    hint: 'How long does the installer run, and what is it waiting for? Read the install command in Intune, then the vendor\'s readme in the IMECache folder.',
    learn: 'Every Win32 app must install silently: in the System context there is nobody to click. Find the silent switch (often /S, /quiet or /qn), add a log, and test as System with PsExec -s before you assign it.',
    sol: ['Logs, AppWorkload.log: setup.exe runs for 60 minutes and is ended: a time-out.', 'Intune admin centre: the install command is plain setup.exe.', 'Files: the vendor\'s README gives the silent switch, /S.', 'Fix: install with setup.exe /S and a log file.'],
    cli: IMR`# On a test laptop: run the install as System, exactly as the IME would
psexec.exe -s -i cmd.exe
setup.exe /S /log="C:\Windows\Temp\ContosoScan5.log"
echo %ERRORLEVEL%`, mods: ['m51'] },

  { id: 'ime13', level: 'Senior', kind: 'Remediation', title: 'Fixing healthy laptops every morning',
    dev: 'CTS-5CG3311LMQ', who: 'Chloe Evans', dept: 'IT (EUC engineer)', app: 'Contoso Agent health (remediation)',
    ticket: '"Our Contoso Agent remediation reports With issues and Failed on all 900 laptops, every day. The agent is fine on every laptop I have checked. And the repair restarts the agent at 07:00, which drops people\'s sessions."',
    brief: 'The remediation was written and tested by running the scripts from an admin PowerShell window on a test laptop.',
    logs: {
      HealthScripts: IMR`
07:00:05|w!|[HS] Remediation 'Contoso Agent health' (${IME_ID.agt}_4): running the detection script in a 32-bit PowerShell host, as System.
07:00:06||[HS] Detection output: "Agent key not found: HKLM:\SOFTWARE\Contoso\Agent", exit code 1: issue found. Running the remediation script.
07:00:31||[HS] Remediation output: "Agent configuration repaired, service restarted", exit code 0.
07:00:32|e|[HS] Post-remediation detection output: "Agent key not found: HKLM:\SOFTWARE\Contoso\Agent", exit code 1: issue not fixed. Remediation failed.` },
    reg: [{ p: 'HKLM\\SOFTWARE\\Contoso\\Agent', v: [['Configured', 'REG_DWORD', '0x00000001 (1)'], ['Version', 'REG_SZ', '4.8.0'], ['Server', 'REG_SZ', 'agent.contoso.example']], c: 1 },
      { p: 'HKLM\\SOFTWARE\\WOW6432Node\\Contoso\\Updater', v: [['Channel', 'REG_SZ', 'Stable']] }],
    files: [{ p: 'P:\\Scripts\\Detect-ContosoAgent.ps1', s: '1 KB', d: '11-20-2026 11:05', x: IMR`$key = 'HKLM:\SOFTWARE\Contoso\Agent'
if ((Test-Path $key) -and (Get-ItemPropertyValue $key -Name Configured) -eq 1) {
    Write-Output "Agent configured, version $(Get-ItemPropertyValue $key -Name Version)"; exit 0
}
Write-Output "Agent key not found: $key"; exit 1` },
      { p: 'P:\\Scripts\\Remediate-ContosoAgent.ps1', s: '1 KB', d: '11-20-2026 11:09', x: IMR`& 'C:\Program Files\Contoso\Agent\agentctl.exe' repair
Restart-Service -Name ContosoAgent
Write-Output 'Agent configuration repaired, service restarted'` }],
    cfg: { t: 'Contoso Agent health', ty: 'Remediation', path: 'Devices > Scripts and remediations > Remediations > Contoso Agent health', rows: [
      ['Settings', 'Detection script', 'Detect-ContosoAgent.ps1'],
      ['Settings', 'Remediation script', 'Remediate-ContosoAgent.ps1'],
      ['Settings', 'Run this script using the logged-on credentials', 'No'],
      ['Settings', 'Run script in 64-bit PowerShell', 'No', '!'],
      ['Assignments', 'Schedule', 'Daily at 07:00, all company laptops'],
      ['Overview', 'All devices', '900 with issues, 0 fixed, 900 failed']] },
    q: 'Why does the remediation find an issue on every laptop, even healthy ones?',
    o: ['The scripts run in 32-bit PowerShell, so HKLM:\\SOFTWARE\\Contoso is redirected to WOW6432Node, where the agent\'s key does not exist', 'The agent really is broken on all 900 laptops', 'The scripts must run as the signed-in user', 'The registry key is protected and needs its permissions changed'], a: 0,
    why: 'The log says "32-bit PowerShell host". When a 32-bit process asks for HKLM\\SOFTWARE, Windows quietly sends it to HKLM\\SOFTWARE\\WOW6432Node. The 64-bit agent writes to the real HKLM\\SOFTWARE\\Contoso\\Agent, which the registry shows is fine. So detection never finds the key, the repair runs and restarts the agent every morning, and the result is always Failed. It worked in testing because an admin PowerShell window on a 64-bit laptop is 64-bit.',
    fix: [['Set Run script in 64-bit PowerShell to Yes on the remediation', 'need', '64-bit PowerShell reads the real HKLM\\SOFTWARE, so detection finds the key and stops "repairing" healthy laptops.', 'Intune', 'Still With issues and Failed everywhere: the scripts still run in a 32-bit host.'],
      ['Change the scripts to look in WOW6432Node', 'no', 'That is the wrong place: the agent writes to the 64-bit key.', 'Intune'],
      ['Run the scripts as the signed-in user', 'no', 'Users cannot restart services or repair the agent, and the redirection would still happen.', 'Intune'],
      ['Write [Environment]::Is64BitProcess to the output while you test', 'ok', 'It shows at a glance which host the script really ran in.', 'Intune']],
    done: { logs: { HealthScripts: IMR`
10:48:02||[HS] Remediation 'Contoso Agent health' (${IME_ID.agt}_5): running the detection script in a 64-bit PowerShell host, as System.
10:48:03||[HS] Detection output: "Agent configured, version 4.8.0", exit code 0: no issue. The remediation script does not run.` },
      cfg: { 'Run script in 64-bit PowerShell': 'Yes', 'All devices': '896 without issues, 4 fixed, 0 failed' } },
    again: { log: 'HealthScripts', lines: IMR`
10:48:02|w|[HS] Remediation 'Contoso Agent health' (${IME_ID.agt}_4): running the detection script in a 32-bit PowerShell host, as System.
10:48:03|e|[HS] Detection output: "Agent key not found: HKLM:\SOFTWARE\Contoso\Agent", exit code 1: issue found.` },
    hint: 'Read the first line of the run in HealthScripts.log carefully: which kind of PowerShell host? Then compare where the script looks with where the key really is in the registry.',
    learn: 'Platform scripts and remediations run in 32-bit PowerShell unless you set them to 64-bit. A 32-bit process reading HKLM\\SOFTWARE is redirected to WOW6432Node. Set 64-bit for anything that touches the 64-bit registry or Program Files.',
    sol: ['Logs, HealthScripts.log: the detection script runs in a 32-bit PowerShell host and cannot find the key.', 'Registry: HKLM\\SOFTWARE\\Contoso\\Agent exists and is configured; WOW6432Node\\Contoso has no Agent key.', 'Intune admin centre: Run script in 64-bit PowerShell is No.', 'Fix: set it to Yes.'],
    cli: IMR`# Which host am I in?
[Environment]::Is64BitProcess

# 32-bit and 64-bit views of the same key
Get-Item 'Registry::HKEY_LOCAL_MACHINE\SOFTWARE\Contoso\Agent'
Get-Item 'Registry::HKEY_LOCAL_MACHINE\SOFTWARE\WOW6432Node\Contoso\Agent'`, mods: ['m52'] },

  { id: 'ime14', level: 'Senior', kind: 'Win32 app', title: 'The detection script works, but not in Intune',
    dev: 'CTS-5CG4077EFG', who: 'Harry Price', dept: 'Contracts', app: 'Contoso Sign 3',
    ticket: '"We packaged Contoso Sign with a custom detection script. The script works when I run it, but Intune says Not detected after every install." (From a packaging engineer)',
    brief: 'Contoso Sign 3 is an EXE installer with no MSI product code, so the engineer wrote a detection script.',
    logs: {
      AppWorkload: IMR`
15:19:02||[Win32App][ExecutionManager] Launching the installer in the System context: ContosoSign3-Setup.exe /S
15:20:44||[Win32App][ExecutionManager] Installer process exited. lpExitCode 0
15:20:44||[Win32App][DetectionActionHandler] Running the custom detection script in a 64-bit PowerShell host.
15:20:45|w!|[Win32App][DetectionActionHandler] Detection script exit code: 0. Standard output: (empty).
15:20:45|e!|[Win32App][DetectionActionHandler] Detection for app ${IME_ID.sgn}_1 resulted in: NotDetected.
15:20:45|e|[Win32App][ReportingManager] App ${IME_ID.sgn}_1: install failed, error code 0x87D1041C.` },
    reg: [imeAppKey(IME_SYS, IME_ID.sgn, 1, -2016345060, '12/21/2026 15:20:45')],
    files: [{ p: 'C:\\Program Files\\Contoso\\Sign\\ContosoSign.exe', s: '48 MB', d: '12-21-2026 15:20' },
      { p: 'P:\\Packages\\Contoso Sign 3\\Detect-ContosoSign.ps1', s: '1 KB', d: '12-17-2026 12:31', c: 1, x: IMR`$exe = 'C:\Program Files\Contoso\Sign\ContosoSign.exe'
if (Test-Path $exe) { exit 0 } else { exit 1 }` }],
    cfg: { t: 'Contoso Sign 3', ty: 'Windows app (Win32)', path: 'Apps > Windows > Contoso Sign 3', rows: [
      ['Program', 'Install command', 'ContosoSign3-Setup.exe /S'],
      ['Detection rules', 'Rules format', 'Use a custom detection script'],
      ['Detection rules', 'Script file', 'Detect-ContosoSign.ps1'],
      ['Detection rules', 'Run script as 32-bit process on 64-bit clients', 'No'],
      ['Detection rules', 'Enforce script signature check and run script silently', 'No'],
      ['Device install status', 'CTS-5CG4077EFG', 'Failed: 0x87D1041C']] },
    q: 'The script finds the file. Why does Intune say Not detected?',
    o: ['A detection script must exit 0 and write something to standard output; this one exits 0 silently, so it counts as not detected', 'The script must exit 1 when it finds the app', 'Detection scripts must be signed', 'The script runs before the installer has finished'], a: 0,
    why: 'Intune\'s rule for custom detection scripts is exit code 0 and some text on standard output. Test-Path finds the file and the script exits 0, but it writes nothing, so detection says NotDetected and Intune reports 0x87D1041C. Running it by hand looks fine because you only look at the exit code.',
    fix: [['Add Write-Output "Detected" before exit 0 in the detection script', 'need', 'Exit code 0 plus output means detected.', 'Intune', 'Still NotDetected: the script still exits 0 with nothing on standard output.'],
      ['Swap the exit codes', 'no', 'Exit 1 never counts as detected, so the app would never be detected at all.', 'Intune'],
      ['Turn on the script signature check', 'no', 'That is about trust, not detection, and the unsigned script would then not run at all.', 'Intune'],
      ['Where a file rule is enough, use a built-in file rule for ContosoSign.exe instead', 'ok', 'Built-in file and MSI rules are simpler to get right than a script.', 'Intune']],
    done: { logs: { AppWorkload: IMR`
16:02:31||[Win32App][DetectionActionHandler] Running the custom detection script in a 64-bit PowerShell host.
16:02:32||[Win32App][DetectionActionHandler] Detection script exit code: 0. Standard output: Detected.
16:02:32||[Win32App][DetectionActionHandler] Detection for app ${IME_ID.sgn}_1 resulted in: Detected.
16:02:32||[Win32App][ReportingManager] App ${IME_ID.sgn}_1: Installed.` },
      files: { set: [{ p: 'P:\\Packages\\Contoso Sign 3\\Detect-ContosoSign.ps1', s: '1 KB', d: '12-21-2026 15:58', x: IMR`$exe = 'C:\Program Files\Contoso\Sign\ContosoSign.exe'
if (Test-Path $exe) { Write-Output 'Detected'; exit 0 }
exit 1` }] },
      cfg: { 'CTS-5CG4077EFG': 'Installed' },
      reg: { set: [imeAppKey(IME_SYS, IME_ID.sgn, 1, 0, '12/21/2026 16:02:32')] } },
    again: { log: 'AppWorkload', lines: IMR`
16:02:32|w|[Win32App][DetectionActionHandler] Detection script exit code: 0. Standard output: (empty).
16:02:32|e|[Win32App][DetectionActionHandler] Detection for app ${IME_ID.sgn}_1 resulted in: NotDetected.` },
    hint: 'AppWorkload.log records two things about the detection script. Which two things does Intune need from a detection script to call an app detected?',
    learn: 'A custom detection script means "detected" only when it exits with 0 and writes something to standard output. Exit 1, or exit 0 with no output, means not detected. Where you can, use a built-in MSI, file or registry rule instead.',
    sol: ['Logs, AppWorkload.log: the detection script exits 0 but its output is empty, so the result is NotDetected.', 'Files: Detect-ContosoSign.ps1 exits 0 without writing anything.', 'Fix: write a line (Write-Output "Detected") before exit 0.'],
    cli: IMR`$exe = 'C:\Program Files\Contoso\Sign\ContosoSign.exe'
if (Test-Path $exe) { Write-Output 'Detected'; exit 0 }
exit 1`, mods: ['m52', 'm51'] },

  // ---------------------------------------------------------------- ARCHITECT
  { id: 'ime15', level: 'Architect', kind: 'Autopilot', title: 'New starters stuck at the apps step',
    dev: 'CTS-5CG5003WXY', who: 'HR and the deployment team', dept: 'New starters', app: 'Seven blocking apps',
    ticket: '"New starters\' laptops keep failing Autopilot at the Device setup apps step. It seems random: some work on a retry. Twenty-five people start on Monday." (From the deployment lead)',
    brief: 'Classic Windows Autopilot with an Enrollment Status Page. Three of the blocking apps were added as Windows MSI line-of-business apps years ago; four are Win32 apps.',
    logs: {
      AppWorkload: IMR`
09:13:55||[Win32App][V3Processor] Enrollment Status Page: processing 4 blocking Win32 apps for the device.
09:14:02||[Win32App][ExecutionManager] Launching the installer in the System context: msiexec /i "ContosoCRM-6.0.msi" /qn /norestart
09:14:03||[Win32App][ExecutionManager] Installer process exited. lpExitCode 1618
09:14:03|w!|[Win32App][ExecutionManager] Exit code 1618 is mapped to Retry: another installation is in progress. Retrying in 5 minutes (attempt 1 of 3).
09:19:03|w|[Win32App][ExecutionManager] Installer process exited. lpExitCode 1618. Retrying in 5 minutes (attempt 2 of 3).
09:24:04|w|[Win32App][ExecutionManager] Installer process exited. lpExitCode 1618. Retrying in 5 minutes (attempt 3 of 3).
09:29:05|e|[Win32App][ExecutionManager] Retries used up for app ${IME_ID.cr6}_1. Install failed, error code 0x80070652.
10:13:56|e|[Win32App][V3Processor] Enrollment Status Page: time limit of 60 minutes reached with 2 blocking apps not installed.`,
      'EV:Application': IMR`
09:13:40|w!|MsiInstaller 1040: Beginning a Windows Installer transaction: C:\Windows\system32\config\systemprofile\AppData\Local\mdm\{3D7B2A61-5C8E-4F90-A1B2-C3D4E5F6A7B8}.msi. Client process: the MDM agent (line-of-business app Contoso Agent).
09:21:30||MsiInstaller 11707: Product: Contoso Agent -- Installation completed successfully.
09:21:33|w|MsiInstaller 1040: Beginning a Windows Installer transaction: C:\Windows\system32\config\systemprofile\AppData\Local\mdm\{3E9A7C25-6B1F-4D84-A0E7-C5D2B8F1A946}.msi. Client process: the MDM agent (line-of-business app Contoso VPN).
09:29:50||MsiInstaller 11707: Product: Contoso VPN 7.2 -- Installation completed successfully.` },
    cfg: { t: 'New starters', ty: 'Enrollment Status Page', path: 'Devices > Windows > Enrollment > Enrollment Status Page > New starters', rows: [
      ['Settings', 'Show app and profile configuration progress', 'Yes'],
      ['Settings', 'Show an error when installation takes longer than specified number of minutes', '60'],
      ['Settings', 'Block device use until these required apps are installed if they are assigned to the user/device', 'Selected: 7 apps'],
      ['Blocking apps', 'Contoso Agent', 'Windows MSI line-of-business app', '!'],
      ['Blocking apps', 'Contoso VPN client', 'Windows MSI line-of-business app', '!'],
      ['Blocking apps', 'Printer driver pack', 'Windows MSI line-of-business app', '!'],
      ['Blocking apps', 'Contoso CRM 6.0', 'Windows app (Win32)'],
      ['Blocking apps', 'Contoso Expenses 4.2.1', 'Windows app (Win32)'],
      ['Blocking apps', 'Contoso Reader 11', 'Windows app (Win32)'],
      ['Blocking apps', 'Microsoft Visual C++ 2015-2022 Redistributable (x64)', 'Windows app (Win32)'],
      ['Results this month', 'New starter laptops', '31 deployed: 12 failed at the apps step, 9 of them worked on a retry']] },
    q: 'Why do new starters\' laptops fail at the apps step, at random?',
    o: ['MSI line-of-business apps, installed by the MDM agent, and Win32 apps, installed by the IME, run at the same time; Windows Installer does one install at a time, so they collide with 1618 and the page runs out of time', 'The 60-minute time limit is too short for seven apps', 'The network is too slow during Autopilot', 'The Win32 apps should install as the user'], a: 0,
    why: 'Two installers are competing. The MDM agent installs the three MSI line-of-business apps through Windows Installer while the IME installs the Win32 apps. When they overlap, the Win32 install gets 1618, "another installation is in progress", retries three times five minutes apart, and the Enrollment Status Page runs out of time. It looks random because the timing differs on every laptop. Microsoft advises against mixing the two app types during classic Autopilot; Windows Autopilot device preparation supports the mix.',
    fix: [['Repackage the three MSI line-of-business apps as Win32 apps, so the IME installs every blocking app one after another', 'need', 'One installer, one queue: no more collisions, and every app gets the same detection, return codes and logs.', 'Intune', 'Still random failures: the MDM agent still installs three MSI apps alongside the IME.'],
      ['Raise the Enrollment Status Page time limit to 240 minutes', 'no', 'The collisions still happen; new starters would just wait longer to see the failure.', 'Intune'],
      ['Remove 1618 from the return codes', 'no', 'Retry is what saves some installs today. Without it they fail at the first collision.', 'Intune'],
      ['Keep the blocking list to the apps a new starter needs on day one', 'ok', 'Fewer blocking apps means a faster, safer first sign-in; the rest install afterwards.', 'Intune']],
    done: { logs: { AppWorkload: IMR`
09:13:55||[Win32App][V3Processor] Enrollment Status Page: processing 7 blocking Win32 apps for the device.
09:15:31||[Win32App][ReportingManager] Contoso Agent: Installed (1 of 7).
09:17:02||[Win32App][ReportingManager] Contoso VPN client: Installed (2 of 7).
09:18:10||[Win32App][ReportingManager] Printer driver pack: Installed (3 of 7).
09:18:41||[Win32App][ReportingManager] Microsoft Visual C++ 2015-2022 Redistributable (x64): Installed (4 of 7).
09:21:12||[Win32App][ReportingManager] Contoso CRM 6.0: Installed (5 of 7).
09:23:30||[Win32App][ReportingManager] Contoso Expenses 4.2.1: Installed (6 of 7).
09:24:58||[Win32App][ReportingManager] Contoso Reader 11: Installed (7 of 7).
09:24:59||[Win32App][V3Processor] Enrollment Status Page: all 7 blocking apps installed in 11 minutes.` },
      cfg: { 'Contoso Agent': 'Windows app (Win32)', 'Contoso VPN client': 'Windows app (Win32)', 'Printer driver pack': 'Windows app (Win32)', 'New starter laptops': 'Test run: 10 laptops deployed, 10 succeeded, 11 to 14 minutes each' } },
    again: { log: 'AppWorkload', lines: IMR`
09:14:03|w|[Win32App][ExecutionManager] Installer process exited. lpExitCode 1618. Retrying in 5 minutes (attempt 1 of 3).` },
    hint: 'Look up the exit code in AppWorkload.log. Then check the event log: what else was using Windows Installer at that moment? Compare with the app types on the Enrollment Status Page.',
    learn: 'During classic Autopilot, do not mix MSI line-of-business apps with Win32 apps: they use two different installers that collide. Package everything as Win32 apps, keep the blocking list short, or move to Windows Autopilot device preparation.',
    sol: ['Logs, AppWorkload.log: the Win32 install gets 1618 three times, then the Enrollment Status Page times out.', 'Logs, Event Viewer: at the same moment the MDM agent is running an MSI line-of-business install.', 'Intune admin centre: three of the seven blocking apps are MSI line-of-business apps.', 'Fix: repackage those three as Win32 apps.'],
    cli: IMR`# Which apps are MSI line-of-business apps? (Microsoft Graph)
Connect-MgGraph -Scopes 'DeviceManagementApps.Read.All'
Get-MgDeviceAppManagementMobileApp -All |
  Where-Object { $_.AdditionalProperties.'@odata.type' -eq '#microsoft.graph.windowsMobileMSI' } |
  Select-Object DisplayName`, mods: ['m51'] }
];
// The cases are written with the right answer first, for easy editing. Move it to a different position in each case,
// and rotate the fixes, so the answer is never simply "the first one".
const IME_APOS = [1, 3, 0, 2, 2, 0, 3, 1, 0, 2, 1, 3, 3, 1, 0];
IME_CASES.forEach((c, i) => {
  if (c.a === 0) { const p = IME_APOS[i % IME_APOS.length]; const rest = c.o.slice(1); c.o = rest.slice(0, p).concat([c.o[0]], rest.slice(p)); c.a = p; }
  const n = c.fix.length, f = c.fix.findIndex(x => x[1] === 'need'), t = [0, 2, 1, 3, 1, 0, 2, 3, 0, 1, 3, 2, 1, 0, 2][i % 15] % n, r = ((f - t) % n + n) % n;
  c.fix = c.fix.slice(r).concat(c.fix.slice(0, r));
});
