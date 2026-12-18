# 8/24 Elite Modern Workplace Academy: missions

Names follow the UK version of the academy (contoso.co.uk, London and Manchester). Switch the academy to the US for contoso.com.

86 client briefs, from service desk to architect. Start a mission in the Missions tab, work in the tab it names, and the checklist ticks itself. Hints and worked solutions are in the academy. [Back to the documents](README.md).

| Level | Missions |
|---|---|
| Beginner | 22 |
| Engineer | 34 |
| Senior | 22 |
| Architect | 8 |

## Beginner (22)

| # | Mission | Where | Client |
|---|---|---|---|
| 1 | A new starter on Monday | Identity | Accountancy firm, London, 80 staff |
| 2 | No password, ever | Identity | Architecture practice, Manchester, 45 staff |
| 3 | He leaves at 5pm | Identity | Estate agents, London, 60 staff |
| 4 | Stop the password calls | Identity | School trust, Manchester, 400 staff |
| 5 | Name them so we can find them | Devices | Housing association, Manchester, 260 staff |
| 6 | Patched before first use | Devices | Care provider, London, 900 staff |
| 7 | Not blocked for a restart | Devices | Marketing agency, London, 40 staff |
| 8 | Keep the keys | Devices | Solicitors, Manchester, 35 staff |
| 9 | Left in a taxi | Devices | Property developer, London, 50 staff |
| 10 | Make it silent | Apps | Accountancy firm, London, 80 staff |
| 11 | Office for everyone | Apps | Charity, London, 220 staff |
| 12 | Jailbroken phones and iCloud | Apps | Estate agents, London, 60 staff |
| 13 | Why does it never fix anything? | Apps | School trust, Manchester, 400 staff |
| 14 | Who paused the updates? | Updates | Dental group, London, 12 practices |
| 15 | The ring is holding it back | Updates | Charity, London, 220 staff |
| 16 | invoices@ | Collaboration | Logistics company, London, 300 staff |
| 17 | Guests who never leave | Collaboration | Architecture practice, Manchester, 45 staff |
| 18 | A stranger in the all-staff meeting | Collaboration | School trust, Manchester, 400 staff |
| 19 | Teams was left out | Security & data | Retailer, London, 600 staff |
| 20 | Right size, right place | Cloud PC & VDI | Marketing agency, London, 40 staff |
| 21 | The service desk can do its job | Admin roles | Housing association, Manchester, 260 staff |
| 22 | Your first Graph commands | PowerShell lab | Accountancy firm, London, 80 staff |

### A new starter on Monday

_Beginner, Identity. Accountancy firm, London, 80 staff._

HR sent the ticket at 4pm on Friday: Priya Shah starts on Monday as a Finance Analyst. Set her up the way the firm's checklist says: company address, the right department and usage location, a group licence, and no admin rights.

The brief:

- Sign-in name on the company domain
- Department exactly Finance
- Usage location United Kingdom
- Licence through the licence group
- No IT Admins membership
- User created

> Department and usage location look like admin trivia, but they drive dynamic groups and licensing.

### No password, ever

_Beginner, Identity. Architecture practice, Manchester, 45 staff._

The practice's auditor found new starters' passwords in personal inboxes. Onboard Priya with a Temporary Access Pass instead: valid only on her first morning, used once, and handed over in person.

The brief:

- Auto-generated password
- A Temporary Access Pass
- Starts Monday 08:00, one-time use
- Not sent by email
- User created

> A Temporary Access Pass turns day one into passwordless setup: Authenticator, a passkey, Windows Hello.

### He leaves at 5pm

_Beginner, Identity. Estate agents, London, 60 staff._

Jordan's last day is today. Lock him out at 5pm, end every session, convert his mailbox so his manager can pick up his clients, and do not lose anything.

The brief:

- Sign-in blocked
- Sessions revoked
- Mailbox converted to shared
- Amira has Full Access
- Offboarded

> Blocking sign-in stops new sign-ins; revoking sessions ends the ones he already has. You need both.

### Stop the password calls

_Beginner, Identity. School trust, Manchester, 400 staff._

Forgotten passwords are a third of the desk's calls every September. Let staff reset their own, safely.

The brief:

- Self-service reset for all
- Two methods to reset
- Saved

> Self-service reset with two methods takes the most common call off the desk.

### Name them so we can find them

_Beginner, Devices. Housing association, Manchester, 260 staff._

Every laptop is called DESKTOP-something, and the desk spends ages working out which is which. Add a name template the desk can match to the sticker.

The brief:

- A valid name template with the serial number

> CTS-%SERIAL% matches the sticker. Keep it to 15 characters.

### Patched before first use

_Beginner, Devices. Care provider, London, 900 staff._

Laptops sit in a warehouse for months and reach staff behind on security updates. Install this month's quality update during setup, with a time limit that suits home broadband.

The brief:

- Quality updates during setup
- A sensible time limit

> Quality updates during setup add a few minutes and save weeks of exposure.

### Not blocked for a restart

_Beginner, Devices. Marketing agency, London, 40 staff._

Staff are locked out of Teams the moment a check fails, even when all they need is a restart. Give them a day's grace and tell them what to do.

The brief:

- Grace period of a day or so
- An email to the user

