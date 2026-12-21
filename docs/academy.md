# 8/24 Elite Modern Workplace Academy: academy notes

Names follow the UK version of the academy (contoso.co.uk, London and Manchester). Switch the academy to the US for contoso.com.

52 short modules, in the order of the tutorial's stages. [Back to the documents](README.md).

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

### Tickets, priorities and SLAs

Most of the job arrives as tickets. Knowing what kind of ticket you have, how urgent it really is, and how to write it up decides how fast it gets fixed and how much people trust IT.

> **Think of it like this.** A hospital triage nurse: not first come, first served, but the most urgent and widespread first.

- An incident is something broken ("Outlook will not open"). A service request is something wanted ("a shared mailbox for Sales"). A problem is the underlying cause of repeated incidents. A change is anything that alters the live service.
- Priority is impact times urgency: one person who cannot print is low; the whole finance team unable to sign in at month end is critical.
- An SLA is the promise: how quickly you respond and how quickly you resolve each priority. Watch the clock, and update the person before it runs out.
- Good ticket notes say what you saw, what you tried, what worked and what the person was told. The next engineer, or you in three months, should not have to start again.
- Close the loop: confirm the fix with the person before closing, and link repeat incidents to a problem so the cause gets fixed once.
- Never reset a password or MFA method for a caller you have not verified. Call back on a known number or check photo ID on a video call.

Check yourself:

1. The whole sales team cannot sign in on the last day of the quarter. What priority is it?
   <details><summary>Answer</summary>Critical or high: high impact and very urgent. Priority comes from impact (a whole team) and urgency (the last day of the quarter). Both are high.</details>
2. Five people report the same VPN error every Monday. What should you raise alongside the incidents?
   <details><summary>Answer</summary>A problem record to find the root cause. Repeated incidents with one cause are a problem. Fix the cause once and the Monday tickets stop.</details>

### Guests and external sharing

Work happens with people outside the company: partners, auditors, clients. Microsoft 365 lets you invite them as guests or share files with them, and the tenant settings decide how safe that is.

> **Think of it like this.** Visitor badges at reception: visitors get in, but only to the rooms they need, for as long as they need, and you know who they are.

- A guest is a person from outside who is given an account in your directory so they can join teams, sites and apps. They sign in with their own organisation's account.
- External collaboration settings in Entra decide who can invite guests, what guests can see in your directory, and which domains can be invited at all.
- An allow list of partner domains is safer than a deny list: it blocks everything you did not choose, including personal email addresses typed by mistake.
- SharePoint and OneDrive have their own sharing levels, from "Anyone" links to "Only people in your organization". OneDrive can never be more open than SharePoint.
- Teams external access (chat with other organisations) is different from guest access (being a member of your team). Both need deciding on purpose.
- Guests should not stay for ever: access reviews or group expiration remove the ones nobody needs any more.

Check yourself:

1. Why is an allow list of domains safer than a deny list for guest invitations?
   <details><summary>Answer</summary>It blocks every domain you did not choose, including personal email. A deny list only blocks what someone thought of. An allow list blocks everything else by default.</details>
2. A partner wants to chat with your staff in Teams, without joining any team. Which setting controls that?
   <details><summary>Answer</summary>Teams external access. External access (federation) controls chat and calls with other organisations. Guest access is for membership of your teams.</details>

### Passwords, resets and passkeys

Passwords are still everywhere, and they are still the weakest part of most sign-ins. Self-service password reset cuts the calls, and passkeys and Windows Hello start replacing passwords altogether.

> **Think of it like this.** Moving from a key under the doormat to a fingerprint lock, with a locksmith on call for the transition.

- Self-service password reset (SSPR) lets people reset their own password at aka.ms/sspr after proving who they are with registered methods.
- Require two methods and leave out security questions: a stolen phone alone should not be enough, and the answers to security questions are often online.
- In a hybrid company, password writeback lets a cloud reset update Active Directory, so synced users can reset too.
- A Temporary Access Pass is a time-limited code that counts as strong authentication. It is how a new starter sets up passwordless methods without ever being given a password.
- Passkeys, in Microsoft Authenticator or on a security key, and Windows Hello for Business cannot be phished: they only work with the real site and the real device.
- Since 30 September 2025, which methods can be used is managed in one place: the Authentication methods policy in Entra.

Check yourself:

1. A company is hybrid. Self-service reset is on, but synced users are told their password cannot be reset here. What is missing?
   <details><summary>Answer</summary>Password writeback. Synced users' passwords live in Active Directory. Without writeback, the cloud cannot change them.</details>
2. Why can a passkey not be phished like a password?
   <details><summary>Answer</summary>It only works with the real site it was created for. A passkey is bound to the real site's address, so a fake sign-in page cannot use it.</details>

### Groups that manage themselves

Almost everything in Microsoft 365 is given to groups, not people: apps, policies, licences, sites. Dynamic groups and group-based licensing keep all of that up to date with far less effort.

> **Think of it like this.** A mailing list that adds people automatically when they join a department, instead of someone copying names in by hand.

- Assigned groups are managed by hand. Dynamic groups use a rule, such as (user.department -eq "Finance"), and update themselves. They need Entra ID P1.
- Device groups can use Autopilot data: the group tag is stored as [OrderID]:tag, so a rule can pick up laptops before they even have a name.
- Test every rule with Validate Rules before saving. A typo can empty a group, and every policy assigned to it, within minutes.
- Group-based licensing assigns a licence to everyone in a group, and frees it when they leave. Turn off service plans, such as Viva Engage, for the whole group at once.
- A naming standard (USR-, DEV-, LIC-) and named owners make groups understandable years later.
- Microsoft 365 groups are for people working together (mailbox, site, team). Security groups are for access, policies, devices and licences.

Check yourself:

1. Which rule picks up Autopilot laptops registered with the group tag UK-Laptops?
   <details><summary>Answer</summary>(device.devicePhysicalIds -any (_ -eq "[OrderID]:UK-Laptops")). Autopilot writes the group tag into the device's physical IDs as [OrderID]:tag.</details>
2. What happens to a group-assigned licence when someone leaves the group?
   <details><summary>Answer</summary>It is freed and returns to the pool. With group-based licensing, membership is the licence. Leaving the group frees it.</details>

### How email finds its way

