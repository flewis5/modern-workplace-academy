# 8/24 Elite Modern Workplace Academy: admin centre guide

Names follow the UK version of the academy (contoso.co.uk, London and Manchester). Switch the academy to the US for contoso.com.

Every simulated screen, setting by setting: the value the brief needs, and why. The academy starts each screen on values a busy team might leave behind, some of them unsafe; this is the finished answer. [Back to the documents](README.md).

## Identity

Microsoft Entra ID is where every sign-in starts. Create a new starter properly, close every door when someone leaves, make MFA the rule with Conditional Access, and move people to sign-in methods that cannot be phished.

### New starter

_Microsoft Entra admin centre: Users > All users > New user > Create new user._

**The brief:** Priya Shah starts on Monday as a Finance Analyst in London, reporting to Tom Hughes. Create her account so she can sign in on day one without a password ever being sent: the company address, usage location United Kingdom, Microsoft 365 E3 through the licence group, the Finance team and mailbox groups, and a one-time Temporary Access Pass that only works on Monday morning, handed over in person.

**On the job:** Joiners arrive as HR tickets, often late on a Friday. The work is the same every time: account, licence, groups, manager, first sign-in. Done by hand, it is where typos and over-generous access creep in, which is why mature teams drive it from the HR system and check the result.

| Page | Setting | Set it to | Why |
|---|---|---|---|
| Basics | User principal name | priya.shah@contoso.co.uk | The UPN is the sign-in name, and usually the email address too. Use the company domain, in the house format. The onmicrosoft.com domain is the tenant's built-in fallback, not for people. |
| Basics | Display name | Priya Shah | The name in the address book, in Teams and on every email she sends. |
| Basics | Password | Auto-generate password (nobody needs to know it) | A password in an email lives in two inboxes for ever, and it is the first thing an attacker searching a mailbox finds. With a Temporary Access Pass she never needs the password at all. |
| Basics | Account enabled | Ticked: Account enabled | Some teams create starters disabled and enable them on the start date. That works too, as long as someone remembers. |
| Properties | Job title | Finance Analyst | Shows in the address book, Teams and the org chart, and some dynamic groups use it. |
| Properties | Department | Finance | The dynamic group "Finance - All staff" uses the rule (user.department -eq "Finance"). Any other spelling and she misses every Finance app and site that relies on it. |
| Properties | Manager | Tom Hughes (Head of Finance) | Approvals, the org chart, access reviews and leaver workflows all use the manager. |
| Properties | Usage location | United Kingdom | Usage location decides which services are legally available where she works. A licence cannot be assigned to her directly until it is set; group-based licensing falls back to the tenant's country, which may not be where she works. |
| Assignments | Licence | Add her to LIC-M365-E3 (group-based licensing) | With group-based licensing, joining the group licenses her and leaving it frees the licence. Direct assignments are the ones forgotten at leaver time, and they cannot be managed in bulk. |
| Assignments | Groups | Finance Team (Microsoft 365 group: the team in Teams and its SharePoint site); Finance mailbox users (mail-enabled security group) | Copying another person's groups ("make her the same as Ben") is how access spreads. Start from what the role needs. Dynamic groups add her automatically from her department. |
| First sign-in | Temporary Access Pass | Ticked: Create a Temporary Access Pass for her first sign-in | A Temporary Access Pass is a time-limited code that counts as strong authentication. She uses it to sign in once and set up Microsoft Authenticator, a passkey or Windows Hello, so she never needs a password. |
| First sign-in | Pass starts | Monday 08:00 | A pass can start at a set time. Starting it on Monday means it is useless to anyone who sees it over the weekend. |
| First sign-in | Pass lifetime | 8 hours | Long enough for her first morning, no longer. The authentication methods policy sets the shortest and longest lifetime allowed. |
| First sign-in | One-time use | Ticked: One-time use | A one-time pass works for one sign-in, which is all she needs to register her own methods. |
| First sign-in | How the pass reaches her | Tom gives it to her in person on Monday | Whoever holds the pass can be her until it expires. Hand it over in a way that proves who she is. |

The tests after you save it: Monday 08:30: Priya signs in for the first time; She opens Outlook; She opens the Finance team in Teams; An auditor reviews her access.

### Leaver

_Microsoft 365 admin centre: Users > Active users > Jordan Ellis > Offboard._

**The brief:** Jordan Ellis, a Sales Manager, has resigned to join a competitor, and HR want his access to end at 17:00 today. Cut him off completely, keep his mail for the 7 years legal require, give Sales Director Amira Patel his mailbox and files, tell customers who to contact, take company data off his laptop and his own iPhone, and free the licence without losing anything.

**On the job:** Leavers come from HR, sometimes with an hour's notice when the parting is not friendly. The risky part is not the account: it is the sessions still open, the forwarding rule set up last week, the phone that still syncs, and the mailbox deleted by mistake when the licence was removed.

| Page | Setting | Set it to | Why |
|---|---|---|---|
| Sign-in and sessions | Block sign-in | Ticked: Block sign-in | Stops new sign-ins. It does not end sessions he already has: that is the next setting. |
| Sign-in and sessions | Sign out of all sessions | Ticked: Sign out of all sessions (revoke refresh tokens) | Revoking invalidates his refresh tokens and session cookies, so apps must sign in again, and fail. In PowerShell it is Revoke-MgUserSignInSession. |
| Sign-in and sessions | Reset the password | Ticked: Reset the password | Belt and braces: if the account is ever re-enabled, his old password must not work. |
| Sign-in and sessions | Authentication methods | Ticked: Delete his authentication methods (phone number, Microsoft Authenticator) | His phone can still approve sign-ins for this account until the methods are removed. |
| Mail and OneDrive | Inbox rules and forwarding | Ticked: Check his inbox rules and forwarding, and remove anything that sends mail outside | People leaving for a competitor sometimes forward mail to themselves in their last weeks. Look before you hand the mailbox on. |
| Mail and OneDrive | Mailbox | Convert to a shared mailbox | A shared mailbox under 50 GB needs no licence, keeps every email, and can be opened by Amira. Deleting the user loses the mailbox after 30 days unless a hold or retention policy keeps it as an inactive mailbox. |
| Mail and OneDrive | Full Access for Amira | Ticked: Give Amira Patel Full Access to the mailbox | Full Access lets Amira open the mailbox in Outlook and answer his customers. |
| Mail and OneDrive | Automatic reply | Ticked: Set an automatic reply: "Jordan has left Contoso. Please contact Amira Patel, amira.patel@contoso.co.uk." | Customers get an answer, and a name, instead of silence. |
| Mail and OneDrive | Keep his mail for legal (7 years) | The org-wide retention policy "All mailboxes: keep 7 years" covers it (check he is included) | A retention policy or a hold keeps mail even if someone deletes it, and keeps the mailbox as an inactive mailbox if the user is deleted. A litigation hold on a shared mailbox needs a licence such as Exchange Online Plan 2: check the current licensing before you remove one. |
| Mail and OneDrive | OneDrive | Give Amira access to his OneDrive files | His OneDrive holds the proposals and price lists. Give Amira access, and let her move what she needs into the Sales site. When an account is deleted, its OneDrive is kept for 30 days by default and the manager can be given access. |
| Devices | Device actions | Company laptop (handed back today): Wipe, then pass it on; His own iPhone: wipe company data from Outlook and Teams (app selective wipe) | His iPhone is personal and not enrolled: app protection keeps company data inside Outlook and Teams, and a selective wipe removes just that. You cannot, and must not, erase his own photos. |
| Licences and groups | Groups and ownership | Ticked: Remove him from groups and distribution lists, and make Amira owner of the teams he owned | Teams and groups with no owner become orphans nobody can manage. Groups also carry access, in case the account is ever re-enabled. |
| Licences and groups | Licences | Remove the licence once the mailbox is shared | Convert first, then remove the licence. Removing the licence from a user mailbox starts a 30-day countdown to deleting it. |

The tests after you save it: 17:05: Outlook on his phone tries to sync; Monday: Amira picks up his customers; Two years later, legal ask for his emails; A year later, the account is re-enabled by mistake.

### Conditional Access

_Microsoft Entra admin centre: Entra ID > Conditional Access > Policies > New policy._