> Grace periods and emails turn compliance from a wall into a nudge.

### Keep the keys

_Beginner, Devices. Solicitors, Manchester, 35 staff._

A partner was stuck at the BitLocker recovery screen and there was no key anywhere. Make sure every key is stored, and replaced after it is used.

The brief:

- Recovery information saved to Entra ID
- Recovery password rotation on

> No stored key, no laptop. Rotation means a key read out over the phone stops working.

### Left in a taxi

_Beginner, Devices. Property developer, London, 50 staff._

The finance director left her laptop and phone in a taxi. Close her account to them, wipe the laptop when it next connects, and wipe the company data from her phone.

The brief:

- Sessions revoked
- Laptop wipe
- Device record kept
- App selective wipe on the phone
- Actions sent

> Account first, then data. Keep the device record: without it, no wipe can reach the laptop.

### Make it silent

_Beginner, Apps. Accountancy firm, London, 80 staff._

The expenses app times out on every laptop after an hour. Make the install and uninstall silent.

The brief:

- Silent install with no restart
- Silent uninstall
- Created

> Intune installs run unseen. Anything that waits for a click waits for ever.

### Office for everyone

_Beginner, Apps. Charity, London, 220 staff._

Deploy Microsoft 365 Apps to every laptop, replacing old Office 2016.

The brief:

- The core apps
- 64-bit
- Old MSI Office removed
- All devices
- Created

> Remove the MSI Office or the install fails. It is the most common Office deployment error.

### Jailbroken phones and iCloud

_Beginner, Apps. Estate agents, London, 60 staff._

One negotiator jailbroke his phone, and everyone's company mail is in their iCloud backups. Close both.

The brief:

- Jailbroken phones blocked or wiped
- No backups of company data

> A jailbroken phone has no reliable app isolation, so company data must not live there.

### Why does it never fix anything?

_Beginner, Apps. School trust, Manchester, 400 staff._

The remediation reports "Without issues" on every device, yet the problem is everywhere. Find out why.

The brief:

- A detection script that exits 1 when the problem exists

> What a script prints is for you. The exit code is for Intune.

### Who paused the updates?

_Beginner, Updates. Dental group, London, 12 practices._

The quality update report shows the Broad ring has not patched for a month. Someone paused it and nobody wrote down why.

The brief:

- Updates resumed

> A pause is a tool for a bad update, with a reason recorded. It ends by itself after 35 days.

### The ring is holding it back

_Beginner, Updates. Charity, London, 220 staff._

The feature update policy says 26H2, but the update rings still defer feature updates for a year. Line them up.

The brief:

- Ring feature deferral set to 0

> One place decides the version: the feature update policy. Ring deferrals should be 0.

### invoices@

_Beginner, Collaboration. Logistics company, London, 300 staff._

Accounts Payable needs a shared mailbox for supplier invoices, read and answered by the three clerks.

The brief:

- Company address
- Full Access for the clerks
- Send as for the clerks
- Automapping
- Created

> Full Access to read, Send as to reply. Two permissions, always.

### Guests who never leave

_Beginner, Collaboration. Architecture practice, Manchester, 45 staff._

Contractors from projects finished years ago can still open the sites. Make guest access expire.

The brief:

- Guest access expires within 180 days

> Expiry turns forgotten access into a renewal decision.

### A stranger in the all-staff meeting

_Beginner, Collaboration. School trust, Manchester, 400 staff._

A forwarded invite let someone from outside straight into the all-staff briefing. Make outsiders and callers wait in the lobby, and stop anyone starting meetings without you.

The brief:

- Only your people bypass the lobby
- Callers wait too
- Anonymous people cannot start meetings
- Saved

> The lobby is the bouncer. Decide who walks past it.

### Teams was left out

_Beginner, Security & data. Retailer, London, 600 staff._

Card numbers are being pasted into Teams chats with guests, and nobody hears about the big matches.

The brief:

- Teams included
- Alerts on

> Data leaves through every channel, including chat.

### Right size, right place

_Beginner, Cloud PC & VDI. Marketing agency, London, 40 staff._

The Cloud PCs are huge and in another country. Size them for office work, near the people using them.

The brief:

- 2 vCPU and 8 GB
- In United Kingdom

> Right-size from what people do. Bigger is not faster if the network is the bottleneck.

### The service desk can do its job

_Beginner, Admin roles. Housing association, Manchester, 260 staff._

The desk has User Administrator, which resets passwords but cannot reset MFA, read BitLocker keys or sync laptops. Give them the right roles instead.

The brief:

- User Administrator removed from the desk
- Every desk job possible

> Helpdesk Administrator, Authentication Administrator and the Intune Help Desk Operator: the desk's toolkit.

### Your first Graph commands

_Beginner, PowerShell lab. Accountancy firm, London, 80 staff._

Connect to Microsoft Graph and look up a user, the start of every scripted job.

The brief:

- Connect to Graph
- Look up a user

> Ask only for the scopes you need, and ask for properties explicitly.

## Engineer (34)