Email feels instant, but every message passes through DNS lookups, checks and rules on its way. Knowing the route is how you answer "why did my email bounce?" in minutes.

> **Think of it like this.** The postal service: the address tells the sorting office where to go, the postmark proves where it came from, and returned letters say exactly why.

- MX records tell the world which server receives your domain's mail: for Microsoft 365, Exchange Online Protection.
- SPF lists who may send as your domain, DKIM signs each message, and DMARC tells receivers what to do when those checks fail. Together they stop people forging your domain.
- Start DMARC at p=none to collect reports, then move to quarantine and reject once your real senders all pass.
- Bounces (non-delivery reports) carry a code that names the cause: 5.1.1 means the recipient does not exist, 5.7.133 means a distribution list refused an outside sender.
- Message trace shows where a message went. In PowerShell, Get-MessageTraceV2 searches up to 10 days per query across the last 90 days.
- Mail flow rules (transport rules) act on messages in transit: external warnings, disclaimers, blocking attachments.

Check yourself:

1. A customer's email to a distribution list bounces with 5.7.133. What is the likely fix?
   <details><summary>Answer</summary>Allow people outside the organisation to send to the list. 5.7.133 means the list only accepts authenticated, internal senders.</details>
2. Which record tells other mail servers what to do when a message fails SPF and DKIM checks?
   <details><summary>Answer</summary>DMARC. DMARC publishes your policy (none, quarantine or reject) and where to send reports.</details>

### Shared mailboxes, lists and rooms

Three of the most common requests look similar and are not. Picking the right one first time saves a rebuild later.

> **Think of it like this.** A shared office in-tray, a photocopier that sends everyone a copy, and a meeting room with its own diary.

- A shared mailbox is one inbox several people work from, such as info@. It needs no licence under 50 GB, and people get Full Access and Send As permissions.
- A distribution list sends a copy of each message to every member's own inbox. It has no inbox of its own, so nobody can see who answered.
- A Microsoft 365 group adds a shared inbox, calendar, SharePoint site and often a team. Use it when people are actually working together.
- A room mailbox books itself: auto accept, conflicts declined, a booking window and a maximum duration. Room lists make it appear in Room Finder.
- Distribution lists refuse outside senders by default. If customers or suppliers must email it, that is one tick to change.
- Ask what people will do with the mail: work it together (shared mailbox), each read a copy (list), or collaborate around it (Microsoft 365 group).

Check yourself:

1. Support wants info@ so that several people can answer customers and see who replied. What should you create?
   <details><summary>Answer</summary>A shared mailbox. A shared mailbox is one inbox the team works from together, so replies are visible to everyone.</details>
2. Two meetings keep being accepted for the same room. Which setting is wrong?
   <details><summary>Answer</summary>Allow conflicts is on. With conflicts allowed, the room accepts overlapping meetings.</details>

### Remote support, done safely

Seeing someone's screen fixes problems fast, and pretending to be IT is one of the oldest attacks there is. Good remote support protects both sides.

> **Think of it like this.** A locksmith who shows ID before coming in, and leaves a record of every visit.

- Use a tool where both sides sign in with company accounts, such as Intune Remote Help, so every session has a named helper, a named person and a log.
- The person must accept the session. Unattended control, with nobody accepting, is only for devices nobody is sitting at.
- Give the desk the least it needs: Help Desk Operator scoped to its region, not Global Administrator.
- Protect helper accounts with MFA through Conditional Access: a helper's stolen password should not let an attacker start "support" sessions.
- Teach people that real IT never asks for their password or MFA code, and that they can always hang up and call the desk back.
- Verify every caller before a reset: call back on a known number, or check photo ID on a video call.

Check yourself:

1. Which role gives the service desk everything Remote Help needs, and no more?
   <details><summary>Answer</summary>Help Desk Operator, with a scope tag. Help Desk Operator includes the Remote Help permissions; a scope tag limits which devices.</details>
2. A caller says they are the finance director and needs an MFA reset urgently. What do you do first?
   <details><summary>Answer</summary>Verify who they are through a known channel. Urgency and seniority are classic social engineering. Verify first, every time.</details>

### Windows on day one: OneDrive and Windows Hello

Two settings change the first day, and every day after it: files that are backed up without anyone thinking about it, and sign-in without a password.

> **Think of it like this.** A desk whose drawers are copied to a safe every night, with a door that recognises your face.

- OneDrive folder backup (Known Folder Move) moves Desktop, Documents and Pictures into OneDrive silently, so a dead laptop loses nothing.
- Silent sign-in signs OneDrive in with the Windows account, which is what makes the move happen without anyone doing anything.
- Files On-Demand keeps files online until opened, and Storage Sense can turn old ones back into placeholders so small disks do not fill.
- Windows Hello for Business replaces the password with a PIN or face that only works on that laptop, with the key held in the TPM chip.
- Long PINs beat complex ones: the TPM limits guessing, so 6 digits with no expiry is strong and easy to remember.
- Roll both out to a pilot first, and tell people what will change before it does.

Check yourself:

1. Why is a Windows Hello PIN safer than a password, even if it is shorter?
   <details><summary>Answer</summary>It only works on that one device and the TPM limits guessing. A stolen PIN is useless without the laptop, and the TPM locks out repeated guesses.</details>
2. Folder backup is "on" but a dead laptop lost its Desktop. Which setting is the usual culprit?
   <details><summary>Answer</summary>Silent sign-in was off, or Desktop was not included. Without silent sign-in nothing moves, and without Desktop in the list the Desktop stays local.</details>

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

### Enrolling every kind of device

Every device enters management through one door or another. Decide which doors are open for which devices, and close the rest.

> **Think of it like this.** A building with a staff entrance, a goods entrance and a visitors' desk, each checking different things.

- Windows: Autopilot or device preparation for company laptops, which count as corporate. Block personally owned Windows if personal PCs should only use the browser.
- iPhone and iPad: Apple Business Manager with automated device enrollment for company devices; app protection without enrolment for personal ones.
- Android: Android Enterprise (fully managed, dedicated or work profile). Device administrator mode is deprecated, and Intune ended support for it on devices with Google Mobile Services at the end of 2024.
- Enrollment restrictions set which platforms, ownership types and how many devices per person (5 by default, 15 at most).
- A device enrollment manager account can enrol up to 1,000 devices, such as a loan pool, without raising everyone's limit.
- Error 0x80180014 on Windows usually means an enrollment restriction blocked the device. Check ownership before anything else.

