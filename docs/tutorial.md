# 8/24 Elite Modern Workplace Academy: the tutorial, from no experience to architect

Names follow the UK version of the academy (contoso.co.uk, London and Manchester). Switch the academy to the US for contoso.com.

Five stages. Each one says what you will be able to do, then what to read, build, fix, type and run. In the academy the Tutorial tab ticks things off as you go and always shows the next thing to do. [Back to the documents](README.md).

## 1. No experience

Never worked in Microsoft 365 admin? Start here: plain-English basics, then six guided lessons that tell you exactly what to click and type.

**By the end of this stage you can** explain users, groups, licences, sign-in, MFA, devices and sharing in plain English, and build a user, a compliance policy, an Office deployment, a shared mailbox, a least-privilege role and your first PowerShell commands by following the steps.

### The basics, in twelve steps

**1. What the job is.** A Modern Workplace engineer keeps people working: they can sign in, their laptop is safe and up to date, their apps install, their mail and files are where they expect, and company data stays inside. Almost all of it runs on Microsoft 365, managed from a browser.

> Think of it like this: You are the facilities team for a building that exists in the cloud: doors, keys, desks, post room and filing cabinets.

- Identity: Microsoft Entra ID. Devices and apps: Intune. Mail: Exchange Online. Files: SharePoint and OneDrive. Meetings and chat: Teams. Security and data: Defender and Purview.
- If you have worked on a service desk, you already know the requests. Now you learn the settings behind them.
- Each tab in this academy is one part of that job.

**2. The tenant and the admin centres.** A tenant is your organisation's own copy of Microsoft 365. It has a built-in name (contoso.onmicrosoft.com) and your own domains, such as contoso.co.uk. Each part of it has an admin centre in the browser.

> Think of it like this: The tenant is the building; each admin centre is a different control room in it.

- People sign in as firstname.lastname@contoso.co.uk: the company domain, not onmicrosoft.com.
- The main admin centres: admin.microsoft.com, entra.microsoft.com and intune.microsoft.com. The Handbook tab lists them all.
- Use a separate admin account for admin work, with its role switched on only when you need it.

**3. Users, groups and licences.** Each person is a user. Groups collect users so that access, apps and licences are given once to the group. Licences decide which services a person gets: a mailbox, Teams, Office apps, Intune.

> Think of it like this: A user is a staff pass, a group is a team list on the wall, and a licence decides which floors the pass opens.

- Group-based licensing: join the licence group, get the licence. Leave it, and the licence is freed.
- Microsoft 365 groups come with a mailbox, a SharePoint site and a team in Teams.
- Dynamic groups add people automatically from their details, such as their department.

**4. How a sign-in works.** Every sign-in goes through the same steps: who are you, prove it, are you allowed in from here, on this device? Knowing the steps is how you read a sign-in log.

> Think of it like this: Reception checks your name, your pass, and whether your visit is allowed today, every time you come in.

- The sign-in log records each step with an error code when something fails.
- Tokens keep people signed in, renewed quietly in the background.
- Revoking sessions throws those tokens away, which is why leavers need it.

**5. MFA: weakest to strongest.** Multifactor authentication adds a second proof after the password. Not all methods are equal: some can be stolen by moving a phone number, others cannot even be phished.

> Think of it like this: A password is a key that can be copied. A passkey is a key that only fits the real door, and does not work on a fake one.

- Text messages and voice calls follow the phone number, so SIM swaps steal them.
- Microsoft Authenticator asks you to type a number shown on the sign-in screen: number matching stops "tired tap" approvals.
- Passkeys and Windows Hello for Business are phishing-resistant.

**6. Conditional Access: if this, then that.** Conditional Access looks at each sign-in, who, what app, which device, from where, and decides: let them in, ask for MFA, require a healthy device, or block.

> Think of it like this: A smart door that lets staff in with a badge, asks visitors for ID, and only lets the cleaners into certain rooms after hours.

- Policies are built in report-only first, then switched on.
- Two break-glass accounts are left out of every policy, in case a mistake locks everyone out.
- The sign-in log shows which policies applied to each sign-in.

**7. Devices: joined, managed, protected.** Company laptops are joined to Entra ID and managed by Intune, which delivers settings, apps and security. Personal phones are usually not managed at all: instead, the work apps on them are protected.

> Think of it like this: A company laptop is a company car you service. A personal phone is someone's own car: you only lock the company briefcase inside it.

