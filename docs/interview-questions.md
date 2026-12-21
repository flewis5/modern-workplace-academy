# 8/24 Elite Modern Workplace Academy: interview questions

Names follow the UK version of the academy (contoso.co.uk, London and Manchester). Switch the academy to the US for contoso.com.

Model answers to adapt with your own examples. Say what you did, why, and how you checked it. [Back to the documents](README.md).

## Fundamentals

**What is Microsoft Entra ID?** _(Beginner)_

Microsoft's cloud identity service, formerly Azure AD. It holds users, groups and devices, handles sign-in and MFA, and enforces Conditional Access for Microsoft 365, Azure and thousands of other apps.

Mention: identity provider, users and groups, MFA, Conditional Access, formerly Azure AD.

**What is the difference between a security group and a Microsoft 365 group?** _(Beginner)_

A security group grants access to resources, apps and policies. A Microsoft 365 group also gives its members shared resources: a mailbox, a calendar, a SharePoint site, and a team if one is added.

Mention: access, shared mailbox and site, Teams, dynamic membership.

**How does group-based licensing work, and why use it?** _(Beginner)_

Licences are assigned to a group, and every member gets them. Joining licenses a person; leaving frees the licence. It scales, it is auditable, and leavers do not keep licences by accident. Errors such as CountViolation show on the group.

Mention: group membership, scales, leavers, CountViolation.

**A user says they cannot sign in. Talk me through your first steps.** _(Beginner)_

Get the exact error and time, then check the sign-in logs for that user: the error code, the app, the device and the Conditional Access result. Check the account is enabled and licensed, and whether it is locked (50053) or a policy block (53003). Then fix the cause, not just the symptom.

Mention: sign-in logs, error code, Conditional Access, account status.

**What is the difference between Full Access and Send As on a shared mailbox?** _(Beginner)_

Full Access lets someone open and read the mailbox. Send As lets them send mail that appears to come from it. Send on Behalf shows "on behalf of". Automapping adds it to Outlook when Full Access is given to the person directly.

Mention: Full Access, Send As, Send on Behalf, automapping.

**Why is SMS a weak MFA method?** _(Beginner)_

Codes go to a phone number, which can be moved to an attacker's SIM (a SIM swap) or intercepted. Authenticator with number matching is stronger, and passkeys cannot be phished at all.

Mention: SIM swap, number matching, passkeys, phishing-resistant.

## Identity

**What is Conditional Access, and how would you roll out a new policy?** _(Engineer)_

Conditional Access is an if-then engine evaluated at sign-in: conditions such as user, app, device, location and risk; controls such as MFA, compliant device or block. I would build it in report-only, exclude the break-glass accounts, check the results in the sign-in logs and insights workbook, fix the people who would fail, communicate, then switch it on.

Mention: report-only, break-glass, What If, sign-in logs, communication.

**What are break-glass accounts and how do you protect them?** _(Engineer)_

Two cloud-only accounts with permanent Global Administrator, excluded from Conditional Access so you can get back in if a policy or MFA fails. Protect them with FIDO2 keys kept in a safe, long random passwords, alerts on every sign-in, and test them regularly.

Mention: cloud-only, excluded from Conditional Access, FIDO2, alerting, tested.

**How do you offboard a leaver properly?** _(Engineer)_

Block sign-in and revoke sessions, reset the password and remove methods, check forwarding and inbox rules, convert the mailbox to shared and give the manager access, set an automatic reply, keep data under retention, give OneDrive access to the manager, wipe or retire devices, remove groups and app access, then remove the licence. Ideally automated with lifecycle workflows.

Mention: revoke sessions, convert to shared, retention, selective wipe, licence last.

**What is a Temporary Access Pass and when would you use it?** _(Engineer)_

A time-limited passcode that counts as strong authentication. Use it to onboard new starters without sending passwords, or to let someone with a lost phone register new methods, after verifying who they are.

Mention: onboarding, lost phone, passwordless, one-time use.

**How would you move a company to passwordless sign-in?** _(Senior)_

Turn on passkeys and Authenticator, use Temporary Access Passes for onboarding, run registration campaigns, require phishing-resistant authentication strength for admins first, then roll out Windows Hello for Business on devices, reduce password prompts, and finally consider password-free accounts for groups ready for it. Measure registration as you go.

Mention: passkeys, Windows Hello for Business, authentication strength, Temporary Access Pass, phased.

**A user's sign-in log shows success from another country with "MFA satisfied by claim in the token". What happened and what do you do?** _(Senior)_

