<#
.SYNOPSIS
Creates a shared mailbox properly: Full Access and Send As for named people, sent items kept together, sign-in blocked.

.DESCRIPTION
Full Access is given to each person directly so automapping adds the mailbox to classic Outlook. Send As lets them
reply as the mailbox, and MessageCopyForSentAsEnabled keeps those replies in the mailbox's own Sent Items.
The account behind the mailbox is blocked from signing in: people open it with their own accounts.
A shared mailbox needs no licence up to 50 GB. Run it with -WhatIf first.

.EXAMPLE
.\New-SharedMailbox.ps1 -Name "Accounts Payable" -Address invoices@contoso.co.uk `
  -Members aisha.khan@contoso.co.uk, ben.morris@contoso.co.uk, chloe.wright@contoso.co.uk -WhatIf

.NOTES
Needs ExchangeOnlineManagement, and Microsoft Graph PowerShell with User.ReadWrite.All to block sign-in.
Copyright 2026 Pitch & Create Limited, trading as 8/24 Elite IT Services. See LICENSE.
#>
[CmdletBinding(SupportsShouldProcess)]
param(
  [Parameter(Mandatory)][string]$Name,
  [Parameter(Mandatory)][string]$Address,
  [Parameter(Mandatory)][string[]]$Members
)
$ErrorActionPreference = 'Stop'
Connect-ExchangeOnline -ShowBanner:$false
Connect-MgGraph -Scopes 'User.ReadWrite.All' -NoWelcome
if (Get-Recipient -Identity $Address -ErrorAction SilentlyContinue) { throw "$Address is already in use." }
foreach ($m in $Members) { $null = Get-Mailbox -Identity $m }   # every member must exist
if (-not $PSCmdlet.ShouldProcess($Address, "Create shared mailbox '$Name' for $($Members.Count) people")) { return }
$mbx = New-Mailbox -Shared -Name $Name -DisplayName $Name -PrimarySmtpAddress $Address
Write-Host "Created $Address"
Start-Sleep -Seconds 15   # the new mailbox can take a moment to be ready for permissions
foreach ($m in $Members) {
  Add-MailboxPermission -Identity $Address -User $m -AccessRights FullAccess -AutoMapping $true | Out-Null
  Add-RecipientPermission -Identity $Address -Trustee $m -AccessRights SendAs -Confirm:$false | Out-Null
  Write-Host "Full Access and Send As: $m"
}
Set-Mailbox -Identity $Address -MessageCopyForSentAsEnabled $true -MessageCopyForSendOnBehalfEnabled $true
Update-MgUser -UserId $mbx.ExternalDirectoryObjectId -AccountEnabled:$false
Write-Host 'Sent items copied to the mailbox; sign-in blocked. It appears in classic Outlook within about an hour.'
