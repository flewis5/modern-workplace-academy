# 8/24 Elite Modern Workplace Academy: missions

Names follow the UK version of the academy (contoso.co.uk, London and Manchester). Switch the academy to the US for contoso.com.

154 client briefs, from service desk to architect. Start a mission in the Missions tab, work in the tab it names, and the checklist ticks itself. Hints and worked solutions are in the academy. [Back to the documents](README.md).

| Level | Missions |
|---|---|
| Beginner | 35 |
| Engineer | 63 |
| Senior | 41 |
| Architect | 15 |

## Beginner (35)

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
| 23 | Stop the password reset calls | Identity | Retail chain, London, 1,400 staff |
| 24 | Laptops that group themselves | Identity | Charity, London, 120 staff |
| 25 | Only company devices | Devices | Estate agents, London, 85 staff |
| 26 | Never lose a Desktop again | Devices | Architecture practice, London, 60 staff |
| 27 | Passwordless Windows | Devices | Marketing agency, London, 95 staff |
| 28 | The Company Portal everywhere | Apps | Hotel group, London, 900 staff |
| 29 | Office on a predictable date | Updates | Accountants, London, 150 staff |
| 30 | One address for the alerts | Collaboration | Data centre operator, London, 200 staff |
| 31 | The bounce at 3am | Collaboration | Web agency, Manchester, 45 staff |
| 32 | A boardroom that books itself | Collaboration | Professional services firm, London, 300 staff |
| 33 | Who deleted the folder? | Security & data | Engineering firm, London, 260 staff |
| 34 | Remote support with a log | Cloud PC & VDI | Retail chain, London, 2,500 staff |
| 35 | First line on app tickets | IME lab | Accountancy practice, London, 45 staff |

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

### Stop the password reset calls

_Beginner, Identity. Retail chain, London, 1,400 staff._

A third of the desk's calls are forgotten passwords. Turn on self-service password reset for everyone, make people register when they next sign in, and let resets write back to Active Directory.

The brief:

- Enabled for all
- Registration required at sign-in
- Password writeback on
- Users told when their password changes
- Saved

> Self-service reset only works if people registered before they needed it, and if writeback can change the on-premises password.

### Laptops that group themselves

_Beginner, Identity. Charity, London, 120 staff._

A technician adds every new laptop to the build group by hand, and forgets some. Make a dynamic device group that picks up every Autopilot laptop with the company's group tag.

The brief:

- Security group
- Dynamic Device membership
- Rule matches the group tag
- Not role-assignable
- Created

> Autopilot writes the group tag into the device as [OrderID]:tag, which a dynamic rule can match before the device has a name.

### Only company devices

_Beginner, Devices. Estate agents, London, 85 staff._

People have been enrolling home PCs and getting the company Wi-Fi certificate. Block personal Windows enrolment, block the legacy Android mode, and set a sensible device limit.

The brief:

- Personal Windows blocked
- Android device administrator blocked
- Device limit 5 or fewer
- Saved

> Autopilot, bulk enrollment and device enrollment managers count as corporate, so blocking personal Windows never blocks your own laptops.

### Never lose a Desktop again

_Beginner, Devices. Architecture practice, London, 60 staff._

A designer lost three years of work when her laptop died. Back up everyone's Desktop, Documents and Pictures to OneDrive without anyone having to do anything.

The brief:

- Folders moved silently
- All three folders
- Silent sign-in
- Pilot group first
- Created

> Silent sign-in is what makes the folder move happen without anyone opening OneDrive.

### Passwordless Windows

_Beginner, Devices. Marketing agency, London, 95 staff._

The agency wants to stop typing passwords into laptops. Turn on Windows Hello for Business for every new laptop, with the key in the TPM.

The brief:

- Windows Hello for Business enabled
- TPM required
- Biometrics allowed
- Saved

> A Windows Hello PIN only works on that one laptop, which is why it beats a password.

### The Company Portal everywhere

_Beginner, Apps. Hotel group, London, 900 staff._

New laptops arrive without the Company Portal and people cannot install anything. Deploy it from the Store to every laptop, for the device.

The brief:

- The Store app, not a web link
- System context
- Required for all devices
- Created

> Available apps appear in the Company Portal, so the Company Portal itself must be Required.

### Office on a predictable date

_Beginner, Updates. Accountants, London, 150 staff._

Office features land on random days and broke the finance add-in at month end. Move everyone to Monthly Enterprise Channel and keep updates on.

