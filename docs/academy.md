# 8/24 Elite Modern Workplace Academy: academy notes

Names follow the UK version of the academy (contoso.co.uk, London and Manchester). Switch the academy to the US for contoso.com.

17 short modules, in the order of the tutorial's stages. [Back to the documents](README.md).

## Beginner

### What a Modern Workplace engineer does

A Modern Workplace engineer runs the tools people use every day: sign-in, laptops, phones, apps, email, files and meetings, almost all of it on Microsoft 365. End-user computing (EUC) is the same world, with more focus on the desktop itself: laptops, Cloud PCs and virtual desktops.

> **Think of it like this.** If the company were a building, you would run the front door, the keys, the desks and the post room, and make sure all of it works on Monday morning.

- The core stack: Microsoft Entra ID (identity), Intune (devices and apps), Microsoft 365 Apps, Exchange Online, SharePoint and OneDrive, Teams, Defender and Purview (security and data), and Windows 365 or Azure Virtual Desktop.
- A typical week mixes tickets (a laptop that will not enrol, a shared mailbox request), changes (a new policy, a new app) and projects (a Windows upgrade, a move to passkeys).
- The career path: service desk and 2nd line, then Modern Workplace or EUC engineer, then senior engineer or lead, then architect, who designs the whole estate.
- Everything is in a browser: the admin centres at entra.microsoft.com, intune.microsoft.com and admin.microsoft.com, plus PowerShell for anything repeated.
- Microsoft changes something every month. Reading the Message center and the roadmap is part of the job, not a distraction from it.
- Most of the skill is judgement: the setting that fixes one ticket can break a thousand laptops. Pilot, then roll out.

Check yourself:

1. Which product manages laptops, phones and apps in Microsoft 365?
   <details><summary>Answer</summary>Microsoft Intune. Intune is the device and app management service. Entra ID handles identity, Purview handles data protection.</details>
2. What does EUC stand for?
   <details><summary>Answer</summary>End-user computing. End-user computing: everything people use to work, from the laptop to the virtual desktop.</details>

### Identity in plain English: users, groups and licences

Every person in Microsoft 365 is a user in Microsoft Entra ID. Groups collect users so you can give access, apps and licences once instead of a thousand times.

> **Think of it like this.** A user is a staff pass. A group is a team list on the wall. A licence is the set of rooms the pass opens.

- The user principal name (UPN), such as priya.shah@contoso.co.uk, is the sign-in name. It usually matches the email address.
- Security groups give access to apps, files and policies. Microsoft 365 groups also come with a mailbox, a SharePoint site and, if you add it, a team in Teams.
- Dynamic groups add people automatically from attributes, such as department equals Finance. Spell the attribute wrong and the person misses out.
- Group-based licensing assigns licences through group membership: join the group, get the licence. It is how licensing scales.
- Usage location says where a person works and decides which services are available there. Directly assigned licences need it; group licensing falls back to the tenant's country.
- Guests are people from outside, invited to work with you. They sign in with their own organisation's account.

Check yourself:

1. Which group type comes with a mailbox and a SharePoint site?
   <details><summary>Answer</summary>Microsoft 365 group. Microsoft 365 groups bring shared resources: a mailbox, a site, a planner, and a team if you add one.</details>
2. A new starter in Finance is missing from the Finance dynamic group. What do you check first?
   <details><summary>Answer</summary>Her department attribute. Dynamic membership comes from attributes. A wrongly spelt department means the rule does not match.</details>

### How a sign-in works: MFA and Conditional Access

When someone signs in, Entra ID checks who they are, then Conditional Access decides whether to let them in, and on what terms. Understanding this flow solves most "I cannot get in" tickets.

> **Think of it like this.** MFA is showing your pass and your face. Conditional Access is the guard who also checks where you are coming from and what you are carrying.

