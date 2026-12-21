# 8/24 Elite Modern Workplace Academy: day-to-day runbooks

Set for United Kingdom (contoso.co.uk). Replace the example names with your own. Checked against Microsoft documentation on 21 December 2026.

## 1. New starter

_Every week, from an HR ticket_

### In the admin centres

1. Entra admin centre > Users > New user > Create new user: UPN firstname.lastname@contoso.co.uk, display name, auto-generated password.
2. Properties: job title, department (exactly as dynamic groups expect), manager, usage location United Kingdom.
3. Assignments: the licence group (LIC-M365-E3) and the role's groups. Never "copy Ben".
4. Authentication methods: add a one-time Temporary Access Pass that starts on their first morning.
5. Check the next day: licence assigned without errors, mailbox created, groups present.
6. Hand the pass over in person or on a video call with ID. Record the ticket.

### In PowerShell

```powershell
Connect-MgGraph -Scopes "User.ReadWrite.All","Group.ReadWrite.All","UserAuthenticationMethod.ReadWrite.All"
$pw = @{ Password = [guid]::NewGuid().ToString() + "!Aa1"; ForceChangePasswordNextSignIn = $true }
$u = New-MgUser -DisplayName "Priya Shah" -UserPrincipalName priya.shah@contoso.co.uk -MailNickname priya.shah `
  -AccountEnabled -PasswordProfile $pw -Department Finance -JobTitle "Finance Analyst" -UsageLocation GB
New-MgGroupMember -GroupId (Get-MgGroup -Filter "displayName eq 'LIC-M365-E3'").Id -DirectoryObjectId $u.Id
New-MgUserAuthenticationTemporaryAccessPassMethod -UserId $u.Id -IsUsableOnce -LifetimeInMinutes 480 `
  -StartDateTime (Get-Date "2026-12-21T08:00:00")
```

## 2. Leaver

_Every week, sometimes with an hour's notice_

### In the admin centres

1. Entra: block sign-in, Revoke sessions, reset the password, delete authentication methods.
2. Exchange: check inbox rules and forwarding; convert the mailbox to shared; give the manager Full Access; set the automatic reply.
3. Microsoft 365 admin centre: give the manager access to OneDrive; make sure retention covers the mailbox and OneDrive.
4. Intune: wipe the returned laptop; app selective wipe for a personal phone.
5. Remove group memberships and app assignments; reassign team ownership.
6. Remove the licence last, after the mailbox is shared. Record everything in the ticket.

### In PowerShell

```powershell
Connect-MgGraph -Scopes "User.ReadWrite.All"
Update-MgUser -UserId jordan.ellis@contoso.co.uk -AccountEnabled:$false
Revoke-MgUserSignInSession -UserId jordan.ellis@contoso.co.uk

Connect-ExchangeOnline
Get-InboxRule -Mailbox jordan.ellis@contoso.co.uk -IncludeHidden | Where-Object { $_.ForwardTo -or $_.RedirectTo -or $_.ForwardAsAttachmentTo }
Set-Mailbox -Identity jordan.ellis@contoso.co.uk -Type Shared
Add-MailboxPermission -Identity jordan.ellis@contoso.co.uk -User amira.patel@contoso.co.uk -AccessRights FullAccess -AutoMapping $true
Set-MailboxAutoReplyConfiguration -Identity jordan.ellis@contoso.co.uk -AutoReplyState Enabled `
  -ExternalMessage "Jordan has left Contoso. Please contact Amira Patel, amira.patel@contoso.co.uk."