The brief:

- Automatic updates on
- Monthly Enterprise Channel
- Updates from the CDN
- Created

> Monthly Enterprise Channel changes once a month, on the second Tuesday, so add-ins can be tested first.

### One address for the alerts

_Beginner, Collaboration. Data centre operator, London, 200 staff._

Monitoring services need one address that reaches the five infrastructure engineers. Create a distribution list that outsiders can email.

The brief:

- A distribution list
- The five engineers only
- Team leads own it
- Outside senders allowed
- Created

> Distribution lists reject outside senders by default: the one tick that makes alerts arrive.

### The bounce at 3am

_Beginner, Collaboration. Web agency, Manchester, 45 staff._

An outage alert bounced with 550 5.7.133 and nobody woke up. Fix the list so outside senders reach it.

The brief:

- Outside senders allowed
- Every rule green

> 5.7.133 means the list only accepts mail from authenticated, internal senders.

### A boardroom that books itself

_Beginner, Collaboration. Professional services firm, London, 300 staff._

Set up the new boardroom so people book it from Outlook, get an answer in seconds, and can find it in Room Finder.

The brief:

- Capacity set
- Auto accept
- No double bookings
- In the room list
- Created

> Auto accept with conflicts off means the room manages itself.

### Who deleted the folder?

_Beginner, Security & data. Engineering firm, London, 260 staff._

The Finance "Year end" folder vanished last week. Get it back, then find out who deleted it, without assuming the answer.

The brief:

- Folder restored first
- Last week's dates
- Deleted folder activity
- Nobody in the Users box
- Exported
- Searched

> Recover the work, search the window, search the activity, and let the evidence name the person.

### Remote support with a log

_Beginner, Cloud PC & VDI. Retail chain, London, 2,500 staff._

The desk uses a free screen-sharing tool with no sign-in. Replace it with Remote Help for managed devices, with the right role for the desk.

The brief:

- Remote Help enabled
- Enrolled devices only
- Help Desk Operator role
- App deployed
- Saved

> Every Remote Help session has a signed-in helper and a signed-in person, and leaves a record.

### First line on app tickets

_Beginner, IME lab. Accountancy practice, London, 45 staff._

Two tickets landed before nine: an app that "failed" but works, and a laptop where nothing installs at all. Close both on the laptop.

The brief:

- For each case: find the evidence on the laptop
- Name the cause
- Fix it, and let the laptop prove it

> Check the agent before the app, and remember that Intune decides success with the detection rule, not the exit code.

## Engineer (63)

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
| 35 | Guests on our terms | Identity | Engineering consultancy, London, 160 staff |
| 36 | The mother's maiden name problem | Identity | Housing association, Manchester, 300 staff |
| 37 | The server that got the laptop build | Identity | Manufacturer, Manchester, 700 staff |
| 38 | Licences by group | Identity | Insurance broker, London, 220 staff |
| 39 | The loan pool and the limit | Devices | Logistics firm, Manchester, 600 staff |
| 40 | Sixty iPhones on Monday | Devices | Pharmaceutical sales, London, 140 staff |
| 41 | Backed up on paper only | Devices | Accountancy firm, Manchester, 110 staff |
| 42 | PIN rules people can live with | Devices | Building society, Manchester, 520 staff |
| 43 | The antivirus policy the auditor wants | Devices | Dental group, London, 230 staff |
| 44 | Surface Laptops only | Devices | University, London, 2,000 staff |
| 45 | Laptops with no hardware hash | Devices | New subsidiary, Manchester, 40 staff |
| 46 | Error 0x800704EC | Apps | School trust, Manchester, 650 staff |
| 47 | Version 5.0 for 900 laptops | Apps | Wholesaler, London, 900 staff |
| 48 | A browser that blocks phishing | Apps | Solicitors, London, 70 staff |
| 49 | A zero-day on Tuesday | Updates | Local council, London, 1,800 staff |
| 50 | Drivers on our timetable | Updates | Call centre, London, 700 staff |
| 51 | Up to date, according to Office | Updates | Construction firm, Manchester, 400 staff |
| 52 | Two meetings, one room | Collaboration | Media company, Manchester, 500 staff |
| 53 | After the phishing run | Collaboration | Property management, London, 180 staff |
| 54 | A warning on every outside email | Collaboration | Manufacturer, London, 450 staff |
| 55 | Chat with partners, not strangers | Collaboration | Accountancy network, London, 400 staff |
| 56 | Seven years, then gone | Security & data | Financial adviser network, London, 350 staff |
| 57 | The manager is sure it was Tom | Security & data | Charity, Manchester, 140 staff |
| 58 | Profiles that follow people | Cloud PC & VDI | Contact centre, London, 400 seats |
| 59 | The scaling plan that does nothing | Cloud PC & VDI | Travel company, Manchester, 250 agents |
| 60 | Global Administrator to share a screen | Cloud PC & VDI | Building society, Manchester, 800 staff |
| 61 | A bad week for app packaging | IME lab | Retail group, Manchester, 600 staff |
| 62 | It worked for IT | IME lab | Law firm, London, 120 staff |
| 63 | IME first aid from PowerShell | PowerShell lab | Charity, London, 200 staff |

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

