<#
.SYNOPSIS
Offboards a leaver: cut off at once, keep the data, hand the mailbox to their manager, and free the licence safely.

.DESCRIPTION
In order:
  1. Blocks sign-in, revokes every session, resets the password to a random value nobody is told.
  2. Deletes their Microsoft Authenticator, phone and FIDO2 methods.
  3. Lists inbox rules that forward or redirect mail, so you can review them (it does not delete them).
  4. Converts the mailbox to a shared mailbox, gives the manager Full Access, and sets an automatic reply.
  5. Removes them from assigned (not dynamic) groups. Group-based licences go with the licence group.
  6. Removes direct licences, but only once the mailbox is shared, under 50 GB and not on litigation hold.
  7. Lists their Intune devices. It never wipes anything: do that in Intune, after you have read the list.

Retention: make sure a retention policy covers the mailbox and OneDrive before you run this. Run it with -WhatIf first.

.EXAMPLE
.\Remove-Leaver.ps1 -UserPrincipalName jordan.ellis@contoso.co.uk -ManagerUpn amira.patel@contoso.co.uk `
  -AutoReply "Jordan has left Contoso. Please contact Amira Patel, amira.patel@contoso.co.uk." -WhatIf

.NOTES
Needs Microsoft Graph PowerShell (scopes: User.ReadWrite.All, UserAuthenticationMethod.ReadWrite.All,
GroupMember.ReadWrite.All, DeviceManagementManagedDevices.Read.All) and ExchangeOnlineManagement.
Copyright 2026 Pitch & Create Limited, trading as 8/24 Elite IT Services. See LICENSE.
#>
[CmdletBinding(SupportsShouldProcess, ConfirmImpact = 'High')]
param(
  [Parameter(Mandatory)][string]$UserPrincipalName,
  [Parameter(Mandatory)][string]$ManagerUpn,
  [Parameter(Mandatory)][string]$AutoReply
)
$ErrorActionPreference = 'Stop'
Connect-MgGraph -Scopes 'User.ReadWrite.All', 'UserAuthenticationMethod.ReadWrite.All', 'GroupMember.ReadWrite.All', 'DeviceManagementManagedDevices.Read.All' -NoWelcome
Connect-ExchangeOnline -ShowBanner:$false
$user = Get-MgUser -UserId $UserPrincipalName -Property Id, DisplayName
$null = Get-MgUser -UserId $ManagerUpn

# 1. Cut off
if ($PSCmdlet.ShouldProcess($UserPrincipalName, 'Block sign-in, revoke sessions and reset the password')) {
  $bytes = New-Object byte[] 24; [System.Security.Cryptography.RandomNumberGenerator]::Create().GetBytes($bytes)
  Update-MgUser -UserId $user.Id -AccountEnabled:$false -PasswordProfile @{ Password = [Convert]::ToBase64String($bytes) + 'a1!A'; ForceChangePasswordNextSignIn = $true }
  Revoke-MgUserSignInSession -UserId $user.Id | Out-Null
  Write-Host 'Sign-in blocked, sessions revoked, password reset.'
}
# 2. Authentication methods
foreach ($m in Get-MgUserAuthenticationMethod -UserId $user.Id) {
  $type = $m.AdditionalProperties['@odata.type']
  if ($type -notin '#microsoft.graph.microsoftAuthenticatorAuthenticationMethod', '#microsoft.graph.phoneAuthenticationMethod', '#microsoft.graph.fido2AuthenticationMethod') { continue }
  if (-not $PSCmdlet.ShouldProcess($UserPrincipalName, "Delete authentication method $type")) { continue }
  switch ($type) {
    '#microsoft.graph.microsoftAuthenticatorAuthenticationMethod' { Remove-MgUserAuthenticationMicrosoftAuthenticatorMethod -UserId $user.Id -MicrosoftAuthenticatorAuthenticationMethodId $m.Id }
    '#microsoft.graph.phoneAuthenticationMethod' { Remove-MgUserAuthenticationPhoneMethod -UserId $user.Id -PhoneAuthenticationMethodId $m.Id }
    '#microsoft.graph.fido2AuthenticationMethod' { Remove-MgUserAuthenticationFido2Method -UserId $user.Id -Fido2AuthenticationMethodId $m.Id }
  }
}
# 3. Forwarding: report, do not delete
$rules = Get-InboxRule -Mailbox $UserPrincipalName -IncludeHidden | Where-Object { $_.ForwardTo -or $_.RedirectTo -or $_.ForwardAsAttachmentTo }
if ($rules) { Write-Warning 'Rules that send mail elsewhere: review these, and keep a copy for HR or legal before removing them.'; $rules | Format-List Name, ForwardTo, RedirectTo, ForwardAsAttachmentTo }
$mbx = Get-Mailbox -Identity $UserPrincipalName
if ($mbx.ForwardingSmtpAddress -or $mbx.ForwardingAddress) { Write-Warning "Mailbox forwarding is set: $($mbx.ForwardingSmtpAddress) $($mbx.ForwardingAddress)" }
# 4. Mailbox handover
if ($PSCmdlet.ShouldProcess($UserPrincipalName, "Convert to shared, give $ManagerUpn Full Access, set the automatic reply")) {
  Set-Mailbox -Identity $UserPrincipalName -Type Shared
  Add-MailboxPermission -Identity $UserPrincipalName -User $ManagerUpn -AccessRights FullAccess -AutoMapping $true | Out-Null
  Set-MailboxAutoReplyConfiguration -Identity $UserPrincipalName -AutoReplyState Enabled -InternalMessage $AutoReply -ExternalMessage $AutoReply -ExternalAudience All
  Write-Host 'Mailbox converted to shared, manager given Full Access, automatic reply on.'
}
# 5. Groups (assigned only)
foreach ($g in Get-MgUserMemberOf -UserId $user.Id -All) {
  if ($g.AdditionalProperties['@odata.type'] -ne '#microsoft.graph.group') { continue }
  $grp = Get-MgGroup -GroupId $g.Id -Property Id, DisplayName, GroupTypes, OnPremisesSyncEnabled
  if ($grp.GroupTypes -contains 'DynamicMembership' -or $grp.OnPremisesSyncEnabled) { Write-Host "Skipped $($grp.DisplayName) (dynamic or synced from AD)"; continue }
  if ($PSCmdlet.ShouldProcess($grp.DisplayName, "Remove $UserPrincipalName")) { Remove-MgGroupMemberByRef -GroupId $grp.Id -DirectoryObjectId $user.Id; Write-Host "Removed from $($grp.DisplayName)" }
}
# 6. Direct licences, only when it is safe
$mbx = Get-Mailbox -Identity $UserPrincipalName
# TotalItemSize comes back as text such as "1.2 GB (1,288,490,188 bytes)": read the bytes from it.
$sizeText = (Get-MailboxStatistics -Identity $UserPrincipalName).TotalItemSize.ToString()
$sizeGB = [math]::Round([double]($sizeText -replace '^.*\(|[, ]|bytes\)$', '') / 1GB, 1)
# Only licences assigned to the person directly: group-based ones go with the group membership.
$states = (Get-MgUser -UserId $user.Id -Property LicenseAssignmentStates).LicenseAssignmentStates
$direct = @($states | Where-Object { -not $_.AssignedByGroup } | Select-Object -ExpandProperty SkuId -Unique)
if ($mbx.RecipientTypeDetails -ne 'SharedMailbox') { Write-Warning 'The mailbox is not shared yet: licences kept, or the mailbox would be deleted after 30 days.' }
elseif ($sizeGB -ge 50) { Write-Warning "The mailbox is $sizeGB GB: a shared mailbox over 50 GB needs a licence. Licences kept." }
elseif ($mbx.LitigationHoldEnabled) { Write-Warning 'The mailbox is on litigation hold, which needs a licence on a shared mailbox. Licences kept.' }
elseif ($direct.Count -and $PSCmdlet.ShouldProcess($UserPrincipalName, 'Remove direct licences')) {
  Set-MgUserLicense -UserId $user.Id -AddLicenses @() -RemoveLicenses $direct | Out-Null; Write-Host 'Direct licences removed.'
}
# 7. Devices: list only
$devices = Get-MgUserManagedDevice -UserId $user.Id -Property DeviceName, OperatingSystem, ManagedDeviceOwnerType, SerialNumber, LastSyncDateTime
if ($devices) { Write-Host 'Intune devices to deal with (wipe corporate devices, app selective wipe for personal ones):'; $devices | Format-Table DeviceName, OperatingSystem, ManagedDeviceOwnerType, SerialNumber, LastSyncDateTime }
Write-Host 'Still to do by hand: OneDrive access for the manager, Teams ownership, device wipes, the ticket record.'
