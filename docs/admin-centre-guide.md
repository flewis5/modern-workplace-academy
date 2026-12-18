# 8/24 Elite Modern Workplace Academy: admin centre guide

Names follow the UK version of the academy (contoso.co.uk, London and Manchester). Switch the academy to the US for contoso.com.

Every simulated screen, setting by setting: the value the brief needs, and why. The academy starts each screen on values a busy team might leave behind, some of them unsafe; this is the finished answer. [Back to the documents](README.md).

## Identity

Microsoft Entra ID is where every sign-in starts. Create a new starter properly, close every door when someone leaves, make MFA the rule with Conditional Access, move people to sign-in methods that cannot be phished, and get guests, password resets, dynamic groups and licensing right.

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

### Guest access

_Microsoft Entra admin centre: Entra ID > External Identities > External collaboration settings._

**The brief:** The board has agreed to work in Teams with the partner firm at fabrikam.co.uk and the auditors at tailspin-audit.co.uk. Today anyone can invite anyone, guests can browse the whole directory, and nobody has looked at these settings since the tenant was created. Let staff invite guests from those two domains only, keep guests to what they are invited to, and close every other door.

**On the job:** Guest requests arrive every week: a partner needs a channel, an auditor needs a folder. Get the tenant-wide settings right once and each request becomes a two-minute job instead of a risk assessment. Access reviews then remove the guests nobody needs any more.

| Page | Setting | Set it to | Why |
|---|---|---|---|
| Guest user access | Guest user access restrictions | Guest user access is restricted to properties and memberships of their own directory objects (most restrictive) | With member-level access a guest can list every user, group and device in your directory: a ready-made phishing list. The most restrictive setting still lets guests work in the teams, sites and apps they are invited to. |
| Guest invite settings | Guest invite restrictions | Member users and users assigned to specific admin roles can invite guest users including guests with member permissions | Staff should be able to invite the partners the business has agreed. Guests should not be able to invite more guests, or access spreads with nobody in the company deciding. |
| Guest invite settings | Self-service sign up | Not ticked: Enable guest self-service sign up via user flows | Self-service sign-up lets anyone with the link create their own guest account for apps you publish. It is for customer-facing apps, not for working with two named partners. |
| Guest invite settings | Leaving your organization | Ticked: Allow external users to remove themselves from your organization | Guests can leave your directory themselves from My Account, which is what privacy law expects and saves a ticket. Their access goes when they leave. |
| Collaboration restrictions | Collaboration restrictions | Allow invitations only to the specified domains (most restrictive) | An allow list means a mistyped or personal address cannot be invited by accident. When the business agrees a new partner, add its domain. A deny list only blocks what someone thought of. |
| Collaboration restrictions | Target domains | fabrikam.co.uk; tailspin-audit.co.uk | The domains the list applies to. Personal email domains on an allow list defeat the point of having one. |

The tests after you save it: A sales rep invites her contact at fabrikam.co.uk; Someone invites a personal Gmail address; A guest tries to list everyone in the company.

### Password reset

_Microsoft Entra admin centre: Entra ID > Password reset > Properties._

**The brief:** Password resets are a third of the service desk's calls, and last month a caller talked a technician into resetting a director's password. Turn on self-service password reset for everyone with two methods, make people register at their next sign-in, tell them when their password changes, and write reset passwords back to on-premises Active Directory, because the company is still hybrid.

**On the job:** A forgotten password is the most common call any desk takes, and the one most open to social engineering: a caller who knows a name and a manager can often talk their way into a reset. Self-service reset with strong methods removes both the cost and the risk.

| Page | Setting | Set it to | Why |
|---|---|---|---|
| Properties | Self service password reset enabled | All | Selected limits reset to one group, which is how you pilot it. All turns it on for everyone. Administrators always have self-service reset, with stricter rules, whatever this says. |
| Authentication methods | Number of methods required to reset | 2 | With one method, whoever holds the phone can reset the password. With two, an attacker needs two things. This setting stays here; which methods count is set in the Authentication methods policy, since the legacy password reset method settings were retired on 30 September 2025. |
| Authentication methods | Methods enabled in the Authentication methods policy | Microsoft Authenticator; Email to an alternate address | Microsoft Authenticator is the strongest method. Email to a personal address is a reasonable second one, because a thief needs the phone and the inbox. Security questions are the weakest: answers are guessed or found on social media, and admins cannot use them at all. |
| Registration | Require users to register when signing in? | Yes | Nobody can reset with methods they never registered. Yes prompts people at their next sign-in, when it is easy, instead of on the morning they are locked out. |
| Registration | Number of days before users are asked to re-confirm their authentication information | 180 | People change phones and email addresses. Asking every 180 days keeps the methods current. 0 means they are never asked again. |
| Notifications | Notify users on password resets? | Yes | An email when the password changes tells the real person at once if someone else reset it. |
| Notifications | Notify all admins when other admins reset their password? | Yes | An admin password reset is worth knowing about: it is one of the first things an attacker does with a stolen admin's phone. |
| On-premises integration | Enable password write back for synced users | Yes | In a hybrid company the password lives in Active Directory. Without writeback a reset in the cloud is refused for synced users, and they still call the desk. Writeback is set up in Microsoft Entra Connect or Cloud Sync. |
| On-premises integration | Allow users to unlock accounts without resetting their password | Yes | Most lockouts are a few wrong guesses, not a forgotten password. Unlocking is quicker and keeps the password they know. |

The tests after you save it: Monday 08:10: Sam has forgotten his password; Someone steals Sam's phone; Sam is locked out after five wrong tries.

### Dynamic group

_Microsoft Entra admin centre: Entra ID > Groups > All groups > New group._

**The brief:** Every Autopilot laptop registered with the group tag UK-Laptops needs the UK build policies. Today a technician adds laptops to the group by hand, and some are always missed. Create a security group with dynamic device membership that picks up every Autopilot device with that tag, and nothing else. Name it to the house standard and give it an owner.

**On the job:** Groups decide who and what gets every policy, app and licence. Dynamic groups keep themselves up to date from attributes, which removes a whole class of "it never got the policy" tickets, as long as the rule is right and tested.

| Page | Setting | Set it to | Why |
|---|---|---|---|
| Group | Group type | Security | Device groups must be Security groups. Microsoft 365 groups are for people working together: they come with a mailbox, a SharePoint site and often a team. |
| Group | Group name | DEV-UK-Autopilot-Laptops | A naming standard (DEV- for devices, USR- for people, LIC- for licences) says what a group is for before anyone opens it, and makes it easy to find in assignments. |
| Group | Role assignment | Not ticked: Microsoft Entra roles can be assigned to the group | Role-assignable groups are for admin roles only. They cannot have dynamic membership, and the setting cannot be changed after the group is created. |
| Group | Membership type | Dynamic Device | Assigned means someone adds members by hand. Dynamic Device evaluates a rule against device attributes and keeps the membership up to date by itself. Dynamic groups need Microsoft Entra ID P1. |
| Dynamic membership rules | Rule syntax | (device.devicePhysicalIds -any (_ -eq "[OrderID]:UK-Laptops")) | Autopilot stores the group tag in the device's physical IDs as [OrderID]:tag, so this rule picks up exactly the laptops registered with that tag, even before they have a name. [ZTDid] matches every Autopilot device, and name or OS rules catch things you never meant to include. |
| Dynamic membership rules | Validate Rules | Ticked: Validate the rule against sample devices before saving | Validate Rules tests the rule against devices you pick and shows whether each would be a member. A typo here can empty a group, and every policy assigned to it, within minutes. |
| Owners and description | Owners | Workplace Services team (2 named engineers) | An owner is accountable for the group. Named owners from the team outlive any one person: when you leave, someone still knows why the group exists. |
| Owners and description | Group description | All Autopilot laptops with group tag UK-Laptops. Used by the UK build policies. | One sentence on what the group is and what uses it saves the next engineer an afternoon of detective work. |

The tests after you save it: A new laptop is registered with tag UK-Laptops; A Windows server is joined to Entra ID; A laptop is registered with another country's tag.

### Group licensing

_Microsoft Entra admin centre: Entra ID > Groups > LIC-M365-E3 > Licenses > Assignments._

**The brief:** The company is moving from direct licences to group-based licensing. Assign Microsoft 365 E3 to LIC-M365-E3 with every service on except Viva Engage, which has not been launched. Before you save: the group must only hold people who need E3, members without a usage location need one, and the old direct licences must go once the group licence is active.

**On the job:** Licences are money, and messy licensing is where it leaks: leavers still licensed, shared mailboxes holding paid licences, the wrong product on the wrong people. Group-based licensing makes the group the only thing anyone needs to change.