| # | Mission | Where | Client |
|---|---|---|---|
| 1 | Fix a copy-and-paste joiner | Identity | Logistics company, London, 300 staff |
| 2 | Keep it for legal | Identity | Insurance broker, Manchester, 150 staff |
| 3 | MFA for everyone, safely | Identity | Charity, London, 220 staff |
| 4 | Every app, not just Office | Identity | Software house, Manchester, 90 staff |
| 5 | Off text messages | Identity | Dental group, London, 12 practices |
| 6 | Laptops straight to people's homes | Devices | Consultancy, London, 180 staff, all hybrid working |
| 7 | Ready on the first morning | Devices | Accountancy firm, London, 80 staff |
| 8 | Define compliant | Devices | Financial adviser network, London, 250 staff |
| 9 | One password opens every laptop | Devices | Local council, Manchester, 1,100 staff |
| 10 | In the right order | Devices | Pharmacy chain, Manchester, 30 branches |
| 11 | Package it properly | Apps | Training provider, Manchester, 150 staff |
| 12 | Excel keeps crashing on the big model | Apps | Investment manager, London, 70 staff |
| 13 | Retire the retired apps | Apps | Housing association, Manchester, 260 staff |
| 14 | Own phones, company data protected | Apps | Recruitment agency, London, 120 staff |
| 15 | Fix it before they call | Apps | Care provider, London, 900 staff |
| 16 | Ring 3, Broad | Updates | Engineering firm, Manchester, 350 staff |
| 17 | Move to 26H2 in waves | Updates | Local council, Manchester, 1,100 staff |
| 18 | Replies go from my own address | Collaboration | Accountancy firm, London, 80 staff |
| 19 | Everyone can read supplier bank details | Collaboration | Manufacturer, Manchester, 500 staff |
| 20 | No more Anyone links | Collaboration | Law firm, London, 140 staff |
| 21 | Clients must still join | Collaboration | Consultancy, London, 180 staff |
| 22 | Recordings for ever | Collaboration | Care provider, London, 900 staff |
| 23 | Card numbers stay in | Security & data | Payroll bureau, London, 90 staff |
| 24 | Confidential means the firm only | Security & data | Law firm, London, 140 staff |
| 25 | AutoSave is off on Confidential files | Security & data | Charity, London, 220 staff |
| 26 | Cloud PCs for contractors | Cloud PC & VDI | Software house, Manchester, 90 staff |
| 27 | A host pool for the call centre | Cloud PC & VDI | Contact centre, London, 120 agents |
| 28 | The bill doubled | Cloud PC & VDI | Contact centre, London, 120 agents |
| 29 | Too many Global Administrators | Admin roles | Financial adviser network, London, 250 staff |
| 30 | One office only | Admin roles | Retailer, London, 600 staff |
| 31 | Who can rotate the LAPS password? | Admin roles | Logistics company, London, 300 staff |
| 32 | A shared mailbox from PowerShell | PowerShell lab | Logistics company, London, 300 staff |
| 33 | A leaver from PowerShell | PowerShell lab | Recruitment agency, London, 120 staff |
| 34 | Device detective | PowerShell lab | Engineering firm, Manchester, 350 staff |

### Fix a copy-and-paste joiner

_Engineer, Identity. Logistics company, London, 300 staff._

A colleague set Priya up "the same as Ben", who was in IT before he moved to Finance. She now has admin rights, VPN and a direct licence, and the department is spelt wrong. Fix it before Monday.

The brief:

- No IT Admins
- No VPN users
- Licence through the group
- Department fixed for the dynamic group
- Nothing red

> "Same as Ben" is how access spreads. Build from what the role needs, not from someone else's history.

### Keep it for legal

_Engineer, Identity. Insurance broker, Manchester, 150 staff._

A junior admin has the leaver form set to delete the user and remove the licence. Legal must keep his mail for 7 years and his manager needs it now. Fix the plan before anyone presses the button.

The brief:

- Converted, not deleted
- Kept by retention or a hold
- Licence removed only after converting
- Nothing red
- Offboarded

> Removing the licence from a user mailbox deletes it after 30 days. Convert to shared first, then unlicense.

### MFA for everyone, safely

_Engineer, Identity. Charity, London, 220 staff._

The trustees want MFA for everyone after a phishing scare. Build the policy without locking anyone out: everyone included, the break-glass accounts excluded, and report-only first.

The brief:

- All users
- Break-glass excluded, nobody else
- Require MFA
- Report-only
- Created

> Report-only, then read the sign-in logs, then on. The break-glass exclusion is the one exception you always keep.

### Every app, not just Office

_Engineer, Identity. Software house, Manchester, 90 staff._

The MFA policy only covers Office 365, so the Azure portal and the admin centres open with a password. Widen it to every resource and block legacy authentication.

The brief:

- All resources
- Legacy authentication blocked

> Attackers go for the admin portals. "All resources" covers them.

### Off text messages

_Engineer, Identity. Dental group, London, 12 practices._

A practice manager lost access after a SIM swap. Move everyone to Microsoft Authenticator, switch off SMS and voice, and nudge the people still on them.

The brief:

- Authenticator on
- SMS off
- Voice off
- A registration campaign
- Saved

> Phone-number methods follow the number, not the person. Apps and passkeys follow the person.

### Laptops straight to people's homes

_Engineer, Devices. Consultancy, London, 180 staff, all hybrid working._

From next month the supplier ships new laptops directly to staff. Build the Autopilot profile so a laptop goes from box to desktop with one sign-in.