Check yourself:

1. A technician needs to enrol 40 loan laptops. What is the right approach?
   <details><summary>Answer</summary>Use a device enrollment manager account. A DEM account enrols up to 1,000 devices without changing the limit for anyone else.</details>
2. Which Android management mode should you block?
   <details><summary>Answer</summary>Device administrator. Device administrator is the deprecated legacy mode.</details>

### Apple devices in Intune

Apple devices bring their own vocabulary: Apple Business Manager, supervision, push certificates and tokens. Each has a renewal date, and missing one is a bad week.

> **Think of it like this.** A car lease with three separate keys and three MOT dates, all of which must be renewed with the same paperwork.

- The Apple MDM push certificate lets Intune talk to every Apple device. It expires every 365 days. Renew it with the same Apple ID: a new certificate from a different Apple ID means re-enrolling every device.
- Apple Business Manager links bought devices to your Intune enrollment program token, which also needs renewing every year, as does the Apps and Books (VPP) token.
- Automated device enrollment profiles set user affinity, supervision, locked enrollment and which Setup Assistant screens to hide. Supervision can only be set during setup.
- Setup Assistant with modern authentication asks for the Entra sign-in and MFA during setup, and Await final configuration holds the device until key policies arrive.
- Apps from Apps and Books can be licensed to the device, so nobody needs an Apple ID to install company apps.
- Apple is moving update management to declarative device management (DDM). Intune's DDM software update settings let you set a target version and date.

Check yourself:

1. The Apple MDM push certificate is about to expire. What must you do?
   <details><summary>Answer</summary>Renew it with the same Apple ID used before. Renewing with the same Apple ID keeps every device connected. A different Apple ID breaks them all.</details>
2. When can supervision be turned on for an iPhone?
   <details><summary>Answer</summary>Only during setup. Supervision is set in Setup Assistant. Changing it later means wiping the device.</details>

### Targeting with groups and filters

Every app and policy is assigned to someone. Groups decide who; filters narrow it further when a device checks in. Getting targeting right is most of avoiding accidents.

> **Think of it like this.** Sending a letter to a department, then telling the post room to hand it only to people on the third floor.

- Assign to user groups when something follows the person, and device groups when it belongs to the hardware.
- Filters sit on top of an assignment: include filtered devices, or exclude them. They are evaluated at check-in, so they act fast without waiting for group membership to update.
- Filter properties include ownership, manufacturer, model, OS version, device name and enrollment profile name. Values must match exactly, such as "Microsoft Corporation".
- Preview a filter before using it. A filter that matches nothing makes an app silently install nowhere.
- Use "All devices" or "All users" with a filter instead of building another group just to narrow one assignment.
- Exclusions win over inclusions. Keep exclusion groups for real exceptions, and document why.

Check yourself:

1. A filter rule says device.model -eq "Surface Laptop". Why does it match nothing?
   <details><summary>Answer</summary>Model names include the generation, such as "Surface Laptop 7". -eq needs the whole string to match. -startsWith matches every generation.</details>
2. When are assignment filters evaluated?
   <details><summary>Answer</summary>When the device checks in. Filters are checked at check-in, which is why they are fast.</details>

### App upgrades without tears

Deploying an app is the easy part. Keeping it upgraded across a thousand laptops, version after version, is where most app work actually goes.

> **Think of it like this.** Replacing every office chair: you need to know which chairs are old, take them away, and bring the new ones without anyone standing all morning.

- Supersedence tells Intune a new app replaces an old one. Devices with the old version upgrade automatically, and the old one stops installing on new devices.
- Uninstall previous version is for installers that cannot upgrade in place. Leave it off for installers that upgrade cleanly.
- Detection rules must prove the new version is there: a file version, a registry version or an MSI product code. "File exists" is often true for the old version too.
- Dependencies install prerequisites, such as a Visual C++ runtime, first. Automatically install means Intune adds it where it is missing.
- Return codes decide restarts: 0 is success, 3010 means a soft restart is needed. Avoid forcing restarts in the working day.
- Pilot every upgrade on IT's own devices for a few days before it goes to everyone.

Check yourself:

1. An upgrade reports success everywhere, but every laptop still runs the old version. What is the likely cause?
   <details><summary>Answer</summary>The detection rule is true for the old version too. If detection already passes, Intune decides the app is installed and does nothing.</details>
2. Which return code means the install worked but a restart is needed?
   <details><summary>Answer</summary>3010. 3010 is a soft reboot: success, restart pending. 1603 is a fatal MSI error and 1618 means another install is running.</details>

### Microsoft Store apps and winget

Some apps need no packaging at all. The Microsoft Store app type in Intune installs Store apps with winget and keeps them updated by themselves.

> **Think of it like this.** Ordering stationery from an approved supplier who also restocks it, instead of buying it yourself every time.

- Microsoft Store app (new) installs apps from the Store catalogue through winget, in System or User context.
- Search by name and check the publisher: the Company Portal comes from Microsoft Corporation.
- Turn off the Store application blocks people browsing the Store and installing from it with winget, but Intune can still install Store apps and built-in apps still update.
- Old Microsoft Store for Business policies, such as Require Private Store Only, can break Store app installs with 0x800704EC. Remove them.
- Allow apps from the Microsoft app store to auto update keeps Store apps patched without repackaging.
- For apps not in the Store, Enterprise App Management (in Microsoft 365 E5 from July 2026) offers a catalogue of ready-packaged Win32 apps.

Check yourself:

1. You turn off the Store application for everyone. What happens to Store apps deployed by Intune?
   <details><summary>Answer</summary>They still install and update. The policy blocks people, not Intune. Built-in apps keep updating too.</details>
2. Store app installs fail with 0x800704EC. What should you look for?
   <details><summary>Answer</summary>An old Require Private Store Only policy. Forcing the old private store can block Microsoft Store app (new) installs.</details>

### The browser is the new front door

People spend most of the day in the browser, and attackers know it: fake sign-in pages, malicious extensions and stolen session cookies. Browser policy is security policy.

> **Think of it like this.** A receptionist who checks every visitor, and does not let anyone bring their own keys to the building.