| Page | Setting | Set it to | Why |
|---|---|---|---|
| Group | Group | LIC-M365-E3 (security group, assigned, 218 members) | A dedicated licence group means membership means one thing: this person gets E3. Adding and removing people then has no side effects on email lists or Teams. |
| Group | Members to keep in LIC-M365-E3 | 212 people in office roles | Shared mailboxes under 50 GB and room mailboxes need no licence. In a licence group they quietly take paid licences every month. |
| Licences | Product | Microsoft 365 E3 | The brief is E3. E5 costs far more and those licences were bought for the security team. F3 is for frontline staff and has no desktop Office apps. |
| Licences | Services (service plans) | Exchange Online (Plan 2); SharePoint Online (Plan 2); Microsoft 365 Apps for enterprise; Microsoft Intune | Each licence is a bundle of service plans. Turning one off in the group assignment turns it off for every member at once, and turning it back on later is a single change. |
| Before you save | Members without a usage location (3) | Set their usage location to United Kingdom first | Group-based licensing falls back to the tenant's country for members with no usage location. That is only right if they work there: usage location decides which services can legally be offered. |
| Before you save | Direct licences | Ticked: Remove the direct E3 assignments once the group licence shows as active | A person with the same licence directly and from a group uses one licence, not two. But the direct one stays behind when they leave the group: that is the licence nobody notices. |

The tests after you save it: A new analyst is added to the group; Someone moves to a role without E3; The licence report at month end.

Other ways to do it: **Microsoft Graph PowerShell**, Create, update and offboard users in bulk: New-MgUser, Update-MgUser, Revoke-MgUserSignInSession. **Lifecycle workflows**, Run joiner, mover and leaver tasks on HR dates (Microsoft Entra ID Governance). **HR-driven provisioning**, Creates, updates and disables accounts from the HR system. **Conditional Access What If and insights**, Test a policy against a pretend sign-in, and see report-only results across everyone. **Sign-in logs**, Every sign-in, with its MFA and Conditional Access result and an error code.

## Devices

Microsoft Intune builds, secures and supports the devices. Set up Windows Autopilot and device preparation, control enrolment, bring in iPhones through Apple Business Manager, define compliance, harden the build with Defender and Windows Hello, back up folders to OneDrive, target with filters and handle a lost device.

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

### Autopilot device preparation

_Microsoft Intune admin centre: Devices > Enrollment > Windows > Device preparation policies > Create > User-driven._

**The brief:** A new subsidiary of 40 people gets laptops from a retailer that cannot register hardware hashes. Use Windows Autopilot device preparation: Microsoft Entra joined, standard users, the essential apps and scripts installed before the desktop, a sensible timeout, and an error message with the service desk number. It must only affect the subsidiary.

**On the job:** Device preparation is the newer Autopilot: no hardware hash, one policy, and only the apps and scripts you pick install during setup. It shines for new tenants, subsidiaries and Windows 365. Most failures trace back to the device group, so check that first.

| Page | Setting | Set it to | Why |
|---|---|---|---|
| Device group | Device group | DEV-APDP-Subsidiary (assigned security group, owner: Intune Provisioning Client) | During setup each device is added to this group, so the selected apps and scripts target it straight away. It must be an assigned security group owned by the Intune Provisioning Client service principal (app ID f1346770-5b25-470b-88bd-d5744ab7952c, sometimes shown as Intune Autopilot ConfidentialClient). Dynamic groups cannot be used. |
| Configuration | User account type | Standard User | Standard User keeps people out of the local Administrators group. Admin rights make malware and mistakes far worse; use Endpoint Privilege Management for the odd elevation. |
| Out-of-box experience | Minutes allowed before showing installation error | 60 | Long enough for the selected apps and scripts on home broadband. Too short and setup fails on slow connections; 60 is the default. |
| Out-of-box experience | Custom error message | Setup could not finish. Call the service desk on 0161 496 0123 and quote the code on this screen. | People see this message when setup fails. The desk's number saves a confused hunt for help. |
| Out-of-box experience | Allow users to skip setup after multiple attempts | No | Skipping lands people on a desktop without the security apps and settings. On a brand-new laptop it is better to fail clearly and fix it. |
| Out-of-box experience | Show link to diagnostics | Yes | Lets people collect logs when setup fails, so the desk reads the cause instead of guessing. |
| Apps and scripts | Allowed Applications (up to 25) | Microsoft 365 Apps for enterprise; Company Portal; Contoso VPN client | Only the apps selected here install during setup; everything else installs after the desktop appears. Pick the essentials, and assign each one to the device group too or it is skipped. |
| Apps and scripts | Allowed Scripts (up to 10) | Set-RegionalSettings.ps1 (English (United Kingdom)); Remove-ConsumerApps.ps1 | Scripts that must run before the person signs in, such as language and region. Like apps, each must also be assigned to the device group. |
| Assignments | Included groups (users) | USR-Subsidiary-All (40 people) | Device preparation policies are assigned to users. All users would change how every new laptop in the company is set up, not just the subsidiary's. |

The tests after you save it: A new starter switches on her laptop at home; Setup runs on slow hotel Wi-Fi; A laptop in the main company is reset.

### Enrollment restrictions

_Microsoft Intune admin centre: Devices > Enrollment > Device platform restriction and Device limit restriction._

**The brief:** Staff have been enrolling their own Windows PCs, a few old Android phones enrolled with the legacy device administrator mode, and one technician has 11 devices against his name. Company laptops come through Autopilot and company iPhones through Apple Business Manager, so block personal enrolment, block the legacy Android mode, and set a sensible device limit. Personal phones use Outlook and Teams with app protection instead.

**On the job:** Enrollment restrictions are set once and then show up in tickets for years: "my new laptop says 80180014", "I cannot add my phone". Knowing exactly what each restriction blocks, and what counts as corporate, is how you answer those in a minute.

| Page | Setting | Set it to | Why |
|---|---|---|---|
| Windows | Windows (MDM): personally owned devices | Block | Block stops personal Windows PCs enrolling. Company devices still enrol, because Windows Autopilot, bulk enrollment, co-management, corporate identifiers and device enrollment manager accounts all count as corporate. Personal PCs still reach Microsoft 365 in the browser, where Conditional Access and app protection apply. |
| iOS and Android | iOS/iPadOS: personally owned devices | Block | Company iPhones enrol through Apple automated device enrollment and count as corporate, so they are not affected. Personal iPhones use Outlook and Teams with app protection, which protects company data without managing someone's own phone. |
| iOS and Android | Android Enterprise (work profile): personally owned devices | Block | The brief is app protection for personal phones. A work profile is a good option for companies that want it, but it is a decision to make on purpose, not a default left on. |
| iOS and Android | Android device administrator | Block | Device administrator is Android's legacy management mode. Google deprecated it, and Intune ended support for it on devices with access to Google Mobile Services on 31 December 2024. Keep it blocked. |
| Device limit | Device limit | 5 | How many devices one person can enrol. Five covers a laptop, a phone, a tablet and a spare. Fifteen is the maximum and lets old devices pile up against people's names. |
| Device limit | Device enrollment manager | Ticked: Make the technician's enrolment account a device enrollment manager (DEM) for the loan pool | A device enrollment manager account can enrol up to 1,000 devices without raising the limit for everyone. Use a dedicated account for it, not someone's everyday account. |

The tests after you save it: Someone enrols their home PC; A new Autopilot laptop is switched on; The technician enrols his twelfth loan laptop.

### iPhones (ADE)

_Microsoft Intune admin centre: Devices > Enrollment > Apple > Enrollment program tokens > Contoso ABM > Profiles > Create profile > iOS/iPadOS._

**The brief:** Sixty iPhones for the sales team arrive through Apple Business Manager next week. Each belongs to one person. They must arrive supervised and locked into management, ask for the person's Microsoft Entra sign-in and MFA during setup, wait for the company's Wi-Fi, apps and restrictions before reaching the home screen, never pair with a home computer, and be named so the desk can find them.

**On the job:** Company phones are bought through Apple Business Manager so they enrol themselves when switched on. The enrollment policy decides what that first five minutes looks like, and some of it, such as supervision, can only be set at setup: get it wrong and every phone needs wiping.