- First factor: a password or, better, a passkey. Second factor: Microsoft Authenticator with number matching, a passkey, or Windows Hello for Business.
- Text messages and voice calls are the weakest methods: SIM swaps move them to attackers. Passkeys cannot be phished at all.
- Conditional Access policies are if-then rules: if this user, this app, this device, this location, then require MFA, or a compliant device, or block.
- New policies run in report-only first. The sign-in logs show what would have happened, so nobody is locked out by surprise.
- Two break-glass accounts, cloud-only with Global Administrator and excluded from every policy, are your way back in if a policy goes wrong.
- The sign-in log is your best friend: each entry shows the error code, the app, the device and every policy that applied.

Check yourself:

1. Which MFA method is resistant to phishing?
   <details><summary>Answer</summary>A passkey (FIDO2). Passkeys only work on the real sign-in page, so a fake page cannot use them.</details>
2. Why run a new Conditional Access policy in report-only first?
   <details><summary>Answer</summary>To see who would be affected without blocking anyone. Report-only logs the result in the sign-in logs without enforcing it.</details>

### Managing devices with Intune

Intune manages Windows, Mac, iOS and Android devices from the cloud. A managed device gets settings, apps and security policies, and reports whether it is healthy.

> **Think of it like this.** Intune is the facilities team for every laptop: it delivers the furniture (apps), sets the locks (policies) and inspects the room (compliance).

- Enrolment puts a device under management. Company laptops enrol through Windows Autopilot; personal phones usually do not enrol at all and use app protection instead.
- Microsoft Entra joined devices belong to the cloud directory. Hybrid joined devices belong to on-premises Active Directory too. New estates should be Entra joined.
- Configuration profiles set things (Wi-Fi, BitLocker, settings). Compliance policies check things (is BitLocker on? Is Windows up to date?).
- Compliance feeds Conditional Access: "require a compliant device" only lets healthy, managed devices reach company data.
- Devices check in roughly every eight hours, or straight away with a sync from Company Portal or the admin centre.
- Groups decide who gets what. User groups follow the person; device groups follow the hardware.

Check yourself:

1. What is the difference between a configuration profile and a compliance policy?
   <details><summary>Answer</summary>Configuration sets things; compliance checks things. Profiles apply settings. Compliance policies evaluate the device against rules and report a state.</details>
2. A personal iPhone needs Outlook with company mail. What is the usual approach?
   <details><summary>Answer</summary>App protection without enrolment. App protection protects the data inside the apps without managing the person's phone.</details>

### Mail, files and meetings

Exchange Online runs email and calendars, SharePoint and OneDrive store files, and Teams pulls them together for chat and meetings. Most everyday tickets come from these three.

> **Think of it like this.** Exchange is the post room, SharePoint is the filing cabinet for each team, OneDrive is your own drawer, and Teams is the meeting room with everything on the table.

- User mailboxes need a licence. Shared mailboxes need none up to 50 GB, and people get Full Access to read them and Send As to reply as them.
- SharePoint sites belong to teams and projects. OneDrive is personal storage, and is where most sharing mistakes start.
- Every team in Teams is a Microsoft 365 group with a SharePoint site behind it: files in a channel live in that site.
- Sharing levels go from Anyone (no sign-in), to guests, to only people in the organisation. Sites can be stricter than the tenant, never looser.
- Meeting policies set the defaults (lobby, recording, who can present); organisers change many of them per meeting in Meeting options.
- Message trace finds where an email went. The sign-in logs and audit log show who did what.

Check yourself:

1. Which permission lets someone reply as a shared mailbox?
   <details><summary>Answer</summary>Send As. Full Access opens it; Send As sends as it.</details>
2. Where are the files in a Teams channel stored?
   <details><summary>Answer</summary>In the team's SharePoint site. Each team has a SharePoint site; channel files live in its document library.</details>

## Engineer

### Windows Autopilot and the first day

Autopilot turns a new laptop, straight from the box, into a company device with one sign-in. Done well, IT never touches the hardware.

> **Think of it like this.** Autopilot is a flat-pack wardrobe that assembles itself once the right person says hello to it.

