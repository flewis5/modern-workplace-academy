# 8/24 Elite Modern Workplace Academy: admin roles and least privilege

Names follow the UK version of the academy (contoso.co.uk, London and Manchester). Switch the academy to the US for contoso.com.

The Admin roles tab starts from the mess a previous admin left behind. This is a least-privilege answer, and the reference of which role does which job. [Back to the documents](README.md).

## The team and what they need

| Who | Job | Roles in the answer |
|---|---|---|
| Service desk | First and second line for every office | Helpdesk Administrator (Directory, active); Authentication Administrator (Directory, active); Help Desk Operator (Intune role) (All devices (Default scope tag), active) |
| Manchester IT coordinator | Password resets for Manchester staff only | Helpdesk Administrator (Administrative unit: Manchester staff, active) |
| Desktop engineers | Package apps, build policies, read LAPS passwords | Application Manager (Intune role) (All devices (Default scope tag), active); Policy and Profile Manager (Intune role) (All devices (Default scope tag), active); Cloud Device Administrator (Directory, eligible in PIM) |
| Modern Workplace engineer | Intune, Conditional Access, Cloud PCs, LAPS rotation | Intune Administrator (Directory, eligible in PIM); Conditional Access Administrator (Directory, eligible in PIM); LAPS rotation (custom Intune role) (All devices (Default scope tag), active) |
| Collaboration engineer | Exchange, Teams and SharePoint | Exchange Administrator (Directory, eligible in PIM); Teams Administrator (Directory, eligible in PIM); SharePoint Administrator (Directory, eligible in PIM) |
| Security analyst | Reads alerts every day; changes Defender and Conditional Access policy now and then | Security Reader (Directory, active); Security Administrator (Directory, eligible in PIM) |
| IT operations lead | Licences and groups | License Administrator (Directory, active); Groups Administrator (Directory, active) |
| Out-of-hours partner (MSP) | Night and weekend password resets, watches alerts | Helpdesk Administrator (Directory, active); Security Reader (Directory, active) |
| External auditor | Reads everything for the annual audit | Global Reader (Directory, active) |
| Head of IT | Approves admin access, reads everything, last resort | Global Reader (Directory, active); Global Administrator (Directory, eligible in PIM) |
| Break-glass accounts (2) | Emergency access when everything else fails | Global Administrator (Directory, active) |

PIM settings in the answer: Require MFA (phishing-resistant) on activation; Require a justification and ticket number on activation; Global Administrator activation needs approval from a second person; Quarterly access review of every privileged role; Alert the whole team when a break-glass account signs in; and a maximum activation of 4 hours.

## Which role does which job

| Job | Roles that can do it |
|---|---|
| Reset a staff member's password | Helpdesk Administrator, Authentication Administrator, User Administrator, Privileged Authentication Administrator, Global Administrator |
| Reset a staff member's MFA methods | Authentication Administrator, Privileged Authentication Administrator, Global Administrator |
| Read a BitLocker recovery key | Helpdesk Administrator, Cloud Device Administrator, Intune Administrator, Security Administrator, Security Reader, Global Reader, Global Administrator |
| Sync or restart a laptop from Intune | Help Desk Operator (Intune role), Intune Administrator, Global Administrator |
| Add and assign an app in Intune | Application Manager (Intune role), Intune Administrator, Global Administrator |
| Create a compliance or configuration policy | Policy and Profile Manager (Intune role), Intune Administrator, Global Administrator |
| Read a Windows LAPS password | Cloud Device Administrator, Intune Administrator, Global Administrator |
| Rotate a local admin password (remote action) | LAPS rotation (custom Intune role) |
| Change Conditional Access policies | Conditional Access Administrator, Security Administrator, Global Administrator |
| Manage Cloud PCs | Windows 365 Administrator, Intune Administrator, Global Administrator |
| Create a shared mailbox and grant access | Exchange Administrator, Global Administrator |
| Change Teams meeting policies | Teams Administrator, Global Administrator |
| Change SharePoint sharing settings | SharePoint Administrator, Global Administrator |
| Read security alerts and reports | Security Reader, Security Administrator, Global Reader, Global Administrator |
| Change security policies in Microsoft Defender | Security Administrator, Global Administrator |
| Assign licences | License Administrator, User Administrator, Global Administrator |
| Manage group membership | Groups Administrator, User Administrator, Global Administrator |
| Read every admin setting for the audit | Global Reader, Global Administrator |
| Assign admin roles to people | Privileged Role Administrator, Global Administrator |
| Recover the tenant when every other admin is locked out | Global Administrator |

## The roles

| Role | What it is for | Privileged |
|---|---|---|
| Global Administrator | Everything in the tenant, including every other role. The keys to the kingdom. | Yes |
| Privileged Role Administrator | Assigns admin roles to anyone, and manages PIM. Nearly as powerful as Global Administrator. | Yes |
| Global Reader | Reads every setting a Global Administrator can see, and changes nothing. | No |
| User Administrator | Creates and manages users and groups, resets passwords for non-admins, manages licences. | Yes |
| Helpdesk Administrator | Resets passwords for non-admin users and reads BitLocker recovery keys. | No |
| Authentication Administrator | Resets passwords and authentication methods (MFA) for non-admin users. | No |
| Privileged Authentication Administrator | Resets passwords and methods for anyone, including Global Administrators. | Yes |
| License Administrator | Assigns and removes licences, and manages group-based licensing. | No |
| Groups Administrator | Creates and manages groups and their settings. | No |
| Cloud Device Administrator | Manages devices in Entra ID, reads BitLocker keys and Windows LAPS passwords. | Yes |
| Intune Administrator | Full control of Intune, reads BitLocker keys and Windows LAPS passwords. | Yes |
| Conditional Access Administrator | Creates and changes Conditional Access policies. | Yes |
| Security Administrator | Manages security settings in Entra and Microsoft Defender, including Conditional Access. | Yes |
| Security Reader | Reads security reports, alerts and settings, and BitLocker keys. | No |
| Exchange Administrator | Full control of Exchange Online. | Yes |
| SharePoint Administrator | Full control of SharePoint and OneDrive, including sharing settings. | Yes |
| Teams Administrator | Full control of Teams policies, meetings and calling. | Yes |
| Windows 365 Administrator | Manages Cloud PCs and their provisioning policies. | Yes |
| Help Desk Operator (Intune role) | Remote tasks on users and devices: sync, restart, reset passcode and more. | No |
| Application Manager (Intune role) | Adds, assigns and manages apps. | No |
| Policy and Profile Manager (Intune role) | Creates and assigns compliance and configuration policies. | No |
| LAPS rotation (custom Intune role) | Has the "Rotate local admin password" permission, which no built-in Intune role includes. | No |