| Page | Setting | Set it to | Why |
|---|---|---|---|
| Management settings | User affinity | Enroll with User Device Affinity | Each sales rep has their own iPhone, so it belongs to a user: that brings Conditional Access, their own apps and their mailbox. Without affinity is for shared and kiosk devices. |
| Management settings | Select where users must authenticate | Setup Assistant with modern authentication | Setup Assistant with modern authentication asks for the Entra sign-in and MFA during setup itself. With Just in Time registration the Company Portal app is no longer needed. Microsoft recommends it for every policy with user affinity. |
| Management settings | Await final configuration | Ticked: Await final configuration | The phone waits on a locked screen until the most important policies (Wi-Fi, restrictions, certificates) are installed, so nobody reaches the home screen half set up. Microsoft recommends Yes. |
| Management settings | Supervised | Yes | Supervision unlocks what a company phone needs: silent app installs, preventing app removal, more restrictions and single app mode. It can only be turned on when the phone is set up, so get it right now. |
| Management settings | Locked enrollment | Yes | Locked enrollment hides the button in Settings that removes the management profile, so a phone cannot quietly leave management. |
| Naming and pairing | Sync with computers | Deny All | Deny All stops the phone pairing with a home computer, which could back up or copy company data off it. |
| Naming and pairing | Device name template | SALES-{{SERIAL}} | A template such as SALES-{{SERIAL}} names every phone the same way, so the desk finds it in seconds. Supervised devices only. |
| Setup Assistant | Setup Assistant screens to hide | Siri; Screen Time; Apple Pay | Hiding screens people do not need makes setup quicker. Never hide Passcode: the passcode is what encrypts company data on the phone. Location Services is needed by maps and travel apps. |

The tests after you save it: A sales rep switches on her new iPhone; Someone tries to remove management; She plugs it into her home Mac.

### OneDrive folder backup

_Microsoft Intune admin centre: Devices > Configuration > Create > Windows 10 and later > Settings catalog > OneDrive._

**The brief:** A laptop died last month and three years of someone's Desktop went with it. Move everyone's Desktop, Documents and Pictures into OneDrive silently, sign OneDrive in with their Windows account, stop people moving the folders back, and stop small disks filling up. Roll it out to a pilot group first.

**On the job:** Known Folder Move (now called OneDrive folder backup) is the cheapest backup a company will ever buy. The work is in the rollout: tell people first, pilot it, watch for huge files and odd file types, then go wide in waves.

| Page | Setting | Set it to | Why |
|---|---|---|---|
| Known folders | Silently move Windows known folders to OneDrive | Ticked: Silently move Windows known folders to OneDrive | Moves Desktop, Documents and Pictures into OneDrive without asking, so they are backed up and follow the person to a new laptop. It needs your tenant ID. |
| Known folders | Tenant ID | 7f3b2c1a-9d4e-4b6f-8a2c-5e1d0f9b3c7a | The move only happens for accounts in this tenant. Copy the tenant ID from the overview page of the Microsoft Entra admin centre. |
| Known folders | Folders to move | Desktop; Documents; Pictures | Desktop is where people actually keep things. Moving only Documents misses exactly the files that were lost. |
| Known folders | Notification | Ticked: Show notification to users after folders have been redirected | A one-off notification tells people why their files now show cloud icons, which saves a wave of tickets. |
| Known folders | Prevent moving folders back | Ticked: Prevent users from redirecting their Windows known folders to their PC | Without it, people can move the folders back to the laptop and lose the protection without anyone knowing. |
| Sign-in and disk space | Silent sign-in | Ticked: Silently sign in users to the OneDrive sync app with their Windows credentials | Signs OneDrive in with the Windows account automatically, so the move happens without anyone opening OneDrive. |
| Sign-in and disk space | Storage Sense: Cloud Content Dehydration Threshold | 30 days | Files On-Demand is always on in current OneDrive versions, so files can be online-only. Storage Sense goes further: files nobody has opened for 30 days go back to online-only, so small disks do not fill up. It needs Storage Sense allowed on the device. |
| Assignments | Included groups | DEV-KFM-Pilot (25 devices), then everyone in waves | Moving folders on every laptop at once uploads every Desktop at once: it can saturate the office connection and surprises people. A pilot finds the problems, such as huge files and blocked file types, first. |

The tests after you save it: A laptop dies on Friday afternoon; She signs in to a replacement laptop; Someone tries to move their Desktop back.

### Windows Hello for Business

_Microsoft Intune admin centre: Devices > Enrollment > Windows > Windows Hello for Business._

**The brief:** The company is going passwordless on Windows. Turn on Windows Hello for Business for every new laptop, with the key held in the TPM, a PIN of at least 6 digits that never expires and has no complexity rules, face and fingerprint with enhanced anti-spoofing, and security keys for the hot desks.

**On the job:** Windows Hello for Business replaces the Windows password with a PIN or biometric tied to that one laptop. It is the foundation of passwordless: the PIN never leaves the device, so a phished password stops mattering.

| Page | Setting | Set it to | Why |
|---|---|---|---|
| Windows Hello for Business | Configure Windows Hello for Business | Enabled | Enabled makes Windows set up Windows Hello for Business during setup on every new device. Not configured leaves it to Windows defaults, so some devices get it and some do not. Disabled turns it off. |
| Windows Hello for Business | Use a Trusted Platform Module (TPM) | Required | Required means the key is created inside the TPM chip and cannot be copied off the laptop. Preferred falls back to a software key on devices without a working TPM. |
| PIN rules | Minimum PIN length | 6 | A Windows Hello PIN only works on that one laptop, and the TPM locks it after repeated wrong guesses. Six digits is strong without being hard to remember. |
| PIN rules | Lowercase, uppercase letters and special characters in PIN | Allowed | Complexity makes PINs harder to remember without making them much safer, because the TPM already limits guessing. Allowed lets people use letters if they want to. |
| PIN rules | PIN expiration (days) | 0 | 0 means it never expires. The PIN is never sent anywhere, so forcing changes only pushes people to predictable PINs. |
| Biometrics and security keys | Allow biometric authentication | Yes | Face and fingerprint are faster than a PIN, and the biometric data never leaves the laptop. |
| Biometrics and security keys | Use enhanced anti-spoofing, when available | Yes | Windows Hello face sign-in uses infrared cameras, which a printed photo does not fool. Enhanced anti-spoofing adds a further liveness check on hardware that supports it. |
| Biometrics and security keys | Use security keys for sign-in | Enabled | FIDO2 security keys let people sign in to any shared laptop with the key and its PIN, without setting up Windows Hello on each one. |

The tests after you save it: A new laptop is set up; Someone watches her type her PIN; A colleague signs in at a hot desk.

### Defender Antivirus

_Microsoft Intune admin centre: Endpoint security > Antivirus > Create policy > Windows > Microsoft Defender Antivirus._

**The brief:** An audit found real-time protection switched off on some laptops by an old "performance fix", cloud protection not configured, and local admins adding their own exclusions. Build the antivirus policy the auditor expects: real-time and cloud protection on with a high block level, potentially unwanted apps blocked, network protection blocking, a daily quick scan while laptops are awake, and only Intune deciding the exclusions.

**On the job:** Microsoft Defender Antivirus is on every Windows device. The question is whether it is configured, and whether anyone can quietly switch parts of it off. Pair this policy with tamper protection, set in the Windows Security Experience profile, so nobody can.

| Page | Setting | Set it to | Why |
|---|---|---|---|
| Protection | Allow Realtime Monitoring | Allowed. Turns on and runs the real-time monitoring service. | Real-time protection scans files as they are opened and downloaded. Turning it off "for performance" removes the main defence. |
| Protection | PUA Protection | PUA Protection on | Potentially unwanted apps are adware, toolbars, crypto miners and bundled installers: not quite malware, but nothing a company laptop should run. |
| Protection | Enable Network Protection | Enabled (block mode) | Network protection blocks connections to known phishing and malware sites from any app, not just the browser. Audit mode only logs them. |
| Cloud protection | Allow Cloud Protection | Allowed. Turns on Cloud Protection. | Cloud protection checks suspicious files against Microsoft's cloud in milliseconds and catches new malware that local signatures do not know yet. |
| Cloud protection | Cloud Block Level | High | High blocks more unknown files while keeping false positives low. High Plus and Zero Tolerance block more, including legitimate unknown tools, so pilot them first. |
| Cloud protection | Cloud Extended Timeout (seconds) | 50 | Lets Defender hold a suspicious file for up to 50 more seconds while the cloud decides. Most decisions take far less. |
| Cloud protection | Submit Samples Consent | Send safe samples automatically | Cloud protection works best when Defender can send suspicious files for analysis. Safe samples leaves out files likely to contain personal data, such as documents. |
| Scans | Scan Parameter | Quick scan | A daily quick scan checks the places malware hides. With real-time protection on, a daily full scan mostly slows laptops down. |
| Scans | Schedule Quick Scan Time | 12:00 | Laptops are usually asleep at 2am. Midday, when they are on, works better: quick scans are light enough not to be noticed. |
| Local changes | Disable Local Admin Merge | Disable Local Admin Merge | With local admin merge disabled, exclusions and settings made on the laptop itself are ignored, so only Intune's apply. A local admin cannot quietly exclude a folder. |

