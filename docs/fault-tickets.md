# 8/24 Elite Modern Workplace Academy: fault tickets, with answers

Names follow the UK version of the academy (contoso.co.uk, London and Manchester). Switch the academy to the US for contoso.com.

50 support cases based on common real-world faults. Try them in the academy first: this file gives the cause and the fix. [Back to the documents](README.md).

## Identity and sign-in

### Locked out after a holiday

_Beginner._

> "I changed my password before I went away, and now it says my account is locked."

Evidence:

```
Sign-in logs, priya.shah@contoso.co.uk:
09:02  Failure  50126  Invalid username or password   Exchange ActiveSync   iPhone
09:02  Failure  50126  Invalid username or password   Exchange ActiveSync   iPhone
(x 14 in 6 minutes)
09:08  Failure  50053  Account is locked because the user tried to sign in too many times
09:15  Failure  50053  (from her laptop)
```

**What is locking her account?** An old password saved on her phone keeps retrying and triggers smart lockout.

The old password stored in her phone's mail app retries over and over. Smart lockout (error 50053) locks the account for a short time after too many failures. Update or remove the account on the phone, then let the lockout expire or reset the password.

**Fix in the admin centre:** Entra admin centre > Users > Priya > Sign-in logs: filter by failures and look at the app and device. Ask her to update the password on the phone (or remove the account and use Outlook). Smart lockout releases by itself after the lockout period.

**In PowerShell or on the device:**

```powershell
Get-MgAuditLogSignIn -Filter "userPrincipalName eq 'priya.shah@contoso.co.uk'" -Top 20 |
  Select-Object CreatedDateTime, AppDisplayName, ClientAppUsed, @{n='Error';e={$_.Status.ErrorCode}}
```

### MFA prompts she did not start

_Beginner._

> "My phone keeps asking me to approve a sign-in. I'm not signing in to anything!"

Evidence:

```
Sign-in logs, sam.reid@contoso.co.uk:
02:11  Interrupted  50074  Strong authentication is required   IP 203.0.113.44 (another country)
02:12  Failure      500121 Authentication failed during strong authentication request
02:14  Failure      500121 (the user denied the request)
Password: correct on every attempt
```

**What does this tell you?** His password is known to someone else: MFA is the only thing stopping them.

The password was right every time, from an IP he does not use: someone has it. MFA stopped them. Reset the password, revoke sessions, check for new methods or inbox rules, and thank him for not approving.

**Fix in the admin centre:** Entra admin centre > Users > Sam: Reset password, then Revoke sessions. Check Authentication methods for anything he did not add, and his sign-in logs for successes from that IP.

**In PowerShell or on the device:**

```powershell
Update-MgUser -UserId sam.reid@contoso.co.uk -PasswordProfile @{ForceChangePasswordNextSignIn=$true; Password='<random>'}
Revoke-MgUserSignInSession -UserId sam.reid@contoso.co.uk
Get-MgUserAuthenticationMethod -UserId sam.reid@contoso.co.uk
```

### Blocked on her new iPad

_Engineer._

> "Teams works on my laptop but on my new iPad it says I can't get to this from here."

Evidence:

```
Sign-in log:
Application: Microsoft Teams   Device: iPad (not registered)
Status: Failure   Error: 53000
Failure reason: Device is not in required device state: compliant
Conditional Access: CA010-AllUsers-Office365-RequireCompliantOrAppProtection: Failure
```

**Why is she blocked?** The policy needs a compliant or protected device, and the iPad is neither yet.

Error 53000 means the device is not in the state the policy requires. The iPad is not enrolled, and no app protection applies yet. Either enrol it through Company Portal, or (for a personal iPad) make sure the app protection policy covers her and use the protected apps.

**Fix in the admin centre:** Check the sign-in log's Conditional Access tab to see which grant failed. For a company iPad: enrol it with Company Portal. For a personal one: confirm the app protection policy is assigned to her.

**In PowerShell or on the device:**

```powershell
Get-MgAuditLogSignIn -Filter "userPrincipalName eq 'priya.shah@contoso.co.uk' and status/errorCode eq 53000" -Top 5
```

### "You cannot get there from here" in another country

_Engineer._

> "I'm at a client in Spain and I can't open anything."

Evidence:

```
Sign-in log:
Location: Madrid, ES   Status: Failure   Error: 53003
Failure reason: Access has been blocked by Conditional Access policies
Policy: CA005-AllUsers-AllResources-BlockOutsideAllowedCountries: Failure
```

**What is blocking him?** A policy blocking sign-ins from countries outside the allowed list.

Error 53003 is a Conditional Access block. The country-block policy uses a named location of allowed countries. Use the documented travel process: add him to the travel exception group for the dates, with approval, rather than editing the policy.

**Fix in the admin centre:** Entra admin centre > Conditional Access: check CA005's exclusions. Add him to the "Travel - temporary" group with an end date (an access package does this neatly), then remove him when he is back.

**In PowerShell or on the device:**

```powershell
New-MgGroupMember -GroupId <travel-group-id> -DirectoryObjectId <user-id>
```

### New starter has no mailbox

_Engineer._

> "Priya started today but Outlook says it can't find her mailbox."

Evidence:

```
Entra admin centre > Groups > LIC-M365-E3 > Licenses:
Priya Shah   Status: Error   CountViolation: not enough licences available for one or more services
Tenant: Microsoft 365 E3   1,200 assigned of 1,200
```

**Why did group-based licensing fail?** All the licences are in use.

CountViolation means the tenant has run out. Buy more, or free licences held by leavers. Once a licence is free, reprocess the group and Exchange creates her mailbox within minutes.

**Fix in the admin centre:** Microsoft 365 admin centre > Billing > Licences: check assigned against purchased. Remove licences from leavers (convert their mailboxes first), then reprocess: Entra > Groups > LIC-M365-E3 > Licenses > Reprocess.