- SmartScreen blocks known phishing and malware sites. Prevent bypassing turns the warning into a wall people cannot click through.
- Extensions can read every page you visit. Block all extensions with * and allow an approved list.
- Force browser sign-in so Edge always runs as the work profile, where policies, sync and Conditional Access apply.
- Passwords saved in the browser are a favourite target for information-stealing malware. Use passkeys or a managed password manager.
- Session cookies can be stolen and replayed. Short sign-in frequency for risky apps and compliant-device requirements reduce what a stolen cookie is worth.
- Manage Edge through the settings catalog, and start from the Microsoft Edge security baseline.

Check yourself:

1. Which policy turns a SmartScreen warning into a block?
   <details><summary>Answer</summary>Prevent bypassing Microsoft Defender SmartScreen prompts for sites. Without it, people can click "Continue to the unsafe site".</details>
2. What is the standard way to control extensions?
   <details><summary>Answer</summary>Block * and allow an approved list. Blocking all and approving a few means new risky extensions are blocked by default.</details>

### Defender Antivirus in practice

Microsoft Defender Antivirus is on every Windows device. The job is making sure it is configured properly and that nobody can quietly switch parts of it off.

> **Think of it like this.** A security guard who checks every bag at the door, phones head office about anything unusual, and cannot be sent home by staff.

- Real-time protection scans files as they are opened. Cloud protection checks unknown files against Microsoft's cloud and catches brand-new malware.
- A High cloud block level and an extended timeout of up to 50 seconds let the cloud decide more often before a file runs.
- PUA protection blocks adware and bundled installers. Network protection blocks connections to known bad sites from any app.
- Tamper protection stops anyone switching protection off locally. It is set in the Windows Security Experience profile.
- Disable local admin merge so only exclusions set in Intune apply, not ones added on the laptop.
- Audit modes are for pilots. Leaving a setting in audit mode looks like protection and is not.

Check yourself:

1. What stops a local administrator turning off real-time protection?
   <details><summary>Answer</summary>Tamper protection. Tamper protection locks Defender's security settings against local changes.</details>
2. Developers keep adding their own Defender exclusions. Which setting stops them taking effect?
   <details><summary>Answer</summary>Disable Local Admin Merge. With local admin merge disabled, only exclusions from Intune apply.</details>

### Drivers, firmware and Office updates

Windows updates get the attention, but drivers and Office updates cause just as many Monday mornings. Both can be put on a timetable you control.

> **Think of it like this.** A delivery schedule: routine supplies arrive automatically, anything unusual waits for someone to sign for it.

- Driver update policies approve recommended drivers automatically, after a delay you choose, and leave firmware and optional drivers for review.
- Give the pilot ring 0 days and the broad ring about a week, using a profile per ring.
- Driver management needs Windows diagnostic data: turn on the tenant's Windows data setting and make sure devices send at least required data.
- Microsoft 365 Apps update by channel. Monthly Enterprise Channel takes new features on the second Tuesday of each month; Current Channel can change any day; Semi-Annual Enterprise Channel twice a year.
- Keep a small group on Current Channel to see next month's features, and add-in problems, before everyone else.
- Let Office update from Microsoft's CDN. An old network share as the update path freezes Office and only works in the office.

Check yourself:

1. A driver policy shows no drivers at all. What should you check first?
   <details><summary>Answer</summary>Windows diagnostic data settings. Driver management depends on diagnostic data. Without it the policy has nothing to show.</details>
2. Which Office channel changes features on a predictable monthly date?
   <details><summary>Answer</summary>Monthly Enterprise Channel. Monthly Enterprise Channel updates on the second Tuesday of each month.</details>

### Windows Autopilot device preparation

Device preparation is the newer Autopilot: no hardware hash, one policy, and only the apps and scripts you choose install before the desktop.

> **Think of it like this.** A new-starter pack that only contains the essentials, with everything else delivered to the desk later.

- There is no hardware hash to register: the person signs in during setup and the policy assigned to them applies. It supports Microsoft Entra join only.
- During setup each device is added to the policy's device group (enrollment time grouping), so apps and scripts target it straight away.
- The device group must be an assigned security group owned by the Intune Provisioning Client service principal (app ID f1346770-5b25-470b-88bd-d5744ab7952c). This is the most common cause of failures.
- Choose up to 25 apps and 10 scripts to install before the desktop. Each must also be assigned to the device group.
- Set a realistic timeout (60 minutes is the default), a custom error message with the desk's number, and do not let people skip to an empty desktop.
- Use classic Autopilot when you need hybrid join, pre-provisioning or self-deploying kiosks; device preparation when you want simplicity.

Check yourself:

1. Every device stalls on "Installing required apps" and nothing installs. What is the most likely cause?
   <details><summary>Answer</summary>The device group is not owned by the Intune Provisioning Client. Without that owner, devices are never added to the group, so nothing targets them.</details>
2. Which join type does device preparation support?
   <details><summary>Answer</summary>Microsoft Entra join. Device preparation is for Microsoft Entra joined devices.</details>

### Reading the logs on a Windows device

Most device problems are answered on the device itself. Knowing where the logs are turns guessing into reading.

> **Think of it like this.** A car's service history and its dashboard warning lights: the answer is usually written down somewhere.

- Intune app installs and scripts log to C:\ProgramData\Microsoft\IntuneManagementExtension\Logs. App installs are in AppWorkload.log.
- MDM policy errors are in Event Viewer under Applications and Services Logs > Microsoft > Windows > DeviceManagement-Enterprise-Diagnostics-Provider > Admin.
- dsregcmd /status shows whether the device is Entra joined and has a Primary Refresh Token, which explains most single sign-on problems.
- mdmdiagnosticstool.exe, or Collect diagnostics from Intune, gathers the logs into one file you can read later.
- The Settings app, Accounts > Access work or school > Info, shows the last sync and lets you sync now.
- Read the error code first. 0x80180014 points at enrollment restrictions; 0x87D1041C means the app was not detected after install.

Check yourself:

1. Single sign-on fails on an Entra joined laptop. Which command shows whether it has a Primary Refresh Token?
   <details><summary>Answer</summary>dsregcmd /status. dsregcmd /status shows the join state and AzureAdPrt.</details>