The tests after you save it: Someone downloads brand-new malware; An app connects to a known phishing site; A local admin excludes C:\Tools.

### Assignment filter

_Microsoft Intune admin centre: Tenant administration > Filters > Create > Managed devices._

**The brief:** A Surface firmware tool must install only on corporate Surface Laptops: never on personal devices, and never on the Dell meeting-room PCs. The app is assigned as Required to All devices. Create a Windows filter that matches corporate devices made by Microsoft Corporation whose model starts with Surface Laptop, check it against real devices, and use it to include only those devices.

**On the job:** Filters narrow an assignment without building another group. They are evaluated when the device checks in, so they are fast, but they compare text exactly: one wrong word and an app silently installs nowhere, or everywhere.

| Page | Setting | Set it to | Why |
|---|---|---|---|
| Basics | Platform | Windows 10 and later | A filter belongs to one platform, and an assignment can only use filters for the same platform as the app. |
| Basics | Filter name | FLT-WIN-Corp-SurfaceLaptop | Filters are reused across assignments, so a clear name (FLT-platform-what) saves someone guessing what filter1 does. |
| Rules | Rule 1: ownership | device.deviceOwnership -eq "Corporate" | Ownership is set when a device enrols; Autopilot devices are Corporate. Matching on it keeps personal devices out whatever else they match. |
| Rules | Rule 2: manufacturer | device.manufacturer -eq "Microsoft Corporation" | Filters compare text exactly. Surface devices report their manufacturer as "Microsoft Corporation", so "Microsoft" alone matches nothing. Check the value in the device's hardware properties before you trust a rule. |
| Rules | Rule 3: model | device.model -startsWith "Surface Laptop" | Model names include the generation, such as "Surface Laptop 7". -eq needs the whole string to match; -startsWith matches every generation. |
| Rules | Preview devices | Ticked: Preview the devices that match before saving | Preview lists the devices that match right now. A filter that matches nothing stops the app installing anywhere, and nothing tells you. |
| Assignment | Filter mode in the app assignment (Required, All devices) | Include filtered devices in assignment | A filter sits on top of a group assignment. Include means only devices that match get the app. Exclude means every device except those. |

The tests after you save it: A corporate Surface Laptop 7 checks in; A Dell meeting-room PC checks in; A personal Surface Laptop 6 checks in.

Other ways to do it: **Windows Autopilot device preparation**, The newer Autopilot: Entra join only, no hardware hash, and the apps and scripts chosen in the policy. **Settings catalog**, Every Windows setting Intune can manage, searchable in one place. **Security baselines**, Microsoft's recommended settings for Windows, Edge and Defender as one policy you can tune. **Remote Help**, Secure screen sharing and control for the service desk, with Entra sign-in and logging. In Microsoft 365 E3 from July 2026. **Device query and reports**, Live answers from a device, plus compliance, encryption and inventory reports. Advanced Analytics is in E3 from July 2026.

## Apps

Package a Win32 app properly and upgrade it safely, deploy Microsoft 365 Apps and Store apps, lock down Edge, protect company data on personal phones with app protection, and let Remediations find and fix common faults before anyone calls.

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

### Store app

_Microsoft Intune admin centre: Apps > Windows > Add > Microsoft Store app (new)._

**The brief:** Deploy the Company Portal from the Microsoft Store to every Windows laptop, installed for the device so it is there before anyone signs in. At the same time, stop people browsing the Store for games, without breaking the apps Intune installs from it or the updates that keep them patched. An old policy forcing the private store is still assigned.

**On the job:** The Microsoft Store app (new) type uses winget behind the scenes: no packaging, and the app updates itself. Most problems come from old Store policies left over from the retired Microsoft Store for Business.

| Page | Setting | Set it to | Why |
|---|---|---|---|
| App information | App | Company Portal, publisher Microsoft Corporation (Store ID 9WZDNCRFJ3PZ) | Search the Store by name and check the publisher. The Store app type installs the real package with winget and keeps it updated. A web link only opens a website. |
| App information | Installation behavior | System | System installs the app once for the device, before anyone signs in and for everyone who uses it. User installs it per person after they sign in. |
| Assignments | Assignment | Required: All devices | Required installs it on every device without anyone asking. Available shows it in the Company Portal, which is a problem when the app is the Company Portal. |
| Store access (settings catalog) | Turn off the Store application | Enabled | Enabled blocks the Store app, and Store installs through winget, for people. Built-in apps still update and Intune can still install Microsoft Store app (new) apps. |
| Store access (settings catalog) | Require Private Store Only | Not configured | The private store belonged to the retired Microsoft Store for Business. Forcing it can make some Microsoft Store app (new) installs fail with 0x800704EC. Turn off the Store application instead. |
| Store access (settings catalog) | Allow apps from the Microsoft app store to auto update | Allowed | Store apps update themselves, which is how they stay patched. Turning it off means the apps you deployed slowly go out of date. |

The tests after you save it: A new laptop finishes enrolment; Someone opens the Store to install a game; A new Company Portal version is released.

### App upgrade

_Microsoft Intune admin centre: Apps > Windows > Northwind CRM 5.0 (Win32) > Properties._

**The brief:** Northwind CRM 4.2 is on 900 laptops. Version 5.0 is packaged as its own Win32 app, and the vendor says it cannot install over 4.2: the old version must be removed first. Make 5.0 replace 4.2 automatically, detect 5.0 properly (both versions use the same crm.exe path), install the Visual C++ runtime it needs where it is missing, avoid forced restarts, and pilot it with IT before everyone.

**On the job:** Upgrades are most of app work: a new version every few months for every app in the estate. Supersedence, detection rules and dependencies are what make them hands-off, and detection is where most "it says installed but it is not" tickets come from.

| Page | Setting | Set it to | Why |
|---|---|---|---|
| Program | Device restart behavior | Determine behavior based on return codes | A forced restart reboots laptops in the middle of the day. Let the return codes decide: 3010 means a soft restart is needed, and Windows then prompts people to restart. |
| Detection rules | Detection rule | File version of C:\Program Files\Northwind\CRM\crm.exe is greater than or equal to 5.0.0 | Detection is how Intune decides whether 5.0 is installed. Both versions use the same crm.exe, so "file exists" is true on a 4.2 laptop and Intune never installs 5.0. Check the file version, or the MSI product code if it has one. |
| Dependencies | Microsoft Visual C++ 2015-2022 Redistributable (x64): Automatically install | Yes | With Automatically install, Intune installs the runtime first if it is missing. With No, 5.0 only installs where the runtime is already present, and fails everywhere else. |
| Supersedence | Superseded app | Northwind CRM 4.2 (Win32) | Supersedence tells Intune that 5.0 replaces 4.2. Devices with 4.2 are upgraded automatically, and 4.2 is no longer offered to new devices. |
| Supersedence | Uninstall previous version | Yes | The vendor says 5.0 cannot install over 4.2, so Yes runs 4.2's uninstall command first. No is for installers that upgrade in place. |
| Assignments | Assignment | Required: DEV-IT-Pilot first, then All devices a week later | A week on IT's own laptops finds the broken add-in or the missing runtime before 900 people do. Available would leave the security fixes in 5.0 to whoever goes looking. |

The tests after you save it: The upgrade reaches a laptop with 4.2; A new laptop without the runtime is enrolled; It installs during a Teams meeting.

### Microsoft Edge

_Microsoft Intune admin centre: Devices > Configuration > Create > Windows 10 and later > Settings catalog > Microsoft Edge._

**The brief:** Edge is the company browser and most attacks now start in it. Make SmartScreen block phishing and malware sites with no way to click past, stop passwords being saved in the browser (the company uses passkeys and a managed password manager), block every extension except an approved list, and make Edge always run as the person's work account.

**On the job:** People live in the browser, so browser policy is security policy. Extensions that read every page and session cookies stolen from the browser are now among the most common ways into Microsoft 365.

| Page | Setting | Set it to | Why |
|---|---|---|---|
| SmartScreen | Configure Microsoft Defender SmartScreen | Enabled | SmartScreen checks sites and downloads against Microsoft's lists of phishing and malware. Enabled also stops people switching it off. |
| SmartScreen | Prevent bypassing Microsoft Defender SmartScreen prompts for sites | Enabled | Without it, a warning is just a button people click through. Enabled turns the warning into a block. |
| Passwords and sign-in | Enable saving passwords to the password manager | Disabled | The company uses passkeys and a managed password manager. Passwords saved in the browser sit outside that, and are a favourite target for malware that steals browser data. |
| Passwords and sign-in | Browser sign-in settings | Force users to sign-in to use the browser | Forcing sign-in means Edge always runs as the work profile, so Conditional Access, sync and these policies apply. On Entra joined devices it signs in with the Windows account automatically. |
| Extensions | Control which extensions cannot be installed | * (block all extensions) | Extensions can read every page you visit, company apps included, and some are bought by criminals after they become popular. Block * and allow an approved list. |
| Extensions | Allow specific extensions to be installed | Company password manager; Approved PDF editor | Only extensions on this list can be installed. Each one is reviewed for what it can read, and who publishes it, before it goes on. |