**In PowerShell or on the device:**

```powershell
Get-MgSubscribedSku | Select-Object SkuPartNumber, ConsumedUnits, @{n='Total';e={$_.PrepaidUnits.Enabled}}
```

### Signed in from abroad, with MFA satisfied

_Senior._

> "Security alert: suspicious sign-in for the finance director."

Evidence:

```
Sign-in log, tom.hughes@contoso.co.uk:
08:40  Success  London   MFA: completed in the Authenticator app
08:43  Success  IP 198.51.100.23 (another country)   MFA requirement satisfied by claim in the token
Audit log: 08:47  New-InboxRule "." moves messages containing "invoice" to RSS Feeds
```

**What happened?** An adversary-in-the-middle phishing page stole his session token after he completed MFA.

He signed in through a phishing proxy that relayed his MFA and stole the session cookie. The attacker replayed it ("satisfied by claim in the token") and set up a hidden rule. Revoke sessions, reset the password, remove the rule, and move him to phishing-resistant passkeys.

**Fix in the admin centre:** Entra: Revoke sessions and reset the password. Exchange: remove the rule. Review the sign-ins and the mail he "sent". Longer term: passkeys for executives, token protection and risk-based Conditional Access.

**In PowerShell or on the device:**

```powershell
Revoke-MgUserSignInSession -UserId tom.hughes@contoso.co.uk
Get-InboxRule -Mailbox tom.hughes@contoso.co.uk -IncludeHidden | Format-List Name, Description
Remove-InboxRule -Mailbox tom.hughes@contoso.co.uk -Identity "." -Confirm:$false
```

### "I can't reset my own password"

_Beginner._

> "The forgotten password page says I can't reset it myself."

Evidence:

```
Self-service password reset: enabled for All.
User registration details, ben.morris@contoso.co.uk:
IsSsprRegistered: False   MethodsRegistered: none
Last sign-in: 2 years ago (password only, before MFA was required)
```

**Why can he not reset it?** He never registered any methods, so there is nothing to prove who he is.

Self-service reset needs registered methods. He has none. Verify him by another route, issue a Temporary Access Pass, and he registers Authenticator himself. The registration campaign stops this recurring.

**Fix in the admin centre:** Entra > Users > Ben > Authentication methods: add a Temporary Access Pass after checking his identity. Turn on the registration campaign so people register before they need it.

**In PowerShell or on the device:**

```powershell
Get-MgReportAuthenticationMethodUserRegistrationDetail -Filter "isSsprRegistered eq false" | Select-Object UserPrincipalName
```

## Devices and Autopilot

### Autopilot fails with 0x80180014

_Engineer._

> "Rebuilt a pre-provisioned laptop and now setup fails straight away."

Evidence:

```
Device setup error: 0x80180014
History: this laptop was pre-provisioned (white glove) in March, used, then reset.
Intune: the old device record CTS-5CG2X8 still exists.
Enrollment restrictions: Windows (MDM) allowed, personally owned blocked.
```

**What is the most likely cause?** A pre-provisioned or self-deploying device can only enrol again once its old Intune record is deleted.

For self-deploying and pre-provisioning, 0x80180014 usually means the device is being re-used and its old Intune record must be deleted first. The same code can also mean Windows enrolment is blocked by a restriction, which is not the case here.

**Fix in the admin centre:** Intune > Devices > All devices: delete the old record for the serial (not the Autopilot registration). Then restart setup.

**In PowerShell or on the device:**

```powershell
Get-MgDeviceManagementManagedDevice -Filter "serialNumber eq '5CG2X8...'" | Select-Object Id, DeviceName
Remove-MgDeviceManagementManagedDevice -ManagedDeviceId <id>
```

### Autopilot error 80180018

_Engineer._

> "New starter's laptop stops at account setup with an error code."

Evidence:

```
Error: 80180018
User: dan.price@contoso.co.uk
Licences: Exchange Online (Plan 1) only
Autopilot profile: assigned. Enrollment restrictions: Windows allowed.
```

**What is missing?** An Intune licence for the user.

80180018 points at licensing: the user cannot enrol a device without an Intune licence. He only has Exchange Online. Assign Microsoft 365 E3 (which includes Intune) through the licence group, then restart setup.

**Fix in the admin centre:** Entra > Groups > LIC-M365-E3: add Dan. Wait for the licence to apply, then retry setup.

**In PowerShell or on the device:**

```powershell
New-MgGroupMember -GroupId <LIC-M365-E3 id> -DirectoryObjectId <dan id>
```

### Not compliant, but BitLocker is on

_Beginner._

> "Teams says my device isn't compliant, but IT turned BitLocker on this morning."

Evidence:

```
Intune > Device > Device compliance:
Require BitLocker: Not compliant   Last reported: yesterday 17:40
On the device (manage-bde -status): Conversion Status: Fully Encrypted, Protection On
Last restart: 3 days ago
```

**Why does Intune still say not compliant?** Device Health Attestation only reports BitLocker after a restart.

The BitLocker, Secure Boot and code integrity checks come from Device Health Attestation, which is measured at boot. Restart the laptop, then sync from Company Portal: it reports compliant.

**Fix in the admin centre:** Ask the user to restart, then Company Portal > Settings > Sync. Check Intune > Device > Device compliance after a few minutes.

**In PowerShell or on the device:**

```powershell
Restart-Computer
# then, after sign-in:
Get-ScheduledTask | Where-Object {$_.TaskName -eq 'PushLaunch'} | Start-ScheduledTask   # triggers an Intune sync
```

### Not compliant after a long holiday

_Engineer._

> "I've been on sabbatical. My laptop now says it's not compliant."

Evidence:

```
Intune > Device compliance:
Is active: Not compliant
Last check-in: 34 days ago
All other settings: Compliant
Tenant setting: Compliance status validity period (days): 30
```

**What failed?** The device has not checked in within the validity period, so it is no longer trusted.

"Is active" fails when a device has not checked in within the compliance status validity period (30 days by default). Once it syncs, it is evaluated again.

**Fix in the admin centre:** Ask her to connect and sync from Company Portal (Settings > Sync). Check that the device can reach Intune.

**In PowerShell or on the device:**

```powershell
Sync-MgDeviceManagementManagedDevice -ManagedDeviceId <id>
```

### Stuck at "Apps (1 of 4 installed)"

_Engineer._

> "The new laptop has been on the setting up screen for an hour."

Evidence:

```
IntuneManagementExtension.log:
[Win32App] Launching ContosoExpenses-4.2.1: msiexec /i "ContosoExpenses-4.2.1-x64.msi"
[Win32App] Waiting for process to complete... (repeated for 58 minutes)
ESP: blocking on 4 required apps, timeout 60 minutes
```

**Why is it stuck?** The install command is not silent, so the installer waits for a click nobody can see.

Win32 apps run as System, unseen. Without /qn, msiexec shows a wizard nobody can click, and waits until the time limit. Fix the command, and consider making the ESP wait only for day-one apps.

**Fix in the admin centre:** Intune > Apps > Contoso Expenses > Properties > Program: add /qn /norestart. Re-test on a pilot device.

**In PowerShell or on the device:**

```powershell
msiexec /i "ContosoExpenses-4.2.1-x64.msi" /qn /norestart /l*v C:\Windows\Temp\expenses-install.log
```

### Hybrid joined laptop stuck in "Pending"

_Senior._

> "The rebuilt laptop shows as Pending in Entra and Conditional Access blocks it."

Evidence:

```
dsregcmd /status:
AzureAdJoined : NO   DomainJoined : YES   DomainName : CONTOSO
Entra admin centre > Devices: CTS-LT0442   Registered: Pending
Entra Connect: the Workstations OU is not in the sync scope.
```

**Why will it not finish hybrid join?** Its computer object is not synced to Entra ID, so the registration can never complete.

Hybrid join completes only when the computer object syncs through Entra Connect. The OU is out of scope, so the device stays Pending. Add the OU to the sync scope; after the next sync cycle and a sign-in, the device completes registration.

**Fix in the admin centre:** Entra Connect: add the Workstations OU to the sync scope, run a sync, then have the user sign out and back in.

**In PowerShell or on the device:**

```powershell
Start-ADSyncSyncCycle -PolicyType Delta   # on the Entra Connect server
dsregcmd /status                         # on the laptop afterwards
```

### BitLocker recovery screen after an update

_Beginner._

> "My laptop is asking for a BitLocker recovery key. I didn't do anything!"

Evidence:

```
Intune > Device: BIOS update installed yesterday through the supplier's update tool.
Event log: BitLocker entered recovery because the boot configuration changed (TPM measurements differ).
```

**What is the fastest safe fix?** Check her identity, read the recovery key from Intune or Entra ID, and let her in.

Firmware updates change what the TPM measures at boot, so BitLocker asks for the recovery key. Verify the user, read the key (Helpdesk Administrator can), and make sure BitLocker is suspended before future firmware updates. Rotation replaces the key once used.

**Fix in the admin centre:** Intune > Devices > the laptop > Recovery keys (or Entra > Devices > BitLocker keys). Read out the 48-digit key after verifying her identity.

**In PowerShell or on the device:**

```powershell
Get-MgInformationProtectionBitlockerRecoveryKey -Filter "deviceId eq '<entra device id>'"
Get-MgInformationProtectionBitlockerRecoveryKey -BitlockerRecoveryKeyId <key id> -Property key
```

### Company Portal shows the wrong person's apps

_Engineer._

> "My laptop offers me apps for the IT team, and not mine."

Evidence:

```
Intune > Device > Properties:
Primary user: sam.reid@contoso.co.uk (the engineer who set it up)
Enrolled by: sam.reid@contoso.co.uk
Current user: priya.shah@contoso.co.uk
```

**What needs changing?** Change the device's primary user to Priya.

The engineer enrolled it, so he became the primary user, and user-targeted apps and Company Portal follow him. Change the primary user. Next time, let the person sign in during Autopilot.

**Fix in the admin centre:** Intune > Devices > the laptop > Properties > Primary user > Change primary user.

**In PowerShell or on the device:**

```powershell
# Graph: PUT /deviceManagement/managedDevices/{id}/users/$ref with Priya's user reference
```

### No LAPS password to read

_Senior._

> "I need the local admin password for a repair, but Intune shows nothing."

Evidence:

```
Intune > Device > Local admin password: "No password found"
Windows LAPS policy: Backup Directory: Microsoft Entra ID, assigned, applied successfully.
Entra admin centre > Devices > Device settings: Enable Microsoft Entra Local Administrator Password Solution (LAPS): No
```

**Why is there no password?** The tenant switch for Entra LAPS is off, so devices cannot back the password up.

Windows LAPS needs both the Intune policy and the Entra tenant setting. With the switch off, the device cannot store the password. Turn it on; devices back up at their next policy cycle.

**Fix in the admin centre:** Entra admin centre > Devices > Device settings: Enable Microsoft Entra LAPS: Yes. Then wait for the next LAPS cycle, or run Invoke-LapsPolicyProcessing on the device.

**In PowerShell or on the device:**

```powershell
Invoke-LapsPolicyProcessing          # on the device
Get-LapsAADPassword -DeviceIds <name> -IncludePasswords -AsPlainText
```

### Cannot enrol a personal iPhone

_Beginner._

> "Company Portal says my device can't be enrolled."

Evidence:

```
Intune > Enrollment restrictions: iOS/iPadOS: Personally owned devices: Block
App protection policy for iOS: assigned to All users
User: wants Outlook and Teams on her own phone.
```

**What should you tell her?** That is by design: she does not need to enrol. Outlook and Teams work with app protection.

Contoso protects personal phones with app protection, not enrolment, so personal enrolment is blocked on purpose. She installs Outlook and Teams from the App Store and signs in; the policy protects the company data inside them.

**Fix in the admin centre:** Send her the BYOD guide: install the apps, sign in, set the app PIN. No Company Portal enrolment needed.

**In PowerShell or on the device:**

```powershell
# nothing to change
```

## Apps

### Installed successfully, but not detected (0x87D1041C)

_Engineer._

> "Intune says the app failed, but it's on my laptop."

Evidence:

```
Intune > App > Device install status: Failed   0x87D1041C
IntuneManagementExtension.log: Install command exit code 0. Detection: registry key HKLM\SOFTWARE\Contoso\Expenses not found.
App detection rule: "Associated with a 32-bit app on 64-bit clients": Yes
```

**Why does Intune think it failed?** The detection rule looks in the 32-bit registry view, but the 64-bit app wrote to the 64-bit view.

0x87D1041C means the app installed but detection did not find it. With "associated with a 32-bit app" set, Intune looks in the WOW6432Node path. Fix the rule (or use the MSI product code).

**Fix in the admin centre:** Intune > Apps > Contoso Expenses > Properties > Detection rules: set "Associated with a 32-bit app on 64-bit clients" to No, or switch to the MSI product code.

**In PowerShell or on the device:**

```powershell
Get-ItemProperty HKLM:\SOFTWARE\Contoso\Expenses -ErrorAction SilentlyContinue
Get-ItemProperty HKLM:\SOFTWARE\WOW6432Node\Contoso\Expenses -ErrorAction SilentlyContinue
```

### Win32 app fails with 0x80070643

_Engineer._

> "The expenses app fails on my laptop."

Evidence:

```
Device install status: Failed   0x80070643 (fatal error during installation)
MSI log: Error 1925. You do not have sufficient privileges to complete this installation for all users of the machine.
App install behaviour: User
```

**What is wrong?** The app installs as the standard user, who cannot install for all users.

Error 1925 means a per-machine install without admin rights. Install behaviour is User, so it runs as the standard user. Change it to System.

**Fix in the admin centre:** Intune > Apps > Contoso Expenses > Properties > Program > Install behavior: System.

**In PowerShell or on the device:**

```powershell
msiexec /i "ContosoExpenses-4.2.1-x64.msi" /qn /norestart /l*v C:\Windows\Temp\exp.log
```

### The app is not in Company Portal

_Beginner._

> "Sam said I could install Visio from Company Portal, but it isn't there."

Evidence:

```
Intune > Apps > Visio > Assignments:
Available for enrolled devices: Visio-Devices (a device group)
Company Portal: shows apps assigned as Available to the user.
```

**Why can she not see it?** Available assignments must target users (user groups), not devices.

Company Portal lists apps made Available to the signed-in user. Available assignments go to user groups. Assign it to a user group (Visio users), and make sure she has a Visio licence.

**Fix in the admin centre:** Intune > Apps > Visio > Properties > Assignments: Available for enrolled devices: Visio users (user group).

**In PowerShell or on the device:**

```powershell
# Assignments are easiest to change in the admin centre
```

### A remediation that "recurs" every day

_Senior._

> "The Windows Update remediation fixes the same 40 laptops every single day."

Evidence:

```
Remediation report: Issue fixed: 40   Recurred: 40 (daily)
Device: Windows Update service set back to Disabled at every policy refresh
Also assigned: an old configuration profile "Legacy-Lockdown" with Windows Update service: Disabled
```

**What should you do?** Find and remove the conflicting policy: the remediation is fighting it.

"Recurred" means something keeps undoing the fix. Here an old profile sets the service back. Remediations are for drift, not for fighting your own policies: remove the conflict, and the recurrence stops.

**Fix in the admin centre:** Intune > Devices > Configuration: find Legacy-Lockdown, remove the setting (or unassign it). Watch the remediation report: recurrences should drop to zero.

**In PowerShell or on the device:**

```powershell
# Find assignments: Intune > Devices > the device > Device configuration
```

### "I can't paste into WhatsApp"

_Beginner._

> "Copy and paste from Outlook to WhatsApp stopped working on my phone."

Evidence:

```
App protection policy (iOS): Restrict cut, copy, and paste between other apps: Policy managed apps with paste in
User message shown: "Your organization's data cannot be pasted here."
```

**What is happening?** App protection is working: company data cannot go into personal apps.

This is the policy doing its job. Company data stays inside managed apps. If he needs to share with a client, use Teams or Outlook, which are managed.

**Fix in the admin centre:** Nothing to fix. Explain why, and point him at the approved way to share.

**In PowerShell or on the device:**

```powershell
# nothing to change
```

### App protection not applying to a personal phone

_Senior._

> "Outlook on my phone never asks for a PIN, but my colleague's does."

Evidence:

```
App protection policy: Target to apps on all device types: No; Device types: Managed
User's phone: personal, not enrolled
Outlook > Settings > Diagnostics: no policy applied
```

**Why is there no protection?** The policy only targets managed devices, and this phone is unmanaged.

The policy was scoped to managed devices only. Personal phones are unmanaged, so nothing applies. Target unmanaged devices (or all device types) for the BYOD policy.

**Fix in the admin centre:** Intune > Apps > App protection policies > the policy > Apps: Target to all device types, or add Unmanaged. Save, then reopen Outlook on the phone.

**In PowerShell or on the device:**

```powershell
# Policy changes are easiest in the admin centre
```

### Microsoft 365 Apps fails on older laptops

_Engineer._