### Guests on our terms

_Engineer, Identity. Engineering consultancy, London, 160 staff._

The board has signed contracts with a partner firm and an audit firm. Today anyone can invite anyone and guests can browse the whole directory. Open the door to those two firms only.

The brief:

- Guests restricted to their own directory objects
- Members can invite, guests cannot
- Allow list: the partner and the auditors
- No self-service sign-up
- Saved

> An allow list of partner domains turns guest access from a risk into a two-minute job.

### The mother's maiden name problem

_Engineer, Identity. Housing association, Manchester, 300 staff._

Self-service reset is on, but with one method and security questions, and a tenant's account was taken over using answers found on social media. Make it two strong methods.

The brief:

- Two methods required
- No security questions
- Microsoft Authenticator available
- Nothing red

> Security questions are the weakest method there is. Two methods means a stolen phone is not enough.

### The server that got the laptop build

_Engineer, Identity. Manufacturer, Manchester, 700 staff._

A file server restarted at 10am because it landed in the laptop group: the rule matched every Windows device. Fix the rule, test it, and give the group an owner who can explain it.

The brief:

- Rule matches the group tag only
- Rule validated
- Owned by the team
- Every rule green

> A broad rule is a broad blast radius. Validate Rules shows exactly what a rule will catch before it catches it.

### Licences by group

_Engineer, Identity. Insurance broker, London, 220 staff._

Licences are assigned by hand and nobody trusts the numbers. Move E3 to a licence group with Viva Engage switched off, set usage locations first, and tidy the old direct licences.

The brief:

- LIC-M365-E3, not All Company
- Microsoft 365 E3
- Viva Engage off, core services on
- Usage locations set
- Direct licences removed
- Saved

> With group-based licensing the group is the only thing anyone changes, and the licence follows.

### The loan pool and the limit

_Engineer, Devices. Logistics firm, Manchester, 600 staff._

To fit the loan laptop pool, someone raised everyone's device limit to 15. Put the limit back and enrol the loan pool the right way.

The brief:

- Limit back to 5 or fewer
- Loan pool on a device enrollment manager account
- Every rule green

> A device enrollment manager account enrols up to 1,000 devices without changing anyone else's limit.

### Sixty iPhones on Monday

_Engineer, Devices. Pharmaceutical sales, London, 140 staff._

Sixty iPhones arrive through Apple Business Manager. Each belongs to one rep. They must be supervised, locked into management, and ask for Entra sign-in during setup.

The brief:

- User affinity
- Setup Assistant with modern authentication
- Supervised
- Locked enrollment
- Await final configuration
- Created

> Supervision can only be set during setup. Getting it wrong means wiping every phone to fix it.

### Backed up on paper only

_Engineer, Devices. Accountancy firm, Manchester, 110 staff._

The folder backup policy has been "on" for months, yet a lost laptop took its Desktop with it. Find out why and fix it.

The brief:

- Desktop included
- Silent sign-in on
- Nothing red

> A policy that is "on" is not the same as files that are protected. Check what it actually moves.

### PIN rules people can live with

_Engineer, Devices. Building society, Manchester, 520 staff._

An auditor copied password rules into the Windows Hello PIN: complexity required, 4 digits, expiry every 42 days. People are writing PINs on sticky notes. Make the rules work for people.

The brief:

- At least 6 digits
- Complexity allowed, not required
- No expiry
- Every rule green

> The TPM limits guessing, so PIN length matters more than complexity, and expiry only makes PINs predictable.

### The antivirus policy the auditor wants

_Engineer, Devices. Dental group, London, 230 staff._