The tests after you save it: Someone clicks a link in a phishing email; Someone installs a "free PDF converter" extension; Edge offers to save a password.

Other ways to do it: **Microsoft Win32 Content Prep Tool**, IntuneWinAppUtil.exe wraps an installer and its files into an .intunewin package. **Enterprise App Management**, A catalogue of ready-packaged apps that Intune keeps up to date. In Microsoft 365 E5 from July 2026. **Microsoft Store app (new)**, Deploy Store apps, which then update themselves through winget. **PowerShell App Deployment Toolkit**, A free, open-source wrapper for awkward installers: close-app prompts, deferrals and logs. **flewis5/intune-remediations**, Everyday Intune remediation scripts explained in plain English, on GitHub.

## Updates

Every month Microsoft releases security updates and every year a new Windows 11 version. Build update rings so a bad update reaches a few people first, expedite the urgent ones, keep drivers and Office on a timetable, and move the estate to the next Windows version in waves.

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

### Expedite and hotpatch

_Microsoft Intune admin centre: Devices > Windows updates > Quality updates > Create._

**The brief:** The December security update fixes a Windows vulnerability that is being exploited right now, and the normal rings would not reach everyone for another week. Expedite it to every Windows 11 device, with a restart enforced after one day, and watch the report until it is done. Separately, keep hotpatch on for the Enterprise laptops so normal monthly updates do not need a restart.

**On the job:** Most months the rings do their job. Two or three times a year something is being exploited and waiting is not an option. Expediting is the emergency lane; hotpatch is what makes the normal lane painless.

| Page | Setting | Set it to | Why |
|---|---|---|---|
| Expedite policy | Expedite installation of quality updates if device OS version less than | 2026.12 B Security Updates for Windows 10 and later (8 December 2026) | Devices below this update install it as fast as possible, ignoring the ring's deferral. Pick the update that contains the fix: anything older leaves the hole open. |
| Restart | Number of days to wait before restart is enforced | 1 | The fix only works after a restart. One day gives people a chance to restart at a good moment; 0 restarts as soon as it installs. |
| Hotpatch | When available, apply without restarting the device ("hotpatch") | Allow | Hotpatch applies monthly security updates on eligible Windows 11 Enterprise devices (24H2 and later) without a restart, apart from the quarterly baseline months. It has been on by default since May 2026 for devices with no quality update policy; a policy that blocks it overrides that. |
| Hotpatch | Virtualization-based security | Ticked: Virtualization-based security is turned on for these devices | Hotpatch only applies where virtualization-based security (VBS) is running. Without it, devices quietly fall back to normal updates that need a restart. |
| Assignments | Included groups | DEV-Win11-All (every Windows 11 device) | Pilot rings are how normal updates are tested, but an exploited vulnerability does not wait for a pilot. Expedite to everyone and watch the report. |
| Assignments | Follow-up | Ticked: Check the expedited update report daily until every device is done | Some devices are off, broken or out of disk space. The report shows who is still exposed so you can chase them. |

The tests after you save it: A laptop on the November update checks in; The restart deadline arrives; February's security update arrives.

### Driver updates

_Microsoft Intune admin centre: Devices > Windows updates > Driver updates > Create profile._

**The brief:** A touchpad driver from Windows Update broke 40 laptops last quarter. Take control of drivers for the broad ring: approve recommended drivers automatically but only after 7 days, so the pilot ring (which has its own profile) sees them first; keep every other driver and firmware for someone to review; and make sure devices send the data the policy needs.

**On the job:** Drivers and firmware are where updates hurt most: a bad one stops a touchpad, a dock or Wi-Fi on a whole model at once. A driver policy turns "Windows Update decided" into "we decided, a week after the pilot".

| Page | Setting | Set it to | Why |
|---|---|---|---|
| Settings | Approval method | Automatically approve all recommended driver updates | Recommended drivers are the ones Microsoft and the manufacturer think every matching device should have. Approving them automatically keeps devices current without someone clicking through a list every week. |
| Settings | Make available after (days) | 7 | Recommended drivers are approved automatically but held back this many days, so the pilot ring, with 0 days, gets them a week earlier. |
| Settings | Other drivers and firmware | Leave them in Needs review until someone tests them | Only recommended drivers are approved automatically. The rest, often firmware and optional drivers, need a decision: which is exactly where last quarter's touchpad driver came from. |
| Data and devices | Windows data | Ticked: Enable features that require Windows diagnostic data in processor configuration (Tenant administration > Connectors and tokens > Windows data) | Driver management uses the Windows diagnostic data devices send to work out which drivers apply to them. Without the tenant setting the policy has nothing to show. |
| Data and devices | Allow Telemetry (devices) | Required diagnostic data | Devices must send at least required diagnostic data or Windows Update cannot work out which drivers they need. |
| Assignments | Included groups | DEV-Win11-Broad (the pilot ring has its own profile with 0 days) | Each ring gets its own profile: pilot at 0 days, broad at 7. Assigning this one to all devices puts the pilot on the same timetable as everyone. |

The tests after you save it: A new recommended chipset driver is published; The touchpad driver comes back as an optional update; You open the driver update report.

### Office updates

_Microsoft Intune admin centre: Devices > Configuration > Create > Windows 10 and later > Settings catalog > Microsoft Office 2016 (Machine) > Updates._

**The brief:** Office updates are a mess: some laptops are on Current Channel, some are a year behind, a few update from an old network share, and a feature update broke the finance add-in in the middle of month end. Put everyone on Monthly Enterprise Channel from Microsoft's CDN, keep automatic updates on and out of people's hands, and put IT and the add-in testers on Current Channel so they see changes a month early.

**On the job:** Office updates matter twice: monthly security fixes, and features that change how people work. The channel decides how predictable that is, and a predictable date is what lets you test the add-ins finance cannot live without.

| Page | Setting | Set it to | Why |
|---|---|---|---|
| Updates | Enable Automatic Updates | Enabled | Automatic updates are how Office gets its monthly security fixes. Disabled freezes it on whatever version it has. |
| Updates | Hide option to enable or disable updates | Enabled | Removes the Update Options button in the Office apps that lets people turn updates off. |
| Updates | Hide update notifications | Disabled | Notifications warn people before Office closes to finish an update. Hiding them means apps close with no warning. |
| Updates | Update Path | Not configured: updates come from the Office CDN | With no path, Office updates from Microsoft's CDN over the internet, which suits laptops that work from home. An old network share means laptops only update in the office, from files nobody maintains. |
| Channel | Update Channel | Monthly Enterprise Channel | Monthly Enterprise Channel gets new features once a month, on the second Tuesday, so changes are predictable and add-ins can be tested. Current Channel can change at any time in the month. Semi-Annual Enterprise Channel holds features back for up to a year. |
| Assignments | Testers | Ticked: Put IT and the add-in testers on Current Channel in a separate profile | Monthly Enterprise Channel gets the features Current Channel had the month before. A small group on Current Channel sees every change, and every add-in problem, a month before finance does. |

The tests after you save it: Patch Tuesday: an Office security fix is released; Month end in Finance; A laptop that never comes into the office.

Other ways to do it: **Windows Autopatch**, Microsoft runs the rings, deadlines and reports for Windows, drivers, Microsoft 365 Apps, Edge and Teams. Granular approval of quality updates from October 2026. **Hotpatch**, Monthly security updates that apply without a restart on eligible Windows 11 Enterprise devices. **Driver and firmware updates policy**, Approve, pause or decline drivers and firmware from Windows Update. **Windows quality and feature update reports**, Which devices are behind, and why.

## Collaboration

Exchange Online, SharePoint, OneDrive and Teams are where people work all day, and where most tickets come from. Set up mailboxes, lists and rooms properly, stop forwarding and phishing at the mail layer, control external sharing, and decide who can chat and meet with your people.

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

### Distribution list

_Microsoft 365 admin centre: Teams & groups > Active teams & groups > Distribution list > Add a distribution list._

**The brief:** Monitoring services and suppliers need one address, it-alerts@contoso.co.uk, that reaches the five infrastructure engineers and nobody else. The two infrastructure team leads should own it and manage who is on it. The services sending to it are outside the company.