- New laptops arrive through Windows Autopilot: out of the box, one sign-in, ready.
- Entra joined is the modern default. Hybrid joined is for companies still tied to on-premises Active Directory.
- App protection keeps company data inside Outlook, Teams and OneDrive on personal phones.

**8. Compliance: is this device healthy?.** A compliance policy checks things like encryption, Windows version and antivirus. Conditional Access then lets only compliant devices reach company data.

> Think of it like this: An MOT for laptops: pass, and you can drive on company roads.

- Compliance checks; configuration profiles set. Different jobs.
- A grace period stops people being blocked the moment something slips.
- BitLocker is checked at boot, so a restart is often the fix.

**9. Apps: required or available.** Intune installs apps in two ways: required apps install by themselves, available apps wait in Company Portal for people to choose.

> Think of it like this: Required is the desk that comes with a chair. Available is the stationery cupboard: help yourself.

- Required works with user or device groups. Available is for user groups.
- Win32 apps must install silently, because nobody can click "Next" on an Intune install.
- Microsoft 365 Apps has its own app type in Intune.

**10. Updates: rings and deadlines.** Microsoft releases Windows security updates every month on Patch Tuesday. Update rings release them to a small group first, then everyone, and deadlines make sure they actually install.

> Think of it like this: A tasting menu: the pilot tries each dish first, and the kitchen only serves everyone once nobody is ill.

- Pilot at 0 days, early after a few days, broad after about a week.
- Deadlines force the install; a grace period protects people back from leave.
- A new Windows 11 version arrives every autumn.

**11. Mail, files and sharing.** Exchange handles mail, SharePoint holds team files, OneDrive holds personal files, and Teams brings them together. Sharing links decide who outside can open a file.

> Think of it like this: An "Anyone" link is leaving the file on a park bench. "Specific people" is posting it, signed for.

- Shared mailboxes need no licence below 50 GB; people get Full Access to read and Send As to reply.
- Every team in Teams has a SharePoint site behind it.
- The safe default link is "Specific people".

**12. The rhythm of the job.** Around the tickets there is a rhythm: daily checks, weekly reviews, Patch Tuesday every month, access reviews every quarter, and the Windows upgrade every year.

> Think of it like this: Like running a garden: a little every day, a bigger job each season, and a plan for the year.

- Read Service health and the Message center every day.
- Most of the job repeats, so write runbooks, and automate what you can.
- The Day to day tab has the runbooks.

### Six guided lessons

Each lesson opens the right tab with a lesson bar at the top: the step to do now, a tip, and a "Show me this step" button that fills it in for you.

#### Lesson 1: Create your first user

_In the Identity tab._ Every job in Microsoft 365 starts with a person. Set up a new starter properly, one page of the form at a time.

1. Basics: set the user principal name to priya.shah@contoso.co.uk and the display name to Priya Shah. _The UPN is how she signs in. It uses the company domain, in the house format._
2. Still on Basics: auto-generate the password. _Nobody needs to know it: she will sign in with a Temporary Access Pass._
3. Properties: job title Finance Analyst, department Finance, manager Tom Hughes, usage location United Kingdom. _Department drives a dynamic group, so spell it exactly._
4. Assignments: licence through the LIC-M365-E3 group, plus the Finance Team and Finance mailbox groups only. _Untick VPN users and IT Admins: her role needs neither._
5. First sign-in: a one-time Temporary Access Pass from Monday 08:00, lasting 8 hours, handed over by Tom. _She uses it once to set up Authenticator and a passkey._
6. Open Review + create and press Create. _If Create is greyed out, a red problem is left: press Fix next to it._

> What you learnt: A clean joiner: the right name, a group licence, only the access the role needs, and no password ever sent.

#### Lesson 2: Your first compliance policy

_In the Devices tab._ Compliance decides which laptops count as safe enough to reach company data. Define it for Contoso's Windows laptops.

1. Device Health: require BitLocker, Secure Boot and code integrity. _These are checked by Windows at every boot._
2. Device Properties: minimum OS version 10.0.26100, which is Windows 11, version 24H2. _Anything older is out of support for Enterprise._
3. System Security: require the TPM, and tick all five Defender and firewall checks.
4. Defender for Endpoint: turn the connector on, and set the machine risk score to Medium. _A device with an active threat then loses access until it is clean._
5. Actions for noncompliance: 1 day of grace with an email, and devices with no policy count as Not compliant.
6. Assign it to All users, then open Review + create and press Create.

