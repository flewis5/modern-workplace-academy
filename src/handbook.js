// ---- handbook.js ----
// The handbook: a searchable reference for the day job. Admin centres, PowerShell, logs, error codes, licensing, dates,
// troubleshooting playbooks, standards, tricks and a glossary. Every table can be searched at once, copied or downloaded.
const HB = [
  { id: 'portals', t: 'Admin centres and addresses', intro: 'Where each job is done. Bookmark them in a folder for your admin account only.', cols: ['Portal', 'Address', 'What you do there'],
    rows: [['Microsoft 365 admin centre', 'https://admin.microsoft.com', 'Users, licences, billing, Service health, the Message center, org settings.'],
      ['Microsoft Entra admin centre', 'https://entra.microsoft.com', 'Users, groups, Conditional Access, authentication methods, sign-in and audit logs, PIM, devices.'],
      ['Microsoft Intune admin centre', 'https://intune.microsoft.com', 'Devices, Autopilot, compliance, configuration, apps, updates, endpoint security, Windows 365.'],
      ['Exchange admin centre', 'https://admin.exchange.microsoft.com', 'Mailboxes, shared mailboxes, mail flow, message trace, connectors.'],
      ['SharePoint admin centre', 'https://{tenant}-admin.sharepoint.com', 'Sites, sharing settings, OneDrive settings, storage.'],
      ['Microsoft Teams admin centre', 'https://admin.teams.microsoft.com', 'Teams, meeting and messaging policies, calling, devices.'],
      ['Microsoft Defender portal', 'https://security.microsoft.com', 'Incidents, alerts, Defender for Endpoint and Office 365, quarantine, Secure Score.'],
      ['Microsoft Purview portal', 'https://purview.microsoft.com', 'Sensitivity labels, DLP, retention, eDiscovery, audit.'],
      ['Microsoft 365 Apps admin centre', 'https://config.office.com', 'Office configuration, Cloud Update, servicing profiles, inventory.'],
      ['Azure portal', 'https://portal.azure.com', 'Azure Virtual Desktop, networks, Azure Files for FSLogix, subscriptions.'],
      ['Power Platform admin centre', 'https://admin.powerplatform.microsoft.com', 'Environments, data policies for Power Apps and Power Automate.'],
      ['Security info (for users)', 'https://mysignins.microsoft.com/security-info', 'Where people register Authenticator, passkeys and phone numbers.'],
      ['Self-service password reset', 'https://passwordreset.microsoftonline.com', 'Where people reset a forgotten password.'],
      ['Company Portal on the web', 'https://portal.manage.microsoft.com', 'People see their devices and install available apps.'],
      ['Graph Explorer', 'https://developer.microsoft.com/graph/graph-explorer', 'Try Microsoft Graph queries before you script them.'],
      ['Microsoft 365 roadmap', 'https://www.microsoft.com/microsoft-365/roadmap', 'What is coming, and when.'],
      ['Windows release health', 'https://learn.microsoft.com/windows/release-health/', 'Known issues and support dates for each Windows version.']] },
  { id: 'ps', t: 'PowerShell modules', intro: 'Install for your account with Install-Module <name> -Scope CurrentUser, and keep them updated. MSOnline and AzureAD are retired: use Microsoft Graph PowerShell.', cols: ['Module', 'Connect with', 'Used for'],
    rows: [['Microsoft.Graph', 'Connect-MgGraph -Scopes "User.Read.All"', 'Users, groups, licences, devices, Intune, authentication methods, sign-in logs, Conditional Access.'],
      ['ExchangeOnlineManagement', 'Connect-ExchangeOnline -UserPrincipalName you@{dom}', 'Mailboxes, permissions, message trace (Get-MessageTraceV2 needs 3.7.0 or later), quarantine.'],
      ['ExchangeOnlineManagement', 'Connect-IPPSSession', 'Security and Compliance PowerShell: labels, DLP, retention, content search.'],
      ['Microsoft.Online.SharePoint.PowerShell', 'Connect-SPOService -Url https://{tenant}-admin.sharepoint.com', 'Tenant and site settings, sharing, OneDrive.'],
      ['MicrosoftTeams', 'Connect-MicrosoftTeams', 'Teams, meeting and messaging policies, policy assignment.'],
      ['Az (Az.Accounts, Az.DesktopVirtualization)', 'Connect-AzAccount', 'Azure Virtual Desktop host pools, session hosts, scaling plans.'],
      ['LAPS (built into Windows)', 'Uses the Microsoft Graph sign-in', 'Get-LapsAADPassword, Invoke-LapsPolicyProcessing, Reset-LapsPassword.'],
      ['PnP.PowerShell', 'Connect-PnPOnline (needs your own Entra app registration)', 'Deep SharePoint work: lists, libraries, permissions, provisioning.'],
      ['MSOnline and AzureAD', 'Retired', 'Rewrite old scripts with Microsoft Graph PowerShell.']] },
  { id: 'logs', t: 'Where to look: logs and tools', intro: 'Evidence before guesses. These are the places that answer most questions.', cols: ['What you are chasing', 'Where to look'],
    rows: [['Why a sign-in failed', 'Entra admin centre > the user > Sign-in logs: error code, app, device, and the Conditional Access tab.'],
      ['Who changed a setting', 'Entra audit logs; Intune > Tenant administration > Audit logs; Purview audit.'],
      ['Win32 app installs and detection', 'C:\\ProgramData\\Microsoft\\IntuneManagementExtension\\Logs: AppWorkload.log and IntuneManagementExtension.log.'],
      ['Remediations', 'The same folder: HealthScripts.log. Intune > Scripts and remediations > the script > Device status.'],
      ['Intune policy and MDM errors', 'Event Viewer > Applications and Services Logs > Microsoft > Windows > DeviceManagement-Enterprise-Diagnostics-Provider > Admin.'],
      ['Autopilot', 'Event Viewer > Microsoft > Windows > ModernDeployment-Diagnostics-Provider > Autopilot; MdmDiagnosticsTool.exe -area Autopilot -cab <file>.'],
      ['Entra join and single sign-on', 'dsregcmd /status; Event Viewer > Microsoft > Windows > User Device Registration > Admin, and AAD > Operational.'],
      ['BitLocker', 'manage-bde -status; Event Viewer > Microsoft > Windows > BitLocker-API > Management.'],
      ['Windows LAPS', 'Event Viewer > Microsoft > Windows > LAPS > Operational.'],
      ['Defender and ASR rules', 'Event Viewer > Microsoft > Windows > Windows Defender > Operational: 1121 blocked, 1122 audited.'],
      ['Windows Update', 'Get-WindowsUpdateLog; Event Viewer > Microsoft > Windows > WindowsUpdateClient > Operational; Intune update reports.'],
      ['A full MDM report from the device', 'Settings > Accounts > Access work or school > Export your management log files (saved under C:\\Users\\Public\\Documents\\MDMDiagnostics).'],
      ['Mail that went missing', 'Exchange admin centre > Message trace, or Get-MessageTraceV2; then quarantine in the Defender portal.'],
      ['OneDrive sync', '%localappdata%\\Microsoft\\OneDrive\\logs; the OneDrive icon > Settings > Help.'],
      ['New Teams client', 'Ctrl+Alt+Shift+1 downloads the diagnostic logs.'],
      ['FSLogix profiles', 'C:\\ProgramData\\FSLogix\\Logs on the session host.'],
      ['A service outage', 'Microsoft 365 admin centre > Health > Service health, before anything else.']] },
  { id: 'errors', t: 'Error codes', intro: 'The codes that come up most. Search for the number you were given.', cols: ['Code', 'Where', 'Meaning', 'Usual fix'],
    rows: [['50126', 'Sign-in', 'Invalid username or password.', 'Wrong or old password; check saved passwords on phones.'],
      ['50053', 'Sign-in', 'Account locked (smart lockout) after too many failures.', 'Find the device retrying an old password; wait or reset.'],
      ['50074 / 50076', 'Sign-in', 'Strong authentication (MFA) required.', 'Normal when MFA is asked for; a problem only if it never completes.'],
      ['500121', 'Sign-in', 'Authentication failed during the MFA request.', 'User denied or did not respond; if they did not start it, the password is known.'],
      ['53000', 'Sign-in', 'Device is not in the required state (compliant or managed).', 'Enrol or fix compliance; or use protected apps on personal devices.'],
      ['53003', 'Sign-in', 'Blocked by a Conditional Access policy.', 'See which policy in the sign-in log; use the documented exception process.'],
      ['50105', 'Sign-in', 'The user is not assigned to the application.', 'Assign the user or group to the enterprise app.'],
      ['CountViolation', 'Group licensing', 'Not enough licences.', 'Free licences from leavers or buy more, then reprocess.'],
      ['MutuallyExclusiveViolation', 'Group licensing', 'Two licences that cannot be combined.', 'Remove one of the conflicting licences.'],
      ['0x80180014', 'Autopilot', 'Reused pre-provisioned or self-deploying device, or Windows enrolment blocked.', 'Delete the old Intune record; or check enrolment restrictions.'],
      ['80180018', 'Autopilot', 'A licensing problem: usually no Intune licence for the user.', 'Assign a licence that includes Intune.'],
      ['0x87D1041C', 'Win32 app', 'Installed, but the detection rule did not find it.', 'Fix the detection rule (path, 32-bit or 64-bit view, version).'],
      ['0x80070643 / 1603', 'Win32 app', 'Fatal error during an MSI install.', 'Read the MSI log; often the wrong install context or a missing prerequisite.'],
      ['0x80070666 / 1638', 'Installer', 'Another version of this product is already installed.', 'Make the new app supersede the old one, with Uninstall previous version.'],
      ['0x80070BC2', 'Win32 app', '3010 written as an HRESULT: installed, restart needed, but 3010 has no return code mapping.', 'Restore the default return codes.'],
      ['Error 1925 (in an MSI log)', 'Installer', 'Not enough privileges to install for all users; the exit code is 1603.', 'Set Install behavior to System.'],
      ['0x80D02002', 'Win32 app download', 'Delivery Optimization saw no progress within the time allowed.', 'Let the Intune and Delivery Optimization endpoints through the proxy without authentication.'],
      ['0x80070070', 'Win32 app', 'Not enough space on the disk.', 'Free some space, then clear the GRS wait if it cannot wait.'],
      ['-2016345060 and other negative numbers', 'IME registry', 'Error codes stored as signed decimals; this one is 0x87D1041C.', 'Convert them to hex before you search.'],
      ['1618', 'Installer', 'Another installation is already running.', 'Keep 1618 as Retry in the return codes.'],
      ['3010 / 1641', 'Installer', 'Success, restart needed (soft / hard).', 'Let Intune handle the restart behaviour.'],
      ['550 5.7.30', 'Mail', 'Basic authentication is not supported for client submission (SMTP AUTH).', 'Move the device or app to OAuth or SMTP relay.'],
      ['0x00000020', 'FSLogix', 'Sharing violation: the profile disk is in use.', 'Sign out the user\'s other session; set disconnected session limits.']] },
  { id: 'licence', t: 'Licensing at a glance', intro: 'Summary for Modern Workplace work as of December 2026. Licensing changes: check Microsoft\'s service descriptions before you promise a feature to a client.', cols: ['Plan', 'What it brings for this work'],
    rows: [['Microsoft 365 E3', 'Entra ID P1 (Conditional Access, dynamic groups), Intune, Windows Enterprise E3 (Remediations, Autopatch, Azure Virtual Desktop use rights, hotpatch eligibility), Defender for Endpoint Plan 1, Purview basics (manual labels, DLP for Exchange, SharePoint and OneDrive, retention). From July 2026 also Intune Plan 2, Remote Help, Advanced Analytics and Defender for Office 365 Plan 1.'],
      ['Microsoft 365 E5', 'Everything in E3, plus Entra ID P2 (PIM, risk-based Conditional Access, access reviews), Defender for Endpoint Plan 2, Defender for Office 365 Plan 2, Defender for Identity and Cloud Apps, automatic labelling, DLP for Teams and devices, Insider Risk Management. From July 2026 also Endpoint Privilege Management, Enterprise App Management, Cloud PKI and Security Copilot.'],
      ['Microsoft 365 Business Premium', 'For up to 300 users: Entra ID P1, Intune, Defender for Business, Defender for Office 365 Plan 1, and Windows Autopatch features since April 2025.'],
      ['Microsoft 365 F3', 'Frontline workers: Intune, Windows Enterprise E3 rights, Teams, a small (2 GB) mailbox, and web and mobile Office apps.'],
      ['Microsoft Entra ID P2', 'Can be bought on its own, for example just for the admins who need PIM.'],
      ['Windows 365', 'A separate per-user licence for each Cloud PC (Enterprise), or shared for shift workers (Frontline). The size comes from the licence.'],
      ['Shared mailboxes', 'No licence up to 50 GB. A licence for more space, an online archive or a litigation hold.']] },
  { id: 'dates', t: 'Dates and retirements', intro: 'The ones that matter for planning, as of 18 December 2026.', cols: ['What', 'When', 'What to do'],
    rows: [['Windows 10 end of support', '14 October 2025', 'Upgrade or replace; Extended Security Updates only as a bridge.'],
      ['Office 2016 and 2019, Exchange Server 2016 and 2019', 'End of support 14 October 2025', 'Microsoft 365 Apps and Exchange Online (or Exchange Server Subscription Edition).'],
      ['MSOnline and AzureAD PowerShell', 'Retired in 2025', 'Rewrite scripts with Microsoft Graph PowerShell.'],
      ['"Require approved client app" Conditional Access grant', 'Retired 30 June 2026; policies became read-only', 'Use "Require app protection policy".'],
      ['Microsoft 365 E3 and E5 add Intune capabilities', '1 July 2026', 'Use Remote Help, Advanced Analytics and Plan 2 (E3); EPM and Enterprise App Management (E5).'],
      ['Windows 11, version 26H2', 'Released 29 September 2026', 'An enablement package for 24H2 and 25H2: plan the upgrade.'],
      ['Windows 11, version 24H2 Home and Pro', 'End of updates 13 October 2026', 'Upgrade to 25H2 or 26H2. Enterprise and Education get 36 months.'],
      ['Windows Autopatch granular quality update approval', 'From 15 October 2026', 'Approve monthly updates per release if you need to.'],
      ['Microsoft Publisher', 'End of support October 2026', 'Remove it from Office deployments; move documents to Word or PowerPoint.'],
      ['SMTP AUTH basic authentication', 'Disabled by default for existing tenants from the end of December 2026; final removal date to be announced in 2027', 'Move scanners and apps to OAuth or SMTP relay.'],
      ['Windows 10 Enterprise LTSC 2021', 'End of support 12 January 2027', 'Plan the move to LTSC 2024 or Windows 11.'],
      ['Windows 11, version 24H2 Enterprise and Education', 'October 2027', 'Be on 25H2 or 26H2 before then.']] },
  { id: 'playbooks', t: 'Troubleshooting playbooks', intro: 'A first-pass checklist for the commonest symptoms.', cols: ['Symptom', 'Check, in this order'],
    rows: [['Cannot sign in', 'Service health. Sign-in log error code. Account enabled and not locked. Licence. Conditional Access result. Authentication methods registered.'],
      ['Device not compliant', 'Which setting fails (device compliance details). Restart for BitLocker and Secure Boot. Windows Update for the OS version. Defender on. Last check-in. Sync.'],
      ['App will not install', 'Assignment (required or available, user or device group). Requirements. AppWorkload.log. Silent switches and install context. Detection rule. Return code.'],
      ['Autopilot fails', 'Error code and the step it stopped at. Profile assigned (device group). Licence. Enrolment restrictions. The app the ESP waits for. MdmDiagnosticsTool logs.'],
      ['Email not received', 'Message trace. Quarantine. Inbox rules and forwarding. Mailbox full. Sender\'s bounce message. SPF, DKIM and DMARC for outside senders.'],
      ['Shared mailbox missing in Outlook', 'Full Access given directly (automapping) or through a group. Classic or new Outlook. Wait up to an hour. Add manually.'],
      ['OneDrive not syncing', 'Signed in, enough space, path under 400 characters, no blocked characters, file not open, the OneDrive logs, Known Folder Move policy.'],
      ['Teams meeting problems', 'Meeting options and meeting policy (lobby, presenters). Network quality: Call Quality Dashboard. New Teams logs.'],
      ['Policy not applying', 'Assigned to the right group type (user or device). Filters. Conflicts with another policy. Last check-in. The per-setting status in the device\'s configuration.'],
      ['Cloud PC or AVD cannot connect', 'Service health. Licence and assignment. Provisioning status or session host health. Conditional Access. Windows App version. Network to the region.']] },
  { id: 'standards', t: 'Naming and standards', intro: 'House rules that make a tenant readable. Agree yours, write them down, and stick to them.', cols: ['Thing', 'Example', 'Why'],
    rows: [['Users', 'firstname.lastname@{dom}', 'Predictable sign-in names and email addresses.'],
      ['Licence groups', 'LIC-M365-E3, LIC-Visio', 'Group-based licensing, visible at a glance.'],
      ['Intune device groups', 'DG-Win-Autopilot-{site}, DG-Win-Ring1-Pilot', 'The prefix says devices; the rest says what for.'],
      ['Intune user groups', 'UG-App-Visio-Users', 'Prefix says users; used for Available apps.'],
      ['Conditional Access', 'CA001-AllUsers-AllResources-RequireMFA', 'Number, who, what, control: the list explains itself.'],
      ['Intune policies', 'WIN-COMP-Baseline, WIN-CFG-BitLocker, WIN-ESP-Standard', 'Platform, type, purpose.'],
      ['Device names', 'CTS-%SERIAL% (15 characters at most)', 'Matches the sticker on the device.'],
      ['Break-glass accounts', 'Two, cloud-only, excluded from Conditional Access, FIDO2 keys in a safe', 'A tested way back in.'],
      ['Changes', 'Pilot, record, rollback plan, then broad', 'Nothing reaches everyone untested.']] },
  { id: 'tricks', t: 'Handy tricks', intro: 'Small things that save time on the job.', cols: ['Trick', 'How'],
    rows: [['Command prompt during Windows setup', 'Shift+F10 (some laptops: Fn+Shift+F10).'],
      ['Start Autopilot pre-provisioning', 'Press the Windows key five times on the first setup screen.'],
      ['Force an Intune check-in', 'Company Portal > Settings > Sync, or Settings > Accounts > Access work or school > Info > Sync.'],
      ['Outlook connection status (classic)', 'Hold Ctrl and right-click the Outlook icon in the system tray.'],
      ['Test a Conditional Access policy', 'Entra > Conditional Access > What If, before and after a change.'],
      ['Fix a device right now', 'Intune > the device > Run remediation, or Remote Help with the person\'s consent.'],
      ['Target hardware models without new groups', 'Assignment filters in Intune (model, manufacturer, OS version).'],
      ['Avoid assignment surprises', 'Do not mix user and device groups across include and exclude on the same policy.'],
      ['Find who did something', 'Audit logs filtered by the user and the date, in Entra and in Intune.'],
      ['Ask a device a live question', 'Intune > the device > Device query (Advanced Analytics).']] },
  { id: 'roles', t: 'Which role for which job', intro: 'The smallest built-in role that does each job. Practise it in the Admin roles tab.', cols: ['Job', 'Roles that can do it'], rows: [] },
  { id: 'ime', t: 'Intune Management Extension (IME)', intro: 'The agent behind Win32 apps, platform scripts and remediations: where it writes, what it keeps, and the timings that catch people out. Practise it in the IME lab.', cols: ['What', 'Where or how', 'Why it matters'],
    rows: [['The service', 'IntuneManagementExtension (Microsoft Intune Management Extension): Automatic, Local System.', 'If it is stopped or disabled, no Win32 app, platform script or remediation runs.'],
      ['When it is installed', 'Automatically, when a PowerShell script, a Win32 app or a Microsoft Store app is assigned.', 'No IME on a device usually means nothing that needs it is assigned yet.'],
      ['The logs', 'C:\\ProgramData\\Microsoft\\IntuneManagementExtension\\Logs', 'Open them in CMTrace, or collect them remotely with Collect diagnostics.'],
      ['IntuneManagementExtension.log', 'Check-ins, policies received, status sent.', 'Start here: is the IME checking in at all, and when did it last write?'],
      ['AppWorkload.log', 'Win32 and Store apps: requirements, download, install command, exit code, detection.', 'Search for the app ID and find the first step that went wrong.'],
      ['AppActionProcessor.log', 'Detection and applicability checks.', 'More detail on requirements and detection.'],
      ['AgentExecutor.log', 'PowerShell runs for platform scripts and app scripts.', 'Script output and exit codes.'],
      ['HealthScripts.log', 'Remediation runs.', 'Detection output, exit codes, and whether the host was 32-bit or 64-bit.'],
      ['Win32 app results', 'HKLM\\SOFTWARE\\Microsoft\\IntuneManagementExtension\\Win32Apps\\{user ID}\\{app ID}_{revision}', 'The last result for each app. An all-zero user ID means a device assignment.'],
      ['The GRS wait', '...\\Win32Apps\\{user ID}\\GRS\\{hash}, with a value named after the app.', 'The 24-hour wait after a failure. Delete it and the app key, then restart the service, to retry now.'],
      ['Platform script results', 'HKLM\\SOFTWARE\\Microsoft\\IntuneManagementExtension\\Policies\\{user ID}\\{policy ID}', 'Result and ErrorCode. Delete a key and restart the service to run that script once more.'],
      ['Content folders', 'C:\\Program Files (x86)\\Microsoft Intune Management Extension\\Content (Incoming, Staging) and C:\\Windows\\IMECache.', 'Download and unzip locations. Exclude them from antivirus scanning, as Microsoft recommends.'],
      ['Check-ins', 'Every hour for new Win32 app assignments, and when the service or device restarts.', 'A sync from Settings or the admin centre is an MDM check-in, not an IME one.'],
      ['Retries', 'Retry return codes such as 1618: three tries, five minutes apart. Other failures: the 24-hour GRS, 24 to 32 hours in practice.', 'Why a fixed app can take a day to install by itself.'],
      ['Platform scripts', 'Run once; again only if the script or policy changes; three retries if they fail.', 'Not a schedule: use a remediation to keep something true.'],
      ['Detection scripts', 'Exit 0 and some output on standard output means detected.', 'Exit 0 with no output is not detected (0x87D1041C).'],
      ['Remediation exit codes', 'Detection exit 1: issue found, the remediation runs. Exit 0: no issue.', 'The output text is only for reports.'],
      ['32-bit or 64-bit', 'Scripts and remediations run in 32-bit PowerShell unless set to 64-bit.', 'A 32-bit process reading HKLM\\SOFTWARE is redirected to WOW6432Node.'],
      ['Proxies', 'Unauthenticated access, no TLS inspection and byte-range requests for the Intune and Delivery Optimization endpoints.', 'Downloads run without a user\'s credentials: a proxy that asks for a sign-in gives 0x80D02002.'],
      ['Autopilot', 'Do not mix MSI line-of-business apps and Win32 apps on the Enrollment Status Page in classic Autopilot.', 'The two installers collide with 1618. Windows Autopilot device preparation supports the mix.']] },
  { id: 'glossary', t: 'Glossary', intro: 'The words you will hear in your first month.', cols: ['Term', 'Meaning'],
    rows: [['Autopilot', 'Sets a new Windows device up from the box with one sign-in.'], ['Break-glass account', 'An emergency Global Administrator, excluded from Conditional Access.'],
      ['BYOD', 'Bring your own device: personal phones and laptops used for work.'], ['Cloud PC', 'A Windows 365 virtual desktop for one person.'],
      ['Co-management', 'A device managed by Configuration Manager and Intune together, during a move to the cloud.'], ['Company Portal', 'The app people use to install available apps and see their devices.'],
      ['Compliance policy', 'Rules a device must meet; the result feeds Conditional Access.'], ['Conditional Access', 'If-then rules evaluated at sign-in.'],
      ['Detection rule', 'How Intune knows a Win32 app is installed.'], ['DLP', 'Data loss prevention: stops sensitive data leaving.'],
      ['Entra joined', 'A device joined to the cloud directory only.'], ['ESP', 'Enrollment Status Page: holds setup until key apps and policies are in.'],
      ['EUC', 'End-user computing: everything people use to work.'], ['FSLogix', 'Keeps profiles in containers on a file share for virtual desktops.'],
      ['GDAP', 'Granular delegated admin privileges, for partners.'], ['Group tag', 'A label on an Autopilot device, used by dynamic groups.'],
      ['Hotpatch', 'Security updates that apply without a restart on eligible devices.'], ['Hybrid joined', 'Joined to on-premises AD and registered in Entra ID.'],
      ['IME', 'Intune Management Extension: the agent that runs Win32 apps and scripts.'], ['LAPS', 'Local Administrator Password Solution: a unique rotating admin password per device.'],
      ['MAM', 'Mobile application management: protects data inside apps.'], ['MDM', 'Mobile device management: manages the whole device.'],
      ['Number matching', 'Typing the number shown at sign-in into Authenticator.'], ['Passkey', 'A phishing-resistant sign-in credential (FIDO2) on a key or a phone.'],
      ['PIM', 'Privileged Identity Management: roles activated just in time.'], ['Remediation', 'A detection and fix script pair run by Intune on a schedule.'],
      ['Report-only', 'A Conditional Access mode that records results without enforcing.'], ['Retention policy', 'Keeps (or deletes) content for a set period.'],
      ['Safeguard hold', 'Microsoft blocking an upgrade on devices with a known problem.'], ['Scope tag', 'Limits which Intune objects an admin role can see.'],
      ['Sensitivity label', 'A classification that can encrypt and mark content.'], ['Supersedence', 'A new app version replacing an old one in Intune.'],
      ['TAP', 'Temporary Access Pass: a time-limited code that counts as strong authentication.'], ['Tenant', 'Your organisation\'s instance of Microsoft 365, such as {tenant}.onmicrosoft.com.'],
      ['UPN', 'User principal name: the sign-in name.'], ['Update ring', 'A group of devices with the same update delays and deadlines.'],
      ['Usage location', 'Where a user works; needed for direct licence assignment.'], ['Win32 app', 'A traditional Windows app packaged as .intunewin.'],
      ['Windows App', 'The client for Windows 365, Azure Virtual Desktop and Dev Box.'], ['Zero Trust', 'Verify explicitly, use least privilege, assume breach.']] }
];
// The roles table comes from the roles lab, so the two always agree.
HB.find(x => x.id === 'roles').rows = Object.values(RTASKS).map(T => [T.n, lst(T.roles.map(r => ROLES[r].n))]);
function hbMatches(q) {
  const w = String(q || '').toLowerCase().trim(); if (!w) return null; const parts = w.split(/\s+/);
  return HB.map(s => ({ s, rows: s.rows.filter(r => { const txt = loc(r.join(' ')).toLowerCase() + ' ' + s.t.toLowerCase(); return parts.every(p => txt.includes(p)); }) })).filter(x => x.rows.length);
}
function hbMarkdown() {
  const out = ['# 8/24 Elite Modern Workplace Academy: the handbook', '', 'Checked against Microsoft documentation on ' + META.checked + '. Set for ' + CTRY().label + '.', ''];
  HB.forEach(s => { out.push('## ' + s.t, '', s.intro, '', '| ' + s.cols.join(' | ') + ' |', '|' + s.cols.map(() => ' --- ').join('|') + '|'); s.rows.forEach(r => out.push('| ' + r.map(c => loc(c).replace(/\|/g, '/')).join(' | ') + ' |')); out.push(''); });
  return out.join('\n');
}
const hbTable = (s, rows) => `<div class="scroll"><table class="stack hbt"><thead><tr>${s.cols.map(c => `<th>${esc(c)}</th>`).join('')}</tr></thead><tbody>${rows.map(r => `<tr>${r.map((c, i) => `<td data-l="${esc(s.cols[i])}">${i === 0 ? '<b>' + esc(loc(c)) + '</b>' : /^https:\/\//.test(loc(c)) ? `<a href="${esc(loc(c))}" target="_blank" rel="noopener">${esc(loc(c))}</a>` : esc(loc(c))}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
// A search also finds the fault tickets and runbooks that mention it, so one search box covers the whole academy's reference material.
function hbRelated(q) {
  const parts = String(q || '').toLowerCase().trim().split(/\s+/).filter(Boolean); if (!parts.length) return { tk: [], rb: [] };
  const hit = txt => { const t = loc(txt).toLowerCase(); return parts.every(p => t.includes(p)); };
  return { tk: TICKETS.filter(t => hit([t.title, t.ticket, t.evidence, t.why, t.fix.portal, t.fix.cli].join(' '))), rb: RUNBOOKS.filter(r => hit([r.t, r.when, r.cli].concat(r.portal).join(' '))) };
}
VIEWS.handbook = () => {
  const q = S.hb.q || ''; const found = hbMatches(q); const sec = HB.find(x => x.id === S.hb.sec) || null; const md = hbMarkdown(); const f = 'modern-workplace-handbook.md';
  const rel = hbRelated(q); const total = found ? found.reduce((n, x) => n + x.rows.length, 0) + rel.tk.length + rel.rb.length : 0;
  return `<div class="page">
    <div class="bhead"><div><h1>Handbook</h1><p class="sub">The reference to keep open while you work: admin centres, PowerShell, logs, error codes, licensing, dates, playbooks, standards and a glossary. Search everything at once.</p></div>
      <div class="row">${canSave(f) ? `<button class="b sm" data-a="dl" data-f="${f}" data-c="${esc(md)}">Download</button>` : ''}<button class="b sm" data-a="copy" data-c="${esc(md)}">${icon('copy')} Copy all</button></div></div>
    <div class="hbsearch">${icon('search')}<input id="hbQ" type="search" value="${esc(q)}" placeholder="Search: an error code, a log, a cmdlet, a portal, a term..." aria-label="Search the handbook" autocomplete="off" spellcheck="false">${q ? '<button class="b sm ghost" data-a="hbClear">Clear</button>' : ''}</div>
    ${found ? `<p class="small muted" aria-live="polite">${total} result${total === 1 ? '' : 's'} for "${esc(q)}"</p>${found.map(x => `<section class="block"><h2>${esc(x.s.t)}</h2>${hbTable(x.s, x.rows)}</section>`).join('')}
      ${rel.tk.length ? `<section class="block"><h2>Fault tickets</h2><div class="cards">${rel.tk.map(t => `<div class="card"><small class="muted">${esc(TK_PROV[t.prov])}, ${esc(t.level)}</small><h3>${esc(loc(t.title))}</h3><p>${esc(loc(t.ticket))}</p><div class="row"><button class="b sm" data-a="tutTicket" data-t="${t.id}">Open the ticket</button></div></div>`).join('')}</div></section>` : ''}
      ${rel.rb.length ? `<section class="block"><h2>Runbooks</h2><div class="cards">${rel.rb.map(r => `<div class="card"><small class="muted">${esc(r.when)}</small><h3>${esc(r.t)}</h3><div class="row"><button class="b sm" data-a="tutRb" data-r="${r.id}">Open the runbook</button></div></div>`).join('')}</div></section>` : ''}
      ${total ? '' : '<div class="status info">Nothing found. Try fewer words, or a code without spaces.</div>'}`
    : `<div class="hbnav">${HB.map(s => `<button class="${sec && sec.id === s.id ? 'on' : ''}" data-a="hbSec" data-k="${s.id}">${esc(s.t)}<small>${s.rows.length}</small></button>`).join('')}</div>
      ${(sec ? [sec] : HB).map(s => `<section class="block" id="hb-${s.id}"><h2>${esc(s.t)}</h2><p class="sub">${esc(loc(s.intro))}</p>${hbTable(s, s.rows)}</section>`).join('')}`}
  </div>`;
};
Object.assign(ACT, {
  hbSec: el => { S.hb.sec = S.hb.sec === el.dataset.k ? '' : el.dataset.k; render(); },
  hbClear: () => { S.hb.q = ''; render(); const i = $('#hbQ'); if (i) i.focus(); }
});
let hbT = null;
ON_INPUT.push(el => { if (el.id === 'hbQ') { S.hb.q = el.value; clearTimeout(hbT); hbT = setTimeout(render, 180); return true; } return false; });