**The brief:** Make MFA the rule for everyone: every user and every guest, on every resource, with no exceptions for VIPs or IT. Exclude only the two break-glass accounts, start in report-only so you can check the results before anyone is blocked, and close the legacy sign-in back door that cannot do MFA.

**On the job:** Conditional Access is where most "I cannot get in" tickets end up. The sign-in logs show which policy applied and why. The golden rules: never lock out your own break-glass accounts, run new policies report-only first, and test with What If.

| Page | Setting | Set it to | Why |
|---|---|---|---|
| Name | Name | CA001-AllUsers-AllResources-RequireMFA | You will have twenty of these. A number, who, what and the control makes the list explain itself. |
| Users | Include | All users | All users includes guests and external users. A pilot group is how you start, not where you stop. |
| Users | Exclude | BG-EmergencyAccess (the two break-glass accounts) | Exclude only the break-glass accounts: cloud-only accounts with Global Administrator, kept for when a policy mistake locks everyone else out. Their sign-ins should alert the whole team. |
| Target resources | Target resources | All resources (formerly "All cloud apps") | Office 365 alone leaves the Azure portal, the admin centres and every other app open with just a password. |
| Target resources | Legacy authentication | Ticked: Also create CA002: block legacy authentication (Client apps: Exchange ActiveSync clients and Other clients) | Old protocols cannot do MFA, so attackers use them to get round it. Exchange Online has switched most of them off, but SMTP AUTH with basic authentication is only disabled by default from the end of December 2026. |
| Grant | Grant access | Require multifactor authentication | Start with MFA for everyone. Phishing-resistant strength is right for admins first, and compliant devices are a separate policy, because they would block guests and personal phones. |
| Session | Sign-in frequency | Not configured (a rolling window, about 90 days with use) | Constant prompts train people to approve every prompt they see, which is exactly what MFA fatigue attacks rely on. |
| Enable policy | Enable policy | Report-only | Report-only records what would have happened in the sign-in logs, without blocking anyone. Read the results for a week, fix the people who would fail, then turn it on. |

The tests after you save it: What If: Priya, Outlook on the web, from home; An attacker has Tom's password; A bad policy change locks every admin out; Read a week of report-only results.

### Authentication methods

_Microsoft Entra admin centre: Entra ID > Authentication methods > Policies._

**The brief:** Move Contoso off text messages and towards sign-in that cannot be phished. Microsoft Authenticator for everyone with app and location shown in prompts, passkeys available to all, Temporary Access Pass for onboarding and lost phones (8 hours at most), SMS and voice calls off, a campaign to nudge people who are still on them, and self-service password reset for everyone that asks for two methods.

**On the job:** Most MFA tickets are lost phones, new phones and people who never registered. A good methods policy turns those into self-service: a Temporary Access Pass from the desk, then the person re-registers themselves.

| Page | Setting | Set it to | Why |
|---|---|---|---|
| Methods | Microsoft Authenticator | Ticked: Enable, target: All users | The default method for most people: push notifications with number matching, which is always on and cannot be turned off. |
| Methods | Context in notifications | Ticked: Show application name and geographic location in push notifications | A prompt that says "Azure portal, from another country" is easy to recognise as not yours. |
| Methods | Passkey (FIDO2) | Ticked: Enable, target: All users | Passkeys, on a security key or in Microsoft Authenticator, cannot be phished: they only work on the real Microsoft sign-in page. Require them for admins with an authentication strength in Conditional Access. |
| Methods | Temporary Access Pass | Ticked: Enable, target: All users | Lets the service desk get a new starter, or someone with a lost phone, signed in safely so they can register new methods. |
| Methods | Temporary Access Pass: maximum lifetime | 8 hours | Long enough to set up a phone, short enough that a leaked pass is soon useless. |
| Methods | SMS | Not ticked: Enabled | Text messages can be intercepted, and a SIM swap moves someone's number, and their codes, to an attacker. |
| Methods | Voice call | Not ticked: Enabled | The same weakness as SMS: it follows the phone number. |
| Registration | Registration campaign (Microsoft Authenticator) | Enabled: snooze up to 3 times, then required | After sign-in, people still on text messages are asked to set up Microsoft Authenticator. |
| Password reset | Self-service password reset enabled | All | Forgotten passwords are among the most common service desk calls. Self-service reset ends them, as long as it asks for strong proof. |
| Password reset | Number of methods required to reset | 2 | One method is easy to fake with a stolen phone or a guessed answer. Two is the norm. |

The tests after you save it: An attacker moves Tom's number to a new SIM; MFA fatigue: 20 prompts at 2am; Priya drops her phone in the canal; Sam forgets his password.

Other ways to do it: **Microsoft Graph PowerShell**, Create, update and offboard users in bulk: New-MgUser, Update-MgUser, Revoke-MgUserSignInSession. **Lifecycle workflows**, Run joiner, mover and leaver tasks on HR dates (Microsoft Entra ID Governance). **HR-driven provisioning**, Creates, updates and disables accounts from the HR system. **Conditional Access What If and insights**, Test a policy against a pretend sign-in, and see report-only results across everyone. **Sign-in logs**, Every sign-in, with its MFA and Conditional Access result and an error code.

## Devices

Microsoft Intune builds, secures and supports the laptops. Set up Windows Autopilot so a laptop ships straight to someone's home, hold them on the Enrollment Status Page until it is ready, define compliance, harden the build and handle a lost device.

### Autopilot profile

_Microsoft Intune admin centre: Devices > Windows > Enrollment > Deployment profiles > Create profile._

**The brief:** New laptops ship from the supplier straight to staff at home. Build the deployment profile: user-driven and Microsoft Entra joined (there is no on-premises domain), people are standard users, skip the setup questions people get wrong, name devices CTS- and the serial number, convert the existing laptops too, and assign it to the UK-Laptops group tag.

**On the job:** When Autopilot works nobody notices. When it does not, a new starter is on the phone at 8am with a half-built laptop. Most failures are assignment (the profile never reached the device), network, or the Enrollment Status Page waiting on an app.

| Page | Setting | Set it to | Why |
|---|---|---|---|
| Basics | Name | AP-UserDriven-EntraJoin-UK | You may end up with several profiles (kiosks, shared devices, another country). Say what it does. |
| Basics | Convert all targeted devices to Autopilot | Ticked: Yes | Registers existing corporate devices in the group with Autopilot, so a reset or rebuild comes back through Autopilot instead of a manual setup. |
| Out-of-box experience | Deployment mode | User-driven | User-driven: the person signs in during setup and the device is theirs. Self-deploying: no user during setup, for kiosks, meeting rooms and shared devices. |
| Out-of-box experience | Join to Microsoft Entra ID as | Microsoft Entra joined | Hybrid join needs the device to reach a domain controller during setup and the Intune Connector for Active Directory. Contoso has no domain, and staff are at home: Entra join is the modern default. |
| Out-of-box experience | Language (Region) | English (United Kingdom) | Setting the language skips another screen and stops a laptop being set up in the wrong locale. |
| Out-of-box experience | Automatically configure keyboard | Ticked: Yes | Skips the keyboard screen. Needs a wired network or Wi-Fi already set up. |
| Out-of-box experience | Microsoft Software License Terms | Hide | Hiding it means the organisation accepts the terms on the user's behalf. |
| Out-of-box experience | Privacy settings | Hide | Hidden, the privacy choices come from your policies. Diagnostic data defaults to Required. |
| Out-of-box experience | Hide change account options | Hide | Stops people setting the laptop up with a personal account by mistake. |
| Out-of-box experience | User account type | Standard | Local admin rights let any malware a person runs take over the laptop. Where people genuinely need to elevate, Endpoint Privilege Management (Microsoft 365 E5 from July 2026) elevates one approved app, not the whole person. |
| Out-of-box experience | Allow pre-provisioned deployment | Ticked: Yes | Lets IT or the supplier pre-install the device apps before shipping, so the user's part is quicker. It needs a TPM 2.0 that supports attestation. |
| Out-of-box experience | Apply device name template | CTS-%SERIAL% | Up to 15 characters: letters, numbers and hyphens. %SERIAL% adds the serial number (cut to fit) and %RAND:x% adds x random digits. Templates only apply to Entra joined devices. |
| Assignments | Included groups | Autopilot-UK-Laptops (dynamic device group: group tag UK-Laptops) | Autopilot profiles are assigned to device groups. A dynamic group on the group tag, set when the supplier registers the hardware, catches every new laptop automatically. |

