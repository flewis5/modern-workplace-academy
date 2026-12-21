# 8/24 Elite Modern Workplace Academy: PowerShell

Names follow the UK version of the academy (contoso.co.uk, London and Manchester). Switch the academy to the US for contoso.com.

33 tasks with Microsoft Graph, Exchange Online, on-device tools, Intune, SharePoint and Teams. In the academy each one is checked like a reviewer would. Try them there before reading the answers. [Back to the documents](README.md).

## Microsoft Graph: users and sign-ins

### Connect to Microsoft Graph (Beginner)

Connect Microsoft Graph PowerShell so you can read and change users. Ask for the User.ReadWrite.All scope, and nothing more.

```powershell
Connect-MgGraph -Scopes "User.ReadWrite.All"
```

> You consent to the scopes once; every later command runs with them. MSOnline and AzureAD modules are retired: Microsoft Graph PowerShell replaced them.

### Look up a user (Beginner)

Show Priya Shah's display name, department and usage location. Get-MgUser only returns a few properties unless you ask for more.

```powershell
Get-MgUser -UserId priya.shah@contoso.co.uk -Property DisplayName,Department,UsageLocation | Format-List DisplayName,Department,UsageLocation
```

> Graph returns a small default set of properties. -Property asks for more; -Filter and -All find many users at once.

### Block a leaver's sign-in (Engineer)

Jordan Ellis leaves today. Disable his account (jordan.ellis@contoso.co.uk). AccountEnabled is a switch, so setting it to false needs a colon.

```powershell
Update-MgUser -UserId jordan.ellis@contoso.co.uk -AccountEnabled:$false
```

> Disabling stops new sign-ins. Existing sessions carry on until revoked: that is the next task.

### End every session (Engineer)

Revoke all of Jordan's refresh tokens and session cookies, so every app has to sign in again.

```powershell
Revoke-MgUserSignInSession -UserId jordan.ellis@contoso.co.uk
```

> Access tokens already issued can last up to about an hour; apps that support Continuous Access Evaluation react much sooner.

### Issue a Temporary Access Pass (Senior)

Priya has a new phone. Create a one-time Temporary Access Pass for her that lasts one hour.

```powershell
New-MgUserAuthenticationTemporaryAccessPassMethod -UserId priya.shah@contoso.co.uk -IsUsableOnce -LifetimeInMinutes 60
```

> Read the pass to her only after checking who she is, on a video call or in person. It needs the scope UserAuthenticationMethod.ReadWrite.All.

### Who has not registered MFA? (Senior)

List everyone who has not registered for multifactor authentication, using the authentication methods registration report.

```powershell
Get-MgReportAuthenticationMethodUserRegistrationDetail -Filter "isMfaRegistered eq false" | Select-Object UserPrincipalName
```

> Feed this list to the registration campaign, or to a friendly email, before you turn MFA on.

### Read someone's sign-ins (Senior)

Show Priya's 10 most recent sign-ins to see why she keeps getting locked out.

```powershell
Get-MgAuditLogSignIn -Filter "userPrincipalName eq 'priya.shah@contoso.co.uk'" -Top 10
```

> Needs AuditLog.Read.All. Error 50053 is smart lockout; 50126 is a wrong password; 53003 is a Conditional Access block.

**Cheat sheet**

Install once:

```powershell
Install-Module Microsoft.Graph -Scope CurrentUser
```

Connect with only what you need:

```powershell
Connect-MgGraph -Scopes "User.Read.All"
```

Who am I connected as?:

```powershell
Get-MgContext
```

Find any cmdlet:

```powershell
Find-MgGraphCommand -Uri "/users"
```

Disconnect:

```powershell
Disconnect-MgGraph
```

## Exchange Online

### Connect to Exchange Online (Beginner)

Connect Exchange Online PowerShell as your admin account, admin@contoso.co.uk.

```powershell
Connect-ExchangeOnline -UserPrincipalName admin@contoso.co.uk
```

> Version 3.7.0 or later of the module is needed for Get-MessageTraceV2.

### Give Full Access to a shared mailbox (Engineer)

Give Ben Morris Full Access to invoices@contoso.co.uk, with automapping so it appears in his Outlook.

```powershell
Add-MailboxPermission -Identity invoices@contoso.co.uk -User ben.morris@contoso.co.uk -AccessRights FullAccess -AutoMapping $true
```

> Automapping only works when the permission is given to the person directly, not to a group.