Likely token theft through an adversary-in-the-middle phishing page: the attacker relayed MFA and stole the session cookie. Revoke sessions, reset the password, check for new methods, inbox rules and forwarding, review what was accessed, then harden: phishing-resistant MFA, token protection, risk-based Conditional Access.

Mention: token theft, adversary in the middle, revoke sessions, inbox rules, phishing-resistant.

## Intune and devices

**What is the difference between Entra joined and hybrid joined?** _(Beginner)_

An Entra joined device belongs to the cloud directory only. A hybrid joined device is joined to on-premises Active Directory and registered in Entra ID. New estates should be Entra joined; hybrid is for organisations still tied to on-premises AD.

Mention: cloud only, on-premises AD, Entra Connect, modern default.

**Explain Windows Autopilot.** _(Engineer)_

Autopilot sets a new device up from the box. The hardware hash is registered (often by the supplier), a deployment profile reaches it through a device group, and the user signs in during setup. The Enrollment Status Page holds them until key apps and policies are in. The newer device preparation model needs no hash.

Mention: hardware hash, deployment profile, device group, ESP, device preparation.

**What is the difference between a compliance policy and a configuration profile?** _(Engineer)_

Configuration profiles apply settings. Compliance policies evaluate the device against rules, such as BitLocker or minimum OS, and report compliant or not. Conditional Access uses compliance to decide access.

Mention: sets versus checks, Conditional Access, grace period, noncompliance actions.

**A laptop says it is not compliant but BitLocker is on. Why?** _(Engineer)_

Device Health Attestation reports BitLocker, Secure Boot and code integrity at boot, so after enabling BitLocker the device needs a restart. Then sync. Also check it has checked in within the compliance validity period.

Mention: restart, Device Health Attestation, sync, validity period.

**How do you troubleshoot an Autopilot failure?** _(Engineer)_

Get the error code and the step it failed at. Check the device is registered and the profile assigned, the user is licensed for Intune, enrolment restrictions allow it, and the ESP apps install. Collect logs with Shift+F10 and MdmDiagnosticsTool, and read the Intune Management Extension log for app failures.

Mention: error code, profile assignment, licence, MdmDiagnosticsTool, IME log.

**How would you handle a lost company laptop?** _(Senior)_

Revoke the user's sessions, locate it if possible, record evidence (serial, last check-in, IP, sign-ins), wipe it (queued until it connects, continuing if power is lost), keep the device record, report to security and data protection to decide on breach reporting, and get the user working with a Temporary Access Pass and a spare device.

Mention: revoke, locate, evidence, wipe, breach decision.

**How do you remove local admin rights without stopping people working?** _(Senior)_

Audit who has and uses admin rights, set Autopilot to standard users, replace the Administrators group through account protection policy, use Windows LAPS for IT, the Entra joined device local administrator role for support staff, and Endpoint Privilege Management to elevate approved apps. Communicate and pilot.

Mention: standard users, LAPS, Endpoint Privilege Management, pilot, communication.

## Apps

**Walk me through packaging a Win32 app for Intune.** _(Engineer)_

Get the silent install and uninstall switches and test them as System. Wrap it with IntuneWinAppUtil, add it in Intune with the commands, install behaviour, return codes, requirements and a reliable detection rule, set supersedence or dependencies, then assign to a pilot before everyone.

Mention: silent switches, System context, IntuneWinAppUtil, detection rule, pilot.

**An app shows as installed but users do not have it. Why?** _(Engineer)_

The detection rule is giving a false positive: for example it checks a file that an old version left, or the wrong registry view. Fix the rule to check the product code or version.

Mention: detection rule, false positive, product code, version.

**What are Intune Remediations?** _(Engineer)_

Script pairs: a detection script exits 1 when a problem exists, and a remediation script fixes it. They run on a schedule as SYSTEM or the user, and report found, fixed and recurred. They need Windows Enterprise E3/E5 or equivalent licensing.

Mention: detection exit 1, remediation, schedule, licensing, recurred.

**Which update channel would you choose for Microsoft 365 Apps, and why?** _(Engineer)_

Usually Monthly Enterprise Channel: one predictable update each month on Patch Tuesday. Current Channel for people who want features fast; Semi-Annual Enterprise where change must be rare.

Mention: Monthly Enterprise, predictable, Current, Semi-Annual.

**How do you protect company data on personal phones?** _(Senior)_

App protection policies on Outlook, Teams, OneDrive and Edge: data shared only with managed apps, saved only to company storage, a PIN, jailbreak checks, offline wipe. Conditional Access requires app protection policy. A selective wipe removes company data when someone leaves.

Mention: app protection, Require app protection policy, selective wipe, no enrolment.