> What you learnt: You defined compliant. Conditional Access can now say "compliant devices only", and mean something.

#### Lesson 3: Deploy Microsoft 365 Apps

_In the Apps tab._ Office is the app everyone uses. Deploy it to every Windows laptop the modern way.

1. Configure app suite: Word, Excel, PowerPoint, Outlook, OneNote and Teams. Untick Access, Publisher and Skype for Business. _Publisher reached end of support in October 2026, and Skype for Business Online was retired in 2021._
2. Properties: 64-bit, Monthly Enterprise Channel, latest version.
3. Still on Properties: remove the old MSI versions of Office, accept the licence terms for users, and no shared computer activation.
4. Assignments: required for All devices.
5. Open Review + create and press Create.

> What you learnt: Microsoft 365 Apps, 64-bit, on a predictable monthly channel, replacing old Office cleanly.

#### Lesson 4: Set up a shared mailbox

_In the Collaboration tab._ The most common Microsoft 365 request of all. Do it once properly and the tickets that follow disappear.

1. Basics: display name Accounts Payable, address invoices@contoso.co.uk.
2. Permissions: Full Access and Send as for Aisha, Ben and Chloe only, with automapping on. _Give them to people directly: automapping does not work through groups._
3. Sent items and sign-in: copy sent items to the mailbox, block sign-in, and no licence.
4. Open Review + create and press Create.

> What you learnt: Full Access to read it, Send as to reply from it, sent items kept together, and no back door.

#### Lesson 5: Least privilege for the service desk

_In the Admin roles tab._ The service desk has User Administrator, which is too much in some ways and not enough in others. Give them exactly what the job needs.

1. Remove User Administrator from the Service desk. _Find the Service desk card and press Remove next to it._
2. Add Helpdesk Administrator and Authentication Administrator for the Service desk: Directory scope, Active. _Passwords, MFA resets and BitLocker keys, for non-admin users only._
3. Add the Help Desk Operator Intune role for the Service desk, so they can sync and restart laptops.
4. Check the Service desk card: every job should now have a tick. _Use "Can they do it?" to see which role allows each job._
5. Now the Manchester IT coordinator: add Helpdesk Administrator scoped to the Manchester staff administrative unit, and remove User Administrator. _Administrative units limit a role to the people in them._

> What you learnt: The smallest role that does the job, scoped as tightly as it can be. That is least privilege.

#### Lesson 6: Your first PowerShell commands

_In the PowerShell lab tab._ PowerShell does the same jobs as the admin centres, for one person or a thousand. Two commands to start: connect, then look someone up.

1. Task "Connect to Microsoft Graph": type the command and press Run and check. _Stuck? Press Show a hint, or Show an answer and read it before you run it._
2. Pick the task "Look up a user", and run it. _Get-MgUser only returns a few properties unless you ask for more with -Property._

> What you learnt: Connect-MgGraph with only the scopes you need, then Get-MgUser. Every Graph job starts the same way.

## 2. Beginner

Service desk and 2nd line. You can find your way round: now do the everyday jobs on your own, with the checks to guide you.

**By the end of this stage you can** handle joiners, leavers, shared mailboxes, lost devices and MFA resets on your own, read a sign-in log, and fix the most common tickets.

**Read** ([academy notes](academy.md)): What a Modern Workplace engineer does; Identity in plain English: users, groups and licences; How a sign-in works: MFA and Conditional Access; Managing devices with Intune; Mail, files and meetings; Tickets, priorities and SLAs; Guests and external sharing; Passwords, resets and passkeys; Groups that manage themselves; How email finds its way; Shared mailboxes, lists and rooms; Remote support, done safely; Windows on day one: OneDrive and Windows Hello.

**Build** ([missions](missions.md)): A new starter on Monday; No password, ever; He leaves at 5pm; Stop the password calls; Name them so we can find them; Patched before first use; Not blocked for a restart; Keep the keys; Left in a taxi; Make it silent; Office for everyone; Jailbroken phones and iCloud; Why does it never fix anything?; Who paused the updates?; The ring is holding it back; invoices@; Guests who never leave; A stranger in the all-staff meeting; Teams was left out; Right size, right place; The service desk can do its job; Your first Graph commands; Stop the password reset calls; Laptops that group themselves; Only company devices; Never lose a Desktop again; Passwordless Windows; The Company Portal everywhere; Office on a predictable date; One address for the alerts; The bounce at 3am; A boardroom that books itself; Who deleted the folder?; Remote support with a log; First line on app tickets.