### Give Send As (Engineer)

Let Ben send as invoices@contoso.co.uk, without being asked to confirm.

```powershell
Add-RecipientPermission -Identity invoices@contoso.co.uk -Trustee ben.morris@contoso.co.uk -AccessRights SendAs -Confirm:$false
```

> Send As can take a while to work in Outlook. Send on Behalf is a different permission, set with Set-Mailbox -GrantSendOnBehalfTo.

### Keep sent items together (Engineer)

Make replies sent as invoices@contoso.co.uk land in the shared mailbox's own Sent Items.

```powershell
Set-Mailbox -Identity invoices@contoso.co.uk -MessageCopyForSentAsEnabled $true
```

> -MessageCopyForSentOnBehalfEnabled does the same for Send on Behalf.

### Convert a leaver's mailbox (Engineer)

Convert Jordan's mailbox to a shared mailbox before his licence is removed.

```powershell
Set-Mailbox -Identity jordan.ellis@contoso.co.uk -Type Shared
```

> Convert first, then remove the licence. A shared mailbox needs no licence up to 50 GB.

### Set an automatic reply (Engineer)

Turn on Jordan's automatic reply for outside senders, naming Amira Patel as the contact.

```powershell
Set-MailboxAutoReplyConfiguration -Identity jordan.ellis@contoso.co.uk -AutoReplyState Enabled -InternalMessage "Jordan has left. Please contact Amira Patel." -ExternalMessage "Jordan has left Contoso. Please contact Amira Patel, amira.patel@contoso.co.uk."
```

> -ExternalAudience All or Known decides which outside senders get it.

### Trace a missing email (Senior)

A supplier, accounts@fabrikam.co.uk, says they emailed invoices@contoso.co.uk between 14 and 18 December 2026. Trace it with the current cmdlet.

```powershell
Get-MessageTraceV2 -SenderAddress accounts@fabrikam.co.uk -RecipientAddress invoices@contoso.co.uk -StartDate 2026-12-14 -EndDate 2026-12-18
```

> Get-MessageTraceV2 searches 90 days of data, up to 10 days per query. Use -ResultSize instead of the old paging parameters.

### Hunt for hidden inbox rules (Senior)

Tom's mailbox may be compromised. List all his inbox rules, including hidden ones Outlook does not show.

```powershell
Get-InboxRule -Mailbox tom.hughes@contoso.co.uk -IncludeHidden
```

> Attackers name rules "." or similar, and move replies to RSS Feeds or Archive so the victim never sees them.

### Remove the attacker's rule (Senior)

Remove the rule called "." from Tom's mailbox, without a confirmation prompt.

```powershell
Remove-InboxRule -Mailbox tom.hughes@contoso.co.uk -Identity "." -Confirm:$false
```

> Then revoke his sessions, reset the password, and check his sent items and forwarding.

**Cheat sheet**

Install once:

```powershell
Install-Module ExchangeOnlineManagement -Scope CurrentUser
```

Connect:

```powershell
Connect-ExchangeOnline -UserPrincipalName you@contoso.co.uk
```

A mailbox's permissions:

```powershell
Get-MailboxPermission invoices@contoso.co.uk
Get-RecipientPermission invoices@contoso.co.uk
```

Mail flow:

```powershell
Get-MessageTraceV2 -RecipientAddress x@contoso.co.uk -StartDate (Get-Date).AddDays(-2)
```

## On the device

### Is this laptop joined? (Beginner)

On the laptop, check how it is joined to Microsoft Entra ID and whether single sign-on is working.

```powershell
dsregcmd /status
```

> AzureAdJoined YES means Entra joined; DomainJoined YES as well means hybrid. AzureAdPrt YES means single sign-on is working.

### Is the disk encrypted? (Beginner)

Check the BitLocker status of the C: drive.

```powershell
manage-bde -status C:
```

> In PowerShell, Get-BitLockerVolume shows the same. Protection On with Key Protectors including Numerical Password means a recovery key exists.

### Collect Autopilot logs (Engineer)

Collect the Autopilot, enrolment and TPM diagnostics into C:\Temp\autopilot.cab.

```powershell
mdmdiagnosticstool.exe -area "Autopilot;DeviceEnrollment;DeviceProvisioning;TPM" -cab C:\Temp\autopilot.cab
```

> During setup, press Shift+F10 for a command prompt and run it there. Or use the ESP's "Collect logs" button.