**On the job:** Group requests are daily work: a list for a team, an address for a supplier, a group for access. Choosing the right kind of group, and the one setting that lets outsiders email it, saves the follow-up ticket "nobody got my email".

| Page | Setting | Set it to | Why |
|---|---|---|---|
| Basics | Group type | Distribution | A distribution list sends a copy to every member: exactly what alerts need. A Microsoft 365 group adds a mailbox, a SharePoint site and a calendar nobody will use. Mail-enabled security groups are for when the same group also grants access. |
| Basics | Name | IT Alerts | The name people see in the address book. Use the same words as the address. |
| Owners and members | Owners | Two infrastructure team leads | Owners manage the list. Team leads can change members themselves when people join and leave; a shared admin account is nobody's job, so every change becomes a ticket. |
| Owners and members | Members | The 5 infrastructure engineers | Alerts are for the people who can act on them. Sending them to everyone trains everyone to ignore them. |
| Settings | Email address | it-alerts@contoso.co.uk | Give suppliers an address on the company domain. The onmicrosoft.com address works, but looks like a phishing domain to anyone outside. |
| Settings | Communication | Ticked: Allow people outside of my organization to send email to this distribution list | Distribution lists refuse email from outside the organisation by default. Monitoring services and suppliers are outside, so their alerts would bounce. |
| Settings | Membership approval | Closed: Members can be added only by the group owners | Open lets anyone in the company add themselves and read every alert. Closed keeps membership with the owners. |

The tests after you save it: A monitoring service emails an alert at 3am; Someone in Sales tries to add themselves; An engineer moves to another team.

### Room mailbox

_Microsoft 365 admin centre: Resources > Rooms & equipment > Add resource > Room._

**The brief:** The new 12-seat boardroom on the 4th floor in London needs a room mailbox. People should book it from Outlook and get an answer in seconds, double bookings must be impossible, nobody should book it more than 90 days ahead or for more than 8 hours, and it must appear in Room Finder under "London rooms".

**On the job:** Rooms are a steady trickle of requests, and when they go wrong it is visible: two meetings in one room, or a room nobody can find. A few settings decide whether the room runs itself or needs a person.

| Page | Setting | Set it to | Why |
|---|---|---|---|
| General | Name | London 4.01 Boardroom (12) | Name rooms so people can tell them apart in Outlook: site, room number, a name and the capacity. |
| General | Capacity | 12 | Capacity lets people filter Room Finder by size, so a 3-person meeting does not take the boardroom. |
| Booking options | Auto accept meeting requests | Ticked: Auto accept meeting requests | With auto accept, the room answers in seconds: accepted if it is free, declined if not. Without it, every request waits for a delegate, such as reception, to approve it. |
| Booking options | Allow conflicts | Not ticked: Allow conflicts | With conflicts allowed, two meetings can both be accepted for the same slot. Leave it off and the second request is declined automatically. |
| Booking options | Booking window (days) | 90 | How far ahead the room can be booked. 180 days is the default; 90 stops people reserving every Monday for the next year. |
| Booking options | Maximum duration (hours) | 8 | The longest single booking. Twenty-four hours lets someone hold the room all day and night "just in case". |
| Room Finder | Room list | Ticked: Add the room to the "London rooms" room list | Room Finder in Outlook browses rooms by room list or, where rooms are set up in Microsoft Places, by building. A room in no list does not appear there. Room lists are added with Add-DistributionGroupMember. |

The tests after you save it: A manager books it for Thursday from Outlook; Someone books the same slot a minute later; Someone searches Room Finder for a 10-seat room.

### External email warning

_Exchange admin centre: Mail flow > Rules > Add a rule > Apply disclaimers._

**The brief:** Phishing emails pretending to be the CEO keep reaching Finance. The external warning rule has been in test mode for a week with clean results: finish it and switch it on. It should put a warning at the top of email from outside the company to people inside it, never on internal email, never lose a message it cannot change, and skip the payroll provider at fabrikam.co.uk, who emails all day.

**On the job:** An external sender warning is one of the cheapest anti-phishing controls there is. Most of the skill is keeping it meaningful: if internal mail gets the banner too, people learn to ignore it within a week.

| Page | Setting | Set it to | Why |
|---|---|---|---|
| Conditions | Apply this rule if | The sender is located: Outside the organization | Only mail from outside needs the warning. A banner on everything is a banner nobody reads. |
| Conditions | And | The recipient is located: Inside the organization | Limiting it to mail coming in to your people stops the banner being added to mail relayed back out. |
| Conditions | Match sender address in message | Header or envelope | Header or envelope checks both the From address people see and the sender the mail system uses, so spoofed mail still counts as external. |
| Action | Do the following: Apply a disclaimer to the message | Prepend a disclaimer | Prepend puts the warning at the top, where people read before they act. An appended warning sits below the signature, where nobody looks. |
| Action | Disclaimer text | CAUTION: This email came from outside Contoso. Do not click links or open attachments unless you know the sender. | Short, plain and specific about what to do. Long warnings are skimmed. |
| Action | Fallback action | Wrap | If the disclaimer cannot be inserted, such as in an encrypted message, Wrap attaches the original to a new message carrying the warning. Reject bounces it, so encrypted mail from clients never arrives. |
| Exceptions | Except if | Ticked: The sender domain is fabrikam.co.uk (the payroll provider) | A trusted partner who emails all day can be excepted, which keeps the banner meaningful. Never except your own domain: attackers forge it. |
| Rule settings | Rule mode | Enforce | Test modes log what the rule would do in the message trace and change nothing. After a week of clean results, Enforce switches it on. |

The tests after you save it: A fake "CEO" email arrives from a look-alike domain; The real CEO emails Finance; A client sends an encrypted email.

### Outbound spam and forwarding

_Microsoft Defender portal: Email & collaboration > Policies & rules > Threat policies > Anti-spam > Anti-spam outbound policy (Default)._

**The brief:** A compromised mailbox sent 9,000 phishing emails overnight, and an inbox rule had been forwarding the finance director's mail to a Gmail address for a month. Block automatic forwarding to outside addresses, set Microsoft's Standard sending limits so a compromised account is stopped fast and stays stopped until checked, and make sure the security team hears at once.

**On the job:** Account compromise is the most common Microsoft 365 incident. The attacker's first moves are nearly always the same: a forwarding rule to read mail quietly, then a mass phishing run from a trusted address. This policy is where you stop both.

| Page | Setting | Set it to | Why |
|---|---|---|---|
| Forwarding rules | Automatic forwarding rules | Off - Forwarding is disabled | External forwarding is how attackers read a mailbox for months, and how data quietly leaves with leavers. Off blocks it for everyone; if the business needs it for a few mailboxes, allow them in a separate custom policy. Automatic - System-controlled currently blocks it too, but Off makes it your decision. |
| Protection settings | External message limit (per hour) | 500 | The most messages one person can send outside the company in an hour. 0 means the service maximums, which let a compromised mailbox send thousands first. 500 is Microsoft's Standard recommendation. |
| Protection settings | Internal message limit (per hour) | 1000 | Attackers also phish inside the company from a trusted address. 1,000 an hour is the Standard recommendation. |
| Protection settings | Daily message limit | 1000 | A cap across the whole day, so a slow, steady run is caught too. |
| Protection settings | Restriction placed on users who reach the message limit | Restrict the user from sending mail | Restricting the user until an admin releases them keeps a compromised mailbox stopped while you investigate, instead of starting again at midnight. |
| Notifications | Notify these users and groups if a sender is blocked due to sending outbound spam | Ticked: Notify secops@contoso.co.uk | The security team needs to know at once: a blocked sender almost always means a compromised account that needs a password reset and a session revoke. |

The tests after you save it: An attacker adds a rule forwarding mail to Gmail; A compromised mailbox starts a phishing run; The account has been cleaned up.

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

### Teams external access

_Microsoft Teams admin centre: External collaboration > External access > Organization settings._

**The brief:** Anyone in any organisation, and anyone with a personal Teams account, can chat with your people, and last week a fake "supplier" on a brand-new tenant talked Finance into changing bank details. Allow chat and calls only with the partner firm at fabrikam.co.uk and the auditors at tailspin-audit.co.uk, stop personal Teams accounts reaching your people, block trial-only tenants, and let the security team block domains from the Defender portal.

**On the job:** Teams chat phishing has grown fast because people trust chat more than email. External access is the setting that decides who can start that chat in the first place.