The tests after you save it: Priya unboxes her laptop at home; Priya tries to install a game she found online; The service desk looks up her laptop; The laptop is passed to a new starter (Autopilot Reset).

### Enrollment Status Page

_Microsoft Intune admin centre: Devices > Windows > Enrollment > Enrollment Status Page > Create._

**The brief:** New laptops reach the desktop before Microsoft 365 Apps and the VPN are installed, and new starters ring the service desk. Hold people on the setup screen until the apps that matter on day one are installed, with a sensible time limit, a helpful message with the desk number 0161 496 0123, logs they can collect, the option to reset if it fails, and the monthly quality update installed during setup.

**On the job:** The ESP is the screen people stare at during setup. Too loose and they get a half-built laptop. Too strict and one failing app blocks every new starter. Most ESP tickets trace back to one app that will not install silently.

| Page | Setting | Set it to | Why |
|---|---|---|---|
| Settings | Show app and profile configuration progress | Yes | With No the page is not shown at all: people reach the desktop while apps are still installing. |
| Settings | Show an error when installation takes longer than (minutes) | 90 | Microsoft 365 Apps alone can take a while on home broadband. Too short and healthy setups fail; too long and a stuck one wastes the morning. |
| Settings | Show custom message when time limit or error occurs | Ticked: Yes: "Setup did not finish. Call the service desk on 0161 496 0123 and read out the error code." | The default message tells people nothing useful. Give them a number and tell them what to say. |
| Settings | Turn on log collection and diagnostics page for end users | Ticked: Yes | Lets the user save the logs to a USB stick, or the desk talk them through it, instead of guessing. |
| Settings | Only show page to devices provisioned by out-of-box experience (OOBE) | Ticked: Yes | Without it, the page also shows to every new person who signs in to an existing device. |
| Settings | Install Windows quality updates (might restart the device) | Yes | Yes installs the latest monthly security update during setup, so a laptop that sat in a warehouse is patched before anyone uses it. It adds time and may restart the device. |
| Apps to wait for | Block device use until all apps and profiles are installed | Yes | Yes holds the person on the page until the selected apps are in. No shows progress but lets them skip it. |
| Apps to wait for | Allow users to reset device if installation error occurs | Ticked: Yes | A failed setup can be started again by the person, without a desk visit. |
| Apps to wait for | Allow users to use device if installation error occurs | Not ticked: Yes | Letting people carry on after an error gives them a half-built laptop, and the call comes later anyway. |
| Apps to wait for | Block device use until these required apps are installed | Selected | All means every required app, including large ones only some people need: one failure blocks the whole setup. Pick the apps people need on day one. |
| Apps to wait for | Selected apps | Microsoft 365 Apps for enterprise; Company Portal; GlobalProtect VPN | Wait for what people need to start work. Everything else installs in the background afterwards. |
| Assignments | Assigned to | Autopilot devices (all Autopilot-registered devices) | Assign it to the devices being built. The built-in Default policy covers everything else. |

The tests after you save it: A new laptop on home broadband; The VPN app fails to install; A slow connection: 10 Mbps; The service desk takes the call.

### Compliance policy

_Microsoft Intune admin centre: Devices > Compliance > Create policy > Windows 10 and later._

**The brief:** Conditional Access will only let compliant Windows laptops into Microsoft 365, so define compliant: BitLocker, Secure Boot, code integrity and a TPM, Windows 11 24H2 or later, Defender and the firewall on and up to date, and a Defender for Endpoint risk score of Medium or lower. Give people a day's grace with an email, and make sure a device that no policy reaches is never treated as compliant.

**On the job:** Compliance is the bridge between Intune and Conditional Access. The tickets: "Teams says my device is not compliant". The answer is in the device's compliance details in Intune, and is often a pending restart, an old build, or BitLocker waiting for a reboot to report.

| Page | Setting | Set it to | Why |
|---|---|---|---|
| Device Health | Require BitLocker | Require | Device Health Attestation checks at boot that the disk is encrypted. After BitLocker is turned on, the device must restart before it reports compliant. |
| Device Health | Require Secure Boot to be enabled on the device | Require | Secure Boot stops tampered boot loaders and rootkits loading before Windows. |
| Device Health | Require code integrity | Require | Checks that drivers and system files are signed and unaltered each time they load. |
| Device Properties | Minimum OS version | 10.0.26100 | Windows 11, version 24H2 is build 26100. Older builds are out of support for Enterprise. Raise the minimum as versions retire, and add the update number (such as 10.0.26100.7000) to catch devices that stopped patching. |
| System Security | Trusted Platform Module (TPM) | Require | The TPM protects BitLocker keys and Windows Hello. Windows 11 requires TPM 2.0. |
| System Security | Defender and firewall | Microsoft Defender Antimalware: Require; Microsoft Defender Antimalware security intelligence up-to-date: Require; Real-time protection: Require; Antivirus: Require; Firewall: Require | Each check fails a device where protection is off or out of date. Security intelligence updates come several times a day. |
| Defender for Endpoint | Microsoft Defender for Endpoint connector | Ticked: Connect Windows devices to Microsoft Defender for Endpoint: On (tenant setting) | The risk score comes from Defender for Endpoint through this connector. Without it, the risk setting below has nothing to read. |
| Defender for Endpoint | Require the device to be at or under the machine risk score | Medium | When Defender sees an active threat, the device becomes noncompliant and Conditional Access cuts it off until it is clean. Medium catches real trouble without blocking for every low alert. |
| Actions for noncompliance | Mark device noncompliant (days after noncompliance) | 1 | A short grace period stops people being blocked for a pending restart or a sync that has not happened yet, while they are told to fix it. |
| Actions for noncompliance | Send email to end user | Ticked: Yes: "Your laptop needs attention", with the steps and the desk number | People can fix most issues themselves, if they know. |
| Actions for noncompliance | Mark devices with no compliance policy assigned as | Not compliant | A tenant-wide setting. With Compliant, any device that misses the assignment passes Conditional Access. The compliance status validity period (30 days by default) also marks devices that stop checking in. |
| Actions for noncompliance | Assigned to | All users | Assign compliance to everyone who uses a device. Test on a pilot first, but the brief is for everyone. |

The tests after you save it: A laptop is left on a train; A laptop still on Windows 11 23H2 tries to open Outlook; Defender finds active malware: risk High; A device that no policy reaches.

### Device hardening

_Microsoft Intune admin centre: Endpoint security > Disk encryption, Attack surface reduction, Account protection._

**The brief:** The auditor says the laptops are soft: BitLocker keys are not backed up, Office macros can launch anything, every laptop has the same local admin password, and people are local admins. Harden the build without breaking Finance's Excel models: silent BitLocker with keys in Entra ID that rotate after use, the attack surface reduction rules that stop credential theft and booby-trapped documents (audited first), Windows LAPS, no standing local admins, and tamper protection on.

**On the job:** Hardening is a balance: every setting that stops an attacker can also stop someone working. The method is the same each time: audit, read the events, exclude only what is proven, then block. Most tickets after a hardening change are about a blocked macro or a missing admin right.