The brief:

- User-driven, Entra joined
- Standard users
- Name template
- Assigned to the group tag
- Created

> Entra join plus user-driven Autopilot is the modern default: no domain, no VPN at setup.

### Ready on the first morning

_Engineer, Devices. Accountancy firm, London, 80 staff._

New starters reach the desktop with no Office and no VPN. Make the Enrollment Status Page wait for exactly the day-one apps.

The brief:

- Progress shown and use blocked
- Selected apps: Microsoft 365 Apps and the VPN, not SAP
- Assigned to Autopilot devices
- Created

> Wait for what people need to start work. Everything else can install in the background.

### Define compliant

_Engineer, Devices. Financial adviser network, London, 250 staff._

The FCA-style audit asks how you know a laptop is safe before it reaches client data. Build the Windows compliance policy that answers it.

The brief:

- BitLocker required
- A minimum OS version
- All five protection checks
- No compliance policy means not compliant
- Assigned to everyone
- Created

> Compliance plus Conditional Access is the answer to "how do you know the device is safe?".

### One password opens every laptop

_Engineer, Devices. Local council, Manchester, 1,100 staff._

The penetration testers used one local admin password, from the old image, to move across every laptop. Turn on Windows LAPS and take standing admin rights away.

The brief:

- Entra LAPS switched on
- LAPS backing up to Entra ID
- A sensible password age
- Administrators group replaced
- Created

> Windows LAPS gives every device its own rotating password. Two settings: the tenant switch and the policy.

### In the right order

_Engineer, Devices. Pharmacy chain, Manchester, 30 branches._

Last time a stolen laptop was wiped before anyone recorded anything, and the police and insurer had nothing to go on. Locate first, record, report, then wipe.

The brief:

- Locate the laptop
- Evidence recorded
- Security and data protection told

> Locate, record, report, wipe. A breach decision needs evidence.

### Package it properly

_Engineer, Apps. Training provider, Manchester, 150 staff._

Package Contoso Expenses for the whole company: silent, as System, restarts by return code, detected by product code, 64-bit only, required on all devices.

The brief:

- Silent install and uninstall
- Install as System
- Restart by return codes
- Detected by MSI or file version
- Not on 32-bit Windows
- Required for everyone
- Created

> Silent, System, detection, requirements, assignment: the five things every Win32 app gets right.

### Excel keeps crashing on the big model

_Engineer, Apps. Investment manager, London, 70 staff._

The analysts' models crash with "not enough resources", and features change under them every few weeks. Move to 64-bit on a predictable channel.

The brief:

- 64-bit
- Monthly Enterprise Channel

> 64-bit for big data; Monthly Enterprise for one predictable change a month.

### Retire the retired apps

_Engineer, Apps. Housing association, Manchester, 260 staff._

The Office policy still installs Skype for Business, Publisher and Access on every laptop. Install only what people use, Teams included.

The brief:

- No Skype for Business
- No Publisher
- No Access for everyone
- Teams included

> Skype for Business Online retired in 2021; Publisher reached end of support in October 2026.

### Own phones, company data protected

_Engineer, Apps. Recruitment agency, London, 120 staff._

Consultants want work email on their own iPhones without handing them to IT. Protect the data inside the apps instead.

The brief:

- The right apps
- Data shared only with managed apps
- Saving only to company storage
- Paste restricted
- A PIN
- Assigned to all users
- Created

> App protection manages the data, not the phone. That is why people accept it.

### Fix it before they call

_Engineer, Apps. Care provider, London, 900 staff._

An old tweak tool keeps disabling Windows Update on some laptops. Build a remediation that finds and fixes it, safely, on a pilot first.

The brief:

- Detection that exits 1 on the problem
- A safe fix
- Runs as SYSTEM, 64-bit
- On the pilot
- Created

> Detection exit 1 means "fix it". Exit 0 means "fine". Everything else is detail.

### Ring 3, Broad

_Engineer, Updates. Engineering firm, Manchester, 350 staff._

Build the Broad ring that most staff will be in: a week behind the pilot, deadlines that make patching happen, and fair warning before restarts.

The brief:

- 3 to 14 days deferral
- Not paused
- Deadlines on
- Restart warnings shown
- Only the Broad group
- Created

> Rings let the pilot find a bad update first. Deadlines close the tail.

### Move to 26H2 in waves

_Engineer, Updates. Local council, Manchester, 1,100 staff._

The change board approved Windows 11, version 26H2. Roll it out to the whole estate a group at a time, respecting safeguard holds.

The brief:

- 26H2
- Gradual, at least 3 days between groups
- Safeguard holds respected
- All Windows devices
- Created

> Gradual rollout and safeguard holds catch problems before they reach everyone.

### Replies go from my own address

_Engineer, Collaboration. Accountancy firm, London, 80 staff._

Suppliers reply to the clerks personally, and nobody can see what the others sent. Fix the permissions and the sent items.

The brief:

- Send as for the clerks
- Sent items copied to the mailbox

> Without Send as, a reply comes from the person. Without the sent items copy, it lives in their Sent Items only.

### Everyone can read supplier bank details

_Engineer, Collaboration. Manufacturer, Manchester, 500 staff._

An audit found All Staff has Full Access to the invoices mailbox, and its account can still be signed in to. Fix both before the fraud team finds out the hard way.

