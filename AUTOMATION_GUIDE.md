# PowerShell automation
```powershell
.\Lab-Readiness.ps1 -SelfTest
.\Lab-Readiness.ps1 -Demo -DeviceCode DEMO1-G001-PC01
.\Lab-Readiness.ps1 -DeviceCode YOUR-REGISTERED-CODE -TargetVersion 19.1126
```
Run only on an authorized Windows endpoint. No execution-policy bypass is required or recommended. The script reads uninstall registry entries and local CIM network configuration. It performs no remote scan, installation or system changes.
At least one IP-enabled adapter must have usable IPv4, gateway and DNS. This does not prove internet or exam-service reachability. Multiple matching software entries remain unresolved. Hostnames, IP and MAC addresses are excluded from exports.