| Page | Setting | Set it to | Why |
|---|---|---|---|
| Disk encryption | Require device encryption | Ticked: Enabled | Turns BitLocker on for the operating system drive. |
| Disk encryption | Encrypt silently | Ticked: Allow Warning For Other Disk Encryption: Disabled, and Allow Standard User Encryption: Enabled | Silent encryption needs no prompt and no admin rights, so it happens on every Entra joined laptop without asking anyone. |
| Disk encryption | Save recovery information to Microsoft Entra ID | Ticked: Yes, and do not enable BitLocker until the recovery information is stored | The recovery key is what the service desk reads out when someone is stuck at the BitLocker recovery screen. No key, no laptop. |
| Disk encryption | Configure recovery password rotation | Refresh on for both Microsoft Entra joined and hybrid joined devices | After a recovery key is used, Windows creates a new one and stores it. A key read out over the phone stops working. |
| Attack surface reduction | Rules set to Block | Block credential stealing from the Windows local security authority subsystem (lsass.exe); Block all Office applications from creating child processes; Block executable content from email client and webmail; Block execution of potentially obfuscated scripts; Block Win32 API calls from Office macros; Block untrusted and unsigned processes that run from USB | Attack surface reduction rules stop the behaviours attackers rely on. The PSExec and WMI rule is the odd one out: it is not compatible with Configuration Manager and breaks some management tools. |
| Attack surface reduction | How you roll it out | Audit for two weeks on a pilot, review the events, exclude only what is proven, then Block | Audit mode logs what would have been blocked (event ID 1122) without blocking it. Finance macros that launch other programs show up there before they break. |
| Local admin password | Microsoft Entra device settings: Enable Microsoft Entra Local Administrator Password Solution (LAPS) | Ticked: Yes (tenant setting) | The tenant switch that lets devices back their LAPS password up to Entra ID. Without it the Intune policy cannot store anything. |
| Local admin password | Backup Directory | Backup the password to Microsoft Entra ID only | Windows LAPS gives every laptop its own local admin password, rotated on a schedule and stored in Entra ID. One leaked password no longer opens every laptop. |
| Local admin password | Password Age Days | 30 | How often the password changes. When it is backed up to Entra ID the minimum is 7 days. |
| Local admin password | Post Authentication Actions | Reset the password and logoff the managed account | After someone uses the LAPS password, Windows rotates it once the reset delay (24 hours by default) has passed. Logging off ends any session still using it. |
| Account protection | Local user group membership: Administrators | Replace: only the built-in Administrator (managed by LAPS) and the Microsoft Entra Joined Device Local Administrator role | Replace removes everyone not listed, including people who made themselves admins. Desk staff elevate through the Entra role, or use the LAPS password for one job. |
| Account protection | Defender tamper protection | Ticked: On | Stops malware, or a person with admin rights, turning Defender protection off. |

The tests after you save it: A user opens a booby-trapped Word document; An attacker on one laptop tries to dump passwords; The attacker tries the local admin password on other laptops; Tom is stuck at the BitLocker recovery screen.

### Lost device

_Microsoft Intune admin centre: Devices > All devices > CTS-5CG24 > Remote actions._

**The brief:** Tom Hughes, Head of Finance, left his company laptop (CTS-5CG24, Entra joined, BitLocker on) and his own iPhone (Outlook and Teams under app protection, not enrolled) in a taxi. Protect his account first, then the data, in an order that keeps the evidence and the chance of finding the laptop, report it properly, and get Tom working again today.

**On the job:** Lost and stolen devices are a weekly event in any company. The panic response, delete everything at once, destroys evidence and the chance of locating the laptop. The calm response is: account first, locate, record, then wipe.

| Page | Setting | Set it to | Why |
|---|---|---|---|
| Account | Revoke Tom's sessions | Ticked: Revoke sessions (sign out everywhere) | Ends the sessions on both devices first: whatever happens to the hardware, the account is closed to it. |
| Account | Authentication methods | Ticked: Remove Microsoft Authenticator on the lost iPhone from his methods | Whoever has the phone should not be able to approve his sign-ins. |
| Laptop | Remote actions for CTS-5CG24 | Locate device; Wipe: Wipe device, and continue to wipe even if devices lose power | Locate first: once wiped, a device stops reporting. Remote lock is not available for Windows PCs in Intune. Deleting the record removes the device from Intune, so no wipe can ever reach it. |
| iPhone | Personal iPhone (not enrolled) | App selective wipe: Outlook and Teams | The phone is his, and not enrolled: you can only wipe the company data inside the protected apps, and that is all you should touch. |
| Report and recover | Evidence | Ticked: Before any wipe: record the serial number, last check-in, last IP address and recent sign-ins | The police, the insurer and your data protection lead will ask. After a wipe it is harder to get. |
| Report and recover | Report it to | The security team and the data protection lead, who decide whether it must be reported, and how fast | A lost device with personal data may be a reportable breach. Under UK GDPR a reportable breach goes to the ICO within 72 hours. That is a decision for the data protection lead, with your evidence. |
| Report and recover | Get Tom working | Ticked: Issue a one-time Temporary Access Pass, and a spare laptop from stock through Autopilot | Tom registers Authenticator on his new phone with the pass, and a spare laptop builds itself while he waits. |

The tests after you save it: The finder opens the laptop and tries to sign in; A week later the laptop connects to Wi-Fi; Someone opens Outlook on the iPhone; Tom wants to work this afternoon.

Other ways to do it: **Windows Autopilot device preparation**, The newer Autopilot: Entra join only, no hardware hash, and the apps and scripts chosen in the policy. **Settings catalog**, Every Windows setting Intune can manage, searchable in one place. **Security baselines**, Microsoft's recommended settings for Windows, Edge and Defender as one policy you can tune. **Remote Help**, Secure screen sharing and control for the service desk, with Entra sign-in and logging. In Microsoft 365 E3 from July 2026. **Device query and reports**, Live answers from a device, plus compliance, encryption and inventory reports. Advanced Analytics is in E3 from July 2026.

## Apps

Package a Win32 app properly, deploy Microsoft 365 Apps, protect company data on personal phones with app protection, and let Remediations find and fix common faults before anyone calls.

### Win32 app

_Microsoft Intune admin centre: Apps > Windows > Add > Windows app (Win32)._

**The brief:** Package Contoso Expenses 4.2.1 (ContosoExpenses-4.2.1-x64.msi, wrapped as an .intunewin) for every Windows laptop. It must install silently as system without restarting anyone mid-meeting, uninstall cleanly, be detected by its MSI product code and version, only target 64-bit Windows, replace version 4.1, and be required on all devices.

**On the job:** Packaging is the daily bread of desktop and Modern Workplace engineers. Nearly every "the app did not install" ticket is one of four things: not silent, wrong install context, a detection rule that lies, or an assignment that never reached the device. The log to read is IntuneManagementExtension.log.

| Page | Setting | Set it to | Why |
|---|---|---|---|
| App information | Name | Contoso Expenses 4.2.1 | The name people see in Company Portal. Make it readable. |
| App information | Publisher | Contoso | Name, Description and Publisher are required. |
| Program | Install command | msiexec /i "ContosoExpenses-4.2.1-x64.msi" /qn /norestart | /qn runs the MSI with no interface at all. Without it the installer waits for clicks nobody will make, and Intune gives up after the install time limit (60 minutes by default). /norestart leaves restarts to Intune. |
| Program | Uninstall command | msiexec /x "{6F1C9B2E-4D7A-4E21-9C35-2B8A9E5D1F04}" /qn | Required. The product code is in the MSI's properties, and Intune shows it once the .intunewin is uploaded. Test the uninstall too: one day you will need it. |
| Program | Install behavior | System | A per-machine MSI writes to Program Files and the HKLM registry, which needs admin rights. As System it installs for everyone; as User it fails for standard users. |
| Program | Device restart behavior | Determine behavior based on return codes | With "based on return codes", 3010 means a soft reboot: the user is told a restart is needed and can choose when. |
| Program | Return codes | Ticked: Keep the defaults: 0 Success, 1707 Success, 3010 Soft reboot, 1641 Hard reboot, 1618 Retry | 1618 means another installation is already running: Intune waits and retries. Without it, a clash with Windows Update shows as a failure. |
| Requirements | Operating system architecture | x64 | This is a 64-bit MSI. On 32-bit Windows it fails. On ARM64 Windows, x64 apps run under emulation: test first. |
| Detection rules | Detection rule | MSI: product code {6F1C9B2E-4D7A-4E21-9C35-2B8A9E5D1F04}, product version greater than or equal to 4.2.1 | Detection is how Intune knows the app is there. "File exists" is still true when an old version is installed, so Intune reports success for an upgrade that never happened. |
| Supersedence | Supersedence | Replaces Contoso Expenses 4.1: uninstall previous version: Yes | Supersedence upgrades people who have 4.1. With uninstall Yes, Intune removes 4.1 first; with No, the new installer must upgrade in place, which this MSI does not. |
| Assignments | Required | All devices | Required installs it with no action from anyone. Everyone claims expenses, and the app is per machine, so assign it to devices. |

The tests after you save it: A standard user's laptop gets the app; Windows Update is installing at the same time; A laptop that has version 4.1; Check the install status in Intune.

### Microsoft 365 Apps

_Microsoft Intune admin centre: Apps > Windows > Add > Microsoft 365 Apps (Windows 10 and later)._

