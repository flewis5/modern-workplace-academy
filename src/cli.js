// ---- cli.js ----
// The PowerShell lab: checked tasks with Microsoft Graph, Exchange Online, SharePoint, Teams and on-device tools.
// A small parser reads the command the way PowerShell does (case-insensitive names, -Param value, -Switch, -Param:$false, quotes and backticks),
// checks it against the task, and prints what the real tool would.
function psTokens(s) {
  s = String(s || '').replace(/`\r?\n/g, ' ').replace(/\\\r?\n/g, ' ').trim();
  const out = []; let cur = '', q = null, quoted = false;
  for (const ch of s) {
    if (q) { if (ch === q) q = null; else cur += ch; continue; }
    if (ch === '"' || ch === "'") { q = ch; quoted = true; continue; }
    if (ch === '|') { if (cur || quoted) { out.push(cur); cur = ''; quoted = false; } out.push('|'); continue; }
    if (/\s/.test(ch)) { if (cur || quoted) { out.push(cur); cur = ''; quoted = false; } continue; }
    cur += ch;
  }
  if (q) throw new Error('A ' + (q === '"' ? 'double' : 'single') + ' quote is not closed.');
  if (cur || quoted) out.push(cur);
  return out;
}
// Parameters start with - (or / for some Windows tools). -Name:value is one token. Switches take no value.
function psParse(s, t) {
  const all = psTokens(s); const pipe = all.indexOf('|'); const tk = pipe >= 0 ? all.slice(0, pipe) : all;
  const cmd = tk.length ? tk[0] : ''; const flags = {}; const pos = []; const sw = (t.sw || []).map(x => x.toLowerCase()); const slash = !!t.slash;
  const isParam = x => /^-{1,2}[a-z?]/i.test(x) || (slash && /^\/[a-z?]/i.test(x));
  let i = 1;
  while (i < tk.length) {
    const x = tk[i];
    if (isParam(x)) {
      const m = /^(-{1,2}|\/)([^:=]+)(?:[:=](.*))?$/.exec(x); const name = m[1] + m[2].toLowerCase(); i++;
      if (m[3] != null && m[3] !== '') { flags[name] = m[3]; continue; }
      if (sw.includes(name)) { flags[name] = true; continue; }
      if (i < tk.length && !isParam(tk[i])) { flags[name] = tk[i]; i++; } else flags[name] = true;
    } else { pos.push(x); i++; }
  }
  return { cmd, flags, pos, piped: pipe >= 0 };
}
const psBool = v => v === true || /^\$?true$/i.test(String(v));
const psFalse = v => /^\$?false$/i.test(String(v));
const psTest = (test, v, C) => typeof test === 'function' ? !!test(v, C) : test instanceof RegExp ? test.test(String(v)) : test === true ? psBool(v) : test === false ? psFalse(v) : String(v).toLowerCase() === String(loc(test)).toLowerCase();
function cliCheck(t, cmdline, C) {
  let P; try { P = psParse(cmdline, t); } catch (e) { return { ok: false, errs: [e.message] }; }
  if (!P.cmd) return { ok: false, errs: ['Type a command. This task uses ' + t.cmd + '.'] };
  const norm = x => x.toLowerCase().replace(/\.exe$/, '');
  if (norm(P.cmd) !== norm(t.cmd)) return { ok: false, errs: ['"' + P.cmd + '" is not the command for this task. ' + (t.cmdHint ? loc(t.cmdHint) : 'This task uses ' + t.cmd + '.')] };
  const al = t.alias || {}; const flags = {}; Object.keys(P.flags).forEach(k => { flags[al[k] || k] = P.flags[k]; });
  const val = k => k[0] === '#' ? P.pos[+k.slice(1)] : flags[k];
  const errs = [];
  (t.need || []).forEach(([k, test, msg]) => { const v = val(k); if (v == null || !psTest(test, v, C)) errs.push(loc(msg)); });
  (t.bad || []).forEach(([k, test, msg]) => { const v = val(k); if (v != null && psTest(test, v, C)) errs.push(loc(msg)); });
  if (t.extra) [].concat(t.extra(flags, P.pos, C) || []).forEach(e => errs.push(loc(e)));
  return { ok: !errs.length, errs, out: !errs.length && t.out ? loc(t.out(flags, P.pos, C)) : '' };
}
const LAB_TODAY = '2026-12-18';
const UPN = n => (v, C) => String(v).toLowerCase() === n + '@' + C.dom;
const CLI_AREAS = [['graph', 'Microsoft Graph: users and sign-ins'], ['exo', 'Exchange Online'], ['device', 'On the device'], ['intune', 'Intune and Autopilot'], ['ime', 'Intune Management Extension'], ['m365', 'SharePoint and Teams']];
const CLI_TASKS = [
  // ---------- Microsoft Graph ----------
  { id: 'ps1', area: 'graph', level: 'Beginner', t: 'Connect to Microsoft Graph', ask: 'Connect Microsoft Graph PowerShell so you can read and change users. Ask for the User.ReadWrite.All scope, and nothing more.',
    cmd: 'Connect-MgGraph', need: [['-scopes', /user\.readwrite\.all/i, 'Ask for the permission you need: -Scopes User.ReadWrite.All']], bad: [['-scopes', /directory\.readwrite\.all|\.all\s*,.*\.all/i, 'Ask only for what this job needs: User.ReadWrite.All']],
    ref: 'Connect-MgGraph -Scopes "User.ReadWrite.All"', hint: 'Connect-MgGraph takes -Scopes with a comma-separated list of permissions.',
    learn: 'You consent to the scopes once; every later command runs with them. MSOnline and AzureAD modules are retired: Microsoft Graph PowerShell replaced them.', out: () => 'Welcome to Microsoft Graph!\n\nConnected via delegated access using 14d82eec-204b-4c2f-b7e8-296a70dab67e\nReadme: https://aka.ms/graph/sdk/powershell\n\nNOTE: You can use the -NoWelcome parameter to suppress this message.' },
  { id: 'ps2', area: 'graph', level: 'Beginner', t: 'Look up a user', ask: 'Show Priya Shah\'s display name, department and usage location. Get-MgUser only returns a few properties unless you ask for more.',
    cmd: 'Get-MgUser', need: [['-userid', UPN('priya.shah'), 'Name her: -UserId priya.shah@{dom}'], ['-property', v => /department/i.test(v) && /usagelocation/i.test(v), 'Ask for the extra properties: -Property DisplayName,Department,UsageLocation']],
    ref: 'Get-MgUser -UserId priya.shah@{dom} -Property DisplayName,Department,UsageLocation | Format-List DisplayName,Department,UsageLocation', hint: 'Use -UserId with her UPN and -Property with a comma-separated list. Pipe to Format-List to show them.',
    learn: 'Graph returns a small default set of properties. -Property asks for more; -Filter and -All find many users at once.', out: () => 'DisplayName     : Priya Shah\nDepartment      : Finance\nUsageLocation   : {ul}' },
  { id: 'ps3', area: 'graph', level: 'Engineer', t: 'Block a leaver\'s sign-in', ask: 'Jordan Ellis leaves today. Disable his account (jordan.ellis@{dom}). AccountEnabled is a switch, so setting it to false needs a colon.',
    cmd: 'Update-MgUser', sw: ['-accountenabled'], need: [['-userid', UPN('jordan.ellis'), 'Name him: -UserId jordan.ellis@{dom}'], ['-accountenabled', false, 'Turn it off with a colon: -AccountEnabled:$false']],
    extra: (f, pos) => pos.some(p => psFalse(p)) ? 'A switch takes its value after a colon: -AccountEnabled:$false, not -AccountEnabled $false' : null,
    ref: 'Update-MgUser -UserId jordan.ellis@{dom} -AccountEnabled:$false', hint: '-AccountEnabled is a switch parameter. A space before $false makes PowerShell treat it as a separate value.',
    learn: 'Disabling stops new sign-ins. Existing sessions carry on until revoked: that is the next task.', out: () => '(no output: the account is disabled)' },
  { id: 'ps4', area: 'graph', level: 'Engineer', t: 'End every session', ask: 'Revoke all of Jordan\'s refresh tokens and session cookies, so every app has to sign in again.',
    cmd: 'Revoke-MgUserSignInSession', need: [['-userid', UPN('jordan.ellis'), 'Name him: -UserId jordan.ellis@{dom}']],
    ref: 'Revoke-MgUserSignInSession -UserId jordan.ellis@{dom}', hint: 'One parameter: -UserId.', learn: 'Access tokens already issued can last up to about an hour; apps that support Continuous Access Evaluation react much sooner.', out: () => 'Value\n-----\nTrue' },
  { id: 'ps5', area: 'graph', level: 'Senior', t: 'Issue a Temporary Access Pass', ask: 'Priya has a new phone. Create a one-time Temporary Access Pass for her that lasts one hour.',
    cmd: 'New-MgUserAuthenticationTemporaryAccessPassMethod', sw: ['-isusableonce'], need: [['-userid', UPN('priya.shah'), 'Name her: -UserId priya.shah@{dom}'], ['-isusableonce', true, 'Make it one-time: -IsUsableOnce'], ['-lifetimeinminutes', v => +v === 60, 'One hour: -LifetimeInMinutes 60']],
    ref: 'New-MgUserAuthenticationTemporaryAccessPassMethod -UserId priya.shah@{dom} -IsUsableOnce -LifetimeInMinutes 60', hint: 'The cmdlet name is long. -IsUsableOnce is a switch; -LifetimeInMinutes takes a number.',
    learn: 'Read the pass to her only after checking who she is, on a video call or in person. It needs the scope UserAuthenticationMethod.ReadWrite.All.', out: () => 'Id                                   IsUsable IsUsableOnce LifetimeInMinutes TemporaryAccessPass\n--                                   -------- ------------ ----------------- -------------------\n7c4f1a2e-5b8d-4c3e-9a1f-2d6e8b0c4f71 True     True         60                Jq3#x7Lm' },
  { id: 'ps6', area: 'graph', level: 'Senior', t: 'Who has not registered MFA?', ask: 'List everyone who has not registered for multifactor authentication, using the authentication methods registration report.',
    cmd: 'Get-MgReportAuthenticationMethodUserRegistrationDetail', need: [['-filter', /ismfaregistered\s+eq\s+false/i, 'Filter on the property: -Filter "isMfaRegistered eq false"']],
    ref: 'Get-MgReportAuthenticationMethodUserRegistrationDetail -Filter "isMfaRegistered eq false" | Select-Object UserPrincipalName', hint: 'Graph filters use OData: property eq value, in double quotes.',
    learn: 'Feed this list to the registration campaign, or to a friendly email, before you turn MFA on.', out: () => 'UserPrincipalName\n-----------------\nben.morris@{dom}\nscanner@{dom}\nchloe.wright@{dom}' },
  { id: 'ps7', area: 'graph', level: 'Senior', t: 'Read someone\'s sign-ins', ask: 'Show Priya\'s 10 most recent sign-ins to see why she keeps getting locked out.',
    cmd: 'Get-MgAuditLogSignIn', need: [['-filter', (v, C) => new RegExp("userprincipalname\\s+eq\\s+'priya\\.shah@" + C.dom.replace(/\./g, '\\.') + "'", 'i').test(v), 'Filter on her UPN: -Filter "userPrincipalName eq \'priya.shah@{dom}\'"'], ['-top', v => +v === 10, 'Ten results: -Top 10']],
    ref: 'Get-MgAuditLogSignIn -Filter "userPrincipalName eq \'priya.shah@{dom}\'" -Top 10', hint: 'Put the filter in double quotes, and the UPN inside it in single quotes.',
    learn: 'Needs AuditLog.Read.All. Error 50053 is smart lockout; 50126 is a wrong password; 53003 is a Conditional Access block.', out: () => 'CreatedDateTime      AppDisplayName           ClientAppUsed          ErrorCode\n---------------      --------------           -------------          ---------\n18/12/2026 09:08:12  Office 365 Exchange Online  Exchange ActiveSync  50053\n18/12/2026 09:02:40  Office 365 Exchange Online  Exchange ActiveSync  50126\n18/12/2026 09:02:31  Office 365 Exchange Online  Exchange ActiveSync  50126' },

  // ---------- Exchange Online ----------
  { id: 'ex1', area: 'exo', level: 'Beginner', t: 'Connect to Exchange Online', ask: 'Connect Exchange Online PowerShell as your admin account, admin@{dom}.',
    cmd: 'Connect-ExchangeOnline', need: [['-userprincipalname', UPN('admin'), 'Sign in as you: -UserPrincipalName admin@{dom}']],
    ref: 'Connect-ExchangeOnline -UserPrincipalName admin@{dom}', hint: 'Install the ExchangeOnlineManagement module first. -UserPrincipalName fills in the sign-in box.',
    learn: 'Version 3.7.0 or later of the module is needed for Get-MessageTraceV2.', out: () => '----------------------------------------------------------------------------------------\nThis V3 EXO PowerShell module contains new REST API backed Exchange Online cmdlets...\n----------------------------------------------------------------------------------------' },
  { id: 'ex2', area: 'exo', level: 'Engineer', t: 'Give Full Access to a shared mailbox', ask: 'Give Ben Morris Full Access to invoices@{dom}, with automapping so it appears in his Outlook.',
    cmd: 'Add-MailboxPermission', need: [['-identity', UPN('invoices'), 'The mailbox: -Identity invoices@{dom}'], ['-user', UPN('ben.morris'), 'Who gets access: -User ben.morris@{dom}'], ['-accessrights', /^fullaccess$/i, 'The right: -AccessRights FullAccess']],
    bad: [['-automapping', false, 'Leave automapping on so it appears in his Outlook']],
    ref: 'Add-MailboxPermission -Identity invoices@{dom} -User ben.morris@{dom} -AccessRights FullAccess -AutoMapping $true', hint: '-Identity is the mailbox, -User is the person.',
    learn: 'Automapping only works when the permission is given to the person directly, not to a group.', out: () => 'Identity          User                 AccessRights  IsInherited Deny\n--------          ----                 ------------  ----------- ----\nAccounts Payable  CONTOSO\\ben.morris  {FullAccess}  False       False' },
  { id: 'ex3', area: 'exo', level: 'Engineer', t: 'Give Send As', ask: 'Let Ben send as invoices@{dom}, without being asked to confirm.',
    cmd: 'Add-RecipientPermission', need: [['-identity', UPN('invoices'), 'The mailbox: -Identity invoices@{dom}'], ['-trustee', UPN('ben.morris'), 'Who: -Trustee ben.morris@{dom}'], ['-accessrights', /^sendas$/i, 'The right: -AccessRights SendAs']],
    ref: 'Add-RecipientPermission -Identity invoices@{dom} -Trustee ben.morris@{dom} -AccessRights SendAs -Confirm:$false', hint: 'Send As uses Add-RecipientPermission and -Trustee, not Add-MailboxPermission.',
    learn: 'Send As can take a while to work in Outlook. Send on Behalf is a different permission, set with Set-Mailbox -GrantSendOnBehalfTo.', out: () => 'Identity          Trustee              AccessControlType AccessRights Inherited\n--------          -------              ----------------- ------------ ---------\nAccounts Payable  ben.morris@{dom}  Allow             {SendAs}     False' },
  { id: 'ex4', area: 'exo', level: 'Engineer', t: 'Keep sent items together', ask: 'Make replies sent as invoices@{dom} land in the shared mailbox\'s own Sent Items.',
    cmd: 'Set-Mailbox', need: [['-identity', UPN('invoices'), 'The mailbox: -Identity invoices@{dom}'], ['-messagecopyforsentasenabled', true, 'Turn it on: -MessageCopyForSentAsEnabled $true']],
    ref: 'Set-Mailbox -Identity invoices@{dom} -MessageCopyForSentAsEnabled $true', hint: 'The parameter name says exactly what it does.',
    learn: '-MessageCopyForSentOnBehalfEnabled does the same for Send on Behalf.', out: () => '(no output: the setting is saved)' },
  { id: 'ex5', area: 'exo', level: 'Engineer', t: 'Convert a leaver\'s mailbox', ask: 'Convert Jordan\'s mailbox to a shared mailbox before his licence is removed.',
    cmd: 'Set-Mailbox', need: [['-identity', UPN('jordan.ellis'), 'The mailbox: -Identity jordan.ellis@{dom}'], ['-type', /^shared$/i, 'The new type: -Type Shared']],
    ref: 'Set-Mailbox -Identity jordan.ellis@{dom} -Type Shared', hint: 'Set-Mailbox with -Type.',
    learn: 'Convert first, then remove the licence. A shared mailbox needs no licence up to 50 GB.', out: () => '(no output: converted)\n\n> Get-Mailbox jordan.ellis@{dom} | Select-Object RecipientTypeDetails\n\nRecipientTypeDetails\n--------------------\nSharedMailbox' },
  { id: 'ex6', area: 'exo', level: 'Engineer', t: 'Set an automatic reply', ask: 'Turn on Jordan\'s automatic reply for outside senders, naming Amira Patel as the contact.',
    cmd: 'Set-MailboxAutoReplyConfiguration', need: [['-identity', UPN('jordan.ellis'), 'The mailbox: -Identity jordan.ellis@{dom}'], ['-autoreplystate', /^enabled$/i, 'Turn it on: -AutoReplyState Enabled'], ['-externalmessage', /amira/i, 'Tell outside senders who to contact: -ExternalMessage "...Amira Patel..."']],
    ref: 'Set-MailboxAutoReplyConfiguration -Identity jordan.ellis@{dom} -AutoReplyState Enabled -InternalMessage "Jordan has left. Please contact Amira Patel." -ExternalMessage "Jordan has left Contoso. Please contact Amira Patel, amira.patel@{dom}."', hint: 'Put each message in double quotes.',
    learn: '-ExternalAudience All or Known decides which outside senders get it.', out: () => '(no output: automatic replies are on)' },
  { id: 'ex7', area: 'exo', level: 'Senior', t: 'Trace a missing email', ask: 'A supplier, accounts@{partner}, says they emailed invoices@{dom} between 14 and 18 December 2026. Trace it with the current cmdlet.',
    cmd: 'Get-MessageTraceV2', cmdHint: 'Get-MessageTrace is being retired: use Get-MessageTraceV2.', need: [['-senderaddress', (v, C) => v.toLowerCase() === 'accounts@' + C.partner, 'The sender: -SenderAddress accounts@{partner}'], ['-recipientaddress', UPN('invoices'), 'The recipient: -RecipientAddress invoices@{dom}'], ['-startdate', /2026-12-14|14\/12\/2026|12\/14\/2026/, 'Start: -StartDate 2026-12-14'], ['-enddate', /2026-12-1[5-9]|1[5-9]\/12\/2026|12\/1[5-9]\/2026/, 'End: -EndDate 2026-12-18']],
    ref: 'Get-MessageTraceV2 -SenderAddress accounts@{partner} -RecipientAddress invoices@{dom} -StartDate 2026-12-14 -EndDate 2026-12-18', hint: 'Sender, recipient and a date range of up to 10 days.',
    learn: 'Get-MessageTraceV2 searches 90 days of data, up to 10 days per query. Use -ResultSize instead of the old paging parameters.', out: () => 'Received            SenderAddress        RecipientAddress   Subject            Status\n--------            -------------        ----------------   -------            ------\n15/12/2026 09:12:44 accounts@{partner}  invoices@{dom}  Remittance advice  Quarantined' },
  { id: 'ex8', area: 'exo', level: 'Senior', t: 'Hunt for hidden inbox rules', ask: 'Tom\'s mailbox may be compromised. List all his inbox rules, including hidden ones Outlook does not show.',
    cmd: 'Get-InboxRule', sw: ['-includehidden'], need: [['-mailbox', UPN('tom.hughes'), 'Whose rules: -Mailbox tom.hughes@{dom}'], ['-includehidden', true, 'Show hidden rules too: -IncludeHidden']],
    ref: 'Get-InboxRule -Mailbox tom.hughes@{dom} -IncludeHidden', hint: '-IncludeHidden is a switch.',
    learn: 'Attackers name rules "." or similar, and move replies to RSS Feeds or Archive so the victim never sees them.', out: () => 'Name                 Enabled Priority RuleIdentity\n----                 ------- -------- ------------\nJunk E-mail Rule     True    1        1\n.                    True    2        6830114560451526657' },
  { id: 'ex9', area: 'exo', level: 'Senior', t: 'Remove the attacker\'s rule', ask: 'Remove the rule called "." from Tom\'s mailbox, without a confirmation prompt.',
    cmd: 'Remove-InboxRule', need: [['-mailbox', UPN('tom.hughes'), 'Whose rule: -Mailbox tom.hughes@{dom}'], ['-identity', v => String(v) === '.', 'Which rule: -Identity "."']],
    ref: 'Remove-InboxRule -Mailbox tom.hughes@{dom} -Identity "." -Confirm:$false', hint: 'Quote the rule name.',
    learn: 'Then revoke his sessions, reset the password, and check his sent items and forwarding.', out: () => '(no output: the rule is removed)' },

  // ---------- On the device ----------
  { id: 'dv1', area: 'device', level: 'Beginner', t: 'Is this laptop joined?', ask: 'On the laptop, check how it is joined to Microsoft Entra ID and whether single sign-on is working.',
    cmd: 'dsregcmd', slash: true, need: [['/status', true, 'Show the state: dsregcmd /status']],
    ref: 'dsregcmd /status', hint: 'A Windows tool with slash parameters.',
    learn: 'AzureAdJoined YES means Entra joined; DomainJoined YES as well means hybrid. AzureAdPrt YES means single sign-on is working.', out: () => '+----------------------------------------------------------------------+\n| Device State                                                         |\n+----------------------------------------------------------------------+\n             AzureAdJoined : YES\n          EnterpriseJoined : NO\n              DomainJoined : NO\n               Device Name : CTS-5CG1234XYZ\n+----------------------------------------------------------------------+\n| SSO State                                                            |\n+----------------------------------------------------------------------+\n                AzureAdPrt : YES' },
  { id: 'dv2', area: 'device', level: 'Beginner', t: 'Is the disk encrypted?', ask: 'Check the BitLocker status of the C: drive.',
    cmd: 'manage-bde', need: [['-status', v => v === true || /^c:$/i.test(v), 'Show the status: manage-bde -status C:']],
    ref: 'manage-bde -status C:', hint: 'manage-bde with -status and the drive letter.',
    learn: 'In PowerShell, Get-BitLockerVolume shows the same. Protection On with Key Protectors including Numerical Password means a recovery key exists.', out: () => 'Volume C: [OS]\n    Conversion Status:    Fully Encrypted\n    Percentage Encrypted: 100.0%\n    Encryption Method:    XTS-AES 256\n    Protection Status:    Protection On\n    Key Protectors:\n        TPM\n        Numerical Password' },
  { id: 'dv3', area: 'device', level: 'Engineer', t: 'Collect Autopilot logs', ask: 'Collect the Autopilot, enrolment and TPM diagnostics into C:\\Temp\\autopilot.cab.',
    cmd: 'mdmdiagnosticstool', need: [['-area', /autopilot/i, 'Choose the areas: -area Autopilot;DeviceEnrollment;DeviceProvisioning;TPM'], ['-cab', /^c:\\temp\\.+\.cab$/i, 'Where to save it: -cab C:\\Temp\\autopilot.cab']],
    ref: 'mdmdiagnosticstool.exe -area "Autopilot;DeviceEnrollment;DeviceProvisioning;TPM" -cab C:\\Temp\\autopilot.cab', hint: 'MdmDiagnosticsTool.exe with -area and -cab.',
    learn: 'During setup, press Shift+F10 for a command prompt and run it there. Or use the ESP\'s "Collect logs" button.', out: () => 'Collecting diagnostics for areas: Autopilot;DeviceEnrollment;DeviceProvisioning;TPM\nSaved to C:\\Temp\\autopilot.cab' },
  { id: 'dv4', area: 'intune', level: 'Senior', t: 'Register a laptop with Autopilot', ask: 'A rebuilt laptop is not registered. Upload its hardware hash straight to Autopilot with the group tag {tag}, using the Get-WindowsAutopilotInfo script from the PowerShell Gallery.',
    cmd: 'Get-WindowsAutopilotInfo', sw: ['-online'], need: [['-online', true, 'Upload it directly: -Online'], ['-grouptag', (v, C) => v === C.tag, 'Tag it: -GroupTag {tag}']],
    ref: 'Get-WindowsAutopilotInfo -Online -GroupTag {tag}', hint: 'Install the script first (Install-Script Get-WindowsAutopilotInfo), then run it as an administrator.',
    learn: 'It signs you in to Graph and uploads the hash. In production, hardware hashes come from the supplier when you buy.', out: () => 'Connected to Intune tenant\nGathered details for device with serial number: 5CG1234XYZ\nWaiting for 1 of 1 to be imported\nAll devices imported successfully.' },
  { id: 'dv5', area: 'intune', level: 'Engineer', t: 'Read a LAPS password', ask: 'You need the local admin password for CTS-5CG24Q7K1 for a repair. Read it in plain text.',
    cmd: 'Get-LapsAADPassword', sw: ['-includepasswords', '-asplaintext'], need: [['-deviceids', /^cts-5cg24q7k1$/i, 'Which device: -DeviceIds CTS-5CG24Q7K1'], ['-includepasswords', true, 'Include the password: -IncludePasswords'], ['-asplaintext', true, 'Show it readably: -AsPlainText']],
    ref: 'Get-LapsAADPassword -DeviceIds CTS-5CG24Q7K1 -IncludePasswords -AsPlainText', hint: 'Two switches after the device.',
    learn: 'Needs a Graph connection with DeviceLocalCredential.Read.All, and a role that can read LAPS passwords. Every read is audited: rotate it after use.', out: () => 'DeviceName             : CTS-5CG24Q7K1\nAccount                : Administrator\nPassword               : vR8#qT2!mZ6&kW\nPasswordExpirationTime : 17/01/2027 10:14:02\nPasswordUpdateTime     : 18/12/2026 10:14:02' },
  { id: 'dv6', area: 'intune', level: 'Engineer', t: 'Sync a device now', ask: 'Tell the Intune managed device with ID 0b1c2d3e-4f50-6172-8394-a5b6c7d8e9f0 to check in now.',
    cmd: 'Sync-MgDeviceManagementManagedDevice', need: [['-manageddeviceid', /^0b1c2d3e-4f50-6172-8394-a5b6c7d8e9f0$/i, 'Which device: -ManagedDeviceId 0b1c2d3e-4f50-6172-8394-a5b6c7d8e9f0']],
    ref: 'Sync-MgDeviceManagementManagedDevice -ManagedDeviceId 0b1c2d3e-4f50-6172-8394-a5b6c7d8e9f0', hint: 'The Intune device ID, not the Entra device ID.',
    learn: 'Needs DeviceManagementManagedDevices.PrivilegedOperations.All. The device must be online to receive it.', out: () => '(no output: sync sent)' },
  { id: 'dv7', area: 'device', level: 'Beginner', t: 'Install an app with winget', ask: 'Install 7-Zip silently with winget, matching its ID exactly.',
    cmd: 'winget', alias: { '-e': '--exact', '-h': '--silent' }, need: [['#0', /^install$/i, 'The action comes first: winget install'], ['--id', /^7zip\.7zip$/i, 'The package: --id 7zip.7zip'], ['--exact', true, 'Match the ID exactly: -e (or --exact)'], ['--silent', true, 'No windows: --silent (or -h)']],
    ref: 'winget install --id 7zip.7zip -e --silent', hint: 'winget install, then --id, -e and --silent.',
    learn: 'Intune\'s Microsoft Store app type uses winget behind the scenes for Store apps.', out: () => 'Found 7-Zip [7zip.7zip]\nThis application is licensed to you by its owner.\nDownloading ...\nSuccessfully verified installer hash\nStarting package install...\nSuccessfully installed' },
  { id: 'dv8', area: 'intune', level: 'Engineer', t: 'Package a Win32 app', ask: 'Wrap the installer ContosoExpenses-4.2.1-x64.msi from C:\\Packages\\Expenses into an .intunewin file in C:\\Packages\\Output, quietly.',
    cmd: 'IntuneWinAppUtil', sw: ['-q'], need: [['-c', /^c:\\packages\\expenses$/i, 'The source folder: -c C:\\Packages\\Expenses'], ['-s', /^contosoexpenses-4\.2\.1-x64\.msi$/i, 'The setup file: -s ContosoExpenses-4.2.1-x64.msi'], ['-o', /^c:\\packages\\output$/i, 'The output folder: -o C:\\Packages\\Output'], ['-q', true, 'Quiet mode: -q']],
    ref: 'IntuneWinAppUtil.exe -c C:\\Packages\\Expenses -s ContosoExpenses-4.2.1-x64.msi -o C:\\Packages\\Output -q', hint: '-c source folder, -s setup file, -o output folder, -q quiet.',
    learn: 'Everything in the source folder goes into the package, so keep it to what the install needs.', out: () => 'INFO   Validating parameters\nINFO   Compressing the source folder C:\\Packages\\Expenses\nINFO   Encrypting file\nINFO   Done!!!\n       C:\\Packages\\Output\\ContosoExpenses-4.2.1-x64.intunewin' },

  // ---------- SharePoint and Teams ----------
  { id: 'sp1', area: 'm365', level: 'Senior', t: 'Turn off Anyone links', ask: 'After Connect-SPOService, set tenant sharing to "New and existing guests" so Anyone links stop working.',
    cmd: 'Set-SPOTenant', need: [['-sharingcapability', /^externalusersharingonly$/i, 'New and existing guests is: -SharingCapability ExternalUserSharingOnly']], bad: [['-sharingcapability', /^externaluserandguestsharing$/i, 'ExternalUserAndGuestSharing is the one that allows Anyone links']],
    ref: 'Set-SPOTenant -SharingCapability ExternalUserSharingOnly', hint: 'The values are Disabled, ExistingExternalUserSharingOnly, ExternalUserSharingOnly and ExternalUserAndGuestSharing.',
    learn: 'Anyone links already created stop working when Anyone sharing is turned off.', out: () => '(no output: tenant sharing updated)' },
  { id: 'tm1', area: 'm365', level: 'Senior', t: 'Make outsiders wait in the lobby', ask: 'In the Global meeting policy, let only people in the organisation (not guests) bypass the lobby.',
    cmd: 'Set-CsTeamsMeetingPolicy', need: [['-identity', /^global$/i, 'The policy: -Identity Global'], ['-autoadmittedusers', /^everyoneincompanyexcludingguests$/i, 'People in my org only: -AutoAdmittedUsers EveryoneInCompanyExcludingGuests']],
    ref: 'Set-CsTeamsMeetingPolicy -Identity Global -AutoAdmittedUsers EveryoneInCompanyExcludingGuests', hint: 'AutoAdmittedUsers is "Who can bypass the lobby" in the admin centre.',
    learn: 'EveryoneInCompany includes guests; EveryoneInCompanyExcludingGuests does not. -AllowPSTNUsersToBypassLobby $false makes callers wait too.', out: () => '(no output: the Global policy is updated; allow a few hours to apply)' },
  { id: 'up1', area: 'device', level: 'Beginner', t: 'Which Windows version is this?', ask: 'Show the Windows edition, the version (such as 24H2) and the build of this laptop.',
    cmd: 'Get-ComputerInfo', need: [['-property', v => /osdisplayversion/i.test(v) && /windowsproductname|osname/i.test(v), 'Ask for the version: -Property WindowsProductName,OSDisplayVersion,OsBuildNumber']],
    ref: 'Get-ComputerInfo -Property WindowsProductName,OSDisplayVersion,OsBuildNumber', hint: 'Get-ComputerInfo is slow with everything: ask for just the properties you need.',
    learn: 'Build 26100 is 24H2. WindowsProductName still says Windows 10 on Windows 11, a well-known registry quirk: trust the build number (22000 and above is Windows 11). Compliance policies check the build too.', out: () => 'WindowsProductName OSDisplayVersion OsBuildNumber\n------------------ ---------------- -------------\nWindows 10 Enterprise 24H2         26100' },
  // ---------- Intune Management Extension, on the device ----------
  { id: 'im1', area: 'ime', level: 'Beginner', t: 'Is the IME running?', ask: 'No app from Company Portal ever installs on this laptop. Check the Intune Management Extension service before anything else.',
    cmd: 'Get-Service', extra: (f, pos) => /^intunemanagementextension$/i.test(f['-name'] || pos[0] || '') ? null : 'Which service: -Name IntuneManagementExtension',
    ref: 'Get-Service -Name IntuneManagementExtension', hint: 'The service name has no spaces: IntuneManagementExtension.',
    learn: 'Running is healthy. Stopped, or a startup type of Disabled, means no Win32 app, platform script or remediation will run until it is fixed. Add | Select-Object Status, StartType to see both.',
    out: () => 'Status   Name                       DisplayName\n------   ----                       -----------\nRunning  IntuneManagementExtension  Microsoft Intune Management Extension' },
  { id: 'im2', area: 'ime', level: 'Beginner', t: 'Find the IME logs', ask: 'List the Intune Management Extension\'s log files, so you can see which ones were written today.',
    cmd: 'Get-ChildItem', extra: (f, pos) => /^c:\\programdata\\microsoft\\intunemanagementextension\\logs\\?$/i.test(f['-path'] || pos[0] || '') ? null : 'The folder: -Path C:\\ProgramData\\Microsoft\\IntuneManagementExtension\\Logs',
    ref: 'Get-ChildItem -Path C:\\ProgramData\\Microsoft\\IntuneManagementExtension\\Logs', hint: 'They live under ProgramData, not Program Files.',
    learn: 'Read LastWriteTime first: a log that stopped days ago tells you more than any line in it. Open the files in CMTrace, which colours errors red and warnings yellow.',
    out: () => '    Directory: C:\\ProgramData\\Microsoft\\IntuneManagementExtension\\Logs\n\nMode    LastWriteTime        Length Name\n----    -------------        ------ ----\n-a---   21/12/2026  09:42   1204322 AppWorkload.log\n-a---   21/12/2026  09:41    388117 AppActionProcessor.log\n-a---   30/11/2026  09:02     91530 AgentExecutor.log\n-a---   21/12/2026  09:05     40211 ClientCertCheck.log\n-a---   21/12/2026  08:58     72904 ClientHealth.log\n-a---   21/12/2026  07:00    155630 HealthScripts.log\n-a---   21/12/2026  09:42    812406 IntuneManagementExtension.log\n-a---   21/12/2026  09:10     20874 Sensor.log\n-a---   21/12/2026  09:05    233019 Win32AppInventory.log' },
  { id: 'im3', area: 'ime', level: 'Engineer', t: 'Pull one app out of AppWorkload.log', ask: 'Contoso Expenses (app ID a1c7e2b4-5f3d-4e8a-9b61-2d7c0f9e4a13) failed on this laptop. Show every line about it in AppWorkload.log.',
    cmd: 'Select-String', need: [['-path', /intunemanagementextension\\logs\\appworkload\.log$/i, 'The file: -Path C:\\ProgramData\\Microsoft\\IntuneManagementExtension\\Logs\\AppWorkload.log'], ['-pattern', /a1c7e2b4/i, 'What to find: -Pattern a1c7e2b4-5f3d-4e8a-9b61-2d7c0f9e4a13']],
    ref: 'Select-String -Path C:\\ProgramData\\Microsoft\\IntuneManagementExtension\\Logs\\AppWorkload.log -Pattern a1c7e2b4-5f3d-4e8a-9b61-2d7c0f9e4a13', hint: 'Select-String is PowerShell\'s grep: -Path for the file, -Pattern for the text.',
    learn: 'The app ID is in the Intune admin centre\'s address bar when you open the app. Searching for it skips every other app in the log.',
    out: () => 'AppWorkload.log:1844:[Win32App][ActionProcessor] App a1c7e2b4-5f3d-4e8a-9b61-2d7c0f9e4a13_2 (Contoso Expenses 4.2.1): intent RequiredInstall. Detection: NotDetected.\nAppWorkload.log:1861:[Win32App][ExecutionManager] Installer process exited. lpExitCode 0\nAppWorkload.log:1863:[Win32App][DetectionActionHandler] Detection for app a1c7e2b4-5f3d-4e8a-9b61-2d7c0f9e4a13_2 resulted in: NotDetected.\nAppWorkload.log:1864:[Win32App][ReportingManager] App a1c7e2b4-5f3d-4e8a-9b61-2d7c0f9e4a13_2: install failed, error code 0x87D1041C.' },
  { id: 'im4', area: 'ime', level: 'Engineer', t: 'Make the IME check in now', ask: 'You have fixed an app\'s detection rule in Intune and want the laptop to pick it up straight away, not within the hour. Restart the IME service.',
    cmd: 'Restart-Service', sw: ['-force'], extra: (f, pos) => /^intunemanagementextension$/i.test(f['-name'] || pos[0] || '') ? null : 'Which service: -Name IntuneManagementExtension',
    ref: 'Restart-Service -Name IntuneManagementExtension', hint: 'Restart-Service with the service name. Run PowerShell as an administrator.',
    learn: 'A restart makes the IME check in with Intune at once. A sync from Settings or the admin centre only starts an MDM check-in, which does not do this.',
    out: () => 'WARNING: Waiting for service \'Microsoft Intune Management Extension (IntuneManagementExtension)\' to stop...' },
  { id: 'im5', area: 'ime', level: 'Senior', t: 'Find an app\'s keys and its GRS entry', ask: 'An app is stuck in its 24-hour GRS wait. List everything under the IME\'s Win32Apps registry key, subkeys included.',
    cmd: 'Get-ChildItem', sw: ['-recurse'], need: [['-recurse', true, 'Include the subkeys: -Recurse']], extra: (f, pos) => /^hklm:\\software\\microsoft\\intunemanagementextension\\win32apps\\?$/i.test(f['-path'] || pos[0] || '') ? null : 'The key: -Path HKLM:\\SOFTWARE\\Microsoft\\IntuneManagementExtension\\Win32Apps',
    ref: 'Get-ChildItem -Path HKLM:\\SOFTWARE\\Microsoft\\IntuneManagementExtension\\Win32Apps -Recurse', hint: 'Registry keys work like folders in PowerShell: HKLM: is a drive.',
    learn: 'Each user ID (all zeros for the device) holds one key per app, named app ID_revision, and a GRS key. The GRS subkey with a value named after the app is the one holding the wait.',
    out: () => '    Hive: HKEY_LOCAL_MACHINE\\SOFTWARE\\Microsoft\\IntuneManagementExtension\\Win32Apps\n\nName                                  Property\n----                                  --------\n3a7e9b24-c1f5-4d06-9e82-7b40c5d1a6e9\n\n    Hive: HKEY_LOCAL_MACHINE\\SOFTWARE\\Microsoft\\IntuneManagementExtension\\Win32Apps\\3a7e9b24-c1f5-4d06-9e82-7b40c5d1a6e9\n\nName                                    Property\n----                                    --------\na1c7e2b4-5f3d-4e8a-9b61-2d7c0f9e4a13_2  EnforcementStateMessage : {"EnforcementState":5000,"ErrorCode":-2147024784}\nGRS\n\n    Hive: ...\\Win32Apps\\3a7e9b24-c1f5-4d06-9e82-7b40c5d1a6e9\\GRS\n\nName                                          Property\n----                                          --------\nbH3pW8qL1zN6vT4kR9mC2xF7sD0jG5yA8eU3iK6oP1c=  a1c7e2b4-5f3d-4e8a-9b61-2d7c0f9e4a13_2 : 12/20/2026 14:02:12' },
  { id: 'im6', area: 'ime', level: 'Senior', t: 'Clear the GRS wait', ask: 'The cause is fixed. Delete the GRS key you found: HKLM:\\SOFTWARE\\Microsoft\\IntuneManagementExtension\\Win32Apps\\3a7e9b24-c1f5-4d06-9e82-7b40c5d1a6e9\\GRS\\bH3pW8qL1zN6vT4kR9mC2xF7sD0jG5yA8eU3iK6oP1c=',
    cmd: 'Remove-Item', sw: ['-recurse', '-force'], extra: (f, pos) => /^hklm:\\software\\microsoft\\intunemanagementextension\\win32apps\\3a7e9b24-c1f5-4d06-9e82-7b40c5d1a6e9\\grs\\bh3pw8ql1zn6vt4kr9mc2xf7sd0jg5ya8eu3ik6op1c=$/i.test(f['-path'] || pos[0] || '') ? null : 'Only that one key: -Path HKLM:\\SOFTWARE\\Microsoft\\IntuneManagementExtension\\Win32Apps\\3a7e9b24-c1f5-4d06-9e82-7b40c5d1a6e9\\GRS\\bH3pW8qL1zN6vT4kR9mC2xF7sD0jG5yA8eU3iK6oP1c=',
    ref: 'Remove-Item -Path HKLM:\\SOFTWARE\\Microsoft\\IntuneManagementExtension\\Win32Apps\\3a7e9b24-c1f5-4d06-9e82-7b40c5d1a6e9\\GRS\\bH3pW8qL1zN6vT4kR9mC2xF7sD0jG5yA8eU3iK6oP1c=', hint: 'Remove-Item with the full key path. Copy it from the task rather than typing it.',
    learn: 'Delete the app\'s own key too (app ID_revision), then restart the IME service so it evaluates the app at once. Never delete the whole IntuneManagementExtension key: it resets every app and script on the laptop.',
    out: () => '# No output means it worked. Test-Path on the key now returns False.' },
];
const CLI_CHEAT = {
  graph: [['Install once', 'Install-Module Microsoft.Graph -Scope CurrentUser'], ['Connect with only what you need', 'Connect-MgGraph -Scopes "User.Read.All"'], ['Who am I connected as?', 'Get-MgContext'], ['Find any cmdlet', 'Find-MgGraphCommand -Uri "/users"'], ['Disconnect', 'Disconnect-MgGraph']],
  exo: [['Install once', 'Install-Module ExchangeOnlineManagement -Scope CurrentUser'], ['Connect', 'Connect-ExchangeOnline -UserPrincipalName you@{dom}'], ['A mailbox\'s permissions', 'Get-MailboxPermission invoices@{dom}\nGet-RecipientPermission invoices@{dom}'], ['Mail flow', 'Get-MessageTraceV2 -RecipientAddress x@{dom} -StartDate (Get-Date).AddDays(-2)']],
  device: [['Join and SSO state', 'dsregcmd /status'], ['BitLocker', 'manage-bde -status C:\nGet-BitLockerVolume'], ['Group Policy and MDM results', 'gpresult /r\nmdmdiagnosticstool.exe -out C:\\Temp\\mdm'], ['Intune app logs', 'C:\\ProgramData\\Microsoft\\IntuneManagementExtension\\Logs']],
  intune: [['Intune in Graph', 'Get-MgDeviceManagementManagedDevice -Filter "deviceName eq \'CTS-5CG1\'"'], ['Windows LAPS', 'Get-LapsAADPassword -DeviceIds <name> -IncludePasswords -AsPlainText'], ['Content Prep Tool', 'IntuneWinAppUtil.exe -c <src> -s <setup> -o <out> -q'], ['Autopilot hash', 'Get-WindowsAutopilotInfo -OutputFile C:\\Temp\\hash.csv']],
  ime: [['Is the IME running?', 'Get-Service -Name IntuneManagementExtension'], ['Make it check in now', 'Restart-Service -Name IntuneManagementExtension'], ['The logs', 'C:\\ProgramData\\Microsoft\\IntuneManagementExtension\\Logs'], ['Search a log for an app', "Select-String -Path <log> -Pattern '<app ID>'"], ['Win32 app results and GRS', 'Get-ChildItem HKLM:\\SOFTWARE\\Microsoft\\IntuneManagementExtension\\Win32Apps -Recurse'], ['Platform script results', 'Get-ChildItem HKLM:\\SOFTWARE\\Microsoft\\IntuneManagementExtension\\Policies -Recurse'], ['Which PowerShell host am I in?', '[Environment]::Is64BitProcess']],
  m365: [['SharePoint', 'Connect-SPOService -Url https://{tenant}-admin.sharepoint.com\nGet-SPOTenant | Select-Object SharingCapability'], ['Teams', 'Connect-MicrosoftTeams\nGet-CsTeamsMeetingPolicy -Identity Global'], ['Assign a policy', 'Grant-CsTeamsMeetingPolicy -Identity user@{dom} -PolicyName "Lobby-Strict"']]
};
const CLI_BEFORE = ['Check where you are first: Get-MgContext, or Get-ConnectionInformation for Exchange.', 'Use an admin account with the role you need, activated in PIM, and only the scopes the job needs.', 'Try a change on one test user or device before you loop it over a thousand.', 'Automation should use an app registration with a certificate or a managed identity, never your own sign-in.'];
const cliRef = t => loc(typeof t.ref === 'function' ? t.ref() : t.ref);
VIEWS.cli = () => {
  const C = CTRY(); const t = CLI_TASKS.find(x => x.id === S.cli.task) || CLI_TASKS[0]; const cmd = S.cli.cmd[t.id] != null ? S.cli.cmd[t.id] : ''; const ran = S.cli.ran[t.id];
  const res = ran ? cliCheck(t, cmd, C) : null; const nDone = CLI_TASKS.filter(x => S.cli.done[x.id]).length;
  const prompt = t.area === 'device' ? 'PS C:\\WINDOWS\\system32>' : 'PS C:\\Users\\you>';
  return `<div class="page">${missionBar()}
    <div class="bhead"><div><h1>PowerShell lab</h1><p class="sub">The everyday Modern Workplace jobs from the command line, from your first connection to hunting an attacker\'s inbox rule. Each task is checked like a reviewer would: right cmdlet, right parameters, safe values. Nothing runs against a real tenant.</p></div><span class="pill ${nDone === CLI_TASKS.length ? 'ok' : 'info'}">${nDone} of ${CLI_TASKS.length} tasks done</span></div>
    <div class="cligrid">
      <nav class="panel clitracks" aria-label="Tasks">${CLI_AREAS.map(([a, n]) => { const L = CLI_TASKS.filter(x => x.area === a); return `<h3>${esc(n)}${L.every(x => S.cli.done[x.id]) ? ' ✓' : ''}</h3>${L.map(x => `<button class="${x.id === t.id ? 'on' : ''} ${S.cli.done[x.id] ? 'done' : ''}" data-a="cliTask" data-k="${x.id}">${S.cli.done[x.id] ? '✓ ' : ''}${esc(loc(x.t))}<small>${x.level}</small></button>`).join('')}`; }).join('')}</nav>
      <div class="panel clitask"><div class="bhead"><div><small class="muted">${esc(CLI_AREAS.find(a => a[0] === t.area)[1])}, ${t.level}</small><h2 style="margin-top:2px">${esc(loc(t.t))}</h2></div>${S.cli.done[t.id] ? '<span class="pill ok">Done</span>' : ''}</div>
        <p class="lede" style="font-size:16px">${esc(loc(t.ask))}</p>
        <div class="term"><div class="termbar"><i></i><i></i><i></i><span>Windows PowerShell 7 (simulated)</span></div>
          <label class="tline"><span class="tprompt">${esc(prompt)}</span><textarea id="cliIn" rows="3" spellcheck="false" autocapitalize="off" autocomplete="off" aria-label="Your command" placeholder="${esc(t.cmd)} ...">${esc(cmd)}</textarea></label>
          ${res ? `<pre class="tout ${res.ok ? 'ok' : 'bad'}">${res.ok ? esc(res.out) : 'Checked against the task: ' + res.errs.length + ' to fix\n' + res.errs.map(e => '  ✕ ' + esc(e)).join('\n')}</pre>` : ''}</div>
        <div class="row" style="margin-top:8px"><button class="b primary" data-a="cliRun">${icon('play')} Run and check</button><button class="b sm" data-a="cliHint">${S.cli.hint[t.id] ? 'Hide the hint' : 'Show a hint'}</button><button class="b sm ghost" data-a="cliShow">Show an answer</button><button class="b sm ghost" data-a="cliNext">Next task</button></div>
        ${S.cli.hint[t.id] ? `<p class="why"><b>Hint.</b> ${esc(loc(t.hint))}</p>` : ''}
        ${res && res.ok ? `<div class="status ok" style="margin-top:10px"><b>Correct.</b> ${esc(loc(t.learn))}</div>` : res ? `<div class="status warn" style="margin-top:10px">${res.errs.length} thing${res.errs.length > 1 ? 's' : ''} to fix. The real cmdlet would refuse it, or do something you did not intend.</div>` : ''}
        <p class="small muted" style="margin-top:10px">Ctrl and Enter runs it. Split long commands over lines with a backtick (\`) at the end of the line. Anything after a pipe (|) is accepted but not checked.</p></div>
      <aside class="panel cliref"><h3>Cheat sheet</h3>${CLI_CHEAT[t.area].map(x => `<p class="small"><b>${esc(x[0])}</b></p><pre class="mini">${esc(loc(x[1]))}</pre>`).join('')}
        <h3>Before you run it for real</h3><ul class="small notes">${CLI_BEFORE.map(x => `<li>${esc(x)}</li>`).join('')}</ul></aside>
    </div>
  </div>`;
};
Object.assign(ACT, {
  cliTask: el => { S.cli.task = el.dataset.k; render(); const p = $('.clitask'); if (p && p.getBoundingClientRect().top < 0) p.scrollIntoView({ behavior: 'smooth', block: 'start' }); },
  cliRun: () => { const t = CLI_TASKS.find(x => x.id === S.cli.task) || CLI_TASKS[0]; const el = $('#cliIn'); if (el) S.cli.cmd[t.id] = el.value; S.cli.ran[t.id] = true;
    const r = cliCheck(t, S.cli.cmd[t.id], CTRY()); if (r.ok) { if (!S.cli.done[t.id]) toast('Correct: ' + loc(t.t)); S.cli.done[t.id] = true; S.cli.fresh = S.cli.fresh || {}; S.cli.fresh[t.id] = true; } render(); },
  cliHint: () => { const k = S.cli.task; S.cli.hint[k] = !S.cli.hint[k]; render(); },
  cliShow: () => { const t = CLI_TASKS.find(x => x.id === S.cli.task) || CLI_TASKS[0]; S.cli.cmd[t.id] = cliRef(t); delete S.cli.ran[t.id]; render(); toast('An answer is in the box. Press Run and check to see it work.'); },
  cliNext: () => { const i = CLI_TASKS.findIndex(x => x.id === S.cli.task); S.cli.task = CLI_TASKS[(i + 1) % CLI_TASKS.length].id; render(); }
});
ON_INPUT.push(el => { if (el.id === 'cliIn') { S.cli.cmd[S.cli.task] = el.value; save(); return true; } return false; });
ON_KEY.push(e => { if (e.target && e.target.id === 'cliIn' && e.key === 'Enter' && (e.ctrlKey || e.metaKey)) { e.preventDefault(); ACT.cliRun(); return true; } return false; });