```

## 3. Shared mailbox request

_Several times a week_

### In the admin centres

1. Exchange admin centre > Recipients > Mailboxes > Add a shared mailbox: name and address on the company domain.
2. Delegation: Full Access (read) and Send as (reply) for named people, directly, so automapping works.
3. Mailbox settings: copy items sent as this mailbox, so replies stay together.
4. Microsoft 365 admin centre: block sign-in for the mailbox's account. No licence below 50 GB.
5. Tell the requester: it appears in classic Outlook within about an hour; in new Outlook, add it from the folder pane.

### In PowerShell

```powershell
Connect-ExchangeOnline
New-Mailbox -Shared -Name "Accounts Payable" -PrimarySmtpAddress invoices@contoso.co.uk
foreach ($u in "aisha.khan","ben.morris","chloe.wright") {
  Add-MailboxPermission -Identity invoices@contoso.co.uk -User "$u@contoso.co.uk" -AccessRights FullAccess -AutoMapping $true
  Add-RecipientPermission -Identity invoices@contoso.co.uk -Trustee "$u@contoso.co.uk" -AccessRights SendAs -Confirm:$false
}
Set-Mailbox -Identity invoices@contoso.co.uk -MessageCopyForSentAsEnabled $true
```

## 4. Lost phone or new phone: MFA

_Most days_

### In the admin centres

1. Verify the person: video call with photo ID, or their manager, following your identity check policy.
2. Entra > Users > the person > Authentication methods: delete the old phone's Authenticator.
3. Add a one-time Temporary Access Pass, valid for an hour.
4. They go to mysignins.microsoft.com/security-info, sign in with the pass and add Authenticator or a passkey on the new phone.
5. If the phone was lost: revoke sessions, and an app selective wipe if company apps were on it.

### In PowerShell

```powershell
Connect-MgGraph -Scopes "UserAuthenticationMethod.ReadWrite.All"
Get-MgUserAuthenticationMicrosoftAuthenticatorMethod -UserId priya.shah@contoso.co.uk
Remove-MgUserAuthenticationMicrosoftAuthenticatorMethod -UserId priya.shah@contoso.co.uk `
  -MicrosoftAuthenticatorAuthenticationMethodId <id>
New-MgUserAuthenticationTemporaryAccessPassMethod -UserId priya.shah@contoso.co.uk -IsUsableOnce -LifetimeInMinutes 60
```

## 5. Access to a team or SharePoint site

_Daily_

### In the admin centres

1. Check the request is approved by the team or site owner (owners can usually do this themselves).
2. Teams admin centre > Teams > the team > Members: add as member (or owner if approved).
3. For a site without a team: SharePoint site > Settings > Site permissions, or add to the site's Microsoft 365 group.
4. Guests: invite through the team, within your guest and sharing rules.
5. Encourage self-service: owners managing their own members is how this scales.

### In PowerShell

```powershell
Connect-MicrosoftTeams
Add-TeamUser -GroupId <team group id> -User priya.shah@contoso.co.uk -Role Member

# or with Graph:
New-MgGroupMember -GroupId <group id> -DirectoryObjectId <user id>
```

## 6. Deploy a new Win32 app

_Weekly_

### In the admin centres

1. Get the installer and its silent switches; test install and uninstall as System (PsExec -s or a test VM).
2. Wrap it: IntuneWinAppUtil.exe -c <source> -s <setup> -o <output> -q.
3. Intune > Apps > Windows > Add > Windows app (Win32): commands, System, return codes, requirements, a reliable detection rule.
4. Assign as Required to a pilot device group, or Available to a user group.
5. Check Device install status and AppWorkload.log on a pilot device, then widen the assignment.

### In PowerShell

```powershell
IntuneWinAppUtil.exe -c C:\Packages\Expenses -s ContosoExpenses-4.2.1-x64.msi -o C:\Packages\Output -q

# Test as System on a test machine:
msiexec /i "ContosoExpenses-4.2.1-x64.msi" /qn /norestart /l*v C:\Windows\Temp\expenses.log

# Find the product code for the detection rule:
Get-ItemProperty HKLM:\SOFTWARE\Microsoft\Windows\CurrentVersion\Uninstall\* |
  Where-Object DisplayName -like 'Contoso Expenses*' | Select-Object DisplayName, DisplayVersion, PSChildName
```

## 7. A device is not compliant

_Daily_

### In the admin centres

1. Intune > Devices > the device > Device compliance: find the failing setting.
2. BitLocker, Secure Boot or code integrity: restart (they are measured at boot).
3. Minimum OS: run Windows Update. Defender: make sure it is on and current.
4. "Is active": the device has not checked in within the validity period. Sync it.
5. Ask the user to sync: Company Portal > Settings > Sync, or Settings > Accounts > Access work or school > Info > Sync.

### In PowerShell

```powershell
Connect-MgGraph -Scopes "DeviceManagementManagedDevices.Read.All","DeviceManagementManagedDevices.PrivilegedOperations.All"
$d = Get-MgDeviceManagementManagedDevice -Filter "deviceName eq 'CTS-5CG1234XYZ'"
$d | Select-Object DeviceName, ComplianceState, LastSyncDateTime, OsVersion
Sync-MgDeviceManagementManagedDevice -ManagedDeviceId $d.Id
```

## 8. Lost or stolen device

_Weekly_

### In the admin centres