The brief:

- All Staff removed
- Sign-in blocked

> Invoice fraud starts with someone reading a real thread. Shared mailboxes need least privilege too.

### No more Anyone links

_Engineer, Collaboration. Law firm, London, 140 staff._

A client received a forwarded link that opened with no sign-in. Turn Anyone links off and make the safe link the default.

The brief:

- SharePoint: guests must sign in
- OneDrive no more open than SharePoint
- Specific people by default
- View by default
- Saved

> Defaults matter most: people pick the link that is already selected.

### Clients must still join

_Engineer, Collaboration. Consultancy, London, 180 staff._

After the lockdown, clients without Teams cannot join at all. Let them in through the lobby.

The brief:

- Anonymous join on
- Outsiders still wait in the lobby

> Secure and usable: let them join, make them wait.

### Recordings for ever

_Engineer, Collaboration. Care provider, London, 900 staff._

OneDrive is full of years of recordings with patients' names in them, and nobody can search what was said. Set expiry and turn transcription on.

The brief:

- Recordings expire after 120 days
- Transcription on

> Recordings are personal data. Keep them as long as needed, not for ever.

### Card numbers stay in

_Engineer, Security & data. Payroll bureau, London, 90 staff._

Stop card numbers and National Insurance numbers leaving the bureau. Teach people with tips for small amounts, block large ones, and simulate first.

The brief:

- Card numbers and National Insurance numbers
- Email, SharePoint, OneDrive and Teams
- Outside sharing only
- High volume blocked
- Simulation first
- Created

> Simulate, read the matches, tune, then turn on.

### Confidential means the firm only

_Engineer, Security & data. Law firm, London, 140 staff._

Create the Confidential label so a leaked document will not open outside the firm, and publish it to everyone.

The brief:

- Encryption
- Permissions assigned now
- All staff, co-author
- Published to everyone
- Created

> Encryption makes the protection travel with the file.

### AutoSave is off on Confidential files

_Engineer, Security & data. Charity, London, 220 staff._

People avoid the Confidential label because AutoSave stops and two people cannot edit together. Fix it, and recommend the label when card numbers appear.

The brief:

- Co-authoring on
- Auto-labelling recommends or applies

> If a label makes work harder, people avoid it. Co-authoring keeps encrypted files usable.

### Cloud PCs for contractors

_Engineer, Cloud PC & VDI. Software house, Manchester, 90 staff._

Twenty contractors start Monday on their own laptops. Give them Cloud PCs that are simple to run, current, and theirs only.

The brief:

- Entra join
- Microsoft hosted network
- Gallery image
- Standard users
- Only the contractors group
- Created

> Entra join on the Microsoft hosted network is the simplest Windows 365 there is.

### A host pool for the call centre

_Engineer, Cloud PC & VDI. Contact centre, London, 120 agents._

Build the pooled host pool the agents will share in shifts.

The brief:

- Pooled
- Multi-session image
- Enough hosts
- FSLogix profiles
- In the workspace and assigned
- Created

> Pooled plus multi-session plus FSLogix is the classic AVD design.

### The bill doubled

_Engineer, Cloud PC & VDI. Contact centre, London, 120 agents._

The hosts run all night with nobody on them, and the session limit is so high the scaling plan cannot work out capacity. Bring the cost down.

The brief:

- Scaling plan
- Start VM on Connect
- A realistic session limit

> Scaling plans need a realistic max session limit to do their sums.

### Too many Global Administrators

_Engineer, Admin roles. Financial adviser network, London, 250 staff._

Six accounts can be Global Administrator, including the auditor and an MSP from years ago. Bring it down, and fix the break-glass accounts.

The brief:

- No Global Administrator for the engineer, auditor or partner
- Global Reader for the auditor
- Break-glass: Global Administrator, active

> Under five Global Administrators, two of them break-glass. Everyone else gets a smaller role.

### One office only

_Engineer, Admin roles. Retailer, London, 600 staff._

The Manchester IT coordinator should reset passwords for Manchester staff, and nobody else. Today she has User Administrator over the whole company.

The brief:

- Helpdesk Administrator scoped to the Manchester administrative unit
- User Administrator removed

> Administrative units scope Entra roles to a set of people, like an office or a country.

### Who can rotate the LAPS password?

_Engineer, Admin roles. Logistics company, London, 300 staff._

The engineer used a LAPS password on a laptop and now needs to rotate it, but the button is missing even with Intune Administrator. Find out why and fix it.

The brief:

- The custom LAPS rotation role for the engineer
- Every engineer job possible

> "Rotate local admin password" is in no built-in Intune role. It needs a custom role.

### A shared mailbox from PowerShell

_Engineer, PowerShell lab. Logistics company, London, 300 staff._

Give Ben Full Access and Send as on invoices@, and keep sent items together, from Exchange Online PowerShell.

The brief:

- Full Access
- Send as
- Sent items copy

> Add-MailboxPermission, Add-RecipientPermission and Set-Mailbox: three cmdlets, three tickets closed.

### A leaver from PowerShell

_Engineer, PowerShell lab. Recruitment agency, London, 120 staff._

Block Jordan, end his sessions, convert his mailbox and set the automatic reply, all from the shell.