2. Where are Win32 app install details logged on the device?
   <details><summary>Answer</summary>AppWorkload.log in the IntuneManagementExtension Logs folder. App installs from Intune are logged in AppWorkload.log.</details>

### Exchange Online: tracing and fixing mail

"I never got the email" is a daily ticket. Message trace, the bounce code and a few rules answer almost all of them.

> **Think of it like this.** Tracking a parcel: every depot scan is recorded, and a failed delivery card says exactly why.

- Start with message trace in the Exchange admin centre or Get-MessageTraceV2: was it received, delivered, quarantined or failed?
- Get-MessageTraceV2 needs Exchange Online PowerShell module 3.7.0 or later and searches up to 10 days per query, over the last 90 days.
- Quarantine holds messages caught as spam, phishing or malware. Check it, and the quarantine policy, before blaming the sender.
- Bounce codes name the cause: 5.1.1 unknown recipient, 5.7.133 a list refusing outside senders, 5.7.509 failed DMARC with a reject policy.
- Mail flow rules can add warnings, block attachments or redirect messages. Test new rules before enforcing them.
- Mailbox forwarding and inbox rules are where compromised accounts hide. Check them in every incident.

Check yourself:

1. A message bounces with 5.1.1. What does that usually mean?
   <details><summary>Answer</summary>The recipient address does not exist. 5.1.1 is a bad destination address, often a typo or a deleted mailbox.</details>
2. How far back can message trace search?
   <details><summary>Answer</summary>90 days. Message trace covers the last 90 days, up to 10 days per query.</details>

### Troubleshooting Win32 apps with the IME

When a Win32 app fails, the answer is on the laptop. The Intune Management Extension installs the app and writes down every step: learn the steps and you can find any fault.

> **Think of it like this.** A parcel tracker: collected, at the depot, out for delivery, delivered. When a parcel goes missing you look for the last good scan. With an app you look for the first step that went wrong.

- The Intune Management Extension (IME) installs Win32 apps and runs platform scripts and remediations. Intune installs it automatically when one of them is assigned. Its service is IntuneManagementExtension.
- Every Win32 app goes through the same steps: requirements, download, install command, exit code, detection, status. AppWorkload.log records each one, so search it for the app ID and find the first step that went wrong.
- Not applicable means a requirement said no. Nothing downloads and it is not a failure: compare the requirement with what the app really needs.
- The exit code is matched against the return codes. Keep the five defaults: 0 and 1707 Success, 3010 Soft reboot, 1641 Hard reboot, 1618 Retry. Any code without a mapping counts as a failure.
- Exit code 0 is not success yet: the detection rule decides. Installed but not detected is 0x87D1041C. An MSI upgrade usually changes the product code, so update the rule with the package.
- 1603 only says an MSI failed. Install with /l*v and a log path, then search the log for "Return value 3" and read the lines above it.
- After a failure the IME waits 24 hours before it retries: the global re-evaluation schedule (GRS). Fix the cause, then delete the app's key and its GRS key under HKLM\SOFTWARE\Microsoft\IntuneManagementExtension\Win32Apps and restart the service.
- Downloads use Delivery Optimization without a user's credentials. Proxies must let the Intune and Delivery Optimization endpoints through without authentication or TLS inspection.
- A sync from Settings or the admin centre starts an MDM check-in, not an IME one. Restarting the IME service makes it check in now.
- The registry stores error codes as negative decimals: -2016345060 is 0x87D1041C. Convert them before you search.

Check yourself:

1. An app installs with exit code 0, yet Intune reports 0x87D1041C. What do you check first?
   <details><summary>Answer</summary>The detection rule, against what the installer wrote. 0x87D1041C means installed but not detected: the detection rule does not match what is on the laptop.</details>
2. An app's status is Not applicable. What does that mean?
   <details><summary>Answer</summary>A requirement rule was not met, so nothing was installed. Requirements are checked first. Not applicable is a filter, not a failure.</details>
3. The cause of a failed install is fixed, but the app does not retry. How do you make it try now?
   <details><summary>Answer</summary>Delete its app key and GRS key under Win32Apps, then restart the IME service. The GRS key holds the 24-hour wait. A sync is an MDM check-in and does not clear it.</details>
4. Which return code tells Intune "installed, but restart the device"?
   <details><summary>Answer</summary>3010. 3010 maps to Soft reboot by default. 1618 is Retry; 1603 is a fatal error.</details>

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

### Responding to a compromised account

Sooner or later someone types their password into a fake page. What you do in the first hour decides whether it stays one account or becomes the whole company.

> **Think of it like this.** Changing the locks, checking every window, and finding out what was taken, in that order.

- Contain first: reset the password, revoke all sessions (Revoke-MgUserSignInSession), and block sign-in while you investigate.
- Remove what the attacker added: MFA methods they registered, inbox rules, mailbox forwarding and app consents.
- Check the sign-in logs for where and how they got in, and the audit log for what they did: mail read, files downloaded, rules created.
- If the account sent phishing, it may be restricted from sending. Release it from Restricted entities in the Defender portal only after it is clean.
- Tell the person, their manager and anyone who received phishing from them. Record a timeline as you go.
- Then fix the cause: phishing-resistant MFA, Conditional Access gaps, external forwarding left on.

Check yourself:

1. You reset a compromised user's password. Why must you also revoke sessions?
   <details><summary>Answer</summary>Existing tokens keep working until revoked. A password reset does not end sessions the attacker already has. Revoking does.</details>
2. Which item is most often added by attackers to keep reading mail quietly?
   <details><summary>Answer</summary>An inbox rule or forwarding. Forwarding and inbox rules let them read mail for months unnoticed.</details>

### Life without local admin

Removing local admin rights is one of the most effective security changes there is. Endpoint Privilege Management (EPM) is what makes it stick.

> **Think of it like this.** A building where staff no longer carry master keys, but facilities will open any door you have a good reason to enter.

- EPM lets standard users run approved files elevated, using rules, without being administrators.
- The default elevation response covers every file without a rule. Use Require support approval or Deny all requests; Require user confirmation lets anyone elevate anything.
- Rule types: Automatic, User confirmed, Support approved and Elevate as current user. User confirmed can ask for a business reason and Windows sign-in.
- Match files by hash and certificate, not name. A name rule elevates anything renamed to match.
- Report all endpoint elevations to find which apps people still elevate the old way, then write rules for them.
- EPM is an Intune Suite capability, included in Microsoft 365 E5 from July 2026.

