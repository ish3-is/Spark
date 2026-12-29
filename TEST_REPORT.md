# Validation — Release 1.0.0

Executed locally after release changes:

- Vitest: 28/28 unit cases passed.
- Playwright: 5/5 workflows passed, including hierarchy CRUD, inspection import, XLSX export/preview, backup restore, persistence, language/theme, and real field-data separation.
- Responsive checks: 1920×1080, 1440×900, 1366×768, 768×1024, 390×844.
- All 17 routes opened in Chromium and captured; no page exceptions recorded.
- TypeScript and production build passed.
- npm audit: zero reported vulnerabilities at the last audit.
- PowerShell 5.1 and 7: five self-test cases and demo runs passed. One read-only local inspection ran on the development machine with no query exceptions. It is not university inspection evidence.

Private reported installation records: 375 devices, 15 labs, two buildings. Inspection timestamps remain empty. The public CI intentionally skips the private-fixture test.

PDFs were generated with Chromium and rendered for review. The technical report includes the large local inventory. These local deliverables are not published to GitHub.

Limit: this is a finite regression suite, not proof that every possible input, browser or accessibility interaction is covered. Live deployment verification is recorded separately in the local release evidence.