## Updates

**How do you design update rings?** _(Engineer)_

Three or more rings: a pilot of IT and willing users at zero days, an early group a few days later, and broad after about a week. Deadlines with a grace period, notifications on, feature updates handled by a feature update policy, and reports checked monthly.

Mention: pilot, early, broad, deadlines, grace period, feature update policy.

**A bad update is breaking printing in your pilot ring. What do you do?** _(Engineer)_

Pause quality updates on the later rings, check Windows release health for a known issue and workaround, uninstall from the pilot if needed, and communicate. Resume when Microsoft fixes it. The ring delays are what make this possible.

Mention: pause, release health, uninstall, communicate.

**What is Windows Autopatch and when would you use it?** _(Senior)_

A service where Microsoft runs the update rings, deadlines and reporting for Windows, drivers, Microsoft 365 Apps, Edge and Teams. It suits teams that want patching as a service; it needs Entra joined or hybrid joined devices and eligible licences.

Mention: managed rings, reports, licensing, Entra joined or hybrid.

**How do you plan a Windows 11 feature update across the estate?** _(Senior)_

Check readiness and app compatibility reports, pick the target version, pilot it, then use a feature update policy with a gradual rollout. Keep safeguard holds on, set ring feature deferrals to 0, watch the feature update report and fix the stragglers.

Mention: readiness report, pilot, gradual rollout, safeguard holds.

## Exchange and collaboration

**How do you find out what happened to an email?** _(Engineer)_

Message trace: Get-MessageTraceV2 or the Exchange admin centre, by sender, recipient and dates (10 days per query, 90 days of data). The status shows delivered, failed, quarantined or filtered as spam; then follow up in quarantine or the transport rules.

Mention: message trace, Get-MessageTraceV2, quarantine, status.

**Why do our emails land in junk at other companies?** _(Engineer)_

Usually authentication: SPF does not include a sending service, DKIM is not set up for it, and DMARC then fails. Fix the DNS records for every service sending as your domain.

Mention: SPF, DKIM, DMARC, third-party senders.

**How would you control external sharing in SharePoint and OneDrive?** _(Engineer)_

Tenant level: guests must sign in, no Anyone links unless needed, a domain allow list, guest expiry. Default links to specific people and view. Sites stricter where needed, OneDrive no looser than SharePoint, and sensitivity labels for sites.

Mention: Anyone links, specific people, domain allow list, guest expiry, site level.

**What changes at the end of December 2026 for SMTP AUTH, and what do you do?** _(Senior)_

Microsoft disables SMTP AUTH with basic authentication by default for existing tenants, with admins able to re-enable it until final removal, which will be announced later. Inventory the scanners and apps using it, move them to OAuth, SMTP relay through a connector, or another sending service, and only re-enable temporarily.

Mention: basic authentication, 550 5.7.30, OAuth, SMTP relay, inventory.

**How do you investigate a suspected business email compromise?** _(Senior)_

Check sign-ins for unusual locations and token claims, list inbox rules including hidden ones, check forwarding and sent items, run message traces, then contain: revoke sessions, reset the password, remove rules, and warn affected parties. Look for the same rule in other mailboxes.

Mention: sign-in logs, Get-InboxRule -IncludeHidden, forwarding, revoke, scope.

## Security

**What is Windows LAPS and how do you set it up with Intune?** _(Engineer)_

Windows Local Administrator Password Solution gives each device a unique, rotating local admin password stored in Entra ID. Turn on the Entra device setting for LAPS, then create an Intune account protection LAPS policy with Entra ID backup, password age and post-authentication actions. Read passwords with the right role; rotation needs a custom Intune role.

Mention: unique password, tenant setting, Intune policy, audited reads, custom role to rotate.

**What are attack surface reduction rules?** _(Engineer)_

Defender rules that block risky behaviours, such as Office apps creating child processes or credential theft from lsass. Deploy in audit, review event 1122, add narrow exclusions, then block (event 1121).

Mention: Office child processes, lsass, audit first, exclusions.

**How do sensitivity labels differ from DLP?** _(Senior)_

Labels classify content and can encrypt it, so protection travels with the file. DLP inspects content as it is shared and acts on rules, such as blocking card numbers going outside. They work together: DLP can use labels as a condition.

Mention: classify and encrypt, travels with the file, inspects sharing, together.

**Explain Privileged Identity Management.** _(Senior)_

PIM in Entra ID (P2 or Governance licensing) makes admin roles eligible rather than permanent. People activate them for a set time, with MFA, a justification, a ticket number and approval if required. Activations are audited and access reviews remove roles nobody uses.