| Page | Setting | Set it to | Why |
|---|---|---|---|
| External domains | Teams and Skype for Business users in external organizations | Allow only specific external domains | Allow all means anyone with a Microsoft 365 tenant, including an attacker who made one this morning, can chat with your people. An allow list limits chat and calls to the organisations you actually work with. |
| External domains | Domains | fabrikam.co.uk; tailspin-audit.co.uk | The domains the list applies to. Federation works only when both organisations allow each other, so tell the partner to add your domain too. |
| Unmanaged Teams accounts | People in my organization can communicate with unmanaged Teams accounts | Off | Unmanaged accounts are personal Teams accounts with no organisation behind them, created in minutes under any name. Unless the business needs them, turn this off. |
| Unmanaged Teams accounts | Who can start | Not ticked: External users with Teams accounts not managed by an organization can contact users in my organization | This lets strangers start the conversation. Turned off, only your people can start chats with personal accounts. |
| Trial tenants and security | Communication with Teams trial-only tenants | Blocked | Attackers set up free trial tenants to send convincing chats. Blocking trial-only tenants closes that route. In PowerShell: Set-CsTenantFederationConfiguration -ExternalAccessWithTrialTenants Blocked. |
| Trial tenants and security | Security team | Ticked: Allow my security team to manage blocked domains and blocked users | Lets the security team block domains and addresses for Teams from the Tenant Allow/Block List in the Microsoft Defender portal, where they already block email. |

The tests after you save it: A colleague at fabrikam.co.uk starts a chat; A "supplier" on a new trial tenant messages Finance; Someone on a personal Teams account messages the CEO.

Other ways to do it: **Exchange Online PowerShell**, Mailbox permissions, message trace with Get-MessageTraceV2, and mail flow. **SharePoint Online Management Shell**, Tenant and site sharing settings: Set-SPOTenant and Set-SPOSite. **Microsoft Teams PowerShell**, Meeting, messaging and calling policies: Set-CsTeamsMeetingPolicy and Grant-CsTeamsMeetingPolicy. **Retention policies**, Keep or delete content for a set time across Exchange, SharePoint, OneDrive and Teams.

## Security & data

Microsoft Purview protects the data itself. Stop personal and card data leaving with data loss prevention, encrypt what matters with sensitivity labels, keep what the law requires with retention, investigate with the audit log, and remove local admin rights with Endpoint Privilege Management.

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

### Retention policy

_Microsoft Purview portal: Solutions > Data Lifecycle Management > Policies > Retention policies > New retention policy._

**The brief:** Legal want all email and OneDrive files kept for 7 years from when they were created, then deleted automatically, for everyone, including shared mailboxes. Nothing may be deleted early, even if someone empties their Deleted Items. Teams chats get their own policy later: a static policy cannot mix them with mail and files.

**On the job:** Retention is a legal decision that you implement. Get it wrong one way and evidence disappears; get it wrong the other way and you keep everything for ever, which is a risk and a cost of its own. Mailboxes need at least 10 MB of data before retention applies to them.

| Page | Setting | Set it to | Why |
|---|---|---|---|
| Locations | Locations to apply the policy | Exchange mailboxes; OneDrive accounts | Legal asked for email and OneDrive. Teams chats need a separate policy when you use static scopes, so they cannot be in this one. Shared and room mailboxes are covered by the Exchange mailboxes location. |
| Locations | Exchange mailboxes: included | All mailboxes | All mailboxes includes every new mailbox automatically, shared mailboxes included. A hand-picked list goes out of date the day someone joins. |
| Retention settings | Retention settings | Retain items for a specific period | Retaining for a period keeps everything, even if people delete it, then removes it at the end. "Only delete" removes old items but does nothing to stop people deleting things early. |
| Retention settings | Retention period | 7 years | Legal set 7 years. Shorter breaks the legal requirement; longer keeps data the company has no reason to hold. |
| Retention settings | Start the retention period based on | When items were created | Legal's rule counts from creation. Counting from the last change restarts the clock every time a file is edited, so some files are kept far longer than 7 years. |
| Retention settings | At the end of the retention period | Delete items automatically | Deleting automatically at 7 years is what Legal asked for. Data kept past its time is more to search, more to hand over in a dispute, and more to lose in a breach. |

The tests after you save it: Someone deletes an email and empties Deleted Items; Legal need an email from four years ago; An email turns 7 years old.

### Audit search

_Microsoft Purview portal: Solutions > Audit > Search._

**The brief:** On Monday morning the "Year end" folder on the Finance site was gone. Get the work back first, then find out who deleted it and when. It happened some time last week. HR will need the evidence. The Finance manager is sure it was Tom Hughes.

**On the job:** "Who deleted it?" and "who shared it?" are weekly questions. The audit log answers them, if you search the right window, the right activity and the right place, and do not decide the answer before you look.

| Page | Setting | Set it to | Why |
|---|---|---|---|
| First things first | Recover the work | Ticked: Restore the folder from the site's recycle bin before investigating | SharePoint keeps deleted items in the recycle bins for 93 days. Get Finance working again first, then find out who did it. |
| Date and time range | Date and time range | Last Monday to this Monday | Search the window when it happened, with a day either side. Too narrow misses it; too wide is slow and buries the answer. Audit (Standard) keeps records for 180 days. |
| Activities and location | Activities - friendly names | Deleted file; Deleted folder | Search for the deletion itself. Accessed file returns thousands of records and none of them answer the question. |
| Activities and location | File, folder, or site | https://contoso.sharepoint.com/sites/Finance | Limiting the search to the site makes it faster and more precise. |
| Users | Users |  | Leave it empty: you do not know who did it yet. Putting the suspect in the Users box only finds evidence for what you already believe. |
| Name and export | Search name | Finance Year end folder deletion | Named searches are kept, so you can find this one again when HR ask next month. |
| Name and export | Export | Ticked: Export the results to CSV for HR | An export is evidence HR can keep with the case. Screenshots are not. |

The tests after you save it: The results come back; HR ask for the evidence; Finance ask where their files are.

### Endpoint Privilege Management

_Microsoft Intune admin centre: Endpoint security > Endpoint Privilege Management > Create policy > Windows._

**The brief:** Local admin rights were removed from everyone last month, and the desk is flooded with "please install this" calls. Turn on Endpoint Privilege Management: anything without a rule needs the service desk to approve it, every elevation is reported, and the 30 developers can run the approved Visual Studio installer elevated after confirming and giving a reason. Match the installer by its file hash, not its name.

**On the job:** Removing local admin rights is one of the most effective security changes there is, and one of the most unpopular. Endpoint Privilege Management is what makes it stick: people get the elevation they need, on your terms, with a record.

| Page | Setting | Set it to | Why |
|---|---|---|---|
| Elevation settings policy | Endpoint Privilege Management | Enabled | Enabled installs the EPM client on the device. Without it, standard users have no way to elevate at all. |
| Elevation settings policy | Default elevation response | Require support approval | The default applies to every file with no rule. Require user confirmation lets anyone elevate anything with a click, which is local admin by another name. Microsoft recommends Require support approval or Deny all requests. |
| Elevation settings policy | Send elevation data for reporting | Yes | Reporting shows who elevated what, and which apps people keep asking for, which is how you write the next rules. |
| Elevation settings policy | Reporting scope | Diagnostic data and all endpoint elevations | All endpoint elevations includes ones EPM did not handle, such as an admin using Run as administrator. That is how you find the apps people still elevate the old way. |
| Elevation rule: Visual Studio installer | Elevation type | User confirmed | User confirmed elevates after the person confirms and, if you choose, gives a reason and signs in. Automatic elevates silently, which suits trusted tools that run all the time, not an installer. |
| Elevation rule: Visual Studio installer | Validation | Business justification; Windows authentication | A business justification records why. Windows authentication proves the person at the keyboard is the signed-in user. |
| Elevation rule: Visual Studio installer | File detection | File hash of the approved vs_setup.exe, with its publisher certificate | A rule that only checks the name elevates any file called vs_setup.exe, malware included. File hash rules are the strongest kind, and a hash is required for automatic rules. |
| Assignments | Elevation rule assigned to | DEV-Developers (30 laptops) | Only the developers need Visual Studio. Assigning the rule everywhere lets anyone elevate it. |

The tests after you save it: A developer runs the Visual Studio installer; Someone tries to install a game; Malware named vs_setup.exe tries to run.

Other ways to do it: **Content explorer and activity explorer**, Where sensitive data is, and what people do with it. **Insider Risk Management**, Spots risky patterns, such as a leaver downloading thousands of files. **Microsoft Defender for Cloud Apps**, Session controls and app discovery, such as blocking downloads on unmanaged devices. **Data Security Posture Management**, Reports on overshared data, including what Microsoft 365 Copilot can reach.

## Cloud PC & VDI

End-user computing is more than laptops. Give contractors a Windows 365 Cloud PC, build an Azure Virtual Desktop host pool a call centre shares in shifts, make profiles follow people with FSLogix, cut the bill with autoscale, and support it all with Remote Help.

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

