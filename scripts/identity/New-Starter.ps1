<#
.SYNOPSIS
Creates a new starter in Microsoft Entra ID the safe way, with no password ever sent.

.DESCRIPTION
Creates the user with the company UPN, department, job title, manager and usage location, adds them to the
licence group and the role's groups, and creates a one-time Temporary Access Pass that starts at 08:00 on their
first day. The account gets a long random password that nobody is told: the person signs in with the pass and
registers Microsoft Authenticator, a passkey or Windows Hello.

Run it with -WhatIf first. The pass is shown once at the end: hand it over in person or on a video call after
checking the person's identity.

.EXAMPLE
.\New-Starter.ps1 -FirstName Priya -LastName Shah -Domain contoso.co.uk -Department Finance `
  -JobTitle "Finance Analyst" -ManagerUpn tom.hughes@contoso.co.uk -UsageLocation GB `
  -LicenceGroup LIC-M365-E3 -Groups "Finance Team","Finance mailbox users" -StartDate 2026-12-21 -WhatIf

.NOTES
Needs the Microsoft Graph PowerShell SDK and these delegated scopes: User.ReadWrite.All, Group.ReadWrite.All,
UserAuthenticationMethod.ReadWrite.All. The Temporary Access Pass method must be enabled in the tenant's
authentication methods policy, and its maximum lifetime must allow the lifetime you ask for.
Copyright 2026 Pitch & Create Limited, trading as 8/24 Elite IT Services. See LICENSE.
#>
[CmdletBinding(SupportsShouldProcess)]
param(
  [Parameter(Mandatory)][string]$FirstName,
  [Parameter(Mandatory)][string]$LastName,
  [Parameter(Mandatory)][string]$Domain,
  [Parameter(Mandatory)][string]$Department,
  [string]$JobTitle,
  [string]$ManagerUpn,
  [Parameter(Mandatory)][ValidatePattern('^[A-Z]{2}$')][string]$UsageLocation,
  [Parameter(Mandatory)][string]$LicenceGroup,
  [string[]]$Groups = @(),
  [Parameter(Mandatory)][datetime]$StartDate,
  [ValidateRange(60, 480)][int]$PassLifetimeMinutes = 480
)
$ErrorActionPreference = 'Stop'
$nick = ("$FirstName.$LastName").ToLower() -replace "[^a-z0-9.\-]", ''
$upn = "$nick@$($Domain.ToLower())"
Connect-MgGraph -Scopes 'User.ReadWrite.All', 'Group.ReadWrite.All', 'UserAuthenticationMethod.ReadWrite.All' -NoWelcome

# Check everything before changing anything.
if (Get-MgUser -Filter "userPrincipalName eq '$upn'") { throw "$upn already exists." }
$groupIds = [ordered]@{}
foreach ($g in @($LicenceGroup) + $Groups) {
  $found = @(Get-MgGroup -Filter "displayName eq '$($g -replace "'", "''")'")
  if ($found.Count -ne 1) { throw "Expected exactly one group called '$g', found $($found.Count)." }
  if ($found[0].GroupTypes -contains 'DynamicMembership') { throw "'$g' is a dynamic group: members are added by its rule, not by hand." }
  $groupIds[$g] = $found[0].Id
}
$manager = if ($ManagerUpn) { Get-MgUser -UserId $ManagerUpn } else { $null }

# A long random password that nobody is told.
$bytes = New-Object byte[] 24
[System.Security.Cryptography.RandomNumberGenerator]::Create().GetBytes($bytes)
$password = [Convert]::ToBase64String($bytes) + 'a1!A'

if (-not $PSCmdlet.ShouldProcess($upn, 'Create the user, add groups and create a Temporary Access Pass')) { return }
$body = @{
  AccountEnabled    = $true
  DisplayName       = "$FirstName $LastName"
  GivenName         = $FirstName
  Surname           = $LastName
  UserPrincipalName = $upn
  MailNickname      = $nick
  Department        = $Department
  UsageLocation     = $UsageLocation
  PasswordProfile   = @{ Password = $password; ForceChangePasswordNextSignIn = $false }
}
if ($JobTitle) { $body.JobTitle = $JobTitle }
$user = New-MgUser @body
Write-Host "Created $upn"
Start-Sleep -Seconds 10   # give the directory a moment before the next calls

if ($manager) {
  Set-MgUserManagerByRef -UserId $user.Id -BodyParameter @{ '@odata.id' = "https://graph.microsoft.com/v1.0/users/$($manager.Id)" }
  Write-Host "Manager: $ManagerUpn"
}
foreach ($g in $groupIds.Keys) {
  New-MgGroupMember -GroupId $groupIds[$g] -DirectoryObjectId $user.Id
  Write-Host "Added to $g"
}
$start = $StartDate.Date.AddHours(8)
$tap = New-MgUserAuthenticationTemporaryAccessPassMethod -UserId $user.Id -BodyParameter @{
  startDateTime     = $start.ToUniversalTime().ToString('o')
  lifetimeInMinutes = $PassLifetimeMinutes
  isUsableOnce      = $true
}
[pscustomobject]@{
  UserPrincipalName   = $upn
  PassStarts          = $start
  PassLifetimeMinutes = $PassLifetimeMinutes
  TemporaryAccessPass = $tap.TemporaryAccessPass
}
Write-Warning 'Hand the pass over in person or on a video call after checking their identity. Do not email it.'