> "Office didn't install on about a third of the laptops."

Evidence:

```
Intune > Microsoft 365 Apps > Device install status: Failed on 212 devices
Those devices: Office Professional Plus 2016 (MSI) installed
Policy: Remove other versions: No
```

**Why only those laptops?** Click-to-Run Office cannot install alongside the MSI version, and removal was off.

Microsoft 365 Apps will not install next to MSI Office. Set "Remove other versions" to Yes, and the Office Deployment Tool removes the MSI version first.

**Fix in the admin centre:** Intune > Apps > Microsoft 365 Apps > Properties > App suite configuration: Remove other versions: Yes.

**In PowerShell or on the device:**

```powershell
<Configuration>
  <Add OfficeClientEdition="64" Channel="MonthlyEnterprise"> ... </Add>
  <RemoveMSI />
</Configuration>
```

## Updates

### Half the laptops missed this month's patch

_Engineer._

> "The security team says 600 laptops are a month behind."

Evidence:

```
Windows quality update report: Ring 3 Broad: 0% on the latest update
Update ring Ring 3 Broad: Quality updates: Paused (resumes automatically in 4 days)
No record of why it was paused.
```

**What is the cause?** Someone paused the Broad ring and nobody resumed it.

A paused ring receives nothing until the pause ends (35 days at most). Resume it, and agree a rule: every pause gets a reason and an owner.

**Fix in the admin centre:** Intune > Devices > Update rings > Ring 3 Broad > Resume (quality updates).

**In PowerShell or on the device:**

```powershell
# Resume in the admin centre, then watch the quality update report
```

### Restarted in the middle of a client call

_Beginner._

> "My laptop restarted itself in the middle of a pitch!"

Evidence:

```
Update ring: Deadline for quality updates: 2 days; Grace period: 0 days; Option to show update notifications: Turn off all notifications, including restart warnings
User: back from two weeks' leave this morning.
```

**Which settings caused it?** No grace period and no restart warnings: the deadline had passed while she was away.

The deadline passed while the laptop was off. With no grace period it restarted soon after she signed in, and with notifications off she had no warning. Add a grace period and turn warnings back on.

**Fix in the admin centre:** Intune > Update rings: Grace period 2 days; notifications: use the default.

**In PowerShell or on the device:**

```powershell
# Ring settings are changed in the admin centre
```

### The new Windows version will not install on some laptops

_Senior._

> "Thirty laptops still say Windows 11 24H2 after the upgrade project."

Evidence:

```
Feature update report: 30 devices: Offering blocked: Safeguard hold
All 30: the same model, with an older audio driver.
Update ring: Disable safeguards for feature updates: Not configured
```

**What should you do?** Update the audio driver (or wait for the fix): the hold lifts by itself when the problem is resolved.

A safeguard hold means Microsoft knows these devices will have a problem. Update the driver through the driver update policy or the supplier, and the hold lifts. Only disable safeguards on a test device.

**Fix in the admin centre:** Intune > Reports > Windows feature updates: note the hold ID. Approve the newer audio driver in the driver update policy.

**In PowerShell or on the device:**

```powershell
# Driver approvals are in Intune > Devices > Driver updates
```

### The feature update policy is ignored

_Engineer._

> "The policy says 26H2, but nothing has moved."

Evidence:

```
Feature update policy: Windows 11, version 26H2, assigned to All Windows devices.
Update ring (all devices): Feature update deferral period (days): 365
```

**What is holding it back?** The update ring's feature deferral of 365 days.

When a feature update policy picks the version, the ring's feature deferral should be 0. A deferral holds devices back.

**Fix in the admin centre:** Intune > Update rings: Feature update deferral period: 0 days, on every ring.

**In PowerShell or on the device:**

```powershell
# Change in the admin centre
```

### Windows 10 laptops still in the estate

_Engineer._

> "Audit found 37 laptops still on Windows 10."

Evidence:

```
Inventory: 37 devices on Windows 10 22H2
25 of them: Windows 11 readiness: Capable
12 of them: TPM 1.2, older CPU: Not capable
Windows 10 support ended in October 2025.
```

**What is the plan?** Upgrade the 25 capable ones with the feature update policy, and replace the 12 (with Extended Security Updates only as a bridge).

Windows 10 left support in October 2025: without Extended Security Updates there are no security fixes. Upgrade what can be upgraded, replace what cannot, and use ESU only to buy time.

**Fix in the admin centre:** Intune > Reports > Windows feature update device readiness: confirm the capable devices, include them in the 26H2 policy, and order replacements.

**In PowerShell or on the device:**

```powershell
Get-ComputerInfo -Property OsName, OSDisplayVersion, CsModel
```

### Hotpatch does not apply on some devices

_Senior._

> "Some laptops still need restarts for security updates."

Evidence:

```
Quality update policy: When available, apply without restarting the device ("hotpatch"): Allow
Affected devices: msinfo32: Virtualization-based security: Not enabled
Others: VBS running, hotpatch applied
```

**What do the affected devices need?** Virtualization-based security turned on.

Hotpatch needs virtualization-based security running (and Windows 11 Enterprise 24H2 or later on an eligible licence). Turn VBS on through policy, then those devices join hotpatch.

**Fix in the admin centre:** Intune > Endpoint security or Settings catalog: turn on Virtualization Based Security, then confirm in msinfo32.

**In PowerShell or on the device:**

```powershell
Get-CimInstance -ClassName Win32_DeviceGuard -Namespace root\Microsoft\Windows\DeviceGuard | Select-Object VirtualizationBasedSecurityStatus
```

## Mail

### The scanner stopped emailing scans

_Engineer._

> "Scan to email stopped working this week."

Evidence:

```
Printer log: 550 5.7.30 Basic authentication is not supported for Client Submission
Scanner config: smtp.office365.com port 587, username scanner@contoso.co.uk, password
Date: the end of December 2026
```

