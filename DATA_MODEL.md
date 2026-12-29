# Data model
Workspace version 1 contains rows and activities. Row kinds: buildings, floors, labs, devices, operations, issues, tasks. Parent references define the organizational hierarchy. Codes are unique per kind; floor codes are unique per building. Referential validation rejects missing parents, cycles and invalid lab codes.
Inspections retain timestamp, installed version, expected version, network and DHCP status. History is local and editable. Device identifiers are administrative, not hostnames.
Optional fields cover English names, locations, software, category, closure dates, supervisor, linked labs, manual approval and local attachments.