Mention: eligible, time-bound, MFA and justification, approval, access reviews.

**How would you give a partner MSP access to your tenant?** _(Senior)_

Granular delegated admin privileges: a time-bound relationship with only the Entra roles they need, assigned to their security groups, never Global Administrator by default. Review it regularly and remove old DAP relationships.

Mention: GDAP, least privilege, time-bound, remove DAP.

## Cloud PC and VDI

**What is the difference between Windows 365 and Azure Virtual Desktop?** _(Engineer)_

Windows 365 is a Cloud PC per user at a fixed monthly price, managed like a laptop in Intune. Azure Virtual Desktop runs on Azure compute you manage and pay for by use, supports pooled multi-session hosts, and needs more design: images, scaling, profiles.

Mention: per-user Cloud PC, fixed price, pooled multi-session, more control.

**What is FSLogix and why does pooled VDI need it?** _(Engineer)_

FSLogix keeps each user's profile in a container (a virtual disk) on a file share such as Azure Files, and attaches it wherever they sign in. In a pooled host pool people land on different hosts, so without it they get a new profile each time.

Mention: profile container, Azure Files, pooled, consistent profile.

**Users say their Cloud PC is slow. How do you investigate?** _(Senior)_

Check the connection: round-trip time and bandwidth in Windows App, the region of the Cloud PC against the user, then resource use inside the Cloud PC, the size of the licence, and Teams optimisation. Distance is the most common cause.

Mention: round-trip time, region, size, Teams optimisation.

## PowerShell

**How do you disable a user and end their sessions in PowerShell?** _(Engineer)_

Connect-MgGraph with User.ReadWrite.All, then Update-MgUser -UserId <upn> -AccountEnabled:$false, then Revoke-MgUserSignInSession -UserId <upn>. The colon matters because AccountEnabled is a switch.

Mention: Connect-MgGraph, Update-MgUser, AccountEnabled:$false, Revoke-MgUserSignInSession.

**How would you find every user without MFA registered?** _(Engineer)_

Get-MgReportAuthenticationMethodUserRegistrationDetail -Filter "isMfaRegistered eq false", or the authentication methods activity report in the Entra admin centre.

Mention: registration details report, filter, registration campaign.

**How should a scheduled PowerShell script authenticate to Microsoft 365?** _(Senior)_

With its own identity: an app registration using a certificate, or a managed identity in Azure Automation, with only the application permissions it needs. Never a person's account or a stored password.

Mention: app registration, certificate, managed identity, least privilege.

## Scenarios

**A new starter's laptop gets stuck at "Setting up apps" for an hour. What do you do?** _(Engineer)_

Check which app the Enrollment Status Page is waiting for, read the IME log, and look for a non-silent install, a failing detection rule or a huge download. Fix the app, and make the ESP wait only for day-one apps.

Mention: ESP, IME log, silent install, day-one apps.

**Teams says a user's device is not compliant. How do you help?** _(Engineer)_

Open the device in Intune, check its compliance details to see which setting fails, fix that (restart for BitLocker, update Windows, turn on Defender), then sync and check again. Explain the grace period to the user.

Mention: compliance details, restart, sync, grace period.

**The CEO asks to be excluded from MFA. How do you respond?** _(Senior)_

Explain that executives are the most targeted people and the exclusion would be the first thing an attacker uses. Offer a smoother experience instead: Authenticator with number matching, a passkey, Windows Hello, fewer prompts on a compliant device. Record the risk if the business insists, with an owner.

Mention: most targeted, better experience, passkeys, risk ownership.

**You pushed a policy and 300 laptops broke. What now?** _(Senior)_

Stop the spread: unassign or exclude, communicate, and restore service for the affected devices. Then find the cause, document it, and add a pilot or a staged rollout so it cannot happen the same way again.

Mention: stop the spread, communicate, restore, root cause, pilot.

## Architecture

**How would you design Conditional Access for a 2,000-person company?** _(Architect)_

By persona: all users, admins, guests, service accounts, frontline. A baseline of MFA for everyone and legacy authentication blocked; admins with phishing-resistant strength and compliant devices; device compliance for company data; app protection for BYOD; risk-based policies if licensed. Report-only, named and numbered policies, documented exclusions, break-glass tested.

Mention: personas, baseline, phishing-resistant for admins, naming, report-only.

**How would you move a company from on-premises AD and Group Policy to cloud-native management?** _(Architect)_

Inventory GPOs and analyse them with Group Policy analytics, rebuild what matters in Intune settings catalog and security baselines, move apps to Intune, make new devices Entra joined through Autopilot, and retire hybrid as devices refresh. Keep identity sync until apps no longer need AD.