Cyber Essentials needs anti-malware that is on and up to date. Real-time protection was switched off on some laptops. Build the policy properly.

The brief:

- Real-time protection on
- Cloud protection on, High
- Network protection in block mode
- Daily quick scan at midday
- Created

> Cloud protection catches malware that signatures do not know yet.

### Surface Laptops only

_Engineer, Devices. University, London, 2,000 staff._

A firmware tool must reach the corporate Surface Laptops and nothing else. Build a filter and use it on the app's All devices assignment.

The brief:

- Windows platform
- Corporate ownership
- Microsoft Corporation, model starts with Surface Laptop
- Include filtered devices
- Created

> Filters compare text exactly: check the real values in a device's hardware properties first.

### Laptops with no hardware hash

_Engineer, Devices. New subsidiary, Manchester, 40 staff._

The subsidiary's retailer cannot register hardware hashes. Set them up with Autopilot device preparation: standard users, essentials before the desktop, a clear error message.

The brief:

- Device group owned by Intune Provisioning Client
- Standard users
- Office and VPN during setup
- Desk number in the error message
- Subsidiary only
- Created

> Device preparation adds each device to the group during setup, so the group's owner is what makes everything else work.

### Error 0x800704EC

_Engineer, Apps. School trust, Manchester, 650 staff._

Store app installs fail with 0x800704EC and deployed Store apps are months out of date. An old Store for Business policy is still assigned. Fix the Store settings without opening the Store to everyone.

The brief:

- No private store policy
- Store apps auto-update
- Store app still turned off for people
- Every rule green

> Turn off the Store application blocks people but not Intune. The old private store policy blocks the wrong thing.

### Version 5.0 for 900 laptops

_Engineer, Apps. Wholesaler, London, 900 staff._

The CRM vendor released 5.0 with security fixes, and it cannot install over 4.2. Make the upgrade happen by itself, safely.

The brief:

- Supersedes 4.2 and uninstalls it
- Detection by file version
- Runtime installed automatically
- Pilot first
- Saved

> Supersedence does the upgrade; detection proves it happened.

### A browser that blocks phishing

_Engineer, Apps. Solicitors, London, 70 staff._

Two staff entered passwords into fake sign-in pages this year. Make Edge block phishing sites with no way past, and lock down extensions.

The brief:

- SmartScreen enabled
- No bypassing SmartScreen
- Block all extensions, approved list only
- Sign-in forced
- Created

> A warning people can click through is a speed bump. Prevent bypassing makes it a wall.

### A zero-day on Tuesday

_Engineer, Updates. Local council, London, 1,800 staff._

The December security update fixes a vulnerability being exploited right now. Get it to every Windows 11 device in days, not weeks.

The brief:

- Expedite the December update
- Every Windows 11 device
- Restart enforced after one day
- Report checked daily
- Created

> Expediting skips the ring's deferral for one urgent update, without changing the rings.

### Drivers on our timetable

_Engineer, Updates. Call centre, London, 700 staff._

A touchpad driver broke 40 laptops. Approve recommended drivers automatically a week after the pilot, and review everything else by hand.

The brief:

- Recommended drivers approved automatically
- Held back about a week
- Other drivers reviewed
- Diagnostic data on
- Created

> Only recommended drivers are approved automatically: firmware and optional drivers always wait for a person.

### Up to date, according to Office

_Engineer, Updates. Construction firm, Manchester, 400 staff._

Office says every laptop is up to date, yet the version is from 2024 and site managers never come into the office. Find the setting that froze them.

The brief:

- No old update path
- Every rule green

> An update path to a share nobody maintains freezes Office, and only in the office.

### Two meetings, one room

_Engineer, Collaboration. Media company, Manchester, 500 staff._

Twice this month two groups turned up for the same room, and one team holds it every Monday for the next year. Fix the booking rules.

The brief:

- Conflicts declined
- Booked no more than 90 days ahead
- No bookings over 8 hours
- Every rule green

> Booking rules are the room's etiquette, enforced by Exchange so nobody has to argue about it.

### After the phishing run

_Engineer, Collaboration. Property management, London, 180 staff._

A compromised mailbox sent 9,000 phishing emails overnight. Make sure the next one is stopped within the hour and stays stopped, and that nobody can forward mail to Gmail.

The brief:

- External forwarding off
- Standard sending limits
- Restrict the user from sending mail
- Security notified
- Saved

> Forwarding rules and mass sending are an attacker's first two moves. This one policy stops both.