### Install an app with winget (Beginner)

Install 7-Zip silently with winget, matching its ID exactly.

```powershell
winget install --id 7zip.7zip -e --silent
```

> Intune's Microsoft Store app type uses winget behind the scenes for Store apps.

### Which Windows version is this? (Beginner)

Show the Windows edition, the version (such as 24H2) and the build of this laptop.

```powershell
Get-ComputerInfo -Property WindowsProductName,OSDisplayVersion,OsBuildNumber
```

> Build 26100 is 24H2. WindowsProductName still says Windows 10 on Windows 11, a well-known registry quirk: trust the build number (22000 and above is Windows 11). Compliance policies check the build too.

**Cheat sheet**

Join and SSO state:

```powershell
dsregcmd /status
```

BitLocker:

```powershell
manage-bde -status C:
Get-BitLockerVolume
```

Group Policy and MDM results:

```powershell
gpresult /r
mdmdiagnosticstool.exe -out C:\Temp\mdm
```

Intune app logs:

```powershell
C:\ProgramData\Microsoft\IntuneManagementExtension\Logs
```

## Intune and Autopilot

### Register a laptop with Autopilot (Senior)

A rebuilt laptop is not registered. Upload its hardware hash straight to Autopilot with the group tag UK-Laptops, using the Get-WindowsAutopilotInfo script from the PowerShell Gallery.

```powershell
Get-WindowsAutopilotInfo -Online -GroupTag UK-Laptops
```

> It signs you in to Graph and uploads the hash. In production, hardware hashes come from the supplier when you buy.

### Read a LAPS password (Engineer)

You need the local admin password for CTS-5CG24Q7K1 for a repair. Read it in plain text.

```powershell
Get-LapsAADPassword -DeviceIds CTS-5CG24Q7K1 -IncludePasswords -AsPlainText
```

> Needs a Graph connection with DeviceLocalCredential.Read.All, and a role that can read LAPS passwords. Every read is audited: rotate it after use.

### Sync a device now (Engineer)

Tell the Intune managed device with ID 0b1c2d3e-4f50-6172-8394-a5b6c7d8e9f0 to check in now.

```powershell
Sync-MgDeviceManagementManagedDevice -ManagedDeviceId 0b1c2d3e-4f50-6172-8394-a5b6c7d8e9f0
```

> Needs DeviceManagementManagedDevices.PrivilegedOperations.All. The device must be online to receive it.

### Package a Win32 app (Engineer)

Wrap the installer ContosoExpenses-4.2.1-x64.msi from C:\Packages\Expenses into an .intunewin file in C:\Packages\Output, quietly.

```powershell
IntuneWinAppUtil.exe -c C:\Packages\Expenses -s ContosoExpenses-4.2.1-x64.msi -o C:\Packages\Output -q
```

> Everything in the source folder goes into the package, so keep it to what the install needs.

**Cheat sheet**

Intune in Graph:

```powershell
Get-MgDeviceManagementManagedDevice -Filter "deviceName eq 'CTS-5CG1'"
```

Windows LAPS:

```powershell
Get-LapsAADPassword -DeviceIds <name> -IncludePasswords -AsPlainText
```

Content Prep Tool:

```powershell
IntuneWinAppUtil.exe -c <src> -s <setup> -o <out> -q
```

Autopilot hash:

```powershell
Get-WindowsAutopilotInfo -OutputFile C:\Temp\hash.csv
```

## Intune Management Extension

### Is the IME running? (Beginner)

No app from Company Portal ever installs on this laptop. Check the Intune Management Extension service before anything else.

```powershell
Get-Service -Name IntuneManagementExtension
```

> Running is healthy. Stopped, or a startup type of Disabled, means no Win32 app, platform script or remediation will run until it is fixed. Add | Select-Object Status, StartType to see both.

### Find the IME logs (Beginner)

List the Intune Management Extension's log files, so you can see which ones were written today.

```powershell
Get-ChildItem -Path C:\ProgramData\Microsoft\IntuneManagementExtension\Logs
```

> Read LastWriteTime first: a log that stopped days ago tells you more than any line in it. Open the files in CMTrace, which colours errors red and warnings yellow.

### Pull one app out of AppWorkload.log (Engineer)

Contoso Expenses (app ID a1c7e2b4-5f3d-4e8a-9b61-2d7c0f9e4a13) failed on this laptop. Show every line about it in AppWorkload.log.