The brief:

- Account disabled
- Sessions revoked
- Mailbox converted
- Automatic reply

> Scripts make the leaver checklist the same every time.

### Device detective

_Engineer, PowerShell lab. Engineering firm, Manchester, 350 staff._

A laptop will not reach Microsoft 365. Check its join state and encryption, and collect the logs.

The brief:

- Join state checked
- BitLocker checked
- Logs collected

> dsregcmd /status, manage-bde -status and MdmDiagnosticsTool are the first three things to run.

## Senior (22)

| # | Mission | Where | Client |
|---|---|---|---|
| 1 | A leaver going to a competitor | Identity | Recruitment agency, London, 120 staff |
| 2 | The managing partner wants an exception | Identity | Law firm, London, 140 staff |
| 3 | Passkeys and safe recovery | Identity | Investment manager, London, 70 staff |
| 4 | Why is Autopilot ignoring the new laptops? | Devices | Retailer, London, 600 staff |
| 5 | One app blocks every new starter | Devices | Engineering firm, Manchester, 350 staff |
| 6 | Let Defender decide | Devices | Manufacturer, Manchester, 500 staff |
| 7 | Stop booby-trapped documents without breaking Finance | Devices | Construction group, London, 700 staff |
| 8 | Working again by 3pm | Devices | Media company, London, 220 staff |
| 9 | Reported installed, still on 4.1 | Apps | Logistics company, London, 300 staff |
| 10 | The June 2026 retirement | Apps | Law firm, London, 140 staff |
| 11 | Safe at scale | Apps | Retailer, London, 600 staff |
| 12 | Restarted in the middle of a client call | Updates | Consultancy, London, 180 staff |
| 13 | Upgraded, and the sound stopped | Updates | Media company, London, 220 staff |
| 14 | Only our partners | Collaboration | Investment manager, London, 70 staff |
| 15 | Blocked by every invoice | Security & data | Wholesaler, Manchester, 200 staff |
| 16 | "Any authenticated user" | Security & data | Investment manager, London, 70 staff |
| 17 | Provisioning keeps failing | Cloud PC & VDI | Engineering firm, Manchester, 350 staff |
| 18 | A blank profile every morning | Cloud PC & VDI | Contact centre, Manchester, 80 agents |
| 19 | Just in time, with PIM | Admin roles | Local council, Manchester, 1,100 staff |
| 20 | Where did that email go? | PowerShell lab | Wholesaler, Manchester, 200 staff |
| 21 | Autopilot and LAPS from the shell | PowerShell lab | Media company, London, 220 staff |
| 22 | Tenant settings from the shell | PowerShell lab | Law firm, London, 140 staff |

### A leaver going to a competitor

_Senior, Identity. Recruitment agency, London, 120 staff._

Jordan is joining a competitor and HR suspect he has been sending client lists to himself. Close every door, find the forwarding, keep the evidence, and take company data off his phone without touching his own.

The brief:

- Inbox rules and forwarding checked
- Password reset and methods deleted
- Selective wipe on his iPhone, not a full wipe
- Mail kept for legal
- Every rule green

> Evidence first: rules, sign-ins and audit logs. Then close the doors, then hand over. HR and legal decide what happens next.

### The managing partner wants an exception

_Senior, Identity. Law firm, London, 140 staff._

Last year the managing partner was excluded from MFA "temporarily". The cyber insurer's questionnaire asks whether every user has MFA. Remove the exception, keep the break-glass accounts out, and close legacy sign-in.

The brief:

- No executive exception
- Break-glass still excluded
- Legacy authentication blocked
- Nothing red

> Executives are the most phished people in any company. The insurer is right to ask.

### Passkeys and safe recovery

_Senior, Identity. Investment manager, London, 70 staff._

The regulator wants phishing-resistant sign-in for admins, and the desk keeps resetting MFA by deleting methods. Turn on passkeys and short-lived Temporary Access Passes, and show context in prompts.

The brief:

- Passkeys on
- Temporary Access Pass on, 8 hours or a day at most
- App name and location in prompts

> Passkeys for admins first, through an authentication strength in Conditional Access, then everyone.

### Why is Autopilot ignoring the new laptops?

_Senior, Devices. Retailer, London, 600 staff._

The supplier registered 40 laptops with the group tag, but they set up like home PCs. Find the assignment problem, and make sure old laptops come back through Autopilot after a reset too.

The brief:

- Assigned to the group tag's device group
- Existing devices converted
- Created

> Autopilot profiles go to device groups. A user group silently does nothing.

### One app blocks every new starter

_Senior, Devices. Engineering firm, Manchester, 350 staff._

The 2.4 GB SAP client fails on home broadband, and because the page waits for every app, nobody gets past setup. Then people click "continue anyway" and ring later. Fix it.

The brief:

- Wait only for selected apps, without SAP
- No "use anyway" button
- A custom message
- Logs on

> One app should never be able to block every new starter. Choose the apps the page waits for.

### Let Defender decide

_Senior, Devices. Manufacturer, Manchester, 500 staff._

A laptop with active malware kept its access for two days because compliance did not know. Connect Defender for Endpoint and use the machine risk score.

The brief:

- Defender connector on
- Risk score Low or Medium
- Nothing red