- Classic Autopilot registers the hardware hash (usually by the supplier) and assigns a deployment profile through a device group, often built on a group tag.
- Windows Autopilot device preparation is the newer model: no hardware hash, Entra join only, and the apps and scripts chosen in the policy. It does not support hybrid join or Autopilot reset.
- The deployment profile sets the mode (user-driven or self-deploying), the join type, the user account type and the screens people skip.
- The Enrollment Status Page holds people on setup until the chosen apps and policies are in. Wait for day-one apps only.
- Common failures: the profile never reached the device (assignment), a licence missing (80180018), a reused pre-provisioned device (0x80180014), or an app that will not install silently.
- Logs: Shift+F10 during setup, MdmDiagnosticsTool, and the Intune Management Extension log for apps.

Check yourself:

1. Autopilot profiles are assigned to which kind of group?
   <details><summary>Answer</summary>Device groups. Profiles target devices. A user group silently does nothing.</details>
2. What should the Enrollment Status Page wait for?
   <details><summary>Answer</summary>The apps people need on day one. Waiting for everything makes one failure block everyone.</details>

### Packaging and deploying apps

Most app work is Win32 packaging: wrapping an installer so Intune can install it silently, detect it reliably and update it cleanly.

> **Think of it like this.** Packaging is writing instructions so clear that a robot, alone in the dark, can install the app perfectly on a thousand desks.