**Fix** ([fault tickets](fault-tickets.md)): Locked out after a holiday; MFA prompts she did not start; "I can't reset my own password"; Not compliant, but BitLocker is on; BitLocker recovery screen after an update; Cannot enrol a personal iPhone; The app is not in Company Portal; "I can't paste into WhatsApp"; Restarted in the middle of a client call; Shared mailbox not in Outlook; "My mailbox is full"; The client cannot open the shared file; The guest speaker cannot share their screen; OneDrive will not sync one folder; "My Cloud PC is slow"; No Teams meeting button in Outlook.

**Type** ([PowerShell](powershell.md)): Connect to Microsoft Graph; Look up a user; Connect to Exchange Online; Is this laptop joined?; Is the disk encrypted?; Install an app with winget; Which Windows version is this?; Is the IME running?; Find the IME logs.

**Troubleshoot on a laptop** ([IME lab](ime-lab.md)): Installed, but Intune says it failed; Everyone has the app except me; Nothing installs any more.

**Prove it in an interview** ([questions](interview-questions.md)): What is Microsoft Entra ID? What is the difference between a security group and a Microsoft 365 group? How does group-based licensing work, and why use it? A user says they cannot sign in. Talk me through your first steps. What is the difference between Full Access and Send As on a shared mailbox? Why is SMS a weak MFA method? What is the difference between Entra joined and hybrid joined? Tell me about a time you fixed a problem for a frustrated user.

## 3. Engineer

Modern Workplace or EUC engineer. You build and run the estate.

**By the end of this stage you can** build Autopilot, compliance, Conditional Access, Win32 apps, app protection, remediations, update rings and Cloud PCs, run the day-to-day runbooks, and script the routine jobs in PowerShell.

**Read** ([academy notes](academy.md)): Windows Autopilot and the first day; Packaging and deploying apps; Patching Windows the modern way; Protecting data on phones; PowerShell for Microsoft 365; Enrolling every kind of device; Apple devices in Intune; Targeting with groups and filters; App upgrades without tears; Microsoft Store apps and winget; The browser is the new front door; Defender Antivirus in practice; Drivers, firmware and Office updates; Windows Autopilot device preparation; Reading the logs on a Windows device; Exchange Online: tracing and fixing mail; Troubleshooting Win32 apps with the IME.

**Build** ([missions](missions.md)): Fix a copy-and-paste joiner; Keep it for legal; MFA for everyone, safely; Every app, not just Office; Off text messages; Laptops straight to people's homes; Ready on the first morning; Define compliant; One password opens every laptop; In the right order; Package it properly; Excel keeps crashing on the big model; Retire the retired apps; Own phones, company data protected; Fix it before they call; Ring 3, Broad; Move to 26H2 in waves; Replies go from my own address; Everyone can read supplier bank details; No more Anyone links; Clients must still join; Recordings for ever; Card numbers stay in; Confidential means the firm only; AutoSave is off on Confidential files; Cloud PCs for contractors; A host pool for the call centre; The bill doubled; Too many Global Administrators; One office only; Who can rotate the LAPS password?; A shared mailbox from PowerShell; A leaver from PowerShell; Device detective; Guests on our terms; The mother's maiden name problem; The server that got the laptop build; Licences by group; The loan pool and the limit; Sixty iPhones on Monday; Backed up on paper only; PIN rules people can live with; The antivirus policy the auditor wants; Surface Laptops only; Laptops with no hardware hash; Error 0x800704EC; Version 5.0 for 900 laptops; A browser that blocks phishing; A zero-day on Tuesday; Drivers on our timetable; Up to date, according to Office; Two meetings, one room; After the phishing run; A warning on every outside email; Chat with partners, not strangers; Seven years, then gone; The manager is sure it was Tom; Profiles that follow people; The scaling plan that does nothing; Global Administrator to share a screen; A bad week for app packaging; It worked for IT; IME first aid from PowerShell.