**The brief:** Deploy Microsoft 365 Apps to every Windows laptop: 64-bit, Monthly Enterprise Channel, Word, Excel, PowerPoint, Outlook, OneNote and Teams, removing the old Office 2016 MSI installs some laptops still have, and accepting the licence terms for users so nobody sees a first-run prompt.

**On the job:** Office is the app everyone notices. The tickets: an add-in that broke after an update, Outlook profile problems, a 32-bit Excel running out of memory, and Office stuck installing because an old MSI version is still on the laptop.

| Page | Setting | Set it to | Why |
|---|---|---|---|
| Configure app suite | Select Office apps | Word; Excel; PowerPoint; Outlook (classic); OneNote; Teams | Install what people use. Skype for Business Online was retired in 2021, and Publisher reached end of support in October 2026. Access goes only to the few who need it, through a separate assignment. |
| Properties | Architecture | 64-bit | 64-bit is the default and handles large Excel files. 32-bit is only for old add-ins that need it. Changing later means uninstalling first. |
| Properties | Update channel | Monthly Enterprise Channel | Current Channel gets new features as soon as they are ready. Monthly Enterprise gets them once a month on Patch Tuesday, which is predictable for support. Semi-Annual is for devices where change must be rare. |
| Properties | Remove other versions | Ticked: Yes: remove MSI versions of Office | Click-to-Run Office will not install next to an MSI Office: the install fails. |
| Properties | Version to install | Latest | A specific version is for troubleshooting, not for everyone: new laptops would start months out of date. |
| Properties | Use shared computer activation | Not ticked: Yes | For shared devices, Azure Virtual Desktop and Windows 365 Frontline, where many people use one installation. One-person laptops do not need it. |
| Properties | Accept the Microsoft Software License Terms on behalf of users | Ticked: Yes | Otherwise everyone gets a licence prompt the first time they open an app. |
| Assignments | Required | All devices | Microsoft 365 Apps goes to every Windows laptop as a required install, and is usually one of the apps the Enrollment Status Page waits for. |

The tests after you save it: A laptop with Office 2016 MSI gets the policy; Finance opens a 1.5 GB Excel model; Patch Tuesday for Office; Priya opens Word for the first time.

### App protection (BYOD)

_Microsoft Intune admin centre: Apps > Protection > Create policy > iOS/iPadOS._

**The brief:** Staff may use Outlook, Teams, OneDrive, Edge and the Microsoft 365 Copilot app on their own iPhones without enrolling them. Keep company data inside those apps: no copying or saving it into personal apps, a PIN or Face ID, jailbroken phones wiped, and data removed after 90 days offline. Pair it with Conditional Access so only protected apps get in.

**On the job:** BYOD is a negotiation: people want their own phone, the company wants its data protected. App protection keeps the line clear: nothing on the phone is managed except the company data inside the work apps. Tickets are usually "I cannot paste into WhatsApp", which is the policy working.

| Page | Setting | Set it to | Why |
|---|---|---|---|
| Apps | Public apps | Microsoft Outlook; Microsoft Teams; Microsoft OneDrive; Microsoft Edge; Microsoft 365 Copilot | Only apps built with the Intune SDK can be protected. Company data in an app outside the policy is not protected at all. |
| Data protection | Backup org data to iTunes and iCloud backups | Block | Company mail in a personal iCloud backup is outside your control for ever. |
| Data protection | Send org data to other apps | Policy managed apps | Policy managed apps means company data only opens in other protected apps. |
| Data protection | Save copies of org data | Block: allow OneDrive for Business and SharePoint only | Block with OneDrive and SharePoint allowed means attachments can be saved, but only to company storage. |
| Data protection | Restrict cut, copy, and paste between other apps | Policy managed apps with paste in | Paste in lets people paste an address from a text message into Outlook, but nothing goes out of the work apps. |
| Access requirements | PIN for access | Require | A separate PIN, or Face ID, protects the work apps even if the phone is unlocked and handed to a child. |
| Access requirements | Touch ID or Face ID instead of PIN | Ticked: Allow | Biometrics make the PIN painless, so people do not fight it. |
| Conditional launch | Jailbroken/rooted devices | Wipe data | A jailbroken phone has no reliable security: apps can read each other's data. |
| Conditional launch | Offline grace period: Wipe data (days) | 90 | If the app does not check in for this long, the company data in it is wiped. It is what cleans up a lost phone nobody reported. |
| Conditional Access | Conditional Access grant for iOS and Android | Require app protection policy | Without Conditional Access, people can add their work account to the built-in Mail app, which has no protection. "Require approved client app" was retired on 30 June 2026 and policies using it became read-only: use "Require app protection policy". |
| Assignments | Included groups | All users | App protection policies are assigned to users. Anyone not assigned gets the apps with no protection. |

The tests after you save it: Copy a client's email into WhatsApp; Save an attachment to the Files app; Add the work account to the iPhone Mail app; He leaves the company.

### Remediation

_Microsoft Intune admin centre: Devices > Scripts and remediations > Remediations > Create._

**The brief:** An old tweaking tool keeps disabling the Windows Update service on some laptops, so they stop patching. Create a remediation: detection exits 1 when the service is disabled, remediation sets it back to Manual and starts it, runs as SYSTEM in 64-bit PowerShell, daily, on the 20-device pilot first. Check the devices are licensed for Remediations.

**On the job:** Remediations are how a Modern Workplace team stops fixing the same fault by hand. Find a ticket that keeps coming back, write a detection script that spots it and a remediation that fixes it, pilot it, then let it run every day. The report shows how often it found and fixed the problem.

| Page | Setting | Set it to | Why |
|---|---|---|---|
| Basics | Name | REM-WindowsUpdateService-Fix | You will have dozens: say what it detects and fixes. |
| Basics | Licence check | Ticked: Devices are licensed for Remediations (Windows Enterprise E3 or E5, in Microsoft 365 E3 and E5; Windows Education A3 or A5; or Windows Virtual Desktop Access per user) | Remediations is a Windows Enterprise feature. You confirm the licensing when you first use it. |
| Settings | Detection script file | Detect-WUService.ps1: exit 1 when the service start type is Disabled, otherwise exit 0 | Exit code 1 means "problem found, run the remediation". Exit 0 means "fine". A script that always exits 0 never triggers a fix, whatever it prints. |
| Settings | Remediation script file | Fix-WUService.ps1: Set-Service wuauserv -StartupType Manual, Start-Service wuauserv, write one line of output | Keep remediations small and safe: fix the one thing, write a line of output for the report, and never restart someone's laptop without warning. |
| Settings | Run this script using the logged-on credentials | No (runs as SYSTEM) | Changing a service needs admin rights. Standard users do not have them, so run as SYSTEM. |
| Settings | Enforce script signature check | No | Yes only works if your scripts are signed with a certificate the devices trust. Without that, every run fails. |
| Settings | Run script in 64-bit PowerShell | Yes | In 32-bit PowerShell on 64-bit Windows, some system folders and registry paths are silently redirected, so scripts look in the wrong place. |
| Assignments | Schedule | Daily: every 1 day | Daily is plenty for a setting that drifts. Hourly is noisy; Once misses it coming back. |
| Assignments | Assign to | Remediation pilot (20 devices) | A bad script at scale breaks every laptop at once. Pilot it, read the report, then widen it. |

The tests after you save it: The first run on the pilot; Read the device status report; Run it now on one laptop (Run remediation); Roll it out to all devices.

Other ways to do it: **Microsoft Win32 Content Prep Tool**, IntuneWinAppUtil.exe wraps an installer and its files into an .intunewin package. **Enterprise App Management**, A catalogue of ready-packaged apps that Intune keeps up to date. In Microsoft 365 E5 from July 2026. **Microsoft Store app (new)**, Deploy Store apps, which then update themselves through winget. **PowerShell App Deployment Toolkit**, A free, open-source wrapper for awkward installers: close-app prompts, deferrals and logs. **flewis5/intune-remediations**, Everyday Intune remediation scripts explained in plain English, on GitHub.

## Updates

Every month Microsoft releases security updates and every year a new Windows 11 version. Build update rings so a bad update reaches a few people first, with deadlines so nobody stays unpatched, and move the estate to the next Windows version in waves.

### Update ring

_Microsoft Intune admin centre: Devices > Windows > Windows updates > Update rings > Create profile._

