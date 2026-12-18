<#
Intune Remediations: remediation script.
Sets the Windows Update service back to Manual (its Windows default) and starts it. Never restarts the device.
Run as SYSTEM, in 64-bit PowerShell. The output line appears in the remediation report.
Copyright 2026 Pitch & Create Limited, trading as 8/24 Elite IT Services. See LICENSE.
#>
try {
  Set-Service -Name wuauserv -StartupType Manual -ErrorAction Stop
  Start-Service -Name wuauserv -ErrorAction Stop
  Write-Output 'wuauserv StartType Manual, started'
  exit 0
} catch {
  Write-Output "Fix failed: $($_.Exception.Message)"
  exit 1
}