Check yourself:

1. Which default elevation response is effectively local admin by another name?
   <details><summary>Answer</summary>Require user confirmation. Any file can be elevated after one click.</details>
2. Why match an elevation rule by file hash?
   <details><summary>Answer</summary>A renamed file cannot match it. A hash identifies the exact file. A name can be copied by anything.</details>

### Emergency patching and hotpatch

Most months the update rings do their job. A few times a year something is exploited in the wild and waiting a week is not an option.

> **Think of it like this.** An ambulance lane: the normal traffic rules stay, but one urgent vehicle goes straight through.

- An expedite policy installs a chosen quality update as fast as possible on devices below it, ignoring the ring's deferral, without changing the rings.
- Pick the update that contains the fix, aim it at every affected device, and set how many days before a restart is forced.
- Watch the expedited update report daily and chase devices that are off, broken or out of space.
- Hotpatch applies monthly security updates without a restart on eligible Windows 11 Enterprise devices (24H2 and later, with virtualization-based security on). Baseline months, once a quarter, still restart.
- Hotpatch has been on by default since the May 2026 security update for eligible devices not in a quality update policy; a policy or the tenant setting can opt out.
- Write the emergency process down before you need it: who decides, how you communicate, how you report.

Check yourself:

1. What does an expedite policy change?
   <details><summary>Answer</summary>It installs one chosen update fast on devices below it. Expediting is for one urgent update; the rings carry on as normal.</details>
2. What must be running for a device to receive hotpatch updates?
   <details><summary>Answer</summary>Virtualization-based security. Hotpatch requires VBS. Without it the device falls back to normal updates.</details>

### Retention, holds and legal requests

Sooner or later Legal will ask you to keep something, find something, or prove something was deleted. Retention and holds are how you answer with confidence.

> **Think of it like this.** An archive with rules: what goes in, how long it stays, and when it is shredded, applied the same way to everyone.

- A retention policy keeps content for a period, even if people delete it, and can delete it at the end. "Only delete" policies remove old content but keep nothing.
- Retention can count from creation or last modification. Legal rules usually count from creation.
- Static policies need Teams chats and channels in their own policy, separate from Exchange, SharePoint and OneDrive.
- A litigation hold keeps everything in a mailbox for a case. When a held or retained user is deleted, the mailbox becomes an inactive mailbox instead of disappearing.
- Deleted content under retention moves to hidden locations (Recoverable Items for mail, the Preservation Hold library for sites) where eDiscovery can still find it.
- Retention labels go further: they apply to individual items and can mark records that cannot be edited or deleted.

Check yourself:

1. A retention policy is set to "Only delete items when they reach a certain age". What does it do when someone deletes an email today?
   <details><summary>Answer</summary>Nothing stops the deletion. "Only delete" policies clean up old content but do not retain anything.</details>
2. What happens to a mailbox on litigation hold when the user is deleted?
   <details><summary>Answer</summary>It becomes an inactive mailbox. Holds and retention keep deleted users' mailboxes as inactive mailboxes.</details>

### Investigating with the audit log

"Who deleted it?", "who shared it?", "who changed that policy?" The unified audit log answers, if you ask the right question.

> **Think of it like this.** CCTV for the whole tenant: useful only if you know which camera, which day and what you are looking for.

- Search Purview Audit with a date range around the event, the specific activities (such as Deleted folder) and the site or item.
- Leave the Users box empty until you know who did it. Searching only your suspect finds only what you already believe.
- Audit (Standard) keeps most records for 180 days. Audit (Premium) keeps them for a year, longer with add-ons.
- Sign-in logs in Entra are kept for 30 days with Entra ID P1 or P2 (7 days without), so export or stream them if you need longer.
- Intune has its own audit log under Tenant administration for who changed which policy.
- Get the work back first (SharePoint keeps deleted items for 93 days), then investigate, then export the evidence.

Check yourself:

1. How long does Audit (Standard) keep most records?
   <details><summary>Answer</summary>180 days. Audit (Standard) retention is 180 days.</details>
2. A manager insists a colleague deleted a folder. How should you search?
   <details><summary>Answer</summary>All users, the right dates and the Deleted folder activity. Search for what happened and let the evidence name who.</details>

### Teams governance and external collaboration

Teams grows fast: teams nobody owns, channels with partners, chats with strangers. Governance keeps it useful without turning every request into a ticket.

> **Think of it like this.** A town planner: people can build, but within rules about where, what and who is responsible.

- External access (federation) lets your people chat and call other organisations. An allow list of partner domains is safer than allowing everyone.
- Unmanaged Teams accounts are personal accounts. Turn communication with them off unless the business needs it, and block trial-only tenants.
- Guest access makes people from outside members of your teams. Shared channels use B2B direct connect instead, with no guest account, controlled by cross-tenant access settings.
- A group expiration policy asks owners to renew teams they still use; owners are notified 30, 15 and 1 day before, and expired groups can be restored for 30 days.
- Naming policies and sensitivity labels for teams set privacy, guest access and sharing when a team is created.
- Every team needs at least two owners, so one leaver does not orphan it.

Check yourself:

1. A partner joins a shared channel. How do they get in?
   <details><summary>Answer</summary>Through B2B direct connect with their own account. Shared channels use B2B direct connect, not guest accounts.</details>
2. Why block communication with Teams trial-only tenants?
   <details><summary>Answer</summary>Attackers create them to send convincing chats. Throwaway trial tenants are a common route for Teams phishing.</details>

### Certificates, Wi-Fi and Cloud PKI

Certificate-based Wi-Fi and VPN are far stronger than shared passwords, and Microsoft Cloud PKI means you no longer need your own certificate servers to do it.

> **Think of it like this.** Swapping a door code everyone knows for personal ID cards that can be cancelled one at a time.