### A warning on every outside email

_Engineer, Collaboration. Manufacturer, London, 450 staff._

Fake "CEO" emails keep reaching Finance. Finish the external warning rule and switch it on: outside senders only, warning at the top, and never lose an email.

The brief:

- Outside senders to inside recipients
- Prepended warning with text
- Fallback: Wrap
- Enforced
- Saved

> A banner works when it only appears on mail that deserves it.

### Chat with partners, not strangers

_Engineer, Collaboration. Accountancy network, London, 400 staff._

Anyone in the world can start a Teams chat with your people. Limit it to the partner firm and the auditors, and stop personal Teams accounts.

The brief:

- Allow only the two domains
- Unmanaged accounts off
- Trial-only tenants blocked
- Saved

> An allow list means a brand-new attacker tenant cannot even start the conversation.

### Seven years, then gone

_Engineer, Security & data. Financial adviser network, London, 350 staff._

Legal want email and OneDrive kept for 7 years from creation, for everyone, then deleted automatically. Build the policy.

The brief:

- Exchange and OneDrive
- All mailboxes
- Retain for 7 years
- From creation
- Delete at the end
- Created

> Retain-then-delete protects evidence and limits risk in one policy.

### The manager is sure it was Tom

_Engineer, Security & data. Charity, Manchester, 140 staff._

A colleague searched today's records for Tom Hughes only, found nothing, and told the manager it "must have been deleted another way". Run the search properly.

The brief:

- The right dates
- All users
- Every rule green

> Search for what happened, not for who you suspect.

### Profiles that follow people

_Engineer, Cloud PC & VDI. Contact centre, London, 400 seats._

Agents land on a different host every day and lose their settings each time. Set up FSLogix profile containers on Azure Files.

The brief:

- Containers enabled on Azure Files
- Dynamic VHDX
- No temporary profiles
- Share permissions
- Created

> The container is the profile: it attaches at sign-in on whichever host people land on.

### The scaling plan that does nothing

_Engineer, Cloud PC & VDI. Travel company, Manchester, 250 agents._

A scaling plan was created last month, but the bill has not moved and every host is still running. The schedule looks fine. Find what is missing.

The brief:

- Power On Off Contributor assigned
- Every rule green

> Autoscale acts through the Azure Virtual Desktop service principal. Without the role it saves happily and does nothing.

### Global Administrator to share a screen

_Engineer, Cloud PC & VDI. Building society, Manchester, 800 staff._

To get Remote Help working quickly, the desk was made Global Administrator with unattended control. Take it back to least privilege and protect helper sign-ins.

The brief:

- Help Desk Operator, scoped
- No unattended control
- MFA for helpers
- Every rule green

> Remote access tools are what attackers want most. Give the desk exactly what it needs, scoped to its region.

### A bad week for app packaging

_Engineer, IME lab. Retail group, Manchester, 600 staff._

Three rollouts went wrong this week: a VPN update that "failed", an app that fails only on new laptops, and an upgrade blocked on half the sales team. Fix each one at the source, in the package.

The brief:

- Read the exit code, then the installer's own log
- Fix the app in Intune, not laptop by laptop
- Close all three cases

> The exit code says that it failed; the installer's log says why. Fix the package once and every laptop benefits.

### It worked for IT

_Engineer, IME lab. Law firm, London, 120 staff._

An app that only installs for admins, an app that will not retry after a fix, and a script the team thinks runs every day. Put all three right.

The brief:

- Install context: System or user
- The 24-hour GRS wait
- What a platform script really does

> Test as a standard user and as System; know the GRS wait and how to clear it; and use remediations, not platform scripts, for anything that must stay true.

### IME first aid from PowerShell

_Engineer, PowerShell lab. Charity, London, 200 staff._

You are connected to a laptop where an app failed. Check the agent, pull the app's lines out of its log, and make the IME check in again.

The brief:

- Check the IME service
- Search AppWorkload.log for the app ID
- Restart the IME service

> Three commands answer most first questions about a failed app.