> Defender sees the threat; compliance turns it into a block; Conditional Access enforces it.

### Stop booby-trapped documents without breaking Finance

_Senior, Devices. Construction group, London, 700 staff._

A phishing email with a macro nearly got through. Block the attack surface reduction rules that matter, but Finance runs Excel models with macros: roll out safely.

The brief:

- Office child processes, email content, Win32 API calls and lsass rules
- Not the PSExec and WMI rule
- Audit first

> Audit, read event 1122, exclude only what is proven, then block.

### Working again by 3pm

_Senior, Devices. Media company, London, 220 staff._

The head of sales lost both devices before a pitch this afternoon. Make the lost phone useless for sign-in and get her working on a spare.

The brief:

- Lost phone removed from her methods
- A pass and a spare laptop
- Every rule green

> Recovery is part of the incident. A Temporary Access Pass and Autopilot make it an afternoon, not a week.

### Reported installed, still on 4.1

_Senior, Apps. Logistics company, London, 300 staff._

The report says 4.2.1 is installed everywhere, but half the laptops still run 4.1. Fix the detection rule and upgrade 4.1 properly.

The brief:

- Detection checks the version
- Supersedes 4.1 with uninstall
- Created

> "File exists" proves nothing about the version. Detection is how Intune knows the truth.

### The June 2026 retirement

_Senior, Apps. Law firm, London, 140 staff._

The firm's Conditional Access still uses "Require approved client app", which was retired on 30 June 2026 and is now read-only. Move to the replacement.

The brief:

- Require app protection policy
- Created

> Require app protection policy checks the app has an Intune policy applied, not just that it is a Microsoft app.

### Safe at scale

_Senior, Apps. Retailer, London, 600 staff._

A colleague's remediation restarts laptops, runs every hour and went straight to every device. Make it safe before anyone notices.

The brief:

- A fix that does not restart
- Daily
- On the pilot
- Licensing confirmed

> Small fixes, a sensible schedule, a pilot first. Never restart people without warning.

### Restarted in the middle of a client call

_Senior, Updates. Consultancy, London, 180 staff._

A partner back from holiday was restarted mid-pitch with no warning. Keep the deadlines, but give people fair warning and time.

The brief:

- A grace period
- Restart warnings shown

> Deadline plus grace period plus notifications: firm, but fair.

### Upgraded, and the sound stopped

_Senior, Updates. Media company, London, 220 staff._

Someone turned safeguard holds off to "get it done", and 30 laptops lost their audio. Put the holds back and check readiness first next time.

The brief:

- Safeguards on
- Readiness checked

> Safeguard holds exist because Microsoft already knows those devices will break.

### Only our partners

_Senior, Collaboration. Investment manager, London, 70 staff._

Files must only go to the partner and the auditors, invitations must not work when forwarded, and guests must not pass files on.

The brief:

- Domain allow list
- Same-account sign-in
- No guest resharing

> An allow list, same-account invitations and no resharing keep files with the people you chose.

### Blocked by every invoice

_Senior, Security & data. Wholesaler, Manchester, 200 staff._

The new DLP policy blocks every supplier invoice, because they all contain IBANs, and one-off sends to accountants are blocked too. Tune it.

The brief:

- IBAN removed
- Low volume: tip with override

> A policy that blocks normal work gets switched off. Tune with evidence.

### "Any authenticated user"

_Senior, Security & data. Investment manager, London, 70 staff._

A Confidential file opened for a journalist with a free Microsoft account, and leavers can still open downloaded copies. Fix the label.

The brief:

- Staff only
- Offline access limited

> "Any authenticated user" means anyone with a Microsoft account.

### Provisioning keeps failing

_Senior, Cloud PC & VDI. Engineering firm, Manchester, 350 staff._

Every Cloud PC fails to provision. Someone picked hybrid join on the Microsoft hosted network, which can never reach a domain controller.

The brief:

- A join type that works
- Nothing red

> Hybrid join needs your network. Entra join does not.

### A blank profile every morning

_Senior, Cloud PC & VDI. Contact centre, Manchester, 80 agents._

Agents lose their signatures and settings every day, because they land on a different host. Make profiles follow them.

The brief:

- FSLogix profile containers

> FSLogix attaches the profile from Azure Files wherever the agent signs in.

### Just in time, with PIM

_Senior, Admin roles. Local council, Manchester, 1,100 staff._

Everyone has the right roles, but all of them are switched on all the time. Make the powerful ones eligible and set PIM up properly.

The brief:

- Intune Administrator eligible for the engineer
- Exchange Administrator eligible
- MFA, justification and approval on activation

> Standing access is access an attacker gets for free. Eligible roles are switched on for hours, with MFA and a reason.

### Where did that email go?

_Senior, PowerShell lab. Wholesaler, Manchester, 200 staff._

A supplier's remittance never arrived, and Tom's mailbox may be compromised. Trace the message, then hunt for a hidden rule and remove it.

The brief:

- Message traced
- Hidden rules listed
- Rule removed

> Get-MessageTraceV2 replaced Get-MessageTrace. -IncludeHidden finds rules that Outlook does not show.

### Autopilot and LAPS from the shell

_Senior, PowerShell lab. Media company, London, 220 staff._

Register a rebuilt laptop with Autopilot, read its LAPS password for a repair, and sync it.