1. Entra: revoke the user's sessions; remove the lost phone from their methods if it had Authenticator.
2. Intune: record serial, last check-in, last IP; Locate device if location is on.
3. Intune: Wipe (continue even if power is lost). Do not delete the record.
4. Personal phone: app selective wipe for Outlook, Teams and OneDrive.
5. Tell security and the data protection lead, who decide on breach reporting.
6. Get the person working: Temporary Access Pass and a spare device through Autopilot.

### In PowerShell

```powershell
Revoke-MgUserSignInSession -UserId tom.hughes@contoso.co.uk
$d = Get-MgDeviceManagementManagedDevice -Filter "deviceName eq 'CTS-5CG24Q7K1'"
$d | Select-Object DeviceName, SerialNumber, LastSyncDateTime
# Wipe (Graph):
Clear-MgDeviceManagementManagedDevice -ManagedDeviceId $d.Id -KeepEnrollmentData:$false -KeepUserData:$false
```

## 9. BitLocker key or LAPS password

_Several times a week_

### In the admin centres

1. Verify the person and the device (name or the key ID shown on the recovery screen).
2. BitLocker: Intune > Devices > the device > Recovery keys, or Entra > Devices > BitLocker keys.
3. LAPS: Intune > Devices > the device > Local admin password (needs a role that can read it).
4. Read it out once. With rotation on, a used BitLocker key is replaced; rotate the LAPS password after use.
5. Every read is in the audit log: note the ticket number.

### In PowerShell

```powershell
Connect-MgGraph -Scopes "BitLockerKey.Read.All","DeviceLocalCredential.Read.All"
Get-MgInformationProtectionBitlockerRecoveryKey -Filter "deviceId eq '<entra device id>'"
Get-MgInformationProtectionBitlockerRecoveryKey -BitlockerRecoveryKeyId <key id> -Property key
Get-LapsAADPassword -DeviceIds CTS-5CG24Q7K1 -IncludePasswords -AsPlainText
```

## 10. Patch Tuesday

_The second Tuesday of every month_

### In the admin centres

1. Read Windows release health and the security update guide for known issues.
2. Day 0 to 3: watch the pilot ring: tickets, the quality update report, app owners' feedback.
3. If something breaks: pause the later rings, record why, tell the service desk.
4. Day 7 onwards: the broad ring; deadlines close the tail.
5. Day 14: report compliance and chase devices that have not checked in. Microsoft 365 Apps updates on its own channel.

### In PowerShell

```powershell
# On a device:
Get-HotFix | Sort-Object InstalledOn -Descending | Select-Object -First 5
Get-ComputerInfo -Property OSDisplayVersion, OsBuildNumber

# Fleet view: Intune > Reports > Windows updates > Windows quality updates report
```

## 11. An email never arrived

_Daily_

### In the admin centres

1. Get the sender, recipient, subject and roughly when.
2. Exchange admin centre > Mail flow > Message trace (or Get-MessageTraceV2): find it and read the status.
3. Quarantined or filtered as spam: review in the Defender portal and release if safe.
4. Failed: read the error (an NDR code) and fix the cause, such as a full mailbox or a rule.
5. Not there at all: it never reached Microsoft 365. Ask the sender for their bounce message.

### In PowerShell

```powershell
Connect-ExchangeOnline
Get-MessageTraceV2 -SenderAddress accounts@fabrikam.co.uk -RecipientAddress invoices@contoso.co.uk `
  -StartDate (Get-Date).AddDays(-3) -EndDate (Get-Date)