## Senior (41)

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
| 23 | A personal Gmail in the client team | Identity | Law firm, Manchester, 90 staff |
| 24 | Six licences paying for nothing | Identity | Recruitment group, Manchester, 450 staff |
| 25 | Before the next batch ships | Devices | Field engineering firm, Manchester, 380 staff |
| 26 | The developers' exclusions | Devices | Software house, Manchester, 140 staff |
| 27 | Installed everywhere, reported nowhere | Devices | Retail head office, Manchester, 800 staff |
| 28 | Stuck on "Installing required apps" | Devices | Charity shop chain, London, 300 staff |
| 29 | 900 successes, 900 old versions | Apps | Credit union, Manchester, 400 staff |
| 30 | The extension that read the CRM | Apps | Fintech, Manchester, 260 staff |
| 31 | Expedited to the wrong people | Updates | Hospital trust, Manchester, 6,000 staff |
| 32 | The empty driver report | Updates | Logistics firm, Manchester, 1,100 staff |
| 33 | A month of forwarded mail | Collaboration | Investment firm, Manchester, 120 staff |
| 34 | The banner nobody reads | Collaboration | Law firm, Manchester, 200 staff |
| 35 | The supplier who was not | Collaboration | Distributor, Manchester, 650 staff |
| 36 | A policy that keeps nothing | Security & data | Insurer, Manchester, 1,200 staff |
| 37 | Admin rights without admins | Security & data | Software company, London, 300 staff |
| 38 | Local admin by another name | Security & data | Games studio, Manchester, 180 staff |
| 39 | A day's work at sign-out | Cloud PC & VDI | Outsourcer, Manchester, 900 seats |
| 40 | Stop paying for empty desktops | Cloud PC & VDI | Utilities call centre, London, 300 agents |
| 41 | Scripts that lie | IME lab | Housing association, London, 900 laptops |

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

### A personal Gmail in the client team

_Senior, Identity. Law firm, Manchester, 90 staff._

An associate invited a client's personal Gmail address into a matter team, and a deny list was set up afterwards "to stop it happening again". Replace it with what should have been there from the start.

The brief:

- An allow list, not a deny list
- Only the two agreed domains
- Guests cannot invite guests
- Every rule green

> A deny list only blocks what you already thought of. An allow list blocks everything you did not choose.

### Six licences paying for nothing

_Senior, Identity. Recruitment group, Manchester, 450 staff._

Finance found E3 licences on shared mailboxes and meeting rooms, and leavers still licensed. Clean the licence group and make sure licences leave when people do.

The brief:

- People only in the licence group
- Direct licences removed
- Every rule green

> Shared mailboxes under 50 GB and rooms need no licence. Direct licences are the ones that outlive the person.

### Before the next batch ships

_Senior, Devices. Field engineering firm, Manchester, 380 staff._

The last batch of iPhones shipped unsupervised with the passcode screen hidden, and they can pair with home computers. Fix the policy before the next 200 are assigned to it.

The brief:

- Supervised
- Passcode screen shown
- No pairing with computers
- Every rule green

> Enrollment policies only apply when a device is set up. Fix the policy first, then decide whether the last batch needs wiping.

### The developers' exclusions

_Senior, Devices. Software house, Manchester, 140 staff._

Developers have been adding their own Defender exclusions as local admins, and network protection is stuck in audit mode from a pilot two years ago. Close both gaps.

The brief:

- Local exclusions ignored
- Network protection blocking
- PUA protection on
- Every rule green

> Audit modes are for pilots. Leaving them on looks like protection and is not.

### Installed everywhere, reported nowhere

_Senior, Devices. Retail head office, Manchester, 800 staff._

The firmware tool shows as "not applicable" on every Surface Laptop. Someone wrote the filter from memory. Fix the rules so they match real devices, and preview them this time.

The brief:

- Manufacturer exactly Microsoft Corporation
- Model starts with Surface Laptop
- Previewed
- Every rule green

> A filter that matches nothing fails silently. Preview devices before you trust it.

### Stuck on "Installing required apps"

_Senior, Devices. Charity shop chain, London, 300 staff._

Every new laptop sits on "Installing required apps" for 15 minutes, then fails, and people skip to an empty desktop. The apps are fine. Find what is really wrong.

The brief:

- Device group owner fixed
- A realistic timeout
- No skipping to an empty desktop
- Every rule green

> Most device preparation failures are the device group: without the Intune Provisioning Client as owner, devices are never added and nothing installs.

### 900 successes, 900 old versions

_Senior, Apps. Credit union, Manchester, 400 staff._

The report says the 5.0 upgrade succeeded on every laptop, yet everyone still runs 4.2. Find why Intune believes it, and fix it.

The brief:

- Detection that tells the versions apart
- Every rule green

> If detection is true before the install, Intune never installs. Detection must prove the new version, not just the file.