### FSLogix profiles

_Microsoft Intune admin centre: Devices > Configuration > Create > Windows 10 and later > Settings catalog > FSLogix > Profile Containers._

**The brief:** The call centre's pooled Azure Virtual Desktop hosts need FSLogix profile containers on the Azure Files share \\contosoprofiles.file.core.windows.net\profiles. Turn containers on with dynamic 30 GB VHDX disks, name the folders so people can be found, clear leftover local profiles, never let anyone sign in on a temporary profile, and give people permission on the share.

**On the job:** In pooled virtual desktops people land on a different host every day, so the profile has to follow them. FSLogix keeps each profile in a virtual disk on a file share; most "my settings are gone" calls trace back to the container not attaching.

| Page | Setting | Set it to | Why |
|---|---|---|---|
| Profile Containers | Enabled | Enabled | Turns profile containers on. Without it, every sign-in builds a fresh local profile on whichever host people land on. |
| Profile Containers | VHD Locations | \\contosoprofiles.file.core.windows.net\profiles | The SMB path to the Azure Files share that holds the containers. A share on a session host disappears when that host is rebuilt or deleted. |
| Profile Containers | Flip Flop Profile Directory Name | Enabled | Names each folder username_SID instead of SID_username, so you can find someone's profile by name in the share. |
| Container disk | Volume Type (VHD or VHDX) | VHDX | VHDX supports bigger disks and copes better with interrupted writes. VHD is the legacy format. |
| Container disk | Is Dynamic (VHD) | Enabled | A dynamic disk only uses the space its contents need, up to the size limit, which keeps storage costs down. |
| Container disk | Size In MBs | 30000 | The largest a container can grow. 30,000 MB is the FSLogix default and suits Outlook's cached mail and Teams. |
| Sign-in protection | Delete Local Profile When VHD Should Apply | Enabled | If a local profile already exists on the host, the container may not attach. Deleting the local copy makes sure the container is used. It deletes that local profile, so only use it on pooled hosts. |
| Sign-in protection | Prevent Login With Temp Profile | Enabled | If the container cannot attach, Windows can sign people in on a temporary profile that is thrown away at sign-out, with their day's work. This blocks the sign-in instead, so the problem is reported rather than work lost. |
| Sign-in protection | Prevent Login With Failure | Enabled | Blocks sign-in when FSLogix itself hits an error, for the same reason: a clear failure is better than silent data loss. |
| Share permissions | Azure RBAC on the file share | Ticked: Users: Storage File Data SMB Share Contributor. Admins: Storage File Data SMB Share Elevated Contributor | With identity-based access to Azure Files (Microsoft Entra Kerberos for Entra joined hosts), people need the Contributor role to create and use their own container. Admins need Elevated Contributor to set folder permissions. |

The tests after you save it: An agent signs in for her first shift; Next morning she lands on a different host; The storage account is unreachable for ten minutes.

### AVD autoscale

_Microsoft Azure portal: Azure Virtual Desktop > Scaling plans > Create._

**The brief:** The call centre's pooled host pool has 20 session hosts running 24 hours a day, and the bill is mostly nights and weekends. Create a weekday scaling plan in London time: hosts warm before the 08:00 shift, sign-ins spread out in the morning, late sessions packed onto as few hosts as possible in the evening, people warned and signed out 30 minutes before idle hosts switch off, and two hosts left running overnight for the out-of-hours team.

**On the job:** Virtual desktops are paid for by the hour, so autoscale is the biggest cost lever in EUC. The trade-off is always the same: switch off as much as you can, without anyone waiting for a host or losing work.

| Page | Setting | Set it to | Why |
|---|---|---|---|
| Basics and permissions | Permissions | Ticked: Assign Desktop Virtualization Power On Off Contributor to the Azure Virtual Desktop service principal on the subscription | Autoscale switches VMs on and off on your behalf, so the Azure Virtual Desktop service principal needs this role on the subscription. Without it the plan saves happily and does nothing. |
| Basics and permissions | Time zone | (UTC+00:00) Dublin, Edinburgh, Lisbon, London | Schedules run in this time zone. Using UTC means the schedule drifts from the working day whenever the clocks change. |
| Ramp-up | Ramp-up: start time | 07:00 | Start ramp-up an hour before people arrive, so hosts are running when the 08:00 shift signs in. |
| Ramp-up | Ramp-up: load balancing algorithm | Breadth-first | Breadth-first spreads the morning's sign-ins across the hosts that are on, so nobody lands on a crowded host. |
| Ramp-up | Ramp-up: minimum percentage of hosts (%) | 20 | The share of hosts started for the beginning of the day. 100% means nothing is ever switched off; 20% warms enough for the first arrivals, and autoscale adds more as the capacity threshold is reached. |
| Ramp-up | Ramp-up: capacity threshold (%) | 60 | When used capacity passes this percentage, autoscale starts another host. 60% leaves headroom for the morning rush; 90% starts hosts too late. |
| Ramp-down | Ramp-down: load balancing algorithm | Depth-first | Depth-first fills the hosts that are still on, so the others empty and can be switched off. |
| Ramp-down | Ramp-down: minimum percentage of hosts (%) | 10 | The share of hosts left running after ramp-down, through the night. 10% of 20 keeps two on for the out-of-hours team; at 0%, the first late call waits minutes for a host to start. |
| Ramp-down | Ramp-down: force logoff users | Yes | With Yes, hosts being drained warn their users, then sign them out after the delay so the host can switch off. Forced sign-out only happens in ramp-down, and never on the last host. |
| Ramp-down | Delay time before logging out users and shutting down VMs (min) | 30 | Time between the warning and the sign-out. Thirty minutes is enough to save and finish a call. |
| Ramp-down | Notification message | This desktop closes in 30 minutes. Save your work and sign out. | The message people see before they are signed out. Say how long they have and what to do. |

The tests after you save it: 08:00: 300 agents sign in; 18:30: twelve people are still signed in; 02:00: the out-of-hours team takes a call.

### Remote Help

_Microsoft Intune admin centre: Tenant administration > Remote Help > Settings._

**The brief:** The service desk uses a free screen-sharing tool with no sign-in and no logs. Replace it with Remote Help: turn it on for enrolled devices only, keep chat, give the desk the Help Desk Operator role scoped to the UK devices with no unattended access, require MFA for helpers with Conditional Access, and deploy the app to every Windows laptop before anyone needs it.

**On the job:** Remote support is the service desk's most-used tool and an attacker's favourite disguise: "This is IT, I just need to connect." Remote Help ties every session to a signed-in helper and a signed-in user, inside your tenant, with a log.

| Page | Setting | Set it to | Why |
|---|---|---|---|
| Settings | Enable Remote Help | Enabled | Remote Help is off by default for every tenant. Enabled lets helpers and sharers sign in to it with their Entra accounts. |
| Settings | Allow Remote Help to unenrolled devices | Disabled | Unenrolled devices give the helper less information and limited auditing. Keep Remote Help to devices Intune manages, where compliance is shown before the session starts. |
| Settings | Disable chat | No | Chat lets the helper and the person type to each other during a session, which helps in a noisy office or on a call. It is on unless you disable it. |
| Permissions | Role for the service desk | Help Desk Operator (Intune), scope tag: UK | Help Desk Operator includes every Remote Help permission. Scoped to the UK devices, the desk can help everyone in its region and nobody else. |
| Permissions | Unattended control | Not ticked: Add a custom role with unattended control for the desk | Unattended control connects without anyone accepting, for devices nobody is sitting at. The desk helps people who are there, so leave it out. |
| Conditional Access | Conditional Access | Ticked: Require MFA for helpers using Remote Help | Remote Help supports Conditional Access, so you can require MFA, or a compliant device, for the people who connect to other people's screens. |
| App deployment | Remote Help app | Required: All Windows devices (Win32 app from aka.ms/downloadremotehelp) | Both the helper and the person need the app. Deploying it in advance means a session starts in seconds, not after a download and an admin prompt the person cannot answer. |

The tests after you save it: Someone in London calls: Excel keeps crashing; A helper tries to connect to a laptop in another region; A helper's password is phished.

Other ways to do it: **Windows App**, One client for Windows 365, Azure Virtual Desktop and Microsoft Dev Box, on Windows, Mac, iOS, Android and the web. **Windows 365 Boot and Switch**, Boot a PC straight into its Cloud PC, or switch between local and cloud from Task View. **Azure Virtual Desktop Insights**, Connection reliability, sign-in times and host performance in Azure Monitor. **Azure Compute Gallery**, Store and version golden images, then build session hosts from them.