Get-QuarantineMessage -SenderAddress accounts@fabrikam.co.uk | Format-List Subject, Type, ReceivedTime
# Release-QuarantineMessage -Identity <id> -ReleaseToAll   (after review)
```

## 12. A compromised account

_Hopefully rarely: always urgent_

### In the admin centres

1. Contain: revoke sessions, reset the password, block sign-in if it is still being used.
2. Check: sign-in logs (locations, token claims), authentication methods added, inbox rules (including hidden), forwarding, sent items, OAuth app consents.
3. Remove what the attacker added. Warn anyone who received fraudulent mail.
4. Scope: search for the same rule, IP or app in other accounts.
5. Recover: re-register methods with a Temporary Access Pass, ideally passkeys. Record the timeline for the incident report.

### In PowerShell

```powershell
Revoke-MgUserSignInSession -UserId tom.hughes@contoso.co.uk
Get-MgUserAuthenticationMethod -UserId tom.hughes@contoso.co.uk
Get-MgAuditLogSignIn -Filter "userPrincipalName eq 'tom.hughes@contoso.co.uk'" -Top 50
Get-InboxRule -Mailbox tom.hughes@contoso.co.uk -IncludeHidden
Get-Mailbox tom.hughes@contoso.co.uk | Format-List ForwardingAddress, ForwardingSmtpAddress, DeliverToMailboxAndForward
```

## 13. Licence clean-up

_Monthly_

### In the admin centres

1. Microsoft 365 admin centre > Billing > Licences: assigned against purchased for each product.
2. Find licences on disabled accounts and leavers: convert mailboxes, then remove the licence.
3. Group-based licensing: check groups for errors (CountViolation, MutuallyExclusiveViolation).
4. Usage reports: people with licences they never use, such as Visio or Project.
5. Before renewal: agree the numbers with finance, using the report.

### In PowerShell

```powershell
Connect-MgGraph -Scopes "User.Read.All","Organization.Read.All"
Get-MgSubscribedSku | Select-Object SkuPartNumber, ConsumedUnits, @{n="Purchased";e={$_.PrepaidUnits.Enabled}}
Get-MgUser -Filter "accountEnabled eq false" -All -Property DisplayName,AssignedLicenses |
  Where-Object { $_.AssignedLicenses.Count } | Select-Object DisplayName
```

## 14. Rebuild or hand on a laptop

_Weekly_

### In the admin centres

1. Same person, broken Windows: Intune > the device > Fresh Start or Wipe (keep enrolment only if you mean to).
2. New person, same company: Autopilot Reset (Entra joined) leaves it enrolled and ready; then change the primary user.
3. Leaving the company for good: Wipe, then remove it from Autopilot devices if it is being sold or recycled.
4. Check it re-appears through Autopilot with the right group tag before handing it over.

### In PowerShell

```powershell
# Autopilot reset and wipe are remote actions in Intune.
# Check the Autopilot registration and group tag:
Get-MgDeviceManagementWindowsAutopilotDeviceIdentity -Filter "contains(serialNumber,'5CG1234XYZ')" |
  Select-Object SerialNumber, GroupTag, DeploymentProfileAssignmentStatus
```

## 15. Guest access request

_Weekly_

### In the admin centres

1. Check the request: who, which site or team, why, and for how long.
2. Invite through the team or site so the owner stays responsible (or an access package with an end date).
3. Make sure sharing settings allow their domain, and that guest access expires.
4. Tell the guest to expect an invitation email, and to sign in with the address it was sent to.

### In PowerShell

```powershell
Connect-MgGraph -Scopes "User.Invite.All"
New-MgInvitation -InvitedUserEmailAddress auditor@tailspin-audit.co.uk `
  -InviteRedirectUrl "https://contoso.sharepoint.com/sites/FinanceAudit" -SendInvitationMessage:$true
```

## 16. A Conditional Access change

_A few times a month_

### In the admin centres

1. Write it down: the problem, the persona, the conditions, the grant, and who is excluded and why.
2. Create it in Report-only. Name it in the house style (CA0xx-Who-What-Control).
3. Test with What If for a few real people, then read a week of report-only results in the insights workbook.
4. Fix the people who would fail, communicate, then switch it On in a change window.
5. Watch the sign-in logs for a day. Keep the break-glass exclusion on every policy.

### In PowerShell

```powershell
Connect-MgGraph -Scopes "Policy.Read.All"
Get-MgIdentityConditionalAccessPolicy | Select-Object DisplayName, State | Sort-Object DisplayName
# Export every policy as JSON before you change anything:
Get-MgIdentityConditionalAccessPolicy | ForEach-Object { $_ | ConvertTo-Json -Depth 10 |
  Out-File ".\CA-backup-$($_.DisplayName).json" }
```

## 17. A Win32 app failed to install

_Several times a week_

### In the admin centres

1. Intune admin centre > Apps > the app > Device install status: note the error code and look it up.
2. Troubleshoot + support > the user > the device: see the app and when it last tried. Collect diagnostics if you cannot reach the laptop.
3. On the laptop: is the IntuneManagementExtension service running? Then open AppWorkload.log in CMTrace and search for the app ID (it is in the address bar when you open the app in Intune).
4. Find the first step that went wrong: requirements, download, install command, exit code, detection. For an MSI failure, read its own log and search for "Return value 3".
5. Fix the cause in the app: detection rule, return codes, install command, install behaviour, requirements, dependency or supersedence. Then let it retry, or clear the GRS wait.