**What changed?** SMTP AUTH with basic authentication is now off by default for existing tenants.

Microsoft disables SMTP AUTH basic authentication by default for existing tenants from the end of December 2026 (admins can turn it back on for now; final removal comes later). Move the device to OAuth if it supports it, or to SMTP relay through a connector or another sending service.

**Fix in the admin centre:** Exchange admin centre: plan the move. Short term, admins can re-enable SMTP AUTH; long term, use a connector for the office IP (SMTP relay) or a device that supports OAuth.

**In PowerShell or on the device:**

```powershell
Get-TransportConfig | Format-List SmtpClientAuthenticationDisabled
Set-CASMailbox -Identity scanner@contoso.co.uk -SmtpClientAuthenticationDisabled $false   # temporary, per mailbox
```

### Shared mailbox not in Outlook

_Beginner._

> "I've been given access to the Sales mailbox but it isn't in Outlook."

Evidence:

```
Mailbox permissions: Sales: Full Access: Sales-Team (a mail-enabled security group)
User: member of Sales-Team. Outlook: classic Outlook for Windows.
```

**Why is it not there?** Automapping does not work when access is given through a group.

Classic Outlook automaps a shared mailbox only when Full Access is given to the person directly. Through a group she has access but must add it herself, or you grant it to her directly.

**Fix in the admin centre:** Either show her how to add it (File > Account settings > More settings > Advanced > Add), or grant Full Access to her directly with automapping.

**In PowerShell or on the device:**

```powershell
Add-MailboxPermission -Identity sales@contoso.co.uk -User priya.shah@contoso.co.uk -AccessRights FullAccess -AutoMapping $true
```

### Replies come from my address, not invoices@

_Engineer._

> "Suppliers reply to me personally instead of to Accounts Payable."

Evidence:

```
Mailbox permissions: invoices@contoso.co.uk: Full Access: Ben, Aisha, Chloe. Send As: none.
Ben's sent email: From: ben.morris@contoso.co.uk
```

**What is missing?** Send As permission, and choosing the shared address in From.

Full Access reads the mailbox. Replying as it needs Send As, and choosing the shared address in the From field. Add Send As, and turn on sent items copy.

**Fix in the admin centre:** Exchange admin centre > Mailboxes > invoices > Delegation: Send as: add the clerks. Mailbox settings: copy items sent as this mailbox.

**In PowerShell or on the device:**

```powershell
Add-RecipientPermission -Identity invoices@contoso.co.uk -Trustee ben.morris@contoso.co.uk -AccessRights SendAs -Confirm:$false
Set-Mailbox -Identity invoices@contoso.co.uk -MessageCopyForSentAsEnabled $true
```

### Our emails land in clients' junk folders

_Engineer._

> "Clients say our newsletters go straight to junk."

Evidence:

```
Message header at the client:
Authentication-Results: spf=fail (sender IP is 192.0.2.80) smtp.mailfrom=contoso.co.uk; dkim=none; dmarc=fail action=quarantine
Sender: the marketing platform, sending as news@contoso.co.uk
DNS: v=spf1 include:spf.protection.outlook.com -all
```

**Why is it failing?** The marketing platform is not in the SPF record, and its mail is not DKIM-signed for the domain.

The platform sends as contoso.co.uk from an IP SPF does not list, with no DKIM signature for the domain, so DMARC fails. Add the platform's include to SPF (within the 10-lookup limit), set up DKIM for it, and keep DMARC.

**Fix in the admin centre:** DNS: add the platform's SPF include and its DKIM CNAME records. Check with a test send and the message header.

**In PowerShell or on the device:**

```powershell
Resolve-DnsName contoso.co.uk -Type TXT | Where-Object Strings -match "v=spf1"
```

### The finance director is sending odd invoices

_Senior._

> "A supplier says our finance director asked them to change our bank details."

Evidence:

```
Get-InboxRule -Mailbox tom.hughes@contoso.co.uk -IncludeHidden:
Name: "."   From contains "supplier"   Move to: RSS Feeds   Mark as read: True
Sign-ins: success from IP 198.51.100.23 (another country) last Tuesday
```

**What is going on?** Business email compromise: someone is in his mailbox, hiding replies with a rule.

Classic business email compromise: an attacker controls the mailbox and hides the supplier's replies in RSS Feeds. Revoke sessions, reset the password, remove the rule, check sent items and forwarding, and warn the suppliers.

**Fix in the admin centre:** Entra: revoke and reset. Exchange: remove the rule and any forwarding, review sent items. Security: start an incident, check other mailboxes for the same rule.

**In PowerShell or on the device:**

```powershell
Revoke-MgUserSignInSession -UserId tom.hughes@contoso.co.uk
Get-InboxRule -Mailbox tom.hughes@contoso.co.uk -IncludeHidden
Remove-InboxRule -Mailbox tom.hughes@contoso.co.uk -Identity "." -Confirm:$false
```

### Where did the supplier's email go?

_Engineer._

> "Our supplier says they sent the remittance on Monday. We never got it."

Evidence:

```
Get-MessageTraceV2 -SenderAddress accounts@fabrikam.co.uk -RecipientAddress invoices@contoso.co.uk -StartDate 2026-12-14 -EndDate 2026-12-18:
Received 2026-12-15 09:12   Subject: Remittance advice   Status: Quarantined
```

**Where is it?** In quarantine: review it and release it if it is safe.

Message trace shows it was quarantined (the attachment was flagged). Check it in the Defender portal, release it if safe, and report a false positive if needed.

**Fix in the admin centre:** Defender portal > Email and collaboration > Review > Quarantine: find it, preview, release.

**In PowerShell or on the device:**

