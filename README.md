# 8/24 Elite Modern Workplace Academy

An interactive academy and day-to-day handbook for **Modern Workplace and end-user computing (EUC) engineers** who run Microsoft 365: from someone with no IT experience, through the service desk, to engineer, senior and architect.

Practise the real jobs in 50 simulated admin centres with the real setting names, troubleshoot broken app installs on a simulated laptop in the IME lab, watch 126 video tutorials, work through client missions and real-world fault tickets, type PowerShell that is checked as you go, and keep the searchable handbook open while you work.

![The start page](docs/img/start.png)

## Open it

**Use it online: [flewis5.github.io/modern-workplace-academy](https://flewis5.github.io/modern-workplace-academy/)**

Or download or clone the repository and open `index.html` in any modern browser. It is one self-contained page: no server, no sign-in, no install. Progress is saved in your browser.

Nothing in the academy connects to Microsoft 365, a tenant or a device. Every admin centre, the role checker, the PowerShell terminal and the videos are simulations built from Microsoft's documentation.

## Who it is for

| Level | Who | What you will be able to do |
|---|---|---|
| No experience | Curious about IT, or moving from another field | Explain users, groups, licences, sign-in, MFA, devices and sharing, and follow six guided lessons |
| Beginner | Service desk and 2nd line | Joiners, leavers, shared mailboxes, MFA resets, lost devices, reading sign-in logs |
| Engineer | Modern Workplace or EUC engineer | Autopilot, compliance, Conditional Access, Win32 packaging, app protection, remediations, update rings, Cloud PCs, PowerShell |
| Senior | Senior engineer or team lead | Hardening with LAPS, BitLocker and attack surface reduction, admin roles with PIM, incidents, Windows upgrades, data protection |
| Architect | Modern Workplace architect | Zero Trust, the first-day experience, patching as a service, data protection and the desktop strategy |

## What is inside

| Tab | What it is |
|---|---|
| Tutorial | Five stages from no experience to architect, with the next step always at the top |
| Basics | Twelve plain-English steps, each with something to try |
| Videos | 126 video tutorials that play in the page: 11 explainers, a walkthrough of every admin centre screen and a fix-it video for every fault ticket and IME lab case, with chapters, captions, a transcript and an optional voice-over |
| Identity, Devices, Apps, Updates, Collaboration, Security & data, Cloud PC & VDI | 50 simulated admin centre screens with real setting names, unsafe starting values, live checks, and real-world events to test what you built |
| Admin roles | Least privilege with Microsoft Entra and Intune roles, administrative units, scope tags and PIM, starting from the mess a previous admin left |
| PowerShell lab | 33 tasks with Microsoft Graph, Exchange Online, on-device tools, Intune, the Intune Management Extension, SharePoint and Teams, checked like a reviewer would |
| IME lab | 15 Intune Management Extension cases on a simulated laptop: read the IME logs in a CMTrace-style viewer, the registry, services and files, decode error codes, then find the evidence, name the cause and fix it |
| Handbook | The searchable reference: admin centres, PowerShell modules, where the logs are, error codes, the Intune Management Extension, licensing, dates and retirements, troubleshooting playbooks, naming standards, tricks and a glossary |
| Day to day | 19 runbooks for the requests that fill the week, with the admin centre steps and the PowerShell, and the rhythm of daily to yearly checks |
| Missions | 154 client briefs at four levels, and 50 fault tickets with the evidence, the cause and the fix |
| Academy | 52 short modules with an analogy, the points that matter and a quiz, from tickets and SLAs to Copilot readiness |
| Interview prep | 61 questions from service desk to architect, with model answers and the words to mention |

### The admin centre simulations

| Area | Screens |
|---|---|
| Identity | New starter (with a Temporary Access Pass), leaver, Conditional Access, authentication methods, guest access, self-service password reset, dynamic group, group-based licensing |
| Devices | Windows Autopilot profile, Enrollment Status Page, compliance policy, device hardening (BitLocker, attack surface reduction, Windows LAPS), lost device, Autopilot device preparation, enrollment restrictions, iPhones through Apple Business Manager, OneDrive folder backup, Windows Hello for Business, Defender Antivirus, assignment filter |
| Apps | Win32 app, Microsoft 365 Apps, app protection for personal phones, Intune remediation, Microsoft Store app, app upgrade with supersedence, Microsoft Edge |
| Updates | Update ring, feature update to Windows 11, version 26H2, expedited updates and hotpatch, driver updates, Microsoft 365 Apps update channel |
| Collaboration | Shared mailbox, distribution list, room mailbox, external email warning, outbound spam and forwarding, SharePoint and OneDrive external sharing, Teams meeting policy, Teams external access |
| Security and data | Data loss prevention, sensitivity label, retention policy, audit search, Endpoint Privilege Management |
| Cloud PC and VDI | Windows 365 provisioning policy, Azure Virtual Desktop host pool, FSLogix profile containers, Azure Virtual Desktop autoscale, Remote Help |

Each screen starts on the kind of values a busy team leaves behind. Fix them against the brief, save, then play out real events: a new starter's first sign-in, a laptop left on a train, a booby-trapped document, Patch Tuesday, a forwarded meeting invite, sixty agents signing in at 8am.

![An admin centre screen](docs/img/screen.png)

## The IME lab: troubleshooting with the Intune Management Extension

The Intune Management Extension (IME) is the agent that installs Win32 apps and runs platform scripts and remediations. When one fails, the answer is on the laptop, and the IME lab puts you in front of one:

- **The real toolkit.** The IME logs in a CMTrace-style viewer, with search and an errors-only filter. The registry, with the Win32Apps, GRS and Policies keys and the Uninstall entries. Services, files and folders, the app's settings in the Intune admin centre, and an error lookup that turns 1603, 0x80070643 and the registry's -2147023293 into the same answer.
- **15 cases from beginner to architect**: installed but not detected (0x87D1041C), Not applicable, a disabled IME, missing return codes (3010), 1603 with a missing prerequisite, 1638 and supersedence, user versus System install, the 24-hour GRS wait, platform scripts that run once, remediation exit codes, a proxy that blocks downloads (0x80D02002), an install with no silent switch, 32-bit registry redirection, detection scripts with no output, and Autopilot collisions between MSI and Win32 apps.
- **Three steps for every case**: pin the line, key or setting that proves the fault, name the cause, then choose the fixes. Pick something harmful and the lab says why; miss a step and the laptop shows what still goes wrong. Fix it and the new log lines prove it.
- Hints, the full solution, the PowerShell for each fix, a fix-it video and the academy module that goes with it. Five missions, six PowerShell tasks, three runbooks, a handbook section and interview questions cover the same ground.

![The IME lab](docs/img/ime.png)

## Video tutorials

The Videos tab plays 126 tutorials right inside the academy, so they work offline and on GitHub Pages with nothing to stream:

- **11 explainers** draw the big ideas step by step, including how the IME installs a Win32 app: a day in the life, how a sign-in works, joiners and leavers, Autopilot from box to desk, how an update reaches a laptop, app protection on personal phones, PIM, labels and DLP, Zero Trust, and Cloud PC or virtual desktop.
- **50 walkthroughs**, one for every admin centre screen. Watch the cursor open the real pages, change each unsafe setting to the right one, and hear why, while the checks turn green. Then press Try it yourself.
- **65 fix-it videos**, one for every fault ticket and IME lab case: the ticket, the evidence, a pause to choose the cause, the answer, and the fix in the admin centre and in PowerShell.

Every video has chapters, captions you can switch off, a full transcript, speeds from 0.75x to 1.5x, and an optional voice-over read by your device's own text to speech (UK or US English to match the academy). The [video list and transcripts](docs/videos.md) are in the docs too.

![A walkthrough video](docs/img/videos.png)

## Use it as your handbook

Working already? Search the Handbook tab for an error code, a log path, a cmdlet or a licence question: the search also finds the fault tickets and runbooks that mention it. The handbook and the runbooks both download as Markdown.

![Handbook search](docs/img/handbook.png)

## Documents and scripts

- [docs](docs/README.md): everything in the academy as Markdown, from the tutorial and the admin centre guide to the fault tickets with answers and the interview questions.
- [scripts](scripts/README.md): real PowerShell for the jobs the academy teaches: a new starter with a Temporary Access Pass, a safe leaver, a shared mailbox, and read-only MFA and compliance reports. Run them in a test tenant first, with `-WhatIf`.

## Build from source

The page is built from the files in `src/`:

```
python3 build.py
```

`build.py` joins the scripts and styles into `index.html` and refuses to build if anything would break the page.

## Accuracy

Product facts were checked against Microsoft's documentation on 21 December 2026, including the June 2026 retirement of "Require approved client app", Windows 11, version 26H2, the July 2026 changes to Microsoft 365 E3 and E5, hotpatch on by default since May 2026, the 25-app limit in Autopilot device preparation, Get-MessageTraceV2, and the end of December 2026 change to SMTP AUTH basic authentication. The sources are listed in the Academy tab and in [docs/sources.md](docs/sources.md). Microsoft 365 changes every month: check the current page before you rely on a detail for a client.

## Licence

Copyright 2026 Pitch & Create Limited, trading as 8/24 Elite IT Services. All rights reserved. See [LICENSE](LICENSE).

Microsoft, Microsoft 365, Entra, Intune, Windows, Exchange, SharePoint, OneDrive, Teams, Defender, Purview and Azure are trademarks of Microsoft. This project is independent and not affiliated with or endorsed by Microsoft.