- The Win32 Content Prep Tool (IntuneWinAppUtil.exe) wraps the installer into an encrypted .intunewin file.
- Install silently (/qn for MSIs, the vendor's silent switch for EXEs), as System for per-machine apps, with /norestart so Intune handles restarts.
- Detection rules tell Intune whether the app is present. Prefer the MSI product code or a file version, not just "file exists".
- Return codes map installer results: 0 success, 3010 soft reboot, 1641 hard reboot, 1618 another install running (retry).
- Supersedence replaces an old version; dependencies install prerequisites first. Required assignments install automatically; Available assignments appear in Company Portal for user groups.
- Microsoft 365 Apps has its own app type: pick 64-bit, the update channel (Monthly Enterprise suits most companies) and remove MSI Office.

Check yourself:

1. An MSI installs fine by hand but times out from Intune. What is the likely cause?
   <details><summary>Answer</summary>Not silent. Intune installs unseen; anything waiting for a click waits until the time limit.</details>
2. Error 0x87D1041C means what?
   <details><summary>Answer</summary>Installed, but detection did not find it. The installer succeeded but the detection rule says the app is not there: fix the rule.</details>

### Patching Windows the modern way

Windows gets security updates every month and a new version every year. Your job is to get them installed quickly, without breaking anything, and prove it.

> **Think of it like this.** Update rings are a tasting menu: the pilot tries each dish first, and the kitchen only serves everyone once nobody is ill.

- Monthly quality updates arrive on Patch Tuesday, the second Tuesday of the month. Update rings defer them by a few days per ring: pilot, early, broad.
- Deadlines force installation and restart after a set number of days; a grace period protects people returning from leave.
- Feature update policies pick the Windows version, and can roll it out gradually. Set the ring's feature deferral to 0 so they do not fight.
- Windows 11 Enterprise versions get 36 months of support. 26H2 arrived in September 2026 as an enablement package for 24H2 and 25H2. Windows 10 support ended in October 2025.
- Safeguard holds stop an upgrade on devices Microsoft knows will have a problem. Leave them on.
- Windows Autopatch can run all of this for you; hotpatch applies many security updates with no restart on eligible Windows 11 Enterprise devices.

Check yourself:

1. Why have several update rings?
   <details><summary>Answer</summary>So a bad update reaches a small group first. Rings stagger the rollout so problems surface in the pilot.</details>
2. What does a safeguard hold do?
   <details><summary>Answer</summary>Stops an upgrade on devices with a known problem. It protects devices with a known compatibility issue until it is fixed.</details>

### Protecting data on phones

Phones hold company mail and files, but many are personal. Mobile device management (MDM) manages the whole phone; mobile application management (MAM) protects only the work apps.

> **Think of it like this.** MDM is renting a company flat. MAM is a locked briefcase you carry in your own flat.

- App protection policies control what happens to company data inside Outlook, Teams, OneDrive, Edge and other apps built with the Intune SDK.
- Key settings: send data only to managed apps, save only to OneDrive or SharePoint, restrict copy and paste, require a PIN, block jailbroken devices.
- Conditional Access then requires the protection: "Require app protection policy". The old "Require approved client app" grant was retired in June 2026.
- A selective wipe removes the company data from the apps and leaves the person's photos and apps alone.
- Company phones can enrol for full management, often as corporate-owned devices through Apple Business Manager or Android Enterprise.
- Tickets are often the policy working: "I cannot paste into WhatsApp" is by design.

Check yourself:

1. Which approach suits personal phones?
   <details><summary>Answer</summary>App protection (MAM). MAM protects the data without managing the person's device.</details>
2. What replaced "Require approved client app"?
   <details><summary>Answer</summary>Require app protection policy. Require app protection policy checks the app has an Intune policy, not just that it is a Microsoft app.</details>

### PowerShell for Microsoft 365

PowerShell does the same jobs as the admin centres, the same way every time, for one person or a thousand. It is also where some settings live that the admin centres do not show.

> **Think of it like this.** The admin centre is driving the car yourself. PowerShell is writing down the route so anyone can drive it, perfectly, every time.

- Microsoft Graph PowerShell (Connect-MgGraph) replaced the retired MSOnline and AzureAD modules for users, groups, devices and more.
- Exchange Online PowerShell (Connect-ExchangeOnline) handles mailboxes, permissions and message trace. Get-MessageTraceV2 replaced Get-MessageTrace.
- SharePoint (Connect-SPOService) and Teams (Connect-MicrosoftTeams) have modules of their own.
- Ask only for the Graph scopes you need. For automation, use an app registration with a certificate or a managed identity, never a person's account.
- Read before you write: run the Get version, check what it returns, then make the change. Test on one, then many.
- Switch parameters need a colon to set false: -AccountEnabled:$false.

Check yourself:

1. Which module replaced MSOnline and AzureAD?
   <details><summary>Answer</summary>Microsoft Graph PowerShell. Microsoft Graph PowerShell is the supported module for directory work.</details>
2. How should a scheduled script sign in?
   <details><summary>Answer</summary>With an app registration and a certificate, or a managed identity. Automation needs its own identity with only the permissions it needs.</details>

## Senior

### Hardening Windows

Hardening removes the easy wins for attackers: unencrypted disks, shared admin passwords, macros that launch anything, and users with admin rights.

> **Think of it like this.** Hardening is fitting better locks, removing the spare keys under the mat, and putting alarms on the windows, without bricking up the doors.

- BitLocker with recovery keys stored in Entra ID, encrypted silently, with recovery password rotation after use.
- Windows LAPS gives every device its own rotating local admin password, backed up to Entra ID. It needs the tenant switch and a policy.
- Attack surface reduction rules block the behaviours attackers use: Office creating child processes, credential theft from lsass, executable email content. Audit first (event 1122), then block (event 1121).
- No standing local admins: replace the Administrators group, and use Endpoint Privilege Management (in Microsoft 365 E5 from July 2026) to elevate single apps.
- Security baselines are Microsoft's recommended settings in one policy: a starting point you tune, not a finished build.
- Tamper protection stops anyone, including admins and malware, from turning Defender off.

Check yourself:

1. What does Windows LAPS solve?
   <details><summary>Answer</summary>The same local admin password on every device. Every device gets its own password, rotated and stored securely.</details>
2. How should you roll out attack surface reduction rules?
   <details><summary>Answer</summary>Audit, review the events, exclude what is proven, then block. Audit mode shows what would break before anything does.</details>

### Admin roles and privileged access

Admin access is what attackers want most. Least privilege means the smallest role, the tightest scope, and only for as long as it is needed.

> **Think of it like this.** Give people the key to the room they work in, not the master key, and make the master key something you sign out from reception for an hour.

- Entra built-in roles range from Global Administrator to narrow ones like Helpdesk Administrator (passwords) and Authentication Administrator (MFA methods).
- Intune has its own role-based access control: built-in roles such as Help Desk Operator and Application Manager, custom roles, and scope tags to limit them.
- Administrative units limit Entra roles to a set of users or devices, such as one office or country.
- Privileged Identity Management (PIM, with Entra ID P2) makes roles eligible: people activate them for a few hours, with MFA, a reason and approval if needed.
- Keep Global Administrators under five, two of them break-glass accounts: cloud-only, permanent, excluded from Conditional Access, with FIDO2 keys in a safe and alerts on every sign-in.
- Partners should use granular delegated admin privileges (GDAP), time-bound and with only the roles they need.

Check yourself:

1. Which role resets MFA methods for non-admin users?
   <details><summary>Answer</summary>Authentication Administrator. Helpdesk Administrator resets passwords; Authentication Administrator also manages authentication methods.</details>
2. What does an eligible PIM assignment mean?
   <details><summary>Answer</summary>The person can activate it when needed, for a limited time. Eligible roles are activated just in time, with controls like MFA and justification.</details>

### Troubleshooting like a senior engineer

Seniors fix faster not because they know every answer, but because they gather evidence before guessing, and change one thing at a time.

> **Think of it like this.** A good doctor asks where it hurts, runs the tests, then treats. A bad one prescribes before you sit down.

- Scope it: one person or many? One device or a model? Since when? What changed?
- Gather evidence: sign-in logs (error codes), Intune device details and compliance, the Intune Management Extension log, Event Viewer, dsregcmd /status, message trace.
- Form one hypothesis, test it with the smallest change, and record what you did.
- Check Microsoft 365 Service health and the Message center before you spend an hour on a problem Microsoft already knows about.
- When it is fixed, ask why it happened, and whether a remediation, a policy or documentation would stop it happening again.
- Write the ticket so the next person understands it: symptom, cause, fix, prevention.

Check yourself:

1. Twenty users report Outlook errors at 9am. What do you check first?
   <details><summary>Answer</summary>Service health in the Microsoft 365 admin centre. A sudden, widespread issue is often a service incident Microsoft is already reporting.</details>
2. Where do Win32 app install logs live on a Windows device?
   <details><summary>Answer</summary>C:\ProgramData\Microsoft\IntuneManagementExtension\Logs. IntuneManagementExtension.log records downloads, installs and detection.</details>

### Data protection with Microsoft Purview

Identity and devices protect the doors. Purview protects the data itself: knowing where sensitive data is, labelling it, stopping it leaving, and keeping it as long as the law says.

> **Think of it like this.** Labels are the CONFIDENTIAL stamp, DLP is the guard at the exit checking bags, and retention is the archive that keeps records for seven years.

- Sensitivity labels classify and can encrypt files and emails, so protection travels with the content wherever it goes.
- Data loss prevention finds sensitive information types (card numbers, national insurance or social security numbers) and acts when they are shared: tips, overrides, blocks.
- Run DLP in simulation mode first, then tune with the matches, then enforce.
- Retention policies keep, or delete, content for set periods across Exchange, SharePoint, OneDrive and Teams. They are what keeps a leaver's mail for the regulator.
- Encryption for "all users in your organisation" keeps outsiders out; "any authenticated users" does not.
- Turn on co-authoring for labelled files, or encrypted documents lose AutoSave and real-time editing.

Check yourself:

1. What does a DLP policy in simulation mode do?
   <details><summary>Answer</summary>Records what would match, without enforcing. Simulation shows the impact so you can tune before enforcing.</details>
2. Which keeps a leaver's mail for seven years?
   <details><summary>Answer</summary>A retention policy or hold. Retention keeps content even if someone deletes it.</details>

## Architect

### Designing Zero Trust for Microsoft 365

Zero Trust means never trusting a request because of where it comes from: verify explicitly, use least privilege, and assume breach. In Microsoft 365 it is built from identity, device, app and data controls that check every sign-in.

> **Think of it like this.** Instead of one big wall round the castle, every room checks who you are, what you carry and whether you should be there, every time.

- Start with identity: MFA for everyone, phishing-resistant for admins, legacy authentication blocked, risk-based policies where licensed.
- Add device trust: compliance with Defender's risk score, required for access to company data from managed devices; app protection for personal phones.
- Design Conditional Access by persona (staff, admins, guests, service accounts, frontline) with a clear naming scheme and documented exclusions.
- Least privilege for admins: PIM, small roles, administrative units, break-glass accounts that are tested.
- Protect the data itself: labels, DLP, sharing controls and retention, so a breach of one layer does not mean data loss.
- Roll out in phases with report-only, pilots and communications. Measure: MFA registration, compliance rates, risky sign-ins, oversharing.

Check yourself:

1. Which is a Zero Trust principle?
   <details><summary>Answer</summary>Verify explicitly. Verify explicitly, use least privilege, assume breach.</details>
2. Why design Conditional Access by persona?
   <details><summary>Answer</summary>Different groups need different controls, clearly documented. Admins, guests, staff and service accounts have different risks and needs.</details>

### Cloud PCs, VDI and the future desktop

Not every desktop needs to be a laptop. Windows 365 gives each person a Cloud PC; Azure Virtual Desktop lets many people share hosts; physical devices still suit most staff. The architect picks per persona.

> **Think of it like this.** A laptop is owning a car, a Cloud PC is leasing one, and a pooled virtual desktop is a taxi rank: the right choice depends on the journey.

- Windows 365: a fixed monthly price per user, managed in Intune like a laptop, provisioned in under an hour. Good for contractors, mergers and secure access from personal devices.
- Azure Virtual Desktop: pay for the Azure compute you run, multi-session Windows 11, scaling plans, FSLogix profiles. Good for shift workers and shared apps at scale.
- Physical laptops with Autopilot remain best for most office staff: offline work, video, battery.
- Network matters more than size: round-trip time to the region decides how a cloud desktop feels.
- Images: gallery images stay current; custom images need a pipeline to stay patched.
- Windows App is the single client for Windows 365, Azure Virtual Desktop and Dev Box on every platform.

Check yourself:

1. Sixty call-centre agents share three apps in shifts. Which fits best?
   <details><summary>Answer</summary>A pooled Azure Virtual Desktop host pool. Pooled multi-session hosts suit shift workers on the same apps, with scaling plans to cut cost.</details>
2. What usually makes a Cloud PC feel slow?
   <details><summary>Answer</summary>High network latency to a distant region. Round-trip time is the main driver of a remote desktop's feel.</details>

### Running the service: change, licences and the roadmap

An architect does not just design; they make the estate run well for years. That means change control, licensing, monitoring Microsoft's changes, and keeping documentation that others can use.

> **Think of it like this.** Designing the building is half the job. The other half is the maintenance plan, the budget, and knowing the council is changing the road next spring.

- Change control: test in a pilot, record the change, have a rollback plan, and communicate before people notice.
- Licensing: know what each plan includes. From July 2026, Microsoft 365 E3 includes Intune Plan 2, Remote Help and Advanced Analytics; E5 adds Endpoint Privilege Management, Enterprise App Management and Cloud PKI.
- Watch the Message center, the Microsoft 365 roadmap and Windows release health. Retirements (like basic authentication for SMTP AUTH, or Publisher) need plans months ahead.
- Monitor: Service health, Intune reports, sign-in and audit logs, Secure Score, licence usage.
- Document the design and the decisions (and why), and keep runbooks current, so the service survives people leaving.
- Automate what repeats: lifecycle workflows for joiners and leavers, remediations for drift, scripts with their own identities.

Check yourself:

1. Where does Microsoft announce upcoming changes to your tenant?
   <details><summary>Answer</summary>The Message center in the Microsoft 365 admin centre. The Message center lists upcoming changes, retirements and required actions.</details>
2. What should every change have before it goes live?
   <details><summary>Answer</summary>A pilot, a record and a rollback plan. Tested, recorded and reversible changes keep the estate stable.</details>

