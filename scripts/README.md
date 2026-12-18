# Scripts

Real PowerShell for the jobs the academy teaches. They run against a real tenant, so read them, run them in a test
tenant first, and use `-WhatIf` where it is offered.

| Script | What it does | Changes anything? |
|---|---|---|
| [identity/New-Starter.ps1](identity/New-Starter.ps1) | Creates a new starter with the licence group, the role's groups, their manager and a one-time Temporary Access Pass for their first morning. No password is ever sent. | Yes: supports `-WhatIf` |
| [identity/Remove-Leaver.ps1](identity/Remove-Leaver.ps1) | Blocks sign-in, revokes sessions, deletes methods, reports forwarding, converts the mailbox to shared for the manager, removes groups, and removes direct licences only when it is safe. Never wipes a device. | Yes: supports `-WhatIf` and asks before it acts |
| [exchange/New-SharedMailbox.ps1](exchange/New-SharedMailbox.ps1) | A shared mailbox with Full Access and Send As for named people, sent items kept together and sign-in blocked. | Yes: supports `-WhatIf` |
| [reports/Get-MfaRegistrationReport.ps1](reports/Get-MfaRegistrationReport.ps1) | Everyone without MFA, or with only text and voice methods, admins first, as a CSV. | No |
| [reports/Get-NonCompliantDevices.ps1](reports/Get-NonCompliantDevices.ps1) | Noncompliant Intune devices, oldest check-in first, as a CSV. | No |
| [remediations/](remediations/) | The detection and remediation pair from the academy's Remediations screen: puts the Windows Update service back when something disables it. | On devices, through Intune |

You need PowerShell 7 or Windows PowerShell 5.1, and the modules each script names in its help
(`Get-Help .\scripts\identity\New-Starter.ps1 -Full`). Sign in with an admin account that has only the role the job
needs, activated in PIM. For more remediation scripts explained in plain English, see
[flewis5/intune-remediations](https://github.com/flewis5/intune-remediations).