**Fix** ([fault tickets](fault-tickets.md)): Blocked on her new iPad; "You cannot get there from here" in another country; New starter has no mailbox; Autopilot fails with 0x80180014; Autopilot error 80180018; Not compliant after a long holiday; Stuck at "Apps (1 of 4 installed)"; Company Portal shows the wrong person's apps; Installed successfully, but not detected (0x87D1041C); Win32 app fails with 0x80070643; Microsoft 365 Apps fails on older laptops; Half the laptops missed this month's patch; The feature update policy is ignored; Windows 10 laptops still in the estate; The scanner stopped emailing scans; Replies come from my address, not invoices@; Our emails land in clients' junk folders; Where did the supplier's email go?; DLP blocked a legitimate email; The partner cannot open a Confidential file; Cloud PCs fail to provision; Temporary profile in Azure Virtual Desktop; An Outlook add-in vanished.

**Type** ([PowerShell](powershell.md)): Block a leaver's sign-in; End every session; Give Full Access to a shared mailbox; Give Send As; Keep sent items together; Convert a leaver's mailbox; Set an automatic reply; Collect Autopilot logs; Read a LAPS password; Sync a device now; Package a Win32 app; Pull one app out of AppWorkload.log; Make the IME check in now.

**Troubleshoot on a laptop** ([IME lab](ime-lab.md)): The VPN update failed, but installed; Fails with 1603, only on new laptops; The upgrade fails on half the team; It only installs for admins; Fixed, but it will not try again; The script that should keep the printer; The remediation that never remediates.

**Run the day to day** ([runbooks](runbooks.md)): New starter; Leaver; Shared mailbox request; Lost phone or new phone: MFA; Access to a team or SharePoint site; Deploy a new Win32 app; A device is not compliant; Lost or stolen device; BitLocker key or LAPS password; Patch Tuesday; An email never arrived; A compromised account; Licence clean-up; Rebuild or hand on a laptop; Guest access request; A Conditional Access change; A Win32 app failed to install; Make a failed Win32 app retry now; A script or remediation did not do its job.

**Prove it in an interview** ([questions](interview-questions.md)): What is Conditional Access, and how would you roll out a new policy? What are break-glass accounts and how do you protect them? How do you offboard a leaver properly? What is a Temporary Access Pass and when would you use it? Explain Windows Autopilot. What is the difference between a compliance policy and a configuration profile? A laptop says it is not compliant but BitLocker is on. Why? How do you troubleshoot an Autopilot failure? Walk me through packaging a Win32 app for Intune. An app shows as installed but users do not have it. Why? What are Intune Remediations? Which update channel would you choose for Microsoft 365 Apps, and why? How do you design update rings? A bad update is breaking printing in your pilot ring. What do you do? How do you find out what happened to an email? Why do our emails land in junk at other companies? How would you control external sharing in SharePoint and OneDrive? What is Windows LAPS and how do you set it up with Intune? What are attack surface reduction rules? What is the difference between Windows 365 and Azure Virtual Desktop? What is FSLogix and why does pooled VDI need it? How do you disable a user and end their sessions in PowerShell? How would you find every user without MFA registered? A new starter's laptop gets stuck at "Setting up apps" for an hour. What do you do? Teams says a user's device is not compliant. How do you help? Tell me about a change that went wrong and what you learnt. A Win32 app shows Failed in Intune, but the user says it is installed. How do you troubleshoot it? Where are the Intune Management Extension logs, and which do you open first? A user fixed the cause of a failed install, but Intune will not try again. Why, and what do you do?

## 4. Senior

Senior engineer or team lead. You harden, troubleshoot the hard ones and protect the data.

**By the end of this stage you can** harden Windows with LAPS, BitLocker and attack surface reduction, design admin roles with PIM, investigate a compromised account, run Windows upgrades, and tune DLP and labels with evidence.

**Read** ([academy notes](academy.md)): Hardening Windows; Admin roles and privileged access; Troubleshooting like a senior engineer; Data protection with Microsoft Purview; Responding to a compromised account; Life without local admin; Emergency patching and hotpatch; Retention, holds and legal requests; Investigating with the audit log; Teams governance and external collaboration; Certificates, Wi-Fi and Cloud PKI; Managing Macs with Intune; Scripts and remediations: exit codes, context and 64-bit.

