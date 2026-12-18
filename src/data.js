// ---- data.js ----
// Country settings, levels and the sources every fact was checked against.
const META = { checked: '18 December 2026' };
// Country words used in briefs, commands and tickets: {dom}, {city}, {co}, {ul}, {m:500/650} and so on.
// Phone numbers are from the ranges set aside for drama and examples, so they never ring a real line.
const COUNTRIES = {
  uk: { key: 'uk', label: 'United Kingdom', short: 'UK', dom: 'contoso.co.uk', tenant: 'contoso', co: 'Contoso', city: 'London', city2: 'Manchester', where: 'London', home: 'the UK', sym: '£', cur: 'GBP',
    ul: 'GB', ulN: 'United Kingdom', lang: 'English (United Kingdom)', region: 'UK South', geo: 'United Kingdom', ph: '0161 496 0123', ni: 'National Insurance numbers', niSit: 'U.K. National Insurance Number (NINO)', fin: 'U.K. Financial Data', tag: 'UK-Laptops', site: 'UK', azr: 'uksouth', partner: 'fabrikam.co.uk', auditor: 'tailspin-audit.co.uk' },
  us: { key: 'us', label: 'United States', short: 'US', dom: 'contoso.com', tenant: 'contoso', co: 'Contoso', city: 'New York', city2: 'Chicago', where: 'New York', home: 'the US', sym: '$', cur: 'USD',
    ul: 'US', ulN: 'United States', lang: 'English (United States)', region: 'East US', geo: 'United States', ph: '(312) 555-0123', ni: 'Social Security numbers', niSit: 'U.S. Social Security Number (SSN)', fin: 'U.S. Financial Data', tag: 'US-Laptops', site: 'US', azr: 'eastus', partner: 'fabrikam.com', auditor: 'tailspin-audit.com' }
};
// Beginner: service desk and 2nd line. Engineer: Modern Workplace or EUC engineer. Senior: senior engineer or lead. Architect: designs the whole estate.
const LEVELS = ['Beginner', 'Engineer', 'Senior', 'Architect'];
const LEVEL_ROLE = { Beginner: 'Service desk and 2nd line', Engineer: 'Modern Workplace or EUC engineer', Senior: 'Senior engineer or team lead', Architect: 'Modern Workplace architect' };
// [fact, source title, address]
const SOURCES = [
  ['Which Microsoft Entra roles can read BitLocker recovery keys: Cloud Device, Helpdesk, Intune and Security Administrators, Security Reader and Global Reader', 'Microsoft Graph: List recoveryKeys', 'https://learn.microsoft.com/graph/api/bitlocker-list-recoverykeys'],
  ['By default only Global, Cloud Device and Intune Administrators can read a Windows LAPS password in clear text', 'Windows Server: Key concepts in Windows LAPS', 'https://learn.microsoft.com/windows-server/identity/laps/laps-concepts'],
  ['The Rotate local admin password remote action is in no built-in Intune role: use a custom role', 'Intune: Microsoft Intune support for Windows LAPS', 'https://learn.microsoft.com/mem/intune/protect/windows-laps-overview'],
  ['Windows LAPS policy settings in Intune: backup directory, password age, post-authentication actions', 'Intune: Manage Windows LAPS policy', 'https://learn.microsoft.com/mem/intune/protect/windows-laps-policy'],
  ['0x80180014: a reused pre-provisioned or self-deploying device record, or Windows MDM enrolment blocked by a restriction', 'Windows Autopilot: Troubleshoot device import and enrolment', 'https://learn.microsoft.com/autopilot/troubleshoot-device-enrollment'],
  ['The Require approved client app grant moved to read-only on 30 June 2026: use Require app protection policy', 'Microsoft Entra: Migrate approved client app to app protection policy', 'https://learn.microsoft.com/entra/identity/conditional-access/migrate-approved-client-app'],
  ['Windows 11, version 26H2 is out, as an enablement package for 24H2 and 25H2', 'Windows Experience Blog: How to get the Windows 11 2026 Update', 'https://blogs.windows.com/windowsexperience/2026/09/29/how-to-get-windows-11-2026-update/'],
  ['Get-MessageTraceV2 replaces Get-MessageTrace: 90 days of data, up to 10 days per query', 'Exchange PowerShell: Get-MessageTraceV2', 'https://learn.microsoft.com/powershell/module/exchange/get-messagetracev2'],
  ['Windows Autopilot device preparation: Entra join only, no hardware hash, Enrollment Time Grouping', 'Windows Autopilot: Compare device preparation and Windows Autopilot', 'https://learn.microsoft.com/autopilot/device-preparation/compare'],
  ['SMTP AUTH Basic authentication is disabled by default from the end of December 2026; the final removal date comes in 2027', 'Exchange Team Blog: Updated SMTP AUTH Basic authentication deprecation timeline', 'https://techcommunity.microsoft.com/blog/Exchange/updated-exchange-online-smtp-auth-basic-authentication-deprecation-timeline/4489835'],
  ['Enrollment Status Page settings, including Install Windows quality updates (might restart the device)', 'Intune: Set up the Enrollment Status Page', 'https://learn.microsoft.com/intune/intune-service/enrollment/windows-enrollment-status'],
  ['Who can bypass the lobby: the six options, and People dialing in can bypass the lobby', 'Microsoft Teams: Who can bypass the meeting lobby', 'https://learn.microsoft.com/microsoftteams/who-can-bypass-meeting-lobby'],
  ['DLP simulation mode replaces the old test modes; simulations run up to 15 days', 'Microsoft Purview: Learn about DLP simulation mode', 'https://learn.microsoft.com/purview/dlp-simulation-mode-learn'],
  ['Windows Autopatch features for Business Premium, A3+, E3+ and F3, on Entra joined and hybrid joined devices', 'Windows Autopatch: Prerequisites', 'https://learn.microsoft.com/windows/deployment/windows-autopatch/prepare/windows-autopatch-prerequisites'],
  ['From July 2026 Microsoft 365 E3 includes Remote Help, Advanced Analytics and Intune Plan 2; E5 adds Endpoint Privilege Management, Enterprise App Management and Cloud PKI', 'Microsoft Intune Blog: Microsoft 365 adds advanced Intune capabilities', 'https://techcommunity.microsoft.com/blog/microsoftintuneblog/microsoft-365-adds-advanced-microsoft-intune-solutions-at-scale/4474272'],
  ['Win32 apps: install and uninstall commands, install behaviour, return codes, requirements and detection rules', 'Intune: Win32 app management', 'https://learn.microsoft.com/mem/intune/apps/apps-win32-app-management'],
  ['Remediations: detection and remediation scripts, run as system, 64-bit, schedules and licensing', 'Intune: Remediations', 'https://learn.microsoft.com/mem/intune/fundamentals/remediations'],
  ['Windows compliance settings: BitLocker, Secure Boot, code integrity, minimum OS, Defender and machine risk score', 'Intune: Windows compliance settings', 'https://learn.microsoft.com/mem/intune/protect/compliance-policy-create-windows'],
  ['Autopilot deployment profile settings, including the 15-character device name template', 'Windows Autopilot: Configure Autopilot profiles', 'https://learn.microsoft.com/autopilot/profiles'],
  ['Update rings: deferrals, deadlines, grace period and the option to pause', 'Intune: Update rings for Windows', 'https://learn.microsoft.com/mem/intune/protect/windows-10-update-rings'],
  ['Feature updates policy: rollout options and safeguard holds', 'Intune: Feature updates for Windows', 'https://learn.microsoft.com/mem/intune/protect/windows-10-feature-updates'],
  ['iOS/iPadOS app protection settings: data transfer, PIN, conditional launch', 'Intune: iOS/iPadOS app protection policy settings', 'https://learn.microsoft.com/mem/intune/apps/app-protection-policy-settings-ios'],
  ['Microsoft 365 Apps in Intune: architecture, update channel, remove other versions, shared computer activation', 'Intune: Add Microsoft 365 Apps to Windows devices', 'https://learn.microsoft.com/mem/intune/apps/apps-add-office365'],
  ['Shared mailboxes: no licence up to 50 GB, permissions and automapping', 'Microsoft 365: About shared mailboxes', 'https://learn.microsoft.com/microsoft-365/admin/email/about-shared-mailboxes'],
  ['SharePoint and OneDrive external sharing levels and link settings', 'SharePoint: Manage sharing settings', 'https://learn.microsoft.com/sharepoint/turn-external-sharing-on-or-off'],
  ['Sensitivity labels with encryption: assign permissions now, offline access, co-authoring', 'Microsoft Purview: Restrict access to content by using sensitivity labels', 'https://learn.microsoft.com/purview/encryption-sensitivity-labels'],
  ['Windows 365 provisioning policies: join type, network, region, image', 'Windows 365: Create a provisioning policy', 'https://learn.microsoft.com/windows-365/enterprise/create-provisioning-policy'],
  ['Azure Virtual Desktop host pools: pooled or personal, load balancing, session limits', 'Azure Virtual Desktop: Create a host pool', 'https://learn.microsoft.com/azure/virtual-desktop/create-host-pool'],
  ['FSLogix profile containers', 'FSLogix: What is FSLogix?', 'https://learn.microsoft.com/fslogix/overview-what-is-fslogix'],
  ['Temporary Access Pass: one-time use and lifetimes', 'Microsoft Entra: Configure a Temporary Access Pass', 'https://learn.microsoft.com/entra/identity/authentication/howto-authentication-temporary-access-pass'],
  ['Number matching in Authenticator push notifications', 'Microsoft Entra: Number matching in MFA notifications', 'https://learn.microsoft.com/entra/identity/authentication/how-to-mfa-number-match'],
  ['Two cloud-only emergency access accounts, excluded from Conditional Access', 'Microsoft Entra: Manage emergency access accounts', 'https://learn.microsoft.com/entra/identity/role-based-access-control/security-emergency-access'],
  ['Attack surface reduction rules, their modes and event IDs', 'Microsoft Defender for Endpoint: ASR rules reference', 'https://learn.microsoft.com/defender-endpoint/attack-surface-reduction-rules-reference'],
  ['What each Microsoft Entra built-in role can do', 'Microsoft Entra: Built-in roles', 'https://learn.microsoft.com/entra/identity/role-based-access-control/permissions-reference'],
  ['Group-based licensing', 'Microsoft Entra: Assign licences to a group', 'https://learn.microsoft.com/entra/identity/users/licensing-groups-assign'],
  ['Microsoft Graph PowerShell', 'Microsoft Graph PowerShell overview', 'https://learn.microsoft.com/powershell/microsoftgraph/overview'],
  ['Revoke-MgUserSignInSession', 'Microsoft Graph PowerShell: Revoke-MgUserSignInSession', 'https://learn.microsoft.com/powershell/module/microsoft.graph.users.actions/revoke-mgusersigninsession'],
  ['Add-MailboxPermission and automapping', 'Exchange PowerShell: Add-MailboxPermission', 'https://learn.microsoft.com/powershell/module/exchange/add-mailboxpermission'],
  ['Get-LapsAADPassword', 'Windows LAPS PowerShell: Get-LapsAADPassword', 'https://learn.microsoft.com/powershell/module/laps/get-lapsaadpassword'],
  ['Autopilot device preparation: up to 25 apps, and the managed installer policy is supported during setup from April 2026', 'What\'s new in Windows Autopilot device preparation', 'https://learn.microsoft.com/autopilot/device-preparation/whats-new'],
  ['Legacy MFA and self-service password reset method settings stopped working on 30 September 2025; the number of methods required to reset stays in the password reset settings', 'Microsoft Entra: Manage authentication methods', 'https://learn.microsoft.com/entra/identity/authentication/concept-authentication-methods-manage'],
  ['Hotpatch is on by default from the May 2026 security update for eligible devices with no quality update policy; a quality update policy or the tenant setting can opt out', 'Intune: Hotpatch updates', 'https://learn.microsoft.com/intune/device-updates/windows/hotpatch'],
  ['Endpoint Privilege Management default responses, and the recommendation to use Require support approval or Deny all requests', 'Intune: Managing elevation settings with Endpoint Privilege Management', 'https://learn.microsoft.com/intune/epm/manage-elevation-settings'],
  ['Teams external access domain options and unmanaged Teams accounts', 'Teams: Manage external meetings and chat', 'https://learn.microsoft.com/microsoftteams/manage-external-access'],
  ['Remote Help settings: Enable Remote Help, unenrolled devices and Disable chat; Help Desk Operator includes the Remote Help permissions', 'Intune: Deploy Remote Help', 'https://learn.microsoft.com/intune/remote-help/deploy'],
  ['Autoscale needs Desktop Virtualization Power On Off Contributor on the subscription; forced sign-out only happens in ramp-down', 'Azure Virtual Desktop: Create an autoscale scaling plan', 'https://learn.microsoft.com/azure/virtual-desktop/autoscale-scaling-plan'],
  ['Setup Assistant with modern authentication and Await final configuration are recommended for iPhones enrolled through Apple Business Manager', 'Intune: Set up automated device enrollment for iOS/iPadOS', 'https://learn.microsoft.com/intune/device-enrollment/apple/setup-automated-ios'],
  ['Turn off the Store application still lets Intune install Microsoft Store apps', 'Windows: Configure access to the Microsoft Store app', 'https://learn.microsoft.com/windows/configuration/store/'],
  ['Retention locations, and mailboxes need 10 MB of data before retention applies', 'Microsoft Purview: Common settings for retention policies', 'https://learn.microsoft.com/purview/retention-settings']
];