### The extension that read the CRM

_Senior, Apps. Fintech, Manchester, 260 staff._

A "coupon finder" extension was quietly reading every page, including the CRM. Close extensions down to an approved list and keep passwords out of the browser.

The brief:

- Block all extensions
- Coupon finder not approved
- Password manager allowed
- Passwords not saved in Edge
- Every rule green

> Extensions see everything in the browser. Block them all and approve the few you trust.

### Expedited to the wrong people

_Senior, Updates. Hospital trust, Manchester, 6,000 staff._

A colleague expedited the November update to the IT pilot group. The vulnerability is fixed in December, and the wards are still exposed. Put it right, and stop the monthly restarts while you are there.

The brief:

- The December update
- Every device
- Hotpatch allowed
- Every rule green

> An expedite is only as good as the update you pick and the devices you aim it at.

### The empty driver report

_Senior, Updates. Logistics firm, Manchester, 1,100 staff._

The driver policy has been live for a month and shows no drivers at all. The policy itself looks right. Find what it is missing.

The brief:

- Windows data enabled in the tenant
- Required diagnostic data from devices
- Every rule green

> Driver management depends on Windows diagnostic data. No data, no drivers, and no error to tell you why.

### A month of forwarded mail

_Senior, Collaboration. Investment firm, Manchester, 120 staff._

An inbox rule sent the finance director's mail to Gmail for a month, and the sending limit only emails an alert. Close forwarding and make limits actually stop someone.

The brief:

- External forwarding off
- Users restricted when they hit a limit
- Every rule green

> Alert only tells you about the damage; restricting the user stops it.

### The banner nobody reads

_Senior, Collaboration. Law firm, Manchester, 200 staff._

The warning appears on every internal email too, so people ignore it, and encrypted client email bounces. Make it meaningful again.

The brief:

- Only outside senders
- Encrypted mail wrapped, not bounced
- Every rule green

> A warning on everything is a warning on nothing.

### The supplier who was not

_Senior, Collaboration. Distributor, Manchester, 650 staff._

A "supplier" on a brand-new trial tenant changed bank details over Teams chat. External access was left on Allow all. Close the route it used.

The brief:

- No longer Allow all
- Trial-only tenants blocked
- Every rule green

> Chat feels more trusted than email, which is exactly why attackers moved there.

### A policy that keeps nothing

_Senior, Security & data. Insurer, Manchester, 1,200 staff._

An auditor found the "7-year" policy only deletes old items and tried to include Teams chats in the same policy. Nothing stops early deletion. Fix it.

The brief:

- Retain, then delete
- No Teams chats in this policy
- Every rule green

> "Only delete" is clean-up, not retention. Teams chats need their own static policy.

### Admin rights without admins

_Senior, Security & data. Software company, London, 300 staff._

Local admin rights are gone and the desk is drowning. Set up Endpoint Privilege Management so the desk approves the odd request and developers can run the approved installer themselves.

The brief:

- EPM enabled
- Default: support approval
- All elevations reported
- Rule by file hash
- User confirmed with a reason
- Created

> The default response decides everything without a rule. Never let it be "confirm and go".

### Local admin by another name

_Senior, Security & data. Games studio, Manchester, 180 staff._

EPM was set up in a hurry: any file can be elevated with one click, and the Visual Studio rule matches on file name. A renamed piece of malware would sail through. Tighten it.

The brief:

- No one-click elevation by default
- Rule matched by file hash
- Every rule green

> A name is a label anyone can copy. A hash is the file itself.

### A day's work at sign-out

_Senior, Cloud PC & VDI. Outsourcer, Manchester, 900 seats._

After a storage blip, agents worked all day on temporary profiles and lost everything at sign-out, and new starters cannot create containers at all. Fix both.

The brief:

- Temporary profiles blocked
- Share permissions in place
- Every rule green

> A refused sign-in is a ticket. A temporary profile is lost work that nobody reports until it is too late.

### Stop paying for empty desktops

_Senior, Cloud PC & VDI. Utilities call centre, London, 300 agents._

Twenty session hosts run around the clock. Build a scaling plan that is ready for the 08:00 shift and switches off what nobody uses, without anyone losing work.

The brief:

- Power role assigned
- Ramp-up at 07:00, breadth-first
- Ramp-down depth-first with forced sign-out
- 30 minutes' warning
- Hosts left for out-of-hours
- Created

> Breadth-first to spread the morning, depth-first to empty hosts at night.