```powershell
Get-QuarantineMessage -SenderAddress accounts@fabrikam.co.uk | Format-List Subject, Type, ReceivedTime
```

### "My mailbox is full"

_Beginner._

> "Outlook says my mailbox is full and I can't send."

Evidence:

```
Mailbox: tom.hughes@contoso.co.uk   Size: 99.4 GB of 100 GB
Licence: Microsoft 365 E3 (Exchange Online Plan 2)
Online archive: not enabled
```

**What is the fix?** Turn on the online archive: older mail moves there automatically.

E3 includes a 100 GB mailbox and an archive that can grow much larger. Enable the archive; the default retention policy moves items older than two years into it.

**Fix in the admin centre:** Exchange admin centre > Mailboxes > Tom > Others > Manage mailbox archive: Enable.

**In PowerShell or on the device:**

```powershell
Enable-Mailbox -Identity tom.hughes@contoso.co.uk -Archive
Start-ManagedFolderAssistant -Identity tom.hughes@contoso.co.uk
```

## Teams, SharePoint and OneDrive

### The client cannot open the shared file

_Beginner._

> "I shared a folder with a client but they get an access denied."

Evidence:

```
Tenant sharing: New and existing guests
Site "Project Falcon": External sharing: Only people in your organization
Link sent: Specific people, client@fabrikam.co.uk
```

**Why can the client not get in?** The site is set to internal only, which overrides the tenant setting.

A site can be more restrictive than the tenant, and this one is internal only. The site owner asks IT to allow guests on it, if the project needs that.

**Fix in the admin centre:** SharePoint admin centre > Active sites > Project Falcon > Sharing: New and existing guests.

**In PowerShell or on the device:**

```powershell
Set-SPOSite -Identity https://contoso.sharepoint.com/sites/ProjectFalcon -SharingCapability ExternalUserSharingOnly
```

### The guest speaker cannot share their screen

_Beginner._

> "Our guest speaker can't present in the webinar."

Evidence:

```
Meeting options: Who can present: Only me and co-organizers
Guest role in the meeting: Attendee
```

**What is the fix?** Make the guest a presenter (or change who can present).

Attendees cannot share. In the meeting, change the guest's role to presenter, or change Meeting options so specific people can present.

**Fix in the admin centre:** In the meeting: People > the guest > Make a presenter. Or Meeting options > Who can present > Specific people.

**In PowerShell or on the device:**

```powershell
# A meeting option: no admin change needed
```

### OneDrive will not sync one folder

_Beginner._

> "OneDrive has a red cross on some files and they won't sync."

Evidence:

```
OneDrive error: "The file name or path is too long."
Path: C:\Users\priya\OneDrive - Contoso\Finance\2026\Clients\... (412 characters)
```

**What is the problem?** The full path is over the 400-character limit.

SharePoint and OneDrive paths are limited to 400 characters. Shorten folder names or move the files up a level.

**Fix in the admin centre:** Rename long folders, then let OneDrive retry.

**In PowerShell or on the device:**

```powershell
# Find long paths:
Get-ChildItem "$env:OneDrive" -Recurse | Where-Object { $_.FullName.Length -gt 380 } | Select-Object FullName
```

### A team with no owner

_Senior._

> "The Finance team has no owner since Jordan left, and nobody can add people."

Evidence:

```
Microsoft 365 group "Finance Team": Owners: 0 (Jordan Ellis, deleted)
Members: 18
Ownerless group policy: not configured
```

**What fixes it now and next time?** An admin adds a new owner now; an ownerless group policy and two-owner rule stop it recurring.

Admins can add owners to any group. Add Amira now. The ownerless group policy asks active members to become owners when the last one leaves; a two-owner rule avoids it.

**Fix in the admin centre:** Teams admin centre > Teams > Finance Team > Members: make Amira an owner. Microsoft 365 admin centre > Settings > Org settings > Microsoft 365 Groups: ownerless group policy.

**In PowerShell or on the device:**

```powershell
Add-TeamUser -GroupId <id> -User amira.patel@contoso.co.uk -Role Owner
```

## Security and data

### DLP blocked a legitimate email

_Engineer._

> "I need to send one payslip to our external accountant and it's blocked."

Evidence:

```
DLP alert: rule "Card and National Insurance numbers: low volume"   Action: Block (no override)
Instances: 1 National Insurance numbers
Recipient: an outside accountant on the approved list
```

