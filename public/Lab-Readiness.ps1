<#
Readiness Monitor local read-only inspection. Windows PowerShell 5.1 / PowerShell 7.
Run on an authorized endpoint only. Does not change settings or contact remote hosts.
#>
[CmdletBinding()]
param(
 [string]$SoftwareName='Exam Browser',
 [string]$TargetVersion='19.1126',
 [string]$DeviceCode,
 [string]$OutputDirectory='',
 [switch]$Demo,
 [switch]$SelfTest
)
Set-StrictMode -Version 2.0
$ErrorActionPreference='Stop'
if(-not $OutputDirectory){$OutputDirectory=Join-Path $PSScriptRoot 'results'}
function Get-Classification([string]$Installed,[string]$Expected,[string]$Network) {
 if(-not $Installed -or -not $Expected -or $Network -eq 'Unknown'){return 'Unknown'}
 if($Installed -ne $Expected -or $Network -ne 'Pass'){return 'Needs Attention'}
 return 'Ready'
}
if($SelfTest){
 $cases=@(@('19.1126','19.1126','Pass','Ready'),@('18','19','Pass','Needs Attention'),@('19','19','Fail','Needs Attention'),@('','19','Pass','Unknown'),@('19','19','Unknown','Unknown'))
 foreach($case in $cases){if((Get-Classification $case[0] $case[1] $case[2]) -ne $case[3]){throw 'Classification self-test failed'}}
 Write-Output 'PASS: 5 classification self-tests. No system inspection performed.'
 return
}
if(-not $DeviceCode){throw 'DeviceCode is required. Use the administrative code registered in Readiness Monitor.'}
if($DeviceCode -notmatch '^[A-Za-z0-9-]+$'){throw 'DeviceCode must contain only letters, digits and hyphens.'}
$errors=New-Object 'System.Collections.Generic.List[string]'
$installed='';$network='Unknown';$dhcp='Unknown';$os='';$hostname='';$source='PowerShell local inspection'
$details=@()
if($Demo){
 $installed=$TargetVersion;$network='Pass';$dhcp='Enabled';$os='Windows (synthetic)';$source='Synthetic PowerShell demo'
}else{
 try{
  $paths=@('HKLM:\SOFTWARE\Microsoft\Windows\CurrentVersion\Uninstall\*','HKLM:\SOFTWARE\WOW6432Node\Microsoft\Windows\CurrentVersion\Uninstall\*','HKCU:\SOFTWARE\Microsoft\Windows\CurrentVersion\Uninstall\*')
  $apps=@(Get-ItemProperty -Path $paths -ErrorAction SilentlyContinue | Where-Object {$_.PSObject.Properties.Name -contains 'DisplayName' -and $_.DisplayName -eq $SoftwareName})
  if($apps.Count -eq 1){$installed=[string]$apps[0].DisplayVersion}
  elseif($apps.Count -gt 1){$errors.Add('Multiple matching installed products; version is unresolved.')}
  else{$installed='NOT_INSTALLED'}
 }catch{$errors.Add('Software query: '+$_.Exception.Message)}
 try{
  $adapters=@(Get-CimInstance Win32_NetworkAdapterConfiguration -Filter 'IPEnabled=True')
  $checks=@()
  foreach($adapter in $adapters){
   $ipv4=@($adapter.IPAddress | Where-Object {$_ -match '^\d+\.\d+\.\d+\.\d+$' -and $_ -notmatch '^(169\.254\.|127\.|0\.)'})
   $gateways=@($adapter.DefaultIPGateway | Where-Object {$_ -match '^\d+\.\d+\.\d+\.\d+$'})
   $dns=@($adapter.DNSServerSearchOrder | Where-Object {$_})
   $pass=$ipv4.Count -gt 0 -and $gateways.Count -gt 0 -and $dns.Count -gt 0
   $checks+=,$pass
   $details+=,[pscustomobject]@{AdapterIndex=$adapter.Index;HasUsableIPv4=($ipv4.Count -gt 0);HasGateway=($gateways.Count -gt 0);HasDNS=($dns.Count -gt 0);DHCPEnabled=[bool]$adapter.DHCPEnabled}
  }
  if($adapters.Count -eq 0){$network='Fail';$errors.Add('No IP-enabled adapter found.')}
  elseif($checks -contains $true){$network='Pass';$valid=@($details | Where-Object {$_.HasUsableIPv4 -and $_.HasGateway -and $_.HasDNS});if(@($valid|Where-Object {$_.DHCPEnabled}).Count -gt 0){$dhcp='Enabled'}else{$dhcp='Disabled'}}
  else{$network='Fail'}
 }catch{$errors.Add('Network query: '+$_.Exception.Message)}
 try{$os=[string](Get-CimInstance Win32_OperatingSystem).Caption}catch{$errors.Add('OS query: '+$_.Exception.Message)}
 # Hostnames, IP and MAC addresses are deliberately excluded from exports.
}
$checked=[DateTime]::UtcNow.ToString('o')
$result=[pscustomobject][ordered]@{code=$DeviceCode;kind='devices';installed=$installed;target=$TargetVersion;network=$network;dhcp=$dhcp;checked=$checked;os=$os;hostname=$hostname;source=$source;notes=($errors -join '; ')}
New-Item -ItemType Directory -Path $OutputDirectory -Force | Out-Null
$stamp=[DateTime]::UtcNow.ToString('yyyyMMdd-HHmmss',[Globalization.CultureInfo]::InvariantCulture)
$stem=Join-Path $OutputDirectory ($DeviceCode+'-'+$stamp)
ConvertTo-Json -InputObject @($result) -Depth 6 | Set-Content -LiteralPath ($stem+'.json') -Encoding UTF8
$result | Export-Csv -LiteralPath ($stem+'.csv') -NoTypeInformation -Encoding UTF8
[pscustomobject]@{Version='1.0.0';Checked=$checked;Classification=(Get-Classification $installed $TargetVersion $network);Criteria='Matching software version; at least one IP-enabled adapter with usable IPv4, gateway and DNS. Does not test reachability or exam approval.';Adapters=$details;Errors=@($errors.ToArray());Demo=[bool]$Demo} | ConvertTo-Json -Depth 6 | Set-Content -LiteralPath ($stem+'.log.json') -Encoding UTF8
Write-Output ('Results written: '+$stem)
Write-Output ('Classification: '+(Get-Classification $installed $TargetVersion $network))
