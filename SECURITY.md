# Security
No authentication, roles or central audit guarantees. CSV cells beginning with formula characters are escaped. Imported rows are schema-validated and checked for duplicates and reference integrity. React renders imported text without HTML injection. Attachments are limited to PNG/JPEG/PDF and local storage. Import file limit is 20 MB.
The application does not execute PowerShell or scan a network. The local script only reads authorized local configuration. Public hosting must use synthetic data.
