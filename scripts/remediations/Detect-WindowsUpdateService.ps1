<#
Intune Remediations: detection script.
Exit 1 when the Windows Update service (wuauserv) is disabled, so the remediation runs. Exit 0 when it is fine.
Run as SYSTEM, in 64-bit PowerShell. The output line appears in the remediation report.
Copyright 2026 Pitch & Create Limited, trading as 8/24 Elite IT Services. See LICENSE.
#>
$svc = Get-CimInstance -ClassName Win32_Service -Filter "Name='wuauserv'" -ErrorAction SilentlyContinue
if (-not $svc) { Write-Output 'wuauserv not found'; exit 1 }
if ($svc.StartMode -eq 'Disabled') { Write-Output 'wuauserv StartType Disabled'; exit 1 }
Write-Output "wuauserv StartType $($svc.StartMode)"
exit 0