```powershell
Select-String -Path C:\ProgramData\Microsoft\IntuneManagementExtension\Logs\AppWorkload.log -Pattern a1c7e2b4-5f3d-4e8a-9b61-2d7c0f9e4a13
```

> The app ID is in the Intune admin centre's address bar when you open the app. Searching for it skips every other app in the log.

### Make the IME check in now (Engineer)

You have fixed an app's detection rule in Intune and want the laptop to pick it up straight away, not within the hour. Restart the IME service.

```powershell
Restart-Service -Name IntuneManagementExtension
```

> A restart makes the IME check in with Intune at once. A sync from Settings or the admin centre only starts an MDM check-in, which does not do this.

### Find an app's keys and its GRS entry (Senior)

An app is stuck in its 24-hour GRS wait. List everything under the IME's Win32Apps registry key, subkeys included.

```powershell
Get-ChildItem -Path HKLM:\SOFTWARE\Microsoft\IntuneManagementExtension\Win32Apps -Recurse
```

> Each user ID (all zeros for the device) holds one key per app, named app ID_revision, and a GRS key. The GRS subkey with a value named after the app is the one holding the wait.

### Clear the GRS wait (Senior)

The cause is fixed. Delete the GRS key you found: HKLM:\SOFTWARE\Microsoft\IntuneManagementExtension\Win32Apps\3a7e9b24-c1f5-4d06-9e82-7b40c5d1a6e9\GRS\bH3pW8qL1zN6vT4kR9mC2xF7sD0jG5yA8eU3iK6oP1c=

```powershell
Remove-Item -Path HKLM:\SOFTWARE\Microsoft\IntuneManagementExtension\Win32Apps\3a7e9b24-c1f5-4d06-9e82-7b40c5d1a6e9\GRS\bH3pW8qL1zN6vT4kR9mC2xF7sD0jG5yA8eU3iK6oP1c=
```

> Delete the app's own key too (app ID_revision), then restart the IME service so it evaluates the app at once. Never delete the whole IntuneManagementExtension key: it resets every app and script on the laptop.

**Cheat sheet**

Is the IME running?:

```powershell
Get-Service -Name IntuneManagementExtension
```

Make it check in now:

```powershell
Restart-Service -Name IntuneManagementExtension
```

The logs:

```powershell
C:\ProgramData\Microsoft\IntuneManagementExtension\Logs
```

Search a log for an app:

```powershell
Select-String -Path <log> -Pattern '<app ID>'
```

Win32 app results and GRS:

```powershell
Get-ChildItem HKLM:\SOFTWARE\Microsoft\IntuneManagementExtension\Win32Apps -Recurse
```

Platform script results:

```powershell
Get-ChildItem HKLM:\SOFTWARE\Microsoft\IntuneManagementExtension\Policies -Recurse
```

Which PowerShell host am I in?:

```powershell
[Environment]::Is64BitProcess
```

## SharePoint and Teams

### Turn off Anyone links (Senior)

After Connect-SPOService, set tenant sharing to "New and existing guests" so Anyone links stop working.

```powershell
Set-SPOTenant -SharingCapability ExternalUserSharingOnly
```

> Anyone links already created stop working when Anyone sharing is turned off.

### Make outsiders wait in the lobby (Senior)

In the Global meeting policy, let only people in the organisation (not guests) bypass the lobby.

```powershell
Set-CsTeamsMeetingPolicy -Identity Global -AutoAdmittedUsers EveryoneInCompanyExcludingGuests
```

> EveryoneInCompany includes guests; EveryoneInCompanyExcludingGuests does not. -AllowPSTNUsersToBypassLobby $false makes callers wait too.

**Cheat sheet**

SharePoint:

```powershell
Connect-SPOService -Url https://contoso-admin.sharepoint.com
Get-SPOTenant | Select-Object SharingCapability
```

Teams:

```powershell
Connect-MicrosoftTeams
Get-CsTeamsMeetingPolicy -Identity Global
```

Assign a policy:

```powershell
Grant-CsTeamsMeetingPolicy -Identity user@contoso.co.uk -PolicyName "Lobby-Strict"
```

## Before you run it for real

- Check where you are first: Get-MgContext, or Get-ConnectionInformation for Exchange.
- Use an admin account with the role you need, activated in PIM, and only the scopes the job needs.
- Try a change on one test user or device before you loop it over a thousand.
- Automation should use an app registration with a certificate or a managed identity, never your own sign-in.