**The brief:** Create Ring 3, Broad, for everyone not in the Pilot or Early rings: monthly quality updates 7 days after release, restarts handled automatically outside working hours, a 3-day deadline with a 2-day grace period, normal Windows notifications, and nothing paused. Feature updates are controlled by a separate feature update policy.

**On the job:** Patch Tuesday is the second Tuesday of each month. The work: watch the pilot ring, read the known issues, pause if something breaks, and chase the devices that never install. The report you live in is the Windows quality update report.

| Page | Setting | Set it to | Why |
|---|---|---|---|
| Update ring settings | Quality update deferral period (days) | 7 | How long after release this ring is offered the update. Pilot gets 0 days, Early a few, Broad about a week: if something breaks, the pilot finds it first. |
| Update ring settings | Feature update deferral period (days) | 0 | When a feature update policy chooses the Windows version, set this to 0 so the two do not fight. |
| Update ring settings | Quality updates paused | Not ticked: Paused (someone paused them last month and forgot) | A pause lasts 35 days, then updates resume by themselves. Use it when a bad update is spreading, and write down why. |
| User experience settings | Automatic update behavior | Reset to default | The default installs automatically and restarts outside active hours, which Windows learns from use. Notify download waits for people to click, and many never do. |
| User experience settings | Option to show update notifications | Use the default Windows Update notifications | People need to know a restart is coming. With everything off, the first they hear is the restart itself. |
| User experience settings | Use deadline settings | Ticked: Allow | Deadlines are what make patching happen: after the deadline, the update installs and the device restarts. |
| User experience settings | Deadline for quality updates (days) | 3 | Days after the update is offered before it is forced. Three days covers a working week. |
| User experience settings | Grace period (days) | 2 | Extra days for a device that was off: someone back from holiday is not restarted the moment they sign in. |
| User experience settings | Auto reboot before deadline | Ticked: Yes | Lets Windows restart outside active hours before the deadline, instead of forcing it at the deadline. |
| Assignments | Included groups | Ring 3 Broad (everyone not in Pilot or Early) | Each device should be in exactly one ring. All devices would overlap the Pilot and Early rings, and conflicting settings mean unpredictable patching. |

The tests after you save it: Patch Tuesday: a security update is released; The update breaks printing in the pilot ring; Priya comes back from two weeks' leave; Day 14: read the quality update report.

### Feature update

_Microsoft Intune admin centre: Devices > Windows > Windows updates > Feature updates > Create profile._

**The brief:** The change board approved Windows 11, version 26H2 for the whole estate. Roll it out gradually, a group every week, respecting Microsoft's safeguard holds, after checking the readiness report. Make sure the update rings do not hold it back.

**On the job:** A new Windows 11 version arrives every autumn. Enterprise editions get 36 months of support per version, so most teams upgrade yearly or every other year. The upgrade itself is usually smooth: the work is finding the apps and drivers that are not.

| Page | Setting | Set it to | Why |
|---|---|---|---|
| Deployment settings | Name | FU-Win11-26H2-Gradual | Name the version and the rollout, so next year's policy is easy to tell apart. |
| Deployment settings | Feature update to deploy | Windows 11, version 26H2 | Windows 11, version 26H2 arrived in September 2026, as a small enablement package for 24H2 and 25H2 devices. Enterprise editions get 36 months of support per version; 24H2 Enterprise ends in October 2027. |
| Deployment settings | Rollout options | Make update available gradually | Gradually splits devices into groups offered the update at intervals, so a problem shows up in the first group, not everywhere. |
| Deployment settings | Days between groups | 7 | A week between groups gives time for tickets to show a pattern. |
| Deployment settings | Disable safeguards for feature updates | Not ticked: Yes (set in an update ring or the settings catalog) | Safeguard holds stop the upgrade on devices with a known problem, such as an incompatible driver, until it is fixed. Turn them off only to test a fix. |
| Deployment settings | Readiness | Ticked: Run the Windows feature update device readiness report and the app compatibility report first | They list the apps and drivers with known issues on the target version, before you find them in tickets. |
| Deployment settings | Update rings | Ticked: Feature update deferral in every update ring is 0 days | A deferral in a ring can hold devices back from the version this policy picks. |
| Assignments | Included groups | All Windows devices | With a gradual rollout the groups are made for you, so assign it to everyone. |

The tests after you save it: Group 1 is offered the upgrade; A laptop with an incompatible audio driver; Head office network on the first day; Read the feature update report.

Other ways to do it: **Windows Autopatch**, Microsoft runs the rings, deadlines and reports for Windows, drivers, Microsoft 365 Apps, Edge and Teams. Granular approval of quality updates from October 2026. **Hotpatch**, Monthly security updates that apply without a restart on eligible Windows 11 Enterprise devices. **Driver and firmware updates policy**, Approve, pause or decline drivers and firmware from Windows Update. **Windows quality and feature update reports**, Which devices are behind, and why.

## Collaboration

Exchange Online, SharePoint, OneDrive and Teams are where people work all day, and where most tickets come from. Set up a shared mailbox properly, control external sharing, and stop strangers walking into meetings.

### Shared mailbox

_Exchange admin centre: Recipients > Mailboxes > Add a shared mailbox._

**The brief:** Accounts Payable needs invoices@contoso.co.uk. The three AP clerks, Aisha, Ben and Chloe, must read it and send as it, with sent mail kept in the shared mailbox so everyone sees the full conversation, and the mailbox appearing in their Outlook by itself. Nobody else gets in, nobody signs in to it directly, and it needs no licence.

**On the job:** Shared mailbox requests are among the most common tickets in Microsoft 365: create one, add someone, "it does not show in my Outlook", "my replies go from my own address". Each has a setting behind it, and this screen covers them all.

| Page | Setting | Set it to | Why |
|---|---|---|---|
| Basics | Display name | Accounts Payable | The name suppliers see in the From line. |
| Basics | Email address | invoices@contoso.co.uk | Suppliers send to invoices@contoso.co.uk. The onmicrosoft.com address works but looks like a phishing email. |
| Permissions | Read and manage (Full Access) | Aisha Khan (AP clerk); Ben Morris (AP clerk); Chloe Wright (AP clerk) | Full Access lets someone open the mailbox and read everything in it. Supplier bank details pass through here, so only the clerks. |
| Permissions | Send as | Aisha Khan; Ben Morris; Chloe Wright | Send as makes a reply come from invoices@contoso.co.uk itself. Without it, replies go from the clerk's own address, or fail. |
| Permissions | Automatically add the mailbox to Outlook (automapping) | Ticked: Yes | Automapping adds the mailbox to classic Outlook for each person given Full Access directly. It does not work when access is given through a group. |
| Sent items and sign-in | Sent items | Ticked: Copy items sent as this mailbox (MessageCopyForSentAsEnabled) | Puts a copy of every reply sent as the mailbox in its own Sent Items, so the whole team sees what was said. |
| Sent items and sign-in | Block sign-in for the mailbox account | Ticked: Yes | Every shared mailbox has a user account behind it, with a password nobody manages. Block sign-in: people open it through their own accounts. |
| Sent items and sign-in | Licence | No licence: under 50 GB, no archive or hold needed | A shared mailbox needs no licence up to 50 GB. It needs one for more space, an online archive or a litigation hold. |

The tests after you save it: Ben replies to a supplier; Chloe opens Outlook the next morning; Someone tries to sign in as invoices@contoso.co.uk; The Finance audit: who can read it?.

### External sharing

_SharePoint admin centre: Policies > Sharing._

**The brief:** A client said a link from Contoso "just opened" when it was forwarded to them by mistake. Tighten sharing: no Anyone links, guests must sign in with the account the invite was sent to, sharing only with the partner fabrikam.co.uk and the auditors tailspin-audit.co.uk, guest access expiring after 60 days, links defaulting to specific people with view only, and guests unable to reshare. OneDrive must be no more open than SharePoint.

**On the job:** Sharing tickets go both ways: "my client cannot open the link" and "how did this file reach that person?". The answer is usually in the sharing settings at the tenant level, then the site, then the link itself.