### In PowerShell

```powershell
Get-Service -Name IntuneManagementExtension

# Every line about one app (the app ID from Intune)
Select-String -Path C:\ProgramData\Microsoft\IntuneManagementExtension\Logs\AppWorkload.log -Pattern 'a1c7e2b4-5f3d-4e8a-9b61-2d7c0f9e4a13'

# The product code and version the installer registered
Get-ItemProperty HKLM:\SOFTWARE\Microsoft\Windows\CurrentVersion\Uninstall\* |
  Where-Object DisplayName -like 'Contoso Expenses*' | Select-Object DisplayName, DisplayVersion, PSChildName
```

## 18. Make a failed Win32 app retry now

_A few times a month_

### In the admin centres

1. Confirm the cause is fixed first: retrying an unfixed failure just fails again, and starts another 24-hour wait.
2. On the laptop, find the user ID in AppWorkload.log (all zeros for a device assignment) and the app ID.
3. In the registry, under HKLM\SOFTWARE\Microsoft\IntuneManagementExtension\Win32Apps\{user ID}, delete the app's key (app ID_revision).
4. Under GRS in the same place, delete the subkey that has a value named after the app.
5. Restart the IntuneManagementExtension service and watch AppWorkload.log. Never delete the whole IntuneManagementExtension key.

### In PowerShell

```powershell
$user = '3a7e9b24-c1f5-4d06-9e82-7b40c5d1a6e9'   # from AppWorkload.log
$app  = 'a1c7e2b4-5f3d-4e8a-9b61-2d7c0f9e4a13'
$base = "HKLM:\SOFTWARE\Microsoft\IntuneManagementExtension\Win32Apps\$user"
Get-ChildItem $base | Where-Object PSChildName -like "$app*" | Remove-Item -Recurse
Get-ChildItem "$base\GRS" | Where-Object { $_.Property -like "$app*" } | Remove-Item -Recurse
Restart-Service -Name IntuneManagementExtension
```

## 19. A script or remediation did not do its job

_Weekly_

### In the admin centres

1. Platform script: Intune > Devices > Scripts and remediations > Platform scripts > the script > Device status. Remember that it runs once, and again only if the script or the policy changes.
2. Remediation: Scripts and remediations > Remediations > the package > Device status. Read the detection output, the detection status and the remediation status.
3. On the laptop: AgentExecutor.log for platform scripts, HealthScripts.log for remediations. Check the exit code, the context (System or user) and whether the host was 32-bit or 64-bit.
4. To run a platform script once more on one laptop, delete its key under HKLM\SOFTWARE\Microsoft\IntuneManagementExtension\Policies\{user ID}\{policy ID} and restart the IME service.
5. Anything that must stay true belongs in a remediation on a schedule, not in a platform script.

### In PowerShell

```powershell
# Platform script results on this laptop
Get-ChildItem HKLM:\SOFTWARE\Microsoft\IntuneManagementExtension\Policies -Recurse |
  ForEach-Object { [pscustomobject]@{ Key = $_.PSChildName; Result = $_.GetValue('Result') } }

# The last remediation runs
Select-String -Path C:\ProgramData\Microsoft\IntuneManagementExtension\Logs\HealthScripts.log -Pattern 'exit code' | Select-Object -Last 20
```

## The rhythm

**Every day**

- Read Service health and new Message center posts that need action.
- Work the queue: joiners, leavers, access, devices, mail.
- Glance at Intune: failed app installs, devices not checking in, enrolment failures.
- Check risky sign-ins and security alerts with the security team.

**Every week**

- Review noncompliant devices and chase the top reasons.
- Review new app requests, and package one properly.
- Check guest invitations and external sharing reports.
- Read the remediation reports: what keeps coming back?

**Every month**

- Patch Tuesday: pilot, early, broad, then report.
- Licence clean-up and usage reports.
- Review Secure Score and Intune security baselines for new recommendations.
- Export Conditional Access policies as a backup.

**Every quarter**

- Access reviews for admin roles, guests and sensitive groups.
- Test the break-glass accounts.
- Review Conditional Access exclusions: is each still needed?
- Plan for the Microsoft retirements on the roadmap.

**Every year**

- The Windows 11 feature update: readiness, pilot, waves.
- Review the design and its documentation; renew certificates and app secrets.
- Licence renewal with the numbers to back it up.
- Train the team on what changed this year.

[Back to the documents](README.md).
