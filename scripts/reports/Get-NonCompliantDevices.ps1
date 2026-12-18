<#
.SYNOPSIS
Lists Intune devices that are not compliant, with their user and last check-in. Read-only.

.DESCRIPTION
Saves a CSV of noncompliant devices, oldest check-in first: devices that have not checked in for weeks are
usually the "Is active" failures, and the rest need their compliance details reading in Intune. It changes nothing.

.EXAMPLE
.\Get-NonCompliantDevices.ps1 -Path .\noncompliant.csv

.NOTES
Needs Microsoft Graph PowerShell with the DeviceManagementManagedDevices.Read.All scope.
Copyright 2026 Pitch & Create Limited, trading as 8/24 Elite IT Services. See LICENSE.
#>
[CmdletBinding()]
param([string]$Path = '.\noncompliant-devices.csv')
$ErrorActionPreference = 'Stop'
Connect-MgGraph -Scopes 'DeviceManagementManagedDevices.Read.All' -NoWelcome
$devices = Get-MgDeviceManagementManagedDevice -Filter "complianceState eq 'noncompliant'" -All
$rows = $devices | Sort-Object LastSyncDateTime | Select-Object DeviceName, UserPrincipalName, OperatingSystem, OsVersion, ManagedDeviceOwnerType, LastSyncDateTime,
  @{ n = 'DaysSinceCheckIn'; e = { [int]((Get-Date) - $_.LastSyncDateTime).TotalDays } }, SerialNumber
$rows | Export-Csv -Path $Path -NoTypeInformation -Encoding utf8
Write-Host "$(@($rows).Count) noncompliant devices. Saved to $Path"