| Page | Setting | Set it to | Why |
|---|---|---|---|
| External sharing | SharePoint: content can be shared with | New and existing guests | New and existing guests means people outside must sign in, or verify with a code, before they open anything. Sites can be more restrictive than this, never less. |
| External sharing | OneDrive: content can be shared with | New and existing guests | OneDrive can never be more open than SharePoint. Most leaks start in someone's OneDrive. |
| More external sharing settings | Limit external sharing by domain | Allow only specific domains: fabrikam.co.uk, tailspin-audit.co.uk | An allow list means files can only go to the organisations you work with, not to personal email addresses. |
| More external sharing settings | Guests must sign in using the same account to which sharing invitations are sent | Ticked: Yes | Without it, an invitation forwarded to someone else works for them. |
| More external sharing settings | Allow guests to share items they don't own | Not ticked: Yes | Guests passing your files on to their own contacts is how a file reaches people you never chose. |
| More external sharing settings | Guest access to a site or OneDrive will expire automatically after this many days | 60 | 0 means never. With a limit, the owner extends access for guests who still need it, and the rest lose it automatically. |
| File and folder links | Default link type | Specific people (only the people the user specifies) | The default is what most people pick, because it is already selected. Specific people is the safe default. |
| File and folder links | Default permission | View | View by default; people choose Edit when they mean it. |

The tests after you save it: A shared link is forwarded to the wrong person; Someone shares the budget with their Gmail; The auditor opens a file three months later; A partner shares one of your files with their supplier.

### Teams meetings

_Microsoft Teams admin centre: Meetings > Meeting policies > Global (Org-wide default)._

**The brief:** A forwarded invite let a stranger straight into the all-staff meeting. Fix the org-wide default: only people in Contoso go straight in, everyone else waits in the lobby, including people dialling in. Clients without Teams can still join, but anonymous people cannot start a meeting. External people cannot take control of a shared screen, recordings expire after 120 days, and transcription is on.

**On the job:** Teams tickets: "my guest is stuck in the lobby", "I cannot record", "why did that person get in?". Meeting policies set the defaults, and organisers can change most of them per meeting in Meeting options. Policies take a few hours to apply.

| Page | Setting | Set it to | Why |
|---|---|---|---|
| Meeting join and lobby | Anonymous users can join a meeting | Ticked: On | Clients without Teams join from a browser as anonymous users. Turning it off stops them joining at all. |
| Meeting join and lobby | Anonymous users and dial-in callers can start a meeting | Not ticked: On | With it on, a stranger can open your meeting before you arrive. |
| Meeting join and lobby | Who can bypass the lobby | People in my org | People in my org: colleagues walk in, everyone else waits to be admitted. The Teams default is "People in my org and guests". |
| Meeting join and lobby | People dialing in can bypass the lobby | Not ticked: On | A phone number tells you nothing about who is calling. |
| Meeting join and lobby | Who can admit from lobby | Organizers and presenters | Presenters can help admit people in a big meeting. Tighten it for sensitive meetings through Meeting options. |
| Content sharing | External participants can give or request control | Not ticked: On | Control of a shared screen means control of the presenter's mouse and keyboard. |
| Recording and transcription | Meeting recording | Ticked: On | Recordings are saved to OneDrive (for meetings) or SharePoint (for channel meetings). |
| Recording and transcription | Default expiration time for recordings | 120 days (default) | Recordings hold faces, voices and whatever was on screen. Expiry tidies them up; owners can extend the ones that matter. |
| Recording and transcription | Transcription | Ticked: On | Transcripts make meetings searchable and accessible, and power the meeting recap. |

The tests after you save it: A forwarded invite reaches a stranger; A client without Teams joins from a browser; Someone dials in ten minutes early; Six months later: the recordings.

Other ways to do it: **Exchange Online PowerShell**, Mailbox permissions, message trace with Get-MessageTraceV2, and mail flow. **SharePoint Online Management Shell**, Tenant and site sharing settings: Set-SPOTenant and Set-SPOSite. **Microsoft Teams PowerShell**, Meeting, messaging and calling policies: Set-CsTeamsMeetingPolicy and Grant-CsTeamsMeetingPolicy. **Retention policies**, Keep or delete content for a set time across Exchange, SharePoint, OneDrive and Teams.

## Security & data

Microsoft Purview protects the data itself. Stop personal and card data leaving with data loss prevention, and encrypt what matters with a sensitivity label that travels with the file.

### Data loss prevention

_Microsoft Purview portal: Data loss prevention > Policies > Create policy._

**The brief:** Stop National Insurance numbers and payment card numbers leaving Contoso through email, Teams chat, SharePoint and OneDrive. Only sharing outside the company counts. For a few numbers, show a policy tip and let people override with a business reason; for 10 or more, block it outright and alert the security team. Run it in simulation mode with policy tips first.

**On the job:** DLP generates two kinds of tickets: "it blocked my legitimate email" and "why did it not stop this?". Both are tuned with evidence from simulation mode and activity explorer, never by guessing.

| Page | Setting | Set it to | Why |
|---|---|---|---|
| What to protect | Sensitive info types | Credit Card Number; U.K. National Insurance Number (NINO) | Built-in sensitive info types find patterns with checksums and nearby keywords, which keeps false positives down. IBANs are on every supplier invoice, so including them would block normal work. |
| Locations | Locations | Exchange email; SharePoint sites; OneDrive accounts; Teams chat and channel messages | Data leaves through every channel. Teams chat and Devices need E5-level licensing (Microsoft 365 E5, or the E5 Compliance add-on), which Contoso has added for this. Devices (endpoint DLP) also needs devices onboarded and its own plan: add it later. |
| Policy settings | Detect when content is shared | With people outside my organisation | Payroll sends National Insurance numbers to HR every day: that is fine. The risk is the data going outside. |
| Policy settings | Low volume (1 to 9 instances) | Policy tip, allow override with a business justification | One number to an accountant may be legitimate. A tip teaches, the justification is recorded, and you can review the overrides. |
| Policy settings | High volume (10 or more instances) | Block everyone, no override | A spreadsheet of hundreds of card numbers going outside is never routine. |
| Policy settings | User notifications | Ticked: Notify users with policy tips and email | Policy tips appear in Outlook, Teams and Office as people work, which is where they learn. |
| Policy settings | Incident reports | Ticked: Send an alert to admins when a rule match occurs (high volume) | Someone has to look at the big matches, quickly. |
| Policy mode | Policy mode | Run the policy in simulation mode, and show policy tips while in simulation mode | Simulation shows what would match, without blocking anything. With tips on, people see the warnings and learn before enforcement starts. |

The tests after you save it: HR emails one payslip to an outside accountant; Someone emails 400 card numbers to a Gmail address; A card number pasted into a Teams chat with a guest; Two weeks of simulation results.

### Sensitivity label

_Microsoft Purview portal: Information protection > Sensitivity labels > Create a label._

**The brief:** Create the Confidential label for files and emails: encrypted so only Contoso staff can open it, and edit it, with offline access limited to 7 days and co-authoring working. Mark it with a header and footer, recommend it when card numbers or National Insurance numbers are found, publish it to everyone with General as the default for documents, and ask for a reason before anyone removes or lowers a label.

**On the job:** Labels are what make protection travel with a file: emailed, downloaded or copied to a USB stick, a Confidential file still only opens for Contoso staff. The tickets: "I cannot open this file from a partner", "AutoSave is off", and "the label is not in my Word".

| Page | Setting | Set it to | Why |
|---|---|---|---|
| Name and scope | Name | Confidential | People see this name in the Sensitivity menu. Use plain words. |
| Name and scope | Description for users | Business data that would harm Contoso if shared outside. Only Contoso staff can open it. | Shown as a tooltip when people choose a label. |
| Name and scope | Scope | Files and other data assets; Emails | Files and emails for this label. Groups and sites labels control a team's privacy and sharing, which is a separate design. |
| Encryption | Control access | Ticked: Apply or remove encryption: Configure encryption settings | Encryption is what keeps the protection when the file leaves your systems. |
| Encryption | Assign permissions now or let users decide? | Assign permissions now | Assign now means the label always means the same thing. Letting users decide is for special cases like "Do Not Forward". |
| Encryption | Users and groups | All users and groups in your organisation: Co-Author | Any authenticated user includes anyone with a free Microsoft account: it encrypts, but keeps nobody out. |
| Encryption | Allow offline access | Only for a number of days: 7 | How long a downloaded file opens without checking in. A week covers travel; Always means a leaver can open downloaded copies far longer. |
| Encryption | Co-authoring for files with sensitivity labels | Ticked: Turn on co-authoring for files with sensitivity labels (tenant setting) | Without it, encrypted files cannot be edited by two people at once in the desktop apps, and AutoSave is off. |
| Content marking | Content marking | Header: CONFIDENTIAL; Footer: Contoso Confidential | Visible marking tells people, and printed copies, that the content is confidential. |
| Auto-labelling | Auto-labelling for files and emails | Recommend the label when Credit Card Number or U.K. National Insurance Number (NINO) is found | A recommendation in Office teaches people and lets them decide. Automatic labelling is strong, but test it first. Both need E5-level licensing (Microsoft 365 E5, or the E5 Compliance add-on). |
| Publish | Publish to | All users and groups | A label is only offered in the apps once a label policy publishes it to people. |
| Publish | Default label for documents | General | A default label means every new document is labelled. Defaulting to an encrypted label breaks sharing with partners. |
| Publish | Justification | Ticked: Users must provide a justification to remove a label or lower its classification | Downgrades are recorded with a reason, which deters casual removal and helps investigations. |

