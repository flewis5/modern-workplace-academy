<#
.SYNOPSIS
Lists everyone who has not registered MFA, or who only has phone-number methods (text or voice). Read-only.

.DESCRIPTION
Uses the authentication methods registration report in Microsoft Graph and saves a CSV you can use for a
registration campaign or a friendly email before MFA is enforced. It changes nothing.

.EXAMPLE
.\Get-MfaRegistrationReport.ps1 -Path .\mfa-registration.csv

.NOTES
Needs Microsoft Graph PowerShell with the AuditLog.Read.All scope (and a role such as Reports Reader).
The report needs Microsoft Entra ID P1 or P2.
Copyright 2026 Pitch & Create Limited, trading as 8/24 Elite IT Services. See LICENSE.
#>
[CmdletBinding()]
param([string]$Path = '.\mfa-registration.csv')
$ErrorActionPreference = 'Stop'
Connect-MgGraph -Scopes 'AuditLog.Read.All' -NoWelcome
$all = Get-MgReportAuthenticationMethodUserRegistrationDetail -All
$weak = 'mobilePhone', 'alternateMobilePhone', 'officePhone'
$rows = foreach ($u in $all) {
  $methods = @($u.MethodsRegistered)
  $phoneOnly = $methods.Count -gt 0 -and -not ($methods | Where-Object { $_ -notin $weak })
  if (-not $u.IsMfaRegistered -or $phoneOnly) {
    [pscustomobject]@{
      UserPrincipalName  = $u.UserPrincipalName
      IsAdmin            = $u.IsAdmin
      IsMfaRegistered    = $u.IsMfaRegistered
      PhoneMethodsOnly   = $phoneOnly
      MethodsRegistered  = ($methods -join '; ')
      IsPasswordlessCapable = $u.IsPasswordlessCapable
    }
  }
}
$rows | Sort-Object -Property @{ Expression = 'IsAdmin'; Descending = $true }, UserPrincipalName | Export-Csv -Path $Path -NoTypeInformation -Encoding utf8
Write-Host "$(@($rows).Count) of $(@($all).Count) people need attention. Admins are listed first. Saved to $Path"
