# DPDP and privacy control matrix — ENFORD Industries Private Limited

**Scope:** public website, product/formulation enquiry directory, contact form, WhatsApp handoff, and associated business enquiry records. This is a preliminary readiness matrix based on repository review; confirm the full organisation-wide processing inventory before audit.

| Control | Legal / framework position | ENFORD status on 12 Dec 2026 | Evidence / action needed | Accountable owner |
|---|---|---|---|---|
| Identify Data Fiduciary | DPDP Act applies to processing of digital personal data within its scope when operative | Company named in notice | Confirm legal entity name/CIN/address and management approval | Management |
| Itemised notice and purposes | DPDP Rules 2025 Rule 3 scheduled from 13 May 2027 | Website notice updated with categories and purpose narrative | Legal review of final live notice and full inventory | Privacy lead |
| Notice displayed before enquiry | DPDP Rule 3 future requirement; good practice now | Inline privacy explanation added before contact form | Verify visually on desktop/mobile and test links | Website owner |
| Enquiry form data minimisation | DPDP general obligations scheduled from 13 May 2027; SPDI rules may apply if sensitive data is handled | Form asks business enquiry fields; warning discourages sensitive data | Confirm every field is necessary; remove nonessential fields | Sales owner |
| Lawful basis / purpose | DPDP sections 4–7 scheduled from 13 May 2027; transition legal position needs counsel review | Notice describes purpose-based handling; acknowledgement not labelled marketing consent | Legal review of basis and separation of any future marketing opt-in | Privacy lead |
| WhatsApp handoff transparency | Third-party disclosure / fair notice | Browser-side click-to-chat flow disclosed | Confirm WhatsApp Business account owners, device access and export/backup settings | Sales owner |
| Rights and grievance mechanism | SPDI Rule 5(9) one-month requirement where applicable; DPDP sections 11–14 and Rule 14 scheduled from 13 May 2027 | Email and phone published; named officer not yet supplied | Appoint named officer; add name and contact details publicly; keep request log | Management |
| Grievance response | One month under SPDI Rule 5(9) where applicable; DPDP Rules Rule 14 will cap published period at 90 days once operative | Internal one-month service target drafted | Adopt target and train responsible person | Grievance Officer |
| Retention / erasure | Purpose-limited retention; DPDP Rule 6 and Rule 8 scheduled from 13 May 2027 for applicable classes | 24-month inactive-enquiry review is a proposed internal schedule, not a statutory blanket period | Management approval; locate all WhatsApp, email, export, CRM and shared-drive copies | Records owner |
| Processor/security contracts | DPDP section 8(2) and Rule 6 scheduled from 13 May 2027; current SPDI and IT controls may also apply | Vendor list drafted; contract evidence not inspected | Obtain and review DPA/security terms for relevant vendors | Procurement / Legal |
| Security safeguards | DPDP section 8(4) and Rule 6 scheduled from 13 May 2027; IT/SPDI and CERT-In obligations currently relevant | Worker code and deployment workflow prepared; live headers not yet proven | Deploy; test headers; review accounts, MFA, least privilege, backup and access logs | IT owner |
| Personal-data breach response | DPDP Rule 7 scheduled from 13 May 2027: notify affected principals without delay, Board without delay, detailed update within 72 hours | SOP drafted | Adopt incident plan, establish alerting, conduct tabletop drill | Incident lead |
| CERT-In cyber incident reporting | CERT-In Directions, 28 Apr 2022: specified incidents within 6 hours | SOP drafted; reporting contact is public CERT-In channel | Assign CERT-In point of contact, sync clocks, retain ICT logs for 180 days in India | IT / Security |
| Children’s data | DPDP child-data provisions scheduled from 13 May 2027 | B2B site not intended for children; notice warns against submitting child data | Confirm no child-oriented features or data use | Privacy lead |
| Cookies / trackers | Transparency and applicable consent requirements | Inspected scripts do not use first-party analytics/tracking cookies or browser storage | Re-scan before each vendor/analytics addition | Website owner |
| Security headers | Not a DPDP certificate requirement by itself; supporting technical safeguard | Cloudflare Worker deployment code prepared; not yet deployed | Add Cloudflare secrets to GitHub, run workflow, verify live response headers | IT owner |
| Independent certification | No general DPDP Act certificate for every Data Fiduciary identified in the Act/Rules; SDFs have independent audit duties if notified | Not certified | Decide whether to pursue voluntary ISO/IEC 27701 PIMS certification and/or ISO 27001 ISMS; procure accredited body | Management |

## Go-live / audit gates
- [ ] Named Grievance Officer appointed and published.
- [ ] Management approves this scope, purposes, lawful basis and retention schedule.
- [ ] All personal-data systems outside the website (WhatsApp Business, email, CRM, file shares, staff devices) inventoried.
- [ ] Vendor contracts / DPAs and international processing reviewed.
- [ ] Worker deployed and production response headers tested.
- [ ] Staff awareness training completed and attendance recorded.
- [ ] Data Principal request and incident tabletop exercises completed.
- [ ] Independent reviewer signs off legal applicability and evidence.
- [ ] Certification body confirms scope, standard edition, accreditation and audit plan.

## Important limitation
This is a control matrix, not a certificate or legal opinion. A statement that a control is “implemented” must be supported by dated evidence, not simply by a policy draft or code commit.