**Build** ([missions](missions.md)): A leaver going to a competitor; The managing partner wants an exception; Passkeys and safe recovery; Why is Autopilot ignoring the new laptops?; One app blocks every new starter; Let Defender decide; Stop booby-trapped documents without breaking Finance; Working again by 3pm; Reported installed, still on 4.1; The June 2026 retirement; Safe at scale; Restarted in the middle of a client call; Upgraded, and the sound stopped; Only our partners; Blocked by every invoice; "Any authenticated user"; Provisioning keeps failing; A blank profile every morning; Just in time, with PIM; Where did that email go?; Autopilot and LAPS from the shell; Tenant settings from the shell; A personal Gmail in the client team; Six licences paying for nothing; Before the next batch ships; The developers' exclusions; Installed everywhere, reported nowhere; Stuck on "Installing required apps"; 900 successes, 900 old versions; The extension that read the CRM; Expedited to the wrong people; The empty driver report; A month of forwarded mail; The banner nobody reads; The supplier who was not; A policy that keeps nothing; Admin rights without admins; Local admin by another name; A day's work at sign-out; Stop paying for empty desktops; Scripts that lie.

**Fix** ([fault tickets](fault-tickets.md)): Signed in from abroad, with MFA satisfied; Hybrid joined laptop stuck in "Pending"; No LAPS password to read; A remediation that "recurs" every day; App protection not applying to a personal phone; The new Windows version will not install on some laptops; Hotpatch does not apply on some devices; The finance director is sending odd invoices; A team with no owner; A Finance macro is blocked; "No resources available" at shift start.

**Type** ([PowerShell](powershell.md)): Issue a Temporary Access Pass; Who has not registered MFA?; Read someone's sign-ins; Trace a missing email; Hunt for hidden inbox rules; Remove the attacker's rule; Register a laptop with Autopilot; Turn off Anyone links; Make outsiders wait in the lobby; Find an app's keys and its GRS entry; Clear the GRS wait.

**Troubleshoot on a laptop** ([IME lab](ime-lab.md)): Every download fails at one office; Installing for an hour, then failed; Fixing healthy laptops every morning; The detection script works, but not in Intune.

**Least privilege** ([admin roles](admin-roles.md)): every job possible, no risks left.

**Prove it in an interview** ([questions](interview-questions.md)): How would you move a company to passwordless sign-in? A user's sign-in log shows success from another country with "MFA satisfied by claim in the token". What happened and what do you do? How would you handle a lost company laptop? How do you remove local admin rights without stopping people working? How do you protect company data on personal phones? What is Windows Autopatch and when would you use it? How do you plan a Windows 11 feature update across the estate? What changes at the end of December 2026 for SMTP AUTH, and what do you do? How do you investigate a suspected business email compromise? How do sensitivity labels differ from DLP? Explain Privileged Identity Management. How would you give a partner MSP access to your tenant? Users say their Cloud PC is slow. How do you investigate? How should a scheduled PowerShell script authenticate to Microsoft 365? The CEO asks to be excluded from MFA. How do you respond? You pushed a policy and 300 laptops broke. What now? How do you keep up with Microsoft 365 changes? An MSI fails with 1603 on some laptops and not others. Talk me through it. A remediation runs every day but never fixes anything. What do you check?

## 5. Architect

You design the whole estate, and can defend every decision.

**By the end of this stage you can** design a Zero Trust baseline, the first-day experience, a patching service, data protection and the desktop strategy, and answer architect-level interview questions with confidence.

**Read** ([academy notes](academy.md)): Designing Zero Trust for Microsoft 365; Cloud PCs, VDI and the future desktop; Running the service: change, licences and the roadmap; Licensing strategy after the July 2026 changes; Designing pooled desktops; From hybrid to cloud-native identity; Designing passwordless and phishing-resistant MFA; Measuring the estate; Getting data ready for Copilot.

**Build** ([missions](missions.md)): A Zero Trust baseline; The perfect first day; A patching service you can defend; Data that stays in; Bring your own phone; Desktops anywhere; A leaver process that never fails; Least privilege, everywhere; Stop the next invoice fraud; An endpoint baseline the insurer accepts; A mobile fleet done properly; Run the call centre for less; Every update under control; Identity hygiene before the audit; App delivery that works on day one.

**Troubleshoot on a laptop** ([IME lab](ime-lab.md)): New starters stuck at the apps step.

**Prove it in an interview** ([questions](interview-questions.md)): How would you design Conditional Access for a 2,000-person company? How would you move a company from on-premises AD and Group Policy to cloud-native management? When would you choose Windows 365, Azure Virtual Desktop or physical laptops? What does a good Modern Workplace roadmap include? How do you get the business to accept a security change people will notice?