The brief:

- Registered
- LAPS password read
- Synced

> Every LAPS read is logged. Rotate afterwards.

### Tenant settings from the shell

_Senior, PowerShell lab. Law firm, London, 140 staff._

Turn off Anyone links and make outsiders wait in the lobby, from PowerShell, so the change is scripted and repeatable.

The brief:

- Sharing tightened
- Lobby set

> Set-SPOTenant and Set-CsTeamsMeetingPolicy change the same settings the admin centres do.

## Architect (8)

| # | Mission | Where | Client |
|---|---|---|---|
| 1 | A Zero Trust baseline | Identity + Devices | Financial services firm, London, 1,500 staff |
| 2 | The perfect first day | Identity + Devices + Apps | Professional services firm, London, 800 staff |
| 3 | A patching service you can defend | Updates + Devices | Hospital trust, Manchester, 6,000 staff |
| 4 | Data that stays in | Security & data + Collaboration | Biotech, London, 400 staff |
| 5 | Bring your own phone | Apps + Identity | Retail chain, London, 2,000 staff |
| 6 | Desktops anywhere | Cloud PC & VDI | Outsourcing group, Manchester, 1,200 staff |
| 7 | A leaver process that never fails | Identity + Collaboration | Bank, London, 3,000 staff |
| 8 | Least privilege, everywhere | Admin roles + Identity | Government supplier, Manchester, 900 staff |

### A Zero Trust baseline

_Architect, Identity + Devices. Financial services firm, London, 1,500 staff._

The board wants "Zero Trust" by the end of the quarter. Design the baseline: MFA for everyone with no VIP exceptions, compliant devices defined with Defender's risk score, phishing-resistant methods available, and phone-number methods gone.

The brief:

- Conditional Access: all users, break-glass only, MFA, legacy blocked
- Compliance: BitLocker, Defender risk, no gaps
- Methods: passkeys on, SMS off

> Zero Trust in Microsoft 365 is identity, device and data checks on every sign-in. These three screens are its foundation.

### The perfect first day

_Architect, Identity + Devices + Apps. Professional services firm, London, 800 staff._

Design the new-starter experience end to end: an account with no password sent, a laptop that ships to their home and builds itself, a setup screen that waits for Office and the VPN, and Office deployed to every device.

The brief:

- Joiner: Temporary Access Pass, group licence
- Autopilot: Entra join, group tag
- ESP: waits for Office and the VPN
- Office: required on all devices

> The first day is a product. Identity, Autopilot, the ESP and app deployment are its parts.

### A patching service you can defend

_Architect, Updates + Devices. Hospital trust, Manchester, 6,000 staff._

After a ransomware scare, the trust wants patching it can prove: rings with deadlines, the estate moving to 26H2 in waves, and out-of-date devices losing access.

The brief:

- Ring: deferral, deadline, not paused
- Feature: 26H2, gradual, holds respected
- Compliance: minimum OS version

> Rings deliver, deadlines enforce, compliance proves.

### Data that stays in

_Architect, Security & data + Collaboration. Biotech, London, 400 staff._

The research data must not leave. Combine sharing controls, a Confidential label that encrypts, and DLP for personal data, in a way scientists will actually use.

The brief:

- Sharing: no Anyone links, partners only
- Label: staff only, co-authoring on
- DLP: outside sharing, simulation first

> Sharing settings, labels and DLP work in layers: where data can go, what protects it, and what stops it leaving.

### Bring your own phone

_Architect, Apps + Identity. Retail chain, London, 2,000 staff._

Store managers use their own phones. Design it: app protection that keeps data in the work apps, and Conditional Access that requires it, with MFA for everyone underneath.

The brief:

- App protection: data kept in, PIN, all users
- Require app protection policy
- MFA for all users

> For BYOD, protect the app and require the protection. MFA underneath protects the sign-in.

### Desktops anywhere

_Architect, Cloud PC & VDI. Outsourcing group, Manchester, 1,200 staff._

Contractors get personal Cloud PCs; the contact centre shares pooled desktops in shifts. Design both, managed by Intune, without paying for idle machines.

The brief:

- Windows 365: Entra join, gallery image, contractors only
- AVD: pooled, multi-session, FSLogix, Intune, scaling plan

> Windows 365 for one person per desktop, Azure Virtual Desktop for shared ones. Both managed like laptops.

### A leaver process that never fails

_Architect, Identity + Collaboration. Bank, London, 3,000 staff._

Design the leaver standard: cut off at once, keep everything for the regulator, hand the mailbox over as a shared mailbox with least privilege and no direct sign-in, and free the licence safely.

The brief:

- Leaver: every rule green
- Shared mailbox: the right people, sign-in blocked, no licence

> A leaver is complete when access is gone, data is kept, work is handed over and nothing is paid for twice.

### Least privilege, everywhere

_Architect, Admin roles + Identity. Government supplier, Manchester, 900 staff._

The security clearance audit wants least privilege for every admin, PIM for powerful roles, working break-glass accounts, and Conditional Access that never locks them out.

The brief:

- Every admin job possible
- No risks in the roles lab
- Conditional Access: break-glass excluded, nothing red

> Least privilege, just in time, with a tested way back in when everything else fails.