Mention: Group Policy analytics, settings catalog, Autopilot, refresh cycle, hybrid to cloud.

**When would you choose Windows 365, Azure Virtual Desktop or physical laptops?** _(Architect)_

Per persona. Laptops for most office staff. Windows 365 for contractors, mergers and secure access from personal devices, at a predictable price. Azure Virtual Desktop for shift workers sharing apps, and specialist workloads, where scaling saves money. Network, cost and support model decide.

Mention: personas, predictable cost, pooled shift work, network.

**What does a good Modern Workplace roadmap include?** _(Architect)_

Security foundations (identity, devices, data), user experience (first day, self-service), modernisation (cloud-native devices, retiring legacy), automation, and the Microsoft retirements coming up. Each item with an owner, a measure and a business reason.

Mention: security foundations, user experience, retirements, measures, business reasons.

## Behavioural

**Tell me about a time you fixed a problem for a frustrated user.** _(Beginner)_

Use a real example: what was wrong, how you calmed things down, how you found the cause, what you fixed, and what you did so it would not happen again. Show empathy and method.

Mention: situation, empathy, method, prevention.

**Tell me about a change that went wrong and what you learnt.** _(Engineer)_

Be honest: what you changed, what broke, how you noticed, how you rolled back and communicated, and the process you changed afterwards, such as pilots or peer review.

Mention: honesty, rollback, communication, process change.

**How do you keep up with Microsoft 365 changes?** _(Senior)_

The Message center (with digests), the Microsoft 365 roadmap, Windows release health, the Intune and Entra blogs and community, labs and a test tenant. Then share what matters with the team.

Mention: Message center, roadmap, test tenant, sharing.

**How do you get the business to accept a security change people will notice?** _(Architect)_

Start with the risk in business terms, pilot with friendly teams, make the secure way the easy way, communicate early with clear dates, give support, and measure. Executive sponsorship helps most.

Mention: business risk, pilot, easy secure way, communication, sponsorship.

## IME troubleshooting

**A Win32 app shows Failed in Intune, but the user says it is installed. How do you troubleshoot it?** _(Engineer)_

I look at the error first: 0x87D1041C means it installed but detection did not find it. On the laptop I read AppWorkload.log for the app ID: the exit code, then the detection result. Then I compare the detection rule with what the installer really wrote, usually the Uninstall key, and fix the rule. Restarting the IME service makes it check again straight away.

Mention: 0x87D1041C, AppWorkload.log, detection rule, Uninstall key, restart the IME.

**Where are the Intune Management Extension logs, and which do you open first?** _(Engineer)_

In C:\ProgramData\Microsoft\IntuneManagementExtension\Logs. IntuneManagementExtension.log shows whether the IME is checking in at all; AppWorkload.log has each app step by step; AgentExecutor.log has platform scripts, and HealthScripts.log remediations. I open them in CMTrace and search for the app or policy ID.

Mention: ProgramData path, AppWorkload.log, HealthScripts.log, CMTrace, search by ID.

**A user fixed the cause of a failed install, but Intune will not try again. Why, and what do you do?** _(Engineer)_

After a failure the IME waits 24 hours before it retries: the global re-evaluation schedule, or GRS. If the user cannot wait, I delete the app's key and its GRS key under Win32Apps in the IME registry key, then restart the IME service. A sync from the admin centre will not do it, because that is an MDM check-in, not an IME one.

Mention: GRS, 24 hours, Win32Apps registry key, restart the service, a sync is MDM only.

**An MSI fails with 1603 on some laptops and not others. Talk me through it.** _(Senior)_

1603 is a generic fatal error, so the exit code alone does not say why. I make sure the install command writes a verbose log with /l*v, then search it for "Return value 3" and read the lines above it. Typical causes are a missing prerequisite, an install context without admin rights, or an older version in the way. Then I fix the package: a dependency, System install behaviour, or supersedence.

Mention: generic error, /l*v, Return value 3, dependency, install behaviour.

**A remediation runs every day but never fixes anything. What do you check?** _(Senior)_

Three things. The detection exit code: exit 1 means issue found, and it is the only thing that triggers the remediation. The context: System or the signed-in user. And the host: scripts run in 32-bit PowerShell unless set to 64-bit, so reads under HKLM\SOFTWARE are redirected to WOW6432Node. HealthScripts.log shows the output, the exit codes and which host ran it.

Mention: exit 1, System or user, 64-bit PowerShell, WOW6432Node, HealthScripts.log.