- Devices get certificates through SCEP or PKCS profiles in Intune. The Wi-Fi or VPN profile then uses that certificate to authenticate, with EAP-TLS for Wi-Fi.
- A trusted certificate profile deploys the root (and issuing) CA certificate, so devices trust the network's server certificate.
- Microsoft Cloud PKI runs the root and issuing certificate authorities in Intune, with SCEP profiles, and no servers or connectors to maintain. It is included in Microsoft 365 E5 from July 2026.
- You can also bring your own root CA and let Cloud PKI issue from an Intune-hosted issuing CA.
- Plan validity periods, renewal and revocation: a certificate that expires on 2,000 laptops at once is a very bad Monday.
- The RADIUS server (such as a cloud RADIUS service or NPS) must trust the issuing CA and check revocation.

Check yourself:

1. Which EAP type uses device or user certificates for Wi-Fi?
   <details><summary>Answer</summary>EAP-TLS. EAP-TLS authenticates with certificates on both sides, with no shared password.</details>
2. What does Microsoft Cloud PKI remove the need for?
   <details><summary>Answer</summary>Your own certificate authority servers and connectors. Cloud PKI hosts the CAs in the cloud.</details>

### Managing Macs with Intune

Macs are now a normal part of most estates, and Intune manages them properly: enrolment, single sign-on, encryption, updates and scripts.

> **Think of it like this.** Running a second office in another country: same company rules, different local customs.

- Company Macs enrol through Apple Business Manager with automated device enrollment, with Await final configuration and supervision just like iPhones.
- Platform SSO signs people in to the Mac with their Entra account. It is set with the Extensible Single Sign On settings: extension identifier com.microsoft.CompanyPortalMac.ssoextension, team identifier UBF8T346G9, and a method such as Secure Enclave key.
- FileVault encrypts the disk; Intune escrows the personal recovery key so the desk can help a locked-out user.
- Shell scripts and custom attributes fill the gaps, such as setting a wallpaper or reading a setting for reporting.
- Software updates move to declarative device management (DDM), with a target version and a deadline.
- Microsoft Defender for Endpoint on macOS needs system extension, full disk access and network filter approvals deployed before the app.

Check yourself:

1. What signs people in to a Mac with their Entra account?
   <details><summary>Answer</summary>Platform SSO. Platform SSO uses the Microsoft Enterprise SSO extension to sign in with Entra ID.</details>
2. A user is locked out of an encrypted Mac. What can the desk use?
   <details><summary>Answer</summary>The FileVault personal recovery key escrowed in Intune. Intune keeps the FileVault personal recovery key for exactly this.</details>

### Scripts and remediations: exit codes, context and 64-bit

Platform scripts, remediations and detection scripts all run through the IME. Most of their faults come down to three things: how often they run, what their exit code means, and which PowerShell they run in.

> **Think of it like this.** A note left for a house-sitter, and a daily checklist. The note is read once; the checklist is worked through every morning. Platform scripts are the note, remediations the checklist.

- A platform script runs once per device or user, and again only if the script or its policy changes. If it fails, the IME retries it at the next three check-ins. It is not a schedule.
- A remediation runs on a schedule: once, hourly or daily. Its detection script decides with its exit code: exit 1 means issue found and runs the remediation script; exit 0 means no issue.
- The output of a detection script is for reports only. Intune never reads the words to decide.
- A Win32 app's custom detection script means detected only when it exits 0 and writes something to standard output.
- Platform scripts and remediations run in 32-bit PowerShell unless you set them to 64-bit. A 32-bit process reading HKLM\SOFTWARE is redirected to HKLM\SOFTWARE\WOW6432Node.
- Scripts run as System unless you choose the signed-in user. System can change the machine but cannot see the user's profile; the user cannot change the machine.
- Logs: AgentExecutor.log for platform scripts, HealthScripts.log for remediations, AppWorkload.log for detection scripts. Platform script results are under HKLM\SOFTWARE\Microsoft\IntuneManagementExtension\Policies.
- Test scripts the way Intune runs them: as System with PsExec -s, in the same 32-bit or 64-bit host, and check the exit code with $LASTEXITCODE.

Check yourself:

1. A remediation reports Without issues everywhere, but the problem is still there. What is the most likely fault?
   <details><summary>Answer</summary>The detection script exits 0 even when it finds the problem. Only exit 1 triggers the remediation script.</details>
2. A platform script ran successfully last month. Its setting has since been changed back. When will the script run again?
   <details><summary>Answer</summary>Only if the script or its policy changes. Platform scripts run once. To keep a setting in place, use a remediation.</details>
3. A remediation reads HKLM:\SOFTWARE\Contoso and cannot find the key, although it exists. What should you check?
   <details><summary>Answer</summary>Run script in 64-bit PowerShell. In a 32-bit host the read is redirected to WOW6432Node.</details>
4. A custom detection script exits 0 and writes nothing. What does Intune decide?
   <details><summary>Answer</summary>Not detected. Detected needs exit code 0 and some output.</details>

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

### Licensing strategy after the July 2026 changes

From 1 July 2026, Microsoft 365 E3 and E5 gained capabilities that used to be paid add-ons. An architect re-plans what the company buys, and what it can stop paying for elsewhere.

> **Think of it like this.** Your phone contract suddenly includes the extras you were paying separately for: check what you can cancel.

- Microsoft 365 E3 now includes Intune Plan 2, Remote Help, Advanced Analytics and Defender for Office 365 Plan 1.
- Microsoft 365 E5 now adds Endpoint Privilege Management, Enterprise App Management, Cloud PKI and Security Copilot.
- Map each capability to tools you pay for today: third-party remote support, a certificate server, an app packaging service, an email filter.
- Licensing decides architecture: features you own are features you can design in. Features on a separate SKU need a business case.
- Group-based licensing with service plans lets you switch new capabilities on for a pilot group before everyone.
- Keep a licence register: what you own, who has it, what it is used for, and when it renews.

Check yourself:

1. Which of these was added to Microsoft 365 E3 from July 2026?
   <details><summary>Answer</summary>Remote Help. Remote Help joined E3; EPM, Cloud PKI and Security Copilot joined E5.</details>
2. What is the first architect task after a licensing change like this?
   <details><summary>Answer</summary>Map new capabilities to tools you already pay for. The saving and the design changes come from knowing what overlaps.</details>

### Designing pooled desktops

Pooled virtual desktops are a service: profiles that follow people, capacity that follows demand, and support that works remotely. Each needs designing.

> **Think of it like this.** Hot-desking with your own locker: any desk works, your things are always in the locker, and the lights go off in empty rooms.