### Scripts that lie

_Senior, IME lab. Housing association, London, 900 laptops._

The reports say everything is fine, or that everything is broken, and neither is true. Find out why three scripts report the wrong thing, and fix them.

The brief:

- Exit codes in remediations
- 32-bit and 64-bit PowerShell
- What a detection script must output

> Intune reads exit codes and output, never intentions. Test scripts as System, in the same host Intune uses.

## Architect (15)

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
| 9 | Stop the next invoice fraud | Collaboration | Construction group, London, 1,200 staff |
| 10 | An endpoint baseline the insurer accepts | Devices + Security & data | Professional services, Manchester, 2,000 staff |
| 11 | A mobile fleet done properly | Devices | Field services, London, 1,500 staff |
| 12 | Run the call centre for less | Cloud PC & VDI | Outsourced contact centre, Manchester, 1,000 seats |
| 13 | Every update under control | Updates | NHS supplier, London, 2,500 staff |
| 14 | Identity hygiene before the audit | Identity | Public body, Manchester, 3,000 staff |
| 15 | App delivery that works on day one | IME lab | Engineering consultancy, London and Manchester, 1,400 staff |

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

### Stop the next invoice fraud

_Architect, Collaboration. Construction group, London, 1,200 staff._

Last year the group paid a fake invoice after a supplier's mailbox was compromised and the conversation moved to Teams chat. Design the controls across mail and chat so it cannot happen the same way again.

The brief:

- Outbound: forwarding off, users restricted at the limit
- Mail: external warning enforced
- Teams: allow list, trial tenants blocked
- Nothing red anywhere

> Invoice fraud crosses channels. The defence has to as well.

### An endpoint baseline the insurer accepts

_Architect, Devices + Security & data. Professional services, Manchester, 2,000 staff._

The cyber insurer wants anti-malware that cannot be switched off, passwordless sign-in and no standing admin rights. Design the Windows baseline.

The brief:

- Defender: real-time and cloud protection, local exclusions ignored
- Windows Hello for Business with a TPM
- EPM: support approval by default, hash rules
- Every rule green on all three

> Protection, identity and privilege: an endpoint baseline needs all three.

### A mobile fleet done properly

_Architect, Devices. Field services, London, 1,500 staff._

Company iPhones come through Apple Business Manager; personal phones use app protection only. Design enrolment so each kind of device can only arrive the right way.

The brief:

- Personal enrolment blocked, no legacy Android
- Company iPhones supervised, locked and signed in during setup
- Every rule green on both

> Decide how each kind of device should arrive, then make every other way impossible.

### Run the call centre for less

_Architect, Cloud PC & VDI. Outsourced contact centre, Manchester, 1,000 seats._

The client wants pooled desktops that follow agents between hosts, cost far less at night, and can be supported remotely with a full audit trail.

The brief:

- FSLogix on Azure Files, no temporary profiles
- Autoscale with permission and safe sign-outs
- Remote Help with least privilege
- Every rule green on all three

> Profiles, power and support are the three things that make pooled desktops work as a service.

### Every update under control

_Architect, Updates. NHS supplier, London, 2,500 staff._

Design patching for Windows, drivers and Office: urgent fixes in days, fewer restarts, no surprise drivers, and Office changing on a date the business can plan around.

The brief:

- Expedite and hotpatch set up
- Drivers approved a week after the pilot, the rest reviewed
- Office on Monthly Enterprise Channel from the CDN
- Every rule green on all three

> Rings for the routine, expedite for emergencies, reviews for the risky stuff.

### Identity hygiene before the audit

_Architect, Identity. Public body, Manchester, 3,000 staff._

An external audit is in six weeks. Guests, password resets and licensing have all grown by accident. Put each on a footing you can explain to an auditor.

The brief:

- Guests: allow list and restricted access
- Self-service reset: everyone, two methods, writeback
- Licensing: one group, people only
- Every rule green on all three

> Auditors look for a rule you can state and evidence it is followed.

### App delivery that works on day one

_Architect, IME lab. Engineering consultancy, London and Manchester, 1,400 staff._

A new office cannot download any app, and new starters fail Autopilot at random. Both need a design fix, not a workaround on each laptop.

The brief:

- The network path for app content
- One installer during Autopilot
- Close both cases

> App delivery depends on the network (unauthenticated access for the Intune and Delivery Optimization endpoints) and on one installer at a time during Autopilot.