**What is the best fix?** Use a tip with override for low volumes (and an exception for the approved accountants' domain).

Blocking single, legitimate sends trains people to work around DLP. Low volume should teach (tip and override with a reason), and known partners can be excepted.

**Fix in the admin centre:** Purview > DLP > policy > rule: low volume action: Policy tip with override; add an exception for the accountants' domain.

**In PowerShell or on the device:**

```powershell
# Edit the rule in Purview, then watch the override reports
```

### The partner cannot open a Confidential file

_Engineer._

> "Our partner says the file asks them to sign in and then says they don't have permission."

Evidence:

```
File label: Confidential (encryption: All users and groups in your organisation: Co-Author)
Partner: user@fabrikam.co.uk (an external organisation)
```

**Why can they not open it?** The label only grants access to Contoso staff, which is working as designed.

Confidential encrypts for Contoso staff only. To work with a partner, use a label designed for it (for example Confidential - Partners, which adds fabrikam.co.uk), or share a version that is not labelled Confidential, with a recorded justification.

**Fix in the admin centre:** Purview: create a partner label that grants the partner domain access, publish it to the project team.

**In PowerShell or on the device:**

```powershell
# Labels are designed in Purview
```

### A Finance macro is blocked

_Senior._

> "My Excel model stopped working this morning: a message says Defender blocked something."

Evidence:

```
Defender alert: Attack surface reduction rule "Block Win32 API calls from Office macros" blocked EXCEL.EXE
File: \\fs01\finance\Models\Forecast-2027.xlsm
Event ID 1121
The rule moved from Audit to Block yesterday.
```

**What should you do?** Confirm the macro is legitimate, then add a narrow exclusion for that file on that rule (or have the macro signed and rewritten).

Event 1121 is a block. If the macro is genuine, exclude that file for that rule only, and plan to fix the macro. The audit phase should have caught this: check what else event 1122 showed.

**Fix in the admin centre:** Intune > Endpoint security > Attack surface reduction > the policy: add a per-rule exclusion for the file path.

**In PowerShell or on the device:**

```powershell
Get-WinEvent -LogName "Microsoft-Windows-Windows Defender/Operational" | Where-Object Id -in 1121,1122 | Select-Object -First 20
```

## Cloud PC and VDI

### Cloud PCs fail to provision

_Engineer._

> "None of the new Cloud PCs got created."

Evidence:

```
Provisioning policy: Microsoft Entra hybrid join, Azure network connection: anc-prod
Azure network connection health: Failed: Active Directory domain join
Details: the domain contoso.local could not be resolved from the virtual network (DNS points to Azure default).
```

**What is wrong?** The virtual network's DNS cannot find the domain controllers, so the domain join fails.

Hybrid join needs the virtual network to use DNS servers that resolve the domain. Point the network's DNS at the domain controllers (or switch to Entra join), retry the health check, then retry provisioning.

**Fix in the admin centre:** Azure portal > the virtual network > DNS servers: custom, the domain controllers. Intune > Windows 365 > Azure network connection > Retry.

**In PowerShell or on the device:**

```powershell
# Azure: Set the virtual network's DNS servers, then re-run the connection check in Intune
```

### Temporary profile in Azure Virtual Desktop

_Engineer._

> "My desktop is empty and my signatures have gone."

Evidence:

```
FSLogix Profile log:
Error: 0x00000020 (The process cannot access the file because it is being used by another process)
Profile VHDX: \\stavdprofiles.file.core.windows.net\profiles\priya.shah...
She still has a disconnected session on host avd-cc-2.
```

**Why did she get a temporary profile?** Her profile disk is still attached to her old session on another host.

Error 0x20 is a sharing violation: the profile container is in use by her disconnected session elsewhere. Sign out the old session, and set a time limit for disconnected sessions so it does not recur.

**Fix in the admin centre:** Azure portal > the host pool > Sessions: log off her session on avd-cc-2. Set a disconnected session limit through policy.

**In PowerShell or on the device:**

```powershell
# Azure PowerShell:
Remove-AzWvdUserSession -HostPoolName hp-callcentre-prod -ResourceGroupName rg-avd -SessionHostName avd-cc-2 -Id <id>
```

### "No resources available" at shift start

_Senior._

> "Half the agents can't connect at 8am."

Evidence:

```
Host pool: 5 session hosts. 4 in drain mode (Allow new sessions: No) since patching last night.
Max session limit: 16. Agents connecting: 60.
```

**What is the fix?** Turn drain mode off on the patched hosts.

Drain mode was left on after patching, so only one host takes new sessions. Allow new sessions again, and make "turn drain off" part of the patching runbook.

**Fix in the admin centre:** Azure portal > host pool > Session hosts: select the four, Turn drain mode off.

**In PowerShell or on the device:**

```powershell
Update-AzWvdSessionHost -HostPoolName hp-callcentre-prod -ResourceGroupName rg-avd -Name avd-cc-1 -AllowNewSession:$true
```

### "My Cloud PC is slow"

_Beginner._

> "Everything lags on my Cloud PC, especially Teams."

Evidence:

```
Windows App connection information: round trip time 185 ms, bandwidth fine.
Cloud PC region: another continent. User: London.
```

**What is the likely cause?** The Cloud PC is far away: latency, not size.

High round-trip time is distance. Move the Cloud PC to a region near the user (change the provisioning policy's region and apply it), rather than buying a bigger size.

**Fix in the admin centre:** Intune > Windows 365 > Provisioning policies: change the region, then apply the change to existing Cloud PCs.

**In PowerShell or on the device:**

```powershell
# Region moves are applied from the provisioning policy in Intune
```

## Office apps

### An Outlook add-in vanished

_Engineer._

> "Our CRM button has disappeared from Outlook, and Outlook looks different."

Evidence:

```
User switched on "Try the new Outlook" yesterday.
The CRM integration is a COM add-in.
New Outlook for Windows supports web add-ins only.
```

**Why has the button gone?** New Outlook does not run COM add-ins.

New Outlook only supports web add-ins. Switch back to classic Outlook with the toggle, and plan the move with the CRM vendor's web add-in. Admins can control the toggle by policy.

**Fix in the admin centre:** Show the user the toggle to go back. For the estate: policy to hide or show the new Outlook toggle until the add-ins are ready.

**In PowerShell or on the device:**

```powershell
# Registry policy for the toggle: HKCU\Software\Microsoft\Office\16.0\Outlook\Options\General: HideNewOutlookToggle = 1 (DWORD)
```

### No Teams meeting button in Outlook

_Beginner._

> "The New Teams Meeting button has gone from classic Outlook."

Evidence:

```
Outlook > File > Options > Add-ins: Microsoft Teams Meeting Add-in for Microsoft Office: Disabled items
Reason: slowed Outlook start-up.
```

**What is the fix?** Re-enable the add-in (and stop Outlook disabling it).

Outlook disabled the add-in for slowing start-up. Re-enable it from Disabled items, and use the policy that keeps chosen add-ins always enabled.

**Fix in the admin centre:** Outlook > File > Options > Add-ins > Manage: Disabled items > Enable. Then COM add-ins: tick it.

**In PowerShell or on the device:**

```powershell
# Policy: List of managed add-ins (Group Policy or Intune ADMX) to always enable it
```

