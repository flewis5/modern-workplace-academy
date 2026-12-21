# 8/24 Elite Modern Workplace Academy: the IME lab, with answers

Names follow the UK version of the academy (contoso.co.uk, London and Manchester). Switch the academy to the US for contoso.com.

15 troubleshooting cases for the Intune Management Extension, the agent that installs Win32 apps and runs platform scripts and remediations. In the academy (the IME lab tab) each case is a simulated laptop: you read the IME logs in a CMTrace-style viewer, browse the registry, services and files, check the app in the Intune admin centre, decode error codes, then pin the evidence, name the cause and choose the fix. Try them there first: this file gives the answers. [Back to the documents](README.md).

## How the IME works

Requirements, download, install command, exit code, detection, status: every Win32 app goes through the same steps, and AppWorkload.log records each one. To troubleshoot, find the first step that went wrong.

**Five checks before anything else**

1. Is the IME running, and when did it last write to IntuneManagementExtension.log?
2. Find the app or policy ID (it is in the Intune admin centre's address bar) and search for it in AppWorkload.log, HealthScripts.log or AgentExecutor.log.
3. Follow the steps in order: requirements, download, install command, exit code, detection, status. Find the first one that went wrong.
4. The exit code says that it failed; the installer's own log says why.
5. Negative numbers in the registry are error codes in decimal: convert them to hex.
6. Fix the cause first, then clear the GRS wait if the user cannot wait.

**Timings worth knowing**

- The IME checks for new Win32 app assignments every hour, and when its service or the laptop restarts.
- It evaluates required apps again about every 8 hours.
- After a failure it waits 24 hours (the global re-evaluation schedule, GRS), then retries at its next evaluation: 24 to 32 hours in practice.
- Exit codes mapped to Retry, such as 1618, are tried three times, five minutes apart.
- Platform scripts run once, and again only when the script or its policy changes. If one fails, the IME retries it at the next three check-ins.
- A sync from Settings or the Intune admin centre starts an MDM check-in, not an IME one. Restarting the IME service makes it check in now.

**The logs** (all in `C:\ProgramData\Microsoft\IntuneManagementExtension\Logs`)

| Log | What it records | Open it when |
|---|---|---|
| IntuneManagementExtension.log | The main log: check-ins, which apps and scripts arrived, and what was sent back to Intune. | Start here: is the IME running and checking in? |
| AppWorkload.log | Win32 and Store apps: requirements, download, the install command, the exit code, detection and the status. | Any app that will not install. |
| AppActionProcessor.log | Detection and applicability checks for each app. | Requirements and detection in more detail. |
| AgentExecutor.log | PowerShell runs: platform scripts and app scripts, with their output and exit codes. | A platform script failed or did something odd. |
| HealthScripts.log | Remediations: each detection and remediation run, with output and exit codes. | A remediation reports the wrong thing. |
| ClientHealth.log | The IME's own health checks. | The IME itself seems unwell. |
| Win32AppInventory.log | The app inventory the IME collects. | Discovered apps look wrong. |
| Sensor.log | Usage data the IME collects for reports. | Rarely needed. |
| ClientCertCheck.log | Checks of the device certificate the IME uses. | Check-ins fail with certificate errors. |
| DeviceHealthMonitoring.log | App and device reliability data. | Rarely needed. |

**The registry** (under `HKLM\SOFTWARE\Microsoft\IntuneManagementExtension`)

- `Win32Apps\{user ID}\{app ID}_{revision}`: The last result for each Win32 app. The user ID is all zeros for device assignments (System context).
- `Win32Apps\{user ID}\GRS\{hash}`: The 24-hour wait after a failure: a value named after the app holds the time of the failure.
- `Policies\{user ID}\{policy ID}`: Platform script results: Result and ErrorCode.
- `HKLM\SOFTWARE\Microsoft\Windows\CurrentVersion\Uninstall`: What installers registered: product codes and versions for detection rules. 32-bit apps register under WOW6432Node.

**The folders**

- `C:\ProgramData\Microsoft\IntuneManagementExtension\Logs`: The IME logs. Open them with CMTrace, or collect them from the Intune admin centre with Collect diagnostics.
- `C:\Program Files (x86)\Microsoft Intune Management Extension`: The agent itself, with Content\Incoming for downloads and Content\Staging for decrypted content.
- `C:\Windows\IMECache`: Unzipped content: the install command runs here. Emptied after the install.
- `Antivirus exclusions`: Microsoft recommends excluding the Content folder and C:\Windows\IMECache from scanning, so files are not locked mid-install.

**Error codes**

The registry stores error codes as negative decimals: -2016345060 is 0x87D1041C. The lab's lookup converts any of the three forms.

| Code | Decimal | Meaning | What to do |
|---|---|---|---|
| 0x87D1041C |  | Not detected after the install. The installer finished with a success code, but the detection rule did not find the app. | Compare the detection rule with what the installer wrote: the Uninstall key, the file path and version, the 32-bit or 64-bit view, or a detection script's output. |
| 0x80070643 | 1603 | Fatal error during installation. Windows Installer failed. The code alone says nothing about why. | Open the MSI's verbose log, search for "Return value 3" and read the lines above it. |
| 0x80070652 | 1618 | Another installation is in progress. Windows Installer is busy with another install. | Keep 1618 as Retry in the return codes. In classic Autopilot, do not mix MSI line-of-business apps with Win32 apps. |
| 0x80070666 | 1638 | Another version of this product is already installed. An older version of the same product is in the way. | Supersede the old app with Uninstall previous version, or remove it first. |
| 0x80070BC2 | 3010 | Success, restart required (soft reboot). Installed; a restart finishes the job. | Keep 3010 mapped to Soft reboot, one of the five default return codes. |
| 0x80070669 | 1641 | Success, the installer started a restart (hard reboot). Installed, and the installer is restarting the device. | Keep 1641 mapped to Hard reboot, a default return code. |
| 0x800706AB | 1707 | Installation completed successfully. A Windows Installer success code. | A default Success return code. |
| 0x80070642 | 1602 | The user cancelled the installation. Someone or something cancelled setup. | Check for prompts: Intune installs must be silent. |
| 0x80070653 | 1619 | The installation package could not be opened. Usually a wrong file name or path in the install command, or a damaged package. | Check that the install command matches the file inside the .intunewin. |
| 0x80070659 | 1625 | The installation is forbidden by system policy. A policy blocks this install. | Check AppLocker, App Control for Business and Windows Installer policies. |
| 0x80070661 | 1633 | The package is not supported on this processor type. An x64 or Arm64 package on the wrong architecture. | Fix the requirement rule, or provide the right package. |
| 0x80070785 | 1925 | MSI error 1925: not enough privileges to install for all users. Seen inside an MSI log. The installer's exit code is 1603. | Install per-machine apps as System, not as the user. |
| 0x80070002 | 2 | The system cannot find the file specified. The install command names a file that is not where it expects. | Check the setup file name and the working folder. |
| 0x80070005 | 5 | Access is denied. The installer did not have the rights it needed. | Install as System. Check antivirus exclusions for the IME folders. |
| 0x80070070 | 112 | There is not enough space on the disk. The download or install ran out of disk space. | Free some space, then clear the GRS wait if it cannot wait. |
| 0x800705B4 | 1460 | This operation returned because the timeout period expired. Something waited longer than its time limit. | For an install: check the install command is silent and the installation time required is realistic. |
| 0x80D02002 |  | Delivery Optimization: the download saw no progress within the defined period. No data arrived within the time allowed. | Check the proxy and firewall: the Intune and Delivery Optimization endpoints need unauthenticated access and no TLS inspection. |
| 0x80072EE7 | 12007 | The server name could not be resolved. DNS could not find the server. | Check DNS and the network connection. |
| 0x80072EFD | 12029 | A connection with the server could not be established. The connection was refused or blocked. | A firewall or proxy is blocking the address. |
| 0x80072F8F | 12175 | A security error occurred (secure channel). The TLS connection failed: often TLS inspection, or a wrong clock. | Exempt the Intune addresses from TLS inspection; check the device's time. |
| 0x00000000 | 0 | Success. The operation completed. For a detection script, exit 0 also needs output to count as detected. | Nothing to fix. |

## Beginner

### Installed, but Intune says it failed

_Win32 app, laptop CTS-5CG3141PQZ._ Contoso Expenses was updated from 4.1 to 4.2.1 last week. It is assigned as Required to the Finance laptops device group.

> "Company Portal says Contoso Expenses failed to install, but it is on my laptop and opens fine. Finance now has my laptop on their failed installs report. Can you sort it?"

The evidence:

```
AppWorkload.log  09:42:31  [Win32App][DetectionActionHandler] MSI product code {6F2C1B9E-3A41-4D7B-9E25-1C8A4B7D2F10} is not installed on this device.
AppWorkload.log  09:42:31  [Win32App][DetectionActionHandler] Detection for app a1c7e2b4-5f3d-4e8a-9b61-2d7c0f9e4a13_2 resulted in: NotDetected.
AppWorkload.log  09:42:31  [Win32App][ReportingManager] App a1c7e2b4-5f3d-4e8a-9b61-2d7c0f9e4a13_2: install failed, error code 0x87D1041C. The application was not detected after installation completed successfully.
Registry: HKEY_LOCAL_MACHINE\SOFTWARE\Microsoft\Windows\CurrentVersion\Uninstall\{0B7E4D2A-91C3-4F6E-8D5A-7E2F1C9B3A64}
```

**Why does Intune say the install failed?** The detection rule still looks for the 4.1 product code, so Intune cannot see 4.2.1 even though it installed.

The installer exited with 0, which the return codes map to Success. Then the detection rule looked for product code {6F2C1B9E-3A41-4D7B-9E25-1C8A4B7D2F10}, which belonged to version 4.1. Version 4.2.1 registered a new product code, {0B7E4D2A-91C3-4F6E-8D5A-7E2F1C9B3A64}, in the Uninstall key. Installed but not detected is exactly what 0x87D1041C means: it is Intune's own code, not the installer's.

**The fix:** Change the detection rule to the 4.2.1 product code, {0B7E4D2A-91C3-4F6E-8D5A-7E2F1C9B3A64}. The rule now looks for what the installer really writes, so detection says Detected.

**Also worth doing:** Restart the Intune Management Extension service on the laptop. Optional: the IME checks in straight away instead of within the hour.

**Not these:**

- Uninstall Contoso Expenses from the laptop and let Intune install it again. It would install cleanly, exit with 0 and fail detection again: the rule is the problem, not the install.
- Map exit code 0 to Hard reboot in the return codes. Exit code 0 already means success. A hard reboot mapping would restart laptops for nothing.

The steps:

1. Logs, AppWorkload.log: the installer exits with 0, then detection says NotDetected and the status is 0x87D1041C.
2. Intune admin centre: the detection rule still uses the 4.1 product code, but the uninstall command already uses the new one.
3. Registry, the Uninstall key: Contoso Expenses 4.2.1 is installed as {0B7E4D2A-91C3-4F6E-8D5A-7E2F1C9B3A64}.
4. Fix: change the detection rule to the new product code. Restart the IME service if you want it checked straight away.

```powershell
# Which product code did the installer write?
Get-ItemProperty HKLM:\SOFTWARE\Microsoft\Windows\CurrentVersion\Uninstall\* |
  Where-Object DisplayName -like 'Contoso Expenses*' |
  Select-Object DisplayName, DisplayVersion, PSChildName

# Ask the IME to check in now
Restart-Service -Name IntuneManagementExtension
```

> Exit code 0 only means the installer did not complain: Intune decides success with the detection rule. An MSI upgrade usually changes the product code, so update the detection rule every time you update the package.

### Everyone has the app except me

_Win32 app, laptop CTS-5CG2287LMN._ Contoso Planner 2.8 is assigned as Required to the Project Management user group. The packager added it on Friday.

> "Everyone in my team got Contoso Planner this morning, but it is not on my laptop and nothing seems to be installing. I need it for a kick-off tomorrow."

The evidence:

```
AppWorkload.log  10:20:14  [Win32App][ApplicabilityActionHandler] Disk space: 9,214 MB free on C:, the app requires 20,480 MB. Requirement not met.
AppWorkload.log  10:20:14  [Win32App][ApplicabilityActionHandler] Applicability for app c4d29a18-6b7e-4f30-8a95-e1b3c7d05f62_1 resulted in: RequirementsNotMet.
File: P:\Packages\Contoso Planner 2.8\System requirements.txt
Intune admin centre: Disk space required (MB): 20480
```

**Why has Contoso Planner not installed on Jordan's laptop?** The disk space requirement says 20,480 MB, about 20 GB, and the laptop has 9 GB free, so the app is Not applicable.

The log checks each requirement in turn: architecture and operating system pass, disk space fails. The vendor asks for 2 GB (2,048 MB), but the packager typed 20480. Not applicable means a requirement said no, so nothing downloads. It is not a failure, and the log proves Jordan is assigned, because the app was evaluated at all.

**The fix:** Correct the disk space requirement to 2048 MB, what the vendor actually asks for. The requirement now matches the app, so every laptop with 2 GB free can install it.

**Also worth doing:** Restart the Intune Management Extension service. Optional: the requirements are checked again now instead of at the next check-in.

**Not these:**

- Add Jordan to the assignment group again. Jordan is already assigned: the app was evaluated, then filtered out by a requirement.
- Clear 11 GB of files from Jordan's laptop. It would get Jordan going, but every other laptop with less than 20 GB free is still blocked by a typo.

The steps:

1. Logs, AppWorkload.log: architecture and OS pass, then the disk space check fails: 9,214 MB free, 20,480 MB required.
2. Files: the vendor asks for 2 GB free.
3. Intune admin centre: Disk space required (MB) is 20480, a typo for 2048.
4. Fix: set the requirement to 2048 MB.

```powershell
# Free space on C: in MB
[math]::Round((Get-PSDrive -Name C).Free / 1MB)

# Check the requirements again now
Restart-Service -Name IntuneManagementExtension
```

> Not applicable is not a failure: a requirement rule said no. Read the applicability lines in AppWorkload.log, and set requirements to what the app really needs.

### Nothing installs any more

_Agent, laptop CTS-5CG1934QRT._ Compliance, Wi-Fi and the other policies still arrive on this laptop. Only Win32 apps and scripts are stuck.

> "None of the apps I ask for in Company Portal install. They sit on Install pending for ever. It started last week. My laptop is otherwise fine."

The evidence:

```
IntuneManagementExtension.log  17:02:44  [Agent] Service stop requested by the Service Control Manager.
IntuneManagementExtension.log  17:02:45  [Agent] Intune Management Extension stopped.
SpeedUp.log  17:02:45  Stopped and disabled IntuneManagementExtension.
Services: IntuneManagementExtension
```

**Why do Aisha's Company Portal installs never start?** The Intune Management Extension service is stopped and disabled, so nothing installs Win32 apps or runs scripts.

The IME is the agent that installs Win32 apps and runs scripts. Its log stops on 15 December at 17:02, and Services shows it Stopped and Disabled. A "speed-up" script, run at every sign-in from a scheduled task a temporary admin account created, disabled it. Compliance and policies still arrive over the MDM channel, which is why the laptop otherwise looks healthy.

**The fix:** Set the IME service back to Automatic and start it. The IME starts processing the waiting apps straight away. Delete the Speed-Up script and its scheduled task. Otherwise it disables the IME again at the next sign-in.

**Also worth doing:** Find out who created the tech.temp admin account, and remove it. Good practice: the script needed admin rights to change a service, and nobody should have a spare admin account.

**Not these:**

- Reset the laptop with Autopilot. Half a day of rebuilding for a two-minute fix.
- Uninstall and reinstall Company Portal. Company Portal only shows the apps; the IME does the installing.

The steps:

1. Logs, IntuneManagementExtension.log: the last lines are from 15 December, when the service was told to stop.
2. Services: Microsoft Intune Management Extension is Stopped and Disabled.
3. Files: SpeedUp-Startup.ps1 disables it at every sign-in, from a scheduled task.
4. Fix: set the service to Automatic and start it, and remove the script and its task.

```powershell
Get-Service -Name IntuneManagementExtension | Select-Object Status, StartType

Set-Service -Name IntuneManagementExtension -StartupType Automatic
Start-Service -Name IntuneManagementExtension

Unregister-ScheduledTask -TaskName 'Contoso Speed-Up' -Confirm:$false
Remove-Item C:\ProgramData\Contoso\Tools\SpeedUp-Startup.ps1
```

> If no Win32 app installs, check the IME first: is it running, and when did it last write to its log? A sync from Settings or the admin centre starts an MDM check-in, not an IME one, so the laptop can look healthy while every app waits.

## Engineer

### The VPN update failed, but installed

_Win32 app, laptop CTS-5CG2471ABC._ Contoso VPN 7.2 is Required for all company laptops. Someone tidied the app's settings in Intune on 18 December.

> "Intune shows Contoso VPN 7.2 as failed on 40 laptops after last night's rollout. People can open the new VPN client, but it will not connect. Nobody was asked to restart." (From the service desk lead)

The evidence:

```
AppWorkload.log  08:13:52  [Win32App][ExecutionManager] Admin did NOT set mapping for lpExitCode: 3010 of app: e5f13c7a-9d24-4b68-a0e1-6c8b2f4d9a37_1
Event Viewer: Application  08:13:51  MsiInstaller 1038: Windows Installer requires a system restart. Product: Contoso VPN 7.2. Type of system restart: 1. Reason for restart: 1.
Intune admin centre: Return codes: 0 Success, 1707 Success
```

**Why does Intune show the VPN as failed, and why was nobody asked to restart?** The installer returned 3010, success with a restart needed, and 3010 had been removed from the return codes, so Intune treated it as a failure and never prompted a restart.

3010 is the standard Windows Installer code for "installed, restart required", and the event log confirms the install succeeded. On 18 December the return codes were trimmed to 0 and 1707, so 3010 matched nothing and counted as a failure: 0x80070BC2 is 3010 written as an HRESULT. Because Intune saw a failure, it never ran the restart behaviour, and the new tunnel driver only loads after a restart.

**The fix:** Add the default return codes back: 3010 Soft reboot, 1641 Hard reboot and 1618 Retry. Future installs that return 3010 count as success and prompt a restart, following the device restart behaviour. Restart the 40 affected laptops: ask the users, or use the Restart device action in Intune. The new tunnel driver loads, and the VPN connects. Detection already finds 7.2, so Intune reports Installed at the next check.

**Also worth doing:** Check Device restart behavior is "Determine behavior based on return codes". It already is: that setting is what turns 3010 into a restart prompt.

**Not these:**

- Remove /norestart from the install command. Windows Installer could then restart laptops in the middle of a meeting, without warning.
- Add 3010 to the return codes as Success. Intune would say Installed but never prompt a restart, so the VPN would keep failing until people restart on their own.

The steps:

1. Logs, AppWorkload.log: the installer exits with 3010, and "Admin did NOT set mapping for lpExitCode: 3010".
2. Logs, Event Viewer: Windows Installer says the install completed and needs a restart.
3. Intune admin centre: the return codes were cut down to 0 and 1707 on 18 December.
4. Fix: restore the default return codes, and restart the 40 laptops so the new driver loads.

```powershell
# Restart one laptop remotely (Microsoft Graph, Intune)
Connect-MgGraph -Scopes 'DeviceManagementManagedDevices.PrivilegedOperations.All'
$d = Get-MgDeviceManagementManagedDevice -Filter "deviceName eq 'CTS-5CG2471ABC'"
Restart-MgDeviceManagementManagedDeviceNow -ManagedDeviceId $d.Id

# On the laptop: is a restart pending?
Test-Path 'HKLM:\SOFTWARE\Microsoft\Windows\CurrentVersion\Component Based Servicing\RebootPending'
```

> Keep the five default return codes on every Win32 app: 0 and 1707 Success, 3010 Soft reboot, 1641 Hard reboot, 1618 Retry. An exit code with no mapping counts as a failure, even when the install worked.

### Fails with 1603, only on new laptops

_Win32 app, laptop CTS-5CG4102XYZ._ The new laptops came from the supplier with a fresh Windows 11 image. The older ones were built from the company's old image.

> "Contoso Planner 3.0 installs fine on our older laptops but fails on every one from this month's delivery. Intune shows 0x80070643." (From the desktop team)

The evidence:

```
ContosoPlanner-3.0.log  11:15:03  MSI (s) (5C:A8) [11:15:03:026]: Product: Contoso Planner 3.0 -- This application requires the Microsoft Visual C++ 2015-2022 Redistributable (x64). Install it, then run setup again.
ContosoPlanner-3.0.log  11:15:03  Action ended 11:15:03: LaunchConditions. Return value 3.
```

**Why does Contoso Planner 3.0 fail on the new laptops?** The MSI's launch condition needs the Visual C++ 2015-2022 runtime, which the new laptops do not have, so setup stops with 1603.

1603 only says that an MSI failed. The verbose MSI log says why: search it for "Return value 3" and read the lines just above. The LaunchConditions action failed because the Visual C++ runtime is missing. The old image included it; the supplier's new image does not.

**The fix:** Add the Visual C++ 2015-2022 Redistributable (x64) app as a dependency of Contoso Planner 3.0, set to install automatically. Intune installs the runtime first wherever it is missing, then Planner.

**Also worth doing:** Keep the /l*v logging in the install command. A good habit: without the verbose log you would only have 1603.

**Not these:**

- Install the runtime by hand on each new laptop. It works once, but every future laptop fails until someone remembers.
- Change the install behaviour to User. The MSI installs for the whole machine. As the user it would fail for lack of rights, and the runtime would still be missing.

The steps:

1. Logs, AppWorkload.log: the installer exits with 1603 (0x80070643).
2. Logs, ContosoPlanner-3.0.log: LaunchConditions returns value 3, because the Visual C++ 2015-2022 runtime is missing.
3. Intune admin centre: the runtime already exists as a Win32 app, but Planner has no dependencies.
4. Fix: add the runtime as a dependency, set to install automatically.

```powershell
# Is the Visual C++ runtime installed?
Get-ItemProperty HKLM:\SOFTWARE\Microsoft\Windows\CurrentVersion\Uninstall\* |
  Where-Object DisplayName -like 'Microsoft Visual C++ 2015-2022*' |
  Select-Object DisplayName, DisplayVersion

# Find the reason in an MSI log
Select-String -Path C:\Windows\Temp\ContosoPlanner-3.0.log -Pattern 'Return value 3' -Context 3,0
```

> For any MSI failure, read the verbose log: search for "Return value 3" and read the lines above it. When an app needs a runtime, make the runtime its own Win32 app and add it as a dependency, set to install automatically.

### The upgrade fails on half the team

_Win32 app, laptop CTS-5CG2219DEF._ Contoso CRM 5.4 was deployed by Intune as a Win32 app last year. Its assignment was removed on 1 December. The vendor's notes say 6.0 is a minor upgrade.

> "We pushed Contoso CRM 6.0 to the sales team yesterday. About half of them have it; the rest get 0x80070666 and are still on the old version." (From the sales operations lead)

The evidence:

```
ContosoCRM-6.0.log  13:05:13  MSI (s) (A0:14) [13:05:13:002]: Product: Contoso CRM 6.0 -- Another version of this product is already installed. Installation of this version cannot continue. To configure or remove the existing version of this product, use Add/Remove Programs on the Control Panel.
Registry: HKEY_LOCAL_MACHINE\SOFTWARE\Microsoft\Windows\CurrentVersion\Uninstall\{9A3E5C71-2B8D-4F06-A1C4-7E9B2D5F8C30}
Intune admin centre: Supersedence: None
```

**Why does 6.0 fail on half the sales team?** Laptops that still have 5.4 block the 6.0 MSI with 1638, and nothing removes the old version first.

1638 is "another version of this product is already installed". The registry shows Contoso CRM 5.4.2 on this laptop, under the same product code the 6.0 MSI uses, so 6.0 cannot install over it; the laptops where it worked never had 5.4. Do not confuse it with 1618, "another installation is in progress", which Intune retries.

**The fix:** Set 6.0 to supersede the Contoso CRM 5.4 app, with Uninstall previous version set to Yes. Intune runs 5.4's uninstall command first, then installs 6.0, on every laptop that still has 5.4.

**Also worth doing:** Pilot the supersedence on two laptops before the whole team. Good practice: it proves 5.4's uninstall command really works first.

**Not these:**

- Add 1638 to the return codes as Retry. Retrying never helps: 5.4 is still there every time.
- Add 1638 to the return codes as Success. That hides the problem: people keep 5.4 while Intune says 6.0 is installed.

The steps:

1. Logs, AppWorkload.log: exit code 1638 (0x80070666).
2. Logs, ContosoCRM-6.0.log: another version of this product is already installed.
3. Registry, the Uninstall key: Contoso CRM 5.4.2 is still there.
4. Fix: make 6.0 supersede the 5.4 app, with Uninstall previous version set to Yes.

```powershell
# Which version is installed?
Get-ItemProperty HKLM:\SOFTWARE\Microsoft\Windows\CurrentVersion\Uninstall\* |
  Where-Object DisplayName -eq 'Contoso CRM' |
  Select-Object DisplayVersion, PSChildName, InstallDate
```

> When a new version cannot install over an old one, use supersedence with Uninstall previous version, rather than retry codes. And learn the difference: 1618 is "busy, try again", 1638 is "another version is in the way".

### It only installs for admins

_Win32 app, laptop CTS-5CG3058GHI._ Contoso Reader 11 is Required for the Legal user group. It was tested on 12 December by a member of IT.

> "Contoso Reader fails for the whole Legal team. It worked perfectly when IT tested it last week." (From Liam, team lead)

The evidence:

```
AppWorkload.log  09:12:40  [Win32App][ExecutionManager] Launching the installer in the user's session, as the signed-in user (install behavior: User): msiexec /i "ContosoReader-11.msi" ALLUSERS=1 /qn /l*v "%TEMP%\ContosoReader-11.log"
ContosoReader-11.log  09:12:43  MSI (s) (7C:30) [09:12:43:870]: Product: Contoso Reader 11 -- Error 1925. You do not have sufficient privileges to complete this installation for all users of the machine. Log on as administrator and then retry this installation.
Intune admin centre: Install behavior: User
```

**Why does Contoso Reader fail for everyone except IT?** It installs as the user, but the MSI installs for all users of the machine, which needs admin rights that standard users do not have.

Install behavior User runs the installer as the signed-in person. ALLUSERS=1 and C:\Program Files need admin rights, so Windows Installer stops with Error 1925 and returns 1603. It worked in testing because the tester was a local administrator. Apps that install for the whole machine install as System.

**The fix:** Change Install behavior to System. System has the rights to install for every user of the laptop.

**Also worth doing:** Test every new package as a standard user and as System before it goes live. It would have caught this before the rollout.

**Not these:**

- Add 1603 to the return codes as Retry. It fails the same way every time.
- Make the Legal team local administrators. Never: it hands every user the keys to the laptop, which is what LAPS and EPM exist to avoid.

The steps:

1. Logs, AppWorkload.log: the installer runs in the user's session, as Liam, and exits with 1603.
2. Logs, the MSI log in Liam's Temp folder: Error 1925, insufficient privileges to install for all users.
3. Intune admin centre: Install behavior is User, and the tester was a local admin.
4. Fix: change Install behavior to System.

```powershell
# Test an install as System on a test laptop (Sysinternals PsExec)
psexec.exe -s -i cmd.exe
msiexec /i "ContosoReader-11.msi" ALLUSERS=1 /qn /l*v C:\Windows\Temp\ContosoReader-11.log

# Am I an administrator?
([Security.Principal.WindowsPrincipal][Security.Principal.WindowsIdentity]::GetCurrent()).IsInRole('Administrators')
```

> Install behavior decides whose rights the installer has. Apps that install for the whole machine use System; User is only for apps that install into the user's own profile. Always test as a standard user and as System, never only as an admin.

### Fixed, but it will not try again

_Win32 app, laptop CTS-5CG3376KLM._ Contoso Expenses 4.2.1 is Required for the Operations user group. The detection rule is correct.

> "Contoso Expenses failed on my laptop yesterday afternoon because my disk was full. I have cleared 30 GB since then, but it still has not installed. Expenses are due today."

The evidence:

```
AppWorkload.log  09:30:01  [Win32App][GRSManager] App a1c7e2b4-5f3d-4e8a-9b61-2d7c0f9e4a13_2 is still in GRS. Last failure 12/20/2026 14:02:12. It will not be retried until 24 hours have passed.
Registry: HKEY_LOCAL_MACHINE\SOFTWARE\Microsoft\IntuneManagementExtension\Win32Apps\3a7e9b24-c1f5-4d06-9e82-7b40c5d1a6e9\GRS\bH3pW8qL1zN6vT4kR9mC2xF7sD0jG5yA8eU3iK6oP1c=
```

**Sam has freed up space. Why has Contoso Expenses not tried again?** After the failure, the IME holds the app in its global re-evaluation schedule (GRS) for 24 hours before trying again.

The log says it plainly: the app is still in GRS, with yesterday's failure time. After a failure the IME waits 24 hours, then retries at its next evaluation of the app, so it can take 24 to 32 hours. The cause is already fixed, so it is safe to clear the wait.

**The fix:** Restart the Intune Management Extension service. The IME checks in straight away and evaluates the app again. Delete the app's key and its GRS key under Win32Apps for Sam's user ID. They hold the failure and the 24-hour timer. With them gone, the IME treats the app as never tried.

**Not these:**

- Sync the laptop from the Intune admin centre. That starts an MDM check-in, not an IME one, and GRS would still hold the app.
- Delete the whole IntuneManagementExtension registry key. It resets every app and script on the laptop: a sledgehammer for one app.

The steps:

1. Logs, AppWorkload.log: the app is still in GRS, with yesterday's failure time.
2. Registry: Win32Apps, Sam's user ID, GRS holds a key with a value named after the app.
3. Fix: delete the app's key and that GRS key, then restart the IME service.

```powershell
$user = '3a7e9b24-c1f5-4d06-9e82-7b40c5d1a6e9'   # Sam's object ID, from the log
$app  = 'a1c7e2b4-5f3d-4e8a-9b61-2d7c0f9e4a13'
$base = "HKLM:\SOFTWARE\Microsoft\IntuneManagementExtension\Win32Apps\$user"

# The app's key (any revision), then the GRS key with a value named after the app
Get-ChildItem $base | Where-Object PSChildName -like "$app*" | Remove-Item -Recurse
Get-ChildItem "$base\GRS" | Where-Object { $_.Property -like "$app*" } | Remove-Item -Recurse

Restart-Service -Name IntuneManagementExtension
```

> After a failure the IME waits 24 hours before it retries (the global re-evaluation schedule), and in practice 24 to 32 hours. Fix the cause first. Then, if you cannot wait, delete the app's key and its GRS key and restart the IME service.

### The script that should keep the printer

_Platform script, laptop CTS-5CG2560NOP._ The team wiki says: "The Add Finance printer script keeps the printer on every Finance laptop."

> "I deleted the Finance printer by mistake when I was tidying up my printers. Someone said a script adds it back automatically, but it has been a week."

The evidence:

```
IntuneManagementExtension.log  08:47:03  [PowerShell] Policy 4f2a9c6e-8b3d-4a17-9e52-c1d7b0f3a685 (Add Finance printer) has already run on this device for this user, with result Success. It runs again only if the script or the policy changes.
Registry: HKEY_LOCAL_MACHINE\SOFTWARE\Microsoft\IntuneManagementExtension\Policies\d46a2e1b-8c7f-4b39-a2d5-6f1e9c0b7a84\4f2a9c6e-8b3d-4a17-9e52-c1d7b0f3a685
Intune admin centre: CTS-5CG2560NOP: Success, 3 Nov 2026
```

**Why has the script not put the printer back?** Platform scripts run once, and run again only if the script or its policy changes, so it ran in November and will not run again.

The IME log says it: the policy already ran for Grace on this laptop, with result Success, on 3 November. A platform script is a one-off, not a schedule, so the wiki is wrong. To keep a setting in place, use a remediation: a detection script that checks and a remediation script that fixes, on a schedule.

**The fix:** Rebuild it as a remediation: detection checks for the printer, remediation adds it, scheduled daily for Finance. Remediations run on a schedule and put the printer back whenever it goes missing, on every Finance laptop.

**Also worth doing:** For Grace today: delete the script's key under Policies and restart the IME, so the script runs once more. A fine stopgap for one laptop while the remediation rolls out.

**Not these:**

- Assign the same script to the Finance group again. Same script, same policy ID: the IME still sees it as done.
- Edit the script every week so it runs again everywhere. A change does make it run again, but that is a schedule built out of admin chores.

The steps:

1. Logs, IntuneManagementExtension.log: the policy has already run with result Success, so it will not run again.
2. Registry: Policies, Grace's user ID, the policy's key shows Result Success on 3 November.
3. Fix: build a remediation that checks for the printer and adds it, scheduled daily. For Grace today you can also force one more run.

```powershell
# Detection script (exit 1 means: issue found)
if (Get-Printer | Where-Object Name -like '*Finance-MFP') { Write-Output 'Finance-MFP present'; exit 0 }
Write-Output 'Finance-MFP missing'; exit 1

# Remediation script
Add-Printer -ConnectionName '\\PRINT01\Finance-MFP'
Write-Output 'Finance-MFP added'
```

> A platform script runs once per device or user, and again only if the script or the policy changes; if it fails, the IME retries it at the next three check-ins. For anything that must stay true, use a remediation on a schedule.

### The remediation that never remediates

_Remediation, laptop CTS-5CG2994QRS._ The remediation runs daily at 07:00 for all company laptops.

> "We built a remediation to turn off Fast Startup, because it breaks our update rings. Intune says Without issues on all 900 laptops, but Fast Startup is still on for most of them."

The evidence:

```
HealthScripts.log  07:00:13  [HS] Detection output: "Fast Startup is on", exit code 0. Result: no issue. The remediation script does not run.
File: P:\Scripts\Detect-FastStartup.ps1
```

**Why does Intune say Without issues when Fast Startup is still on?** The detection script always exits with 0, and exit 0 means "no issue", so the remediation never runs.

Intune decides on the exit code alone: 0 means no issue, 1 means issue found, which runs the remediation script. This detection script writes "Fast Startup is on" and then exits 0 anyway. The text only appears in the report columns. The registry confirms HiberbootEnabled is still 1.

**The fix:** Make the detection script exit 1 when Fast Startup is on, and 0 when it is off. Exit 1 is the signal that runs the remediation script.

**Also worth doing:** Keep a short output line in both branches. It shows in the detection output column and makes the reports easy to read.

**Not these:**

- Change the output text to "Non-compliant". Intune ignores the words when deciding: only the exit code counts.
- Run the remediation script once as a platform script. It would run once. Fast Startup can come back with updates or user changes, and nothing would notice.

The steps:

1. Logs, HealthScripts.log: the detection output says "Fast Startup is on", but the exit code is 0.
2. Files: Detect-FastStartup.ps1 ends with exit 0 whatever it finds.
3. Fix: exit 1 when Fast Startup is on, and exit 0 when it is off.

```powershell
$v = Get-ItemPropertyValue -Path 'HKLM:\SYSTEM\CurrentControlSet\Control\Session Manager\Power' -Name HiberbootEnabled
if ($v -eq 0) { Write-Output 'Fast Startup is off'; exit 0 }
Write-Output 'Fast Startup is on'; exit 1
```

> In a remediation, the detection script's exit code decides everything: exit 1 means issue found and runs the remediation, exit 0 means no issue. The output text is only for reports, so write it, but never rely on it.

## Senior

### Every download fails at one office

_Win32 app, laptop CTS-5CG4410HJK._ The Manchester office moved to a new web proxy last week. It asks every connection to sign in.

> "At the Manchester office every app from Company Portal sits on Downloading, then fails. The same apps install at home and in London. Browsing and Teams work fine here." (From the Manchester office manager)

The evidence:

```
AppWorkload.log  10:40:04  [Win32App][DOManager] Download job failed: 0x80D02002. The download saw no progress within the defined period.
proxy02 proxy log  10:30:03  CTS-5CG4410HJK  CONNECT swdb01-mscdn.manage.microsoft.com:443  407 Proxy Authentication Required  user: (none)
```

**Why do downloads fail only at the Manchester office?** The Manchester proxy demands a sign-in, and the content download runs as the system with no user to sign in, so not a byte arrives (0x80D02002).

The proxy log shows 407 Proxy Authentication Required for the Win32 content address and the Delivery Optimization service, with no user, while the same laptop's browser traffic signs in fine. Intune requires unauthenticated proxy access to its endpoints. The download never starts, so Delivery Optimization gives up with 0x80D02002: no progress within the defined period.

**The fix:** Ask the network team to let the Intune and Delivery Optimization endpoints through the Manchester proxy without authentication or TLS inspection, as Microsoft's network endpoints list them. Microsoft requires unauthenticated access for these: the downloads run without a user's credentials.

**Also worth doing:** Run the Delivery Optimization troubleshooter with -HealthCheck afterwards. A quick check that the endpoints are now reachable.

**Not these:**

- Turn Delivery Optimization off on the laptops. It loses peer caching, and the proxy would still block the download.
- Copy the installer to a file share and install it by hand. One app on one laptop; every other Win32 app at Manchester still fails.

The steps:

1. Logs, AppWorkload.log: the download makes no progress and fails with 0x80D02002.
2. Logs, the proxy log: 407 Proxy Authentication Required for the Intune content and Delivery Optimization addresses, with no user, while the browser signs in fine.
3. Fix: the network team exempts the Intune and Delivery Optimization endpoints from proxy authentication and TLS inspection.

```powershell
# Which proxy does the system use?
netsh winhttp show proxy

# Delivery Optimization: recent jobs and where the bytes came from
Get-DeliveryOptimizationStatus | Select-Object FileId, Status, BytesFromHttp, BytesFromPeers

# Microsoft's troubleshooter, from the PowerShell Gallery
Install-Script -Name DeliveryOptimizationTroubleshooter
DeliveryOptimizationTroubleshooter.ps1 -HealthCheck
```

> Win32 app content downloads with Delivery Optimization, without a user's credentials. Proxies must let the Intune and Delivery Optimization endpoints through without authentication or TLS inspection, and must allow byte-range requests. Microsoft lists the addresses in "Network endpoints for Microsoft Intune".

### Installing for an hour, then failed

_Win32 app, laptop CTS-5CG3820TUV._ A new member of the team packaged Contoso Scan Utility 5 from the vendor's download on Friday.

> "Contoso Scan Utility shows Installing for about an hour on every laptop, then Failed. Nothing ever appears on screen." (From the facilities manager)

The evidence:

```
AppWorkload.log  11:02:11  [Win32App][ExecutionManager] setup.exe (process 6720) did not finish within 60 minutes. Ending the process.
File: C:\Windows\IMECache\f7a3d9e1-5b2c-4806-9c4e-1d8b6a3f7e20_1\README.txt
Intune admin centre: Install command: setup.exe
```

**Why does the install sit for an hour and then fail?** The install command has no silent switch, so setup waits for someone to click Next in a session nobody can see, until Intune gives up after 60 minutes.

Apps deployed through Intune must install silently, with no prompts. Run as System, setup.exe opens its wizard where nobody can see it and waits for a click. After the 60 minutes in "Installation time required", the IME ends it and reports a time-out. The vendor's readme gives the silent switch: /S.

**The fix:** Change the install command to setup.exe /S /log="C:\Windows\Temp\ContosoScan5.log". No prompts, and a log to read if it ever fails.

**Also worth doing:** Test it as System on a test laptop first, with PsExec -s. Any prompt or failure shows up before the rollout does.

**Not these:**

- Change Install behavior to User, so people can click through. Standard users cannot install it, and nobody should babysit installers.
- Raise Installation time required to 240 minutes. It would wait four hours for a click that never comes.

The steps:

1. Logs, AppWorkload.log: setup.exe runs for 60 minutes and is ended: a time-out.
2. Intune admin centre: the install command is plain setup.exe.
3. Files: the vendor's README gives the silent switch, /S.
4. Fix: install with setup.exe /S and a log file.

```powershell
# On a test laptop: run the install as System, exactly as the IME would
psexec.exe -s -i cmd.exe
setup.exe /S /log="C:\Windows\Temp\ContosoScan5.log"
echo %ERRORLEVEL%
```

> Every Win32 app must install silently: in the System context there is nobody to click. Find the silent switch (often /S, /quiet or /qn), add a log, and test as System with PsExec -s before you assign it.

### Fixing healthy laptops every morning

_Remediation, laptop CTS-5CG3311LMQ._ The remediation was written and tested by running the scripts from an admin PowerShell window on a test laptop.

> "Our Contoso Agent remediation reports With issues and Failed on all 900 laptops, every day. The agent is fine on every laptop I have checked. And the repair restarts the agent at 07:00, which drops people's sessions."

The evidence:

```
HealthScripts.log  07:00:05  [HS] Remediation 'Contoso Agent health' (2d7f9a3c-6e1b-4d85-b0c4-a9e2f5d7c831_4): running the detection script in a 32-bit PowerShell host, as System.
Registry: HKEY_LOCAL_MACHINE\SOFTWARE\Contoso\Agent
Intune admin centre: Run script in 64-bit PowerShell: No
```

**Why does the remediation find an issue on every laptop, even healthy ones?** The scripts run in 32-bit PowerShell, so HKLM:\SOFTWARE\Contoso is redirected to WOW6432Node, where the agent's key does not exist.

The log says "32-bit PowerShell host". When a 32-bit process asks for HKLM\SOFTWARE, Windows quietly sends it to HKLM\SOFTWARE\WOW6432Node. The 64-bit agent writes to the real HKLM\SOFTWARE\Contoso\Agent, which the registry shows is fine. So detection never finds the key, the repair runs and restarts the agent every morning, and the result is always Failed. It worked in testing because an admin PowerShell window on a 64-bit laptop is 64-bit.

**The fix:** Set Run script in 64-bit PowerShell to Yes on the remediation. 64-bit PowerShell reads the real HKLM\SOFTWARE, so detection finds the key and stops "repairing" healthy laptops.

**Also worth doing:** Write [Environment]::Is64BitProcess to the output while you test. It shows at a glance which host the script really ran in.

**Not these:**

- Change the scripts to look in WOW6432Node. That is the wrong place: the agent writes to the 64-bit key.
- Run the scripts as the signed-in user. Users cannot restart services or repair the agent, and the redirection would still happen.

The steps:

1. Logs, HealthScripts.log: the detection script runs in a 32-bit PowerShell host and cannot find the key.
2. Registry: HKLM\SOFTWARE\Contoso\Agent exists and is configured; WOW6432Node\Contoso has no Agent key.
3. Intune admin centre: Run script in 64-bit PowerShell is No.
4. Fix: set it to Yes.

```powershell
# Which host am I in?
[Environment]::Is64BitProcess

# 32-bit and 64-bit views of the same key
Get-Item 'Registry::HKEY_LOCAL_MACHINE\SOFTWARE\Contoso\Agent'
Get-Item 'Registry::HKEY_LOCAL_MACHINE\SOFTWARE\WOW6432Node\Contoso\Agent'
```

> Platform scripts and remediations run in 32-bit PowerShell unless you set them to 64-bit. A 32-bit process reading HKLM\SOFTWARE is redirected to WOW6432Node. Set 64-bit for anything that touches the 64-bit registry or Program Files.

### The detection script works, but not in Intune

_Win32 app, laptop CTS-5CG4077EFG._ Contoso Sign 3 is an EXE installer with no MSI product code, so the engineer wrote a detection script.

> "We packaged Contoso Sign with a custom detection script. The script works when I run it, but Intune says Not detected after every install." (From a packaging engineer)

The evidence:

```
AppWorkload.log  15:20:45  [Win32App][DetectionActionHandler] Detection script exit code: 0. Standard output: (empty).
AppWorkload.log  15:20:45  [Win32App][DetectionActionHandler] Detection for app 0c5e7a2d-9f4b-4e31-a6d8-b3c1e5f9a704_1 resulted in: NotDetected.
File: P:\Packages\Contoso Sign 3\Detect-ContosoSign.ps1
```

**The script finds the file. Why does Intune say Not detected?** A detection script must exit 0 and write something to standard output; this one exits 0 silently, so it counts as not detected.

Intune's rule for custom detection scripts is exit code 0 and some text on standard output. Test-Path finds the file and the script exits 0, but it writes nothing, so detection says NotDetected and Intune reports 0x87D1041C. Running it by hand looks fine because you only look at the exit code.

**The fix:** Add Write-Output "Detected" before exit 0 in the detection script. Exit code 0 plus output means detected.

**Also worth doing:** Where a file rule is enough, use a built-in file rule for ContosoSign.exe instead. Built-in file and MSI rules are simpler to get right than a script.

**Not these:**

- Swap the exit codes. Exit 1 never counts as detected, so the app would never be detected at all.
- Turn on the script signature check. That is about trust, not detection, and the unsigned script would then not run at all.

The steps:

1. Logs, AppWorkload.log: the detection script exits 0 but its output is empty, so the result is NotDetected.
2. Files: Detect-ContosoSign.ps1 exits 0 without writing anything.
3. Fix: write a line (Write-Output "Detected") before exit 0.

```powershell
$exe = 'C:\Program Files\Contoso\Sign\ContosoSign.exe'
if (Test-Path $exe) { Write-Output 'Detected'; exit 0 }
exit 1
```

> A custom detection script means "detected" only when it exits with 0 and writes something to standard output. Exit 1, or exit 0 with no output, means not detected. Where you can, use a built-in MSI, file or registry rule instead.

## Architect

### New starters stuck at the apps step

_Autopilot, laptop CTS-5CG5003WXY._ Classic Windows Autopilot with an Enrollment Status Page. Three of the blocking apps were added as Windows MSI line-of-business apps years ago; four are Win32 apps.

> "New starters' laptops keep failing Autopilot at the Device setup apps step. It seems random: some work on a retry. Twenty-five people start on Monday." (From the deployment lead)

The evidence:

```
AppWorkload.log  09:14:03  [Win32App][ExecutionManager] Exit code 1618 is mapped to Retry: another installation is in progress. Retrying in 5 minutes (attempt 1 of 3).
Event Viewer: Application  09:13:40  MsiInstaller 1040: Beginning a Windows Installer transaction: C:\Windows\system32\config\systemprofile\AppData\Local\mdm\{3D7B2A61-5C8E-4F90-A1B2-C3D4E5F6A7B8}.msi. Client process: the MDM agent (line-of-business app Contoso Agent).
Intune admin centre: Contoso Agent: Windows MSI line-of-business app
Intune admin centre: Contoso VPN client: Windows MSI line-of-business app
```

**Why do new starters' laptops fail at the apps step, at random?** MSI line-of-business apps, installed by the MDM agent, and Win32 apps, installed by the IME, run at the same time; Windows Installer does one install at a time, so they collide with 1618 and the page runs out of time.

Two installers are competing. The MDM agent installs the three MSI line-of-business apps through Windows Installer while the IME installs the Win32 apps. When they overlap, the Win32 install gets 1618, "another installation is in progress", retries three times five minutes apart, and the Enrollment Status Page runs out of time. It looks random because the timing differs on every laptop. Microsoft advises against mixing the two app types during classic Autopilot; Windows Autopilot device preparation supports the mix.

**The fix:** Repackage the three MSI line-of-business apps as Win32 apps, so the IME installs every blocking app one after another. One installer, one queue: no more collisions, and every app gets the same detection, return codes and logs.

**Also worth doing:** Keep the blocking list to the apps a new starter needs on day one. Fewer blocking apps means a faster, safer first sign-in; the rest install afterwards.

**Not these:**

- Remove 1618 from the return codes. Retry is what saves some installs today. Without it they fail at the first collision.
- Raise the Enrollment Status Page time limit to 240 minutes. The collisions still happen; new starters would just wait longer to see the failure.

The steps:

1. Logs, AppWorkload.log: the Win32 install gets 1618 three times, then the Enrollment Status Page times out.
2. Logs, Event Viewer: at the same moment the MDM agent is running an MSI line-of-business install.
3. Intune admin centre: three of the seven blocking apps are MSI line-of-business apps.
4. Fix: repackage those three as Win32 apps.

```powershell
# Which apps are MSI line-of-business apps? (Microsoft Graph)
Connect-MgGraph -Scopes 'DeviceManagementApps.Read.All'
Get-MgDeviceAppManagementMobileApp -All |
  Where-Object { $_.AdditionalProperties.'@odata.type' -eq '#microsoft.graph.windowsMobileMSI' } |
  Select-Object DisplayName
```

> During classic Autopilot, do not mix MSI line-of-business apps with Win32 apps: they use two different installers that collide. Package everything as Win32 apps, keep the blocking list short, or move to Windows Autopilot device preparation.

Log wording changes between IME versions, so search for the key words (the app ID, "exit code", "Detection", "GRS") rather than whole sentences. The logs in the lab are simplified to teach the steps.

[Back to the documents](README.md).