- FSLogix profile containers keep each profile in a VHDX on Azure Files; with Microsoft Entra Kerberos, Entra joined session hosts can use identity-based access to the share.
- Size the share for IOPS at peak sign-in time, not just capacity. Premium file shares suit busy sign-in storms.
- Autoscale cuts cost: breadth-first ramp-up, depth-first ramp-down, forced sign-out with a warning, and a minimum left for out-of-hours. It needs the Desktop Virtualization Power On Off Contributor role.
- Build images in a pipeline and store them in Azure Compute Gallery; patch by replacing hosts with a fresh image instead of fixing them in place.
- Choose Windows 365 when each person needs their own desktop with a predictable price; Azure Virtual Desktop when many people share hosts.
- Measure the experience: Azure Virtual Desktop Insights shows sign-in time, connection reliability and round-trip time.

Check yourself:

1. Which load balancing helps hosts empty so they can switch off in the evening?
   <details><summary>Answer</summary>Depth-first. Depth-first fills hosts that are on, so others drain.</details>
2. Why patch pooled hosts by replacing them with a new image?
   <details><summary>Answer</summary>Every host stays identical and known-good. Replacing from a tested image avoids drift between hosts.</details>

### From hybrid to cloud-native identity

Most companies still sync from Active Directory. The architect's question is what still needs it, and how to retire each dependency safely.

> **Think of it like this.** Moving house room by room: the old house stays open until the last room is empty.

- Microsoft Entra Connect Sync and Cloud Sync both sync users from Active Directory; Cloud Sync uses lightweight agents and suits most new and multi-forest designs.
- Password hash sync is the simplest and most resilient sign-in method, and enables leaked credential detection.
- New Windows devices should be Microsoft Entra joined, not hybrid joined. Windows Hello cloud Kerberos trust gives them access to on-premises file shares.
- List what still needs AD: file servers, legacy apps, printers, Wi-Fi. Move each one (SharePoint, app proxy, Universal Print, certificates) before cutting the dependency.
- Groups and attributes should be mastered in one place. HR-driven provisioning can feed Entra directly.
- The end state for many companies is cloud-only accounts, with AD kept only for the few systems that cannot move.

Check yourself:

1. Which join type should new Windows laptops use in a modern design?
   <details><summary>Answer</summary>Microsoft Entra join. Entra join removes the dependency on line of sight to a domain controller.</details>
2. What lets Entra joined devices reach on-premises file shares with Windows Hello?
   <details><summary>Answer</summary>Cloud Kerberos trust. Windows Hello for Business cloud Kerberos trust issues Kerberos tickets for on-premises resources.</details>

### Designing passwordless and phishing-resistant MFA

MFA by text message stops most attacks but not phishing kits that relay codes. The target state is phishing-resistant sign-in for everyone, and no passwords at all.

> **Think of it like this.** Replacing PIN codes on the door with keycards that only open your building, not a copy of it.

- Phishing-resistant methods are bound to the real site or device: passkeys (in Microsoft Authenticator or on FIDO2 keys), Windows Hello for Business and certificate-based authentication.
- Conditional Access authentication strengths require phishing-resistant MFA for admins first, then everyone.
- Onboard with a Temporary Access Pass so people never need a password to register a passkey or Windows Hello.
- Recovery needs designing too: a lost phone or key should lead to verified identity and a new pass, not a password reset over the phone.
- Disable weak methods (SMS, voice) once people have stronger ones, and watch the registration reports.
- Plan for shared devices, frontline workers and people without smartphones: security keys and passkeys on shared devices fill the gaps.

Check yourself:

1. Which of these is phishing-resistant?
   <details><summary>Answer</summary>A passkey. A passkey only works with the real site it was created for.</details>
2. What lets a new starter set up a passkey without ever having a password?
   <details><summary>Answer</summary>A Temporary Access Pass. A Temporary Access Pass counts as strong authentication for registering methods.</details>

### Measuring the estate

You cannot run what you cannot see. An architect defines the handful of numbers that show whether the estate is healthy, secure and getting better.

> **Think of it like this.** A car dashboard: a few gauges you check every time, and warning lights for the rest.

- Compliance rate, patch currency (devices on the latest quality update), encryption coverage and MFA registration are the core security numbers.
- Endpoint analytics and Advanced Analytics (in Microsoft 365 E3 from July 2026) show startup times, app reliability, battery health and anomalies.
- Microsoft Secure Score tracks recommended controls; treat it as a to-do list, not a target to game.
- Service numbers matter too: ticket volume by category, first-time fix rate, time to provision a new starter.
- Report trends monthly, not snapshots: the direction matters more than the number.
- Every number needs an owner and an action when it goes the wrong way.

Check yourself:

1. What is the best way to use Microsoft Secure Score?
   <details><summary>Answer</summary>As a prioritised list of controls to consider. It is guidance: some actions may not suit your organisation, and that is fine if decided on purpose.</details>
2. Which shows app crashes and startup performance across Windows devices?
   <details><summary>Answer</summary>Endpoint analytics. Endpoint analytics reports startup and application reliability.</details>

### Getting data ready for Copilot

Microsoft 365 Copilot can only see what the person using it can already see. If permissions are too broad, Copilot will find the overshared salary spreadsheet in seconds.

> **Think of it like this.** Giving everyone a very fast research assistant: brilliant, unless the filing cabinets were never locked.

- Copilot respects existing permissions. The risk is oversharing that already exists: "Everyone except external users" access, Anyone links and abandoned sites.
- Find overshared content with Purview Data Security Posture Management for AI and SharePoint Advanced Management reports, then fix the worst sites first.
- Sensitivity labels with encryption limit who can open content, and Copilot follows them.
- Data loss prevention can stop labelled content being used in Copilot responses.
- Clean up: site access reviews, expiring sharing links, archiving inactive sites and owner attestation.
- Pilot with a small group, watch what Copilot surfaces, and fix permissions before a wide rollout.

Check yourself:

1. What can Microsoft 365 Copilot see?
   <details><summary>Answer</summary>Only what the person using it already has permission to see. Copilot works within the user's existing permissions, which is why oversharing matters.</details>
2. What is the first step before a wide Copilot rollout?
   <details><summary>Answer</summary>Find and fix overshared content. Fixing oversharing first stops Copilot surfacing content people should never have had.</details>