The tests after you save it: A Confidential budget is emailed to a personal Gmail; Two people edit the file together; A leaver opens a downloaded copy three weeks later; Someone types a card number into a new document.

Other ways to do it: **Content explorer and activity explorer**, Where sensitive data is, and what people do with it. **Insider Risk Management**, Spots risky patterns, such as a leaver downloading thousands of files. **Microsoft Defender for Cloud Apps**, Session controls and app discovery, such as blocking downloads on unmanaged devices. **Data Security Posture Management**, Reports on overshared data, including what Microsoft 365 Copilot can reach.

## Cloud PC & VDI

End-user computing is more than laptops. Give contractors a Windows 365 Cloud PC they reach from any device, and build an Azure Virtual Desktop host pool that a call centre shares in shifts.

### Windows 365 Cloud PC

_Microsoft Intune admin centre: Devices > Windows 365 > Provisioning policies > Create policy._

**The brief:** Twenty contractors join for six months and will work from their own laptops. Give them Windows 365 Enterprise Cloud PCs: Microsoft Entra joined on the Microsoft hosted network in United Kingdom, the current gallery image with Microsoft 365 Apps, single sign-on, 2 vCPU and 8 GB each, standard users who can restore their own Cloud PC, assigned only to the W365-Contractors group, with MFA required to connect.

**On the job:** Cloud PCs take most of the hardware out of EUC: no shipping, no lost laptops, a new desktop in under an hour. The tickets move to connection quality, sign-in, and "my Cloud PC is slow", which is usually the size or the network.

| Page | Setting | Set it to | Why |
|---|---|---|---|
| General | Name | W365-Contractors-UK | Say who it is for. |
| General | License type | Enterprise | Enterprise gives each person their own Cloud PC, all day. Frontline suits shift workers who only need one part of the time. |
| General | Join type | Microsoft Entra join | Entra join needs no domain controllers and works on the Microsoft hosted network. Hybrid join needs an Azure network connection that can reach your domain. |
| General | Network | Microsoft hosted network | The Microsoft hosted network is managed for you. You only need your own network when Cloud PCs must reach things on it privately. |
| General | Geography | United Kingdom | Cloud PCs near the people using them feel faster, and keep the data where you said it would be. |
| General | Use Microsoft Entra single sign-on | Ticked: Yes | One sign-in to Windows App, and they are in their Cloud PC with no second prompt. |
| Image | Image | Gallery image: Windows 11 Enterprise + Microsoft 365 Apps (current version) | Gallery images are kept up to date by Microsoft. An old custom image starts every Cloud PC months behind on patches. |
| Configuration | Language and region | English (United Kingdom) | The language and keyboard Windows starts with. |
| Configuration | Licence assigned to the group (size) | 2 vCPU, 8 GB RAM, 128 GB | The size comes from the Windows 365 licence each person has. 2 vCPU and 8 GB suits Microsoft 365 Apps and Teams; bigger is for developers and designers. |
| Configuration | User settings: local administrator | Standard user | Contractors are standard users, like everyone else. |
| Configuration | User settings: allow user to initiate restore service | Ticked: Yes, restore points every 12 hours | People can roll their own Cloud PC back to an earlier point, without a ticket. |
| Assignments | Assigned to | W365-Contractors | Cloud PCs are provisioned for people in the group who also have a Windows 365 licence. |
| Assignments | Conditional Access | Ticked: Require MFA for Windows 365 and Azure Virtual Desktop | The Cloud PC holds company data. Connecting to it from a personal laptop should need MFA every time a session starts. |

The tests after you save it: A contractor connects from home; A contractor deletes a project folder by mistake; A contractor tries to install their own tool; The contract ends after six months.

### Azure Virtual Desktop

_Microsoft Azure portal: Azure Virtual Desktop > Host pools > Create a host pool._

**The brief:** Sixty call-centre agents per shift use the same three apps. Build a pooled host pool on Windows 11 Enterprise multi-session: hosts sized for about 16 sessions each, enough of them for 60 agents with one host drained for patching, Microsoft Entra joined and enrolled in Intune, profiles that follow agents in FSLogix containers, the desktop in the agents' workspace, single sign-on, and VMs that switch off when nobody is working.

**On the job:** AVD puts you in charge of the hosts: images, patching, capacity and profiles. Most tickets are slow logons (profiles), "the desktop is not there" (workspace and assignments) and capacity at shift change.

| Page | Setting | Set it to | Why |
|---|---|---|---|
| Basics | Host pool name | hp-callcentre-prod-uksouth | Say what it is, which environment and where. |
| Basics | Host pool type | Pooled | Pooled: many people share each VM, which suits shifts on the same apps. Personal: one VM per person. |
| Basics | Load balancing algorithm | Breadth-first | Breadth-first spreads sessions across hosts for the best experience. Depth-first fills one host before the next, which saves money with a scaling plan. A scaling plan can use different ones at different times of day. |
| Basics | Max session limit | 16 | The most sessions one host takes. Load balancing and the scaling plan work out capacity from it, so set it to what one VM really holds. |
| Virtual machines | Image | Windows 11 Enterprise multi-session + Microsoft 365 Apps | Multi-session lets many people sign in to one Windows 11 VM. Windows Server needs Remote Desktop Services licences (CALs) on top. |
| Virtual machines | Virtual machine size | Standard D4s v5 (4 vCPU, 16 GiB) | Light call-centre work runs about four sessions per vCPU. A D4s v5 holds about 16 agents. |
| Virtual machines | Number of VMs | 5 | Enough for 60 agents with one host drained for patching. |
| Virtual machines | Domain to join | Microsoft Entra ID | Entra joined hosts need no domain controllers. FSLogix on Azure Files then uses Microsoft Entra Kerberos. |
| Virtual machines | Enroll VM with Intune | Ticked: Yes | Hosts get the same security policies, apps and compliance as laptops. |
| Workspace | Register desktop app group | Ticked: Yes, to workspace ws-callcentre | People see desktops through a workspace. An app group not registered to one is invisible. |
| Workspace | Assignments (desktop app group) | CallCentre-Agents | Assign the desktop app group to the agents' group. |
| Workspace | RDP properties: Microsoft Entra single sign-on | Ticked: Connections will use Microsoft Entra authentication for single sign-on | One sign-in to Windows App, straight into the session. |
| Profiles and scaling | User profiles | FSLogix profile containers on Azure Files | In a pooled host pool, agents land on a different VM each shift. FSLogix keeps each profile in a container on Azure Files and attaches it wherever they sign in. |
| Profiles and scaling | Scaling plan | Ticked: Power off hosts outside shift hours, ramp up before each shift | VMs cost money while running. A scaling plan starts hosts before the shift and shuts empty ones down after it. |
| Profiles and scaling | Start VM on Connect | Ticked: Yes | If someone connects when every host is off, one starts for them. |

The tests after you save it: 08:00: sixty agents sign in; Next day: an agent lands on a different host; 02:00: nobody is working; Patch Tuesday for the hosts.

Other ways to do it: **Windows App**, One client for Windows 365, Azure Virtual Desktop and Microsoft Dev Box, on Windows, Mac, iOS, Android and the web. **Windows 365 Boot and Switch**, Boot a PC straight into its Cloud PC, or switch between local and cloud from Task View. **Azure Virtual Desktop Insights**, Connection reliability, sign-in times and host performance in Azure Monitor. **Azure Compute Gallery**, Store and version golden images, then build session hosts from them.

