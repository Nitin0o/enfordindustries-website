# ENFORD Industries — Privacy & DPDP compliance workspace

**Internal working documents. Not for public web publication.** These files are excluded from the Cloudflare website build.

## Purpose
This workspace is the evidence and control register for ENFORD Industries Private Limited's website and B2B enquiry processing. It is a readiness pack for management review and independent audit; it is **not** a legal opinion, audit report, certificate, or proof that controls described as planned have been implemented.

## Known public website flows reviewed on 12 December 2026
1. The contact form runs in the visitor's browser. It formats the entered fields into a WhatsApp click-to-chat message; it does not submit them to an ENFORD-hosted form endpoint. ENFORD receives the enquiry only when the visitor presses Send in WhatsApp.
2. Form fields include name, company, enquiry type, product/project, quantity/scale, delivery/project location, and application/requirement details.
3. WhatsApp/Meta may process the click-to-chat link, pre-filled draft, connection and device metadata when the visitor opens WhatsApp.
4. Selected formulation pages request public catalogue/display information from sales.enfordindustries.com; the inspected site script does not send contact-form fields to that endpoint.
5. The inspected website uses Cloudflare in the delivery path, GitHub Pages as the static origin/repository service, jsDelivr for web fonts, Pexels image URLs on some pages, and a Google Maps link on the contact page.
6. The inspected site scripts contain no first-party analytics pixels, login account, newsletter registration, online checkout, or first-party cookie/localStorage-based tracking. Re-check before adding any new script, form, tracker or vendor.

## Documents
- DPDP_CONTROL_MATRIX.md — legal-to-control readiness matrix, owners and evidence.
- PROCESSING_REGISTER.csv — preliminary website processing inventory.
- VENDOR_REGISTER.csv — processor/service-provider due-diligence tracker.
- RETENTION_SCHEDULE.csv — retention proposal and statutory log obligations.
- DATA_PRINCIPAL_REQUEST_LOG.csv — blank privacy request/grievance register.
- PERSONAL_DATA_INCIDENT_LOG.csv — blank incident and breach register.
- DSR_AND_GRIEVANCE_SOP.md — intake, verification, response and closure workflow.
- INCIDENT_RESPONSE_SOP.md — incident triage and statutory reporting workflow.
- VENDOR_AND_PROCESSOR_DUE_DILIGENCE.md — contract and service-provider checks.
- GRIEVANCE_OFFICER_APPOINTMENT_TEMPLATE.md — management appointment and public publication record.
- CERTIFICATION_PATH.md — voluntary ISO certification and independent audit route.
- CLOUDFLARE_DEPLOYMENT.md — no-TinyFish security-header deployment steps.

## Management actions that cannot be completed by repository edits
1. Appoint a named Grievance Officer / Privacy Contact and approve publication of the person's name, business email and phone. The current website only names the company contact route; the officer's personal name is intentionally not invented.
2. Confirm actual business retention periods and apply deletion to WhatsApp Business inboxes, downloaded/exported records, shared drives, mailboxes and any CRM.
3. Review and sign processor/data-sharing terms with vendors where ENFORD is the Data Fiduciary and the vendor processes personal data on ENFORD's behalf.
4. Adopt the policies, train relevant staff, verify access controls and maintain incident/rights registers.
5. Have an external privacy/legal professional validate applicability, current law and final evidence.
6. Complete independent certification/audit with an accredited certification body if the company chooses ISO/IEC 27701; a DPDP-specific government certificate is not represented by this pack.

## Legal transition dates used in this pack
- DPDP Act commencement notification G.S.R. 843(E), Gazette dated 13 November 2025: main Data Fiduciary duties in sections 3–17 and section 44(2) are scheduled 18 months after publication (13 May 2027). The one-year group is already in force from 13 November 2026.
- DPDP Rules, 2025 G.S.R. 846(E): Rules 1, 2 and 17–21 commenced on publication; Rule 4 is scheduled one year after publication; Rules 3, 5–16, 22 and 23 are scheduled 18 months after publication.
- The Rules' Rule 4 is about Consent Manager registration. ENFORD's ordinary B2B website is not being presented as a Consent Manager.
- Until section 44(2) commences, the IT Act/SPDI transition must be considered where ENFORD handles sensitive personal data or information. The SPDI Rules include a one-month grievance redressal rule requiring a named Grievance Officer where those Rules apply.
- CERT-In Directions of 28 April 2022 separately require reporting specified cyber incidents within six hours, NTP time synchronisation and secure retention of ICT system logs for 180 days within Indian jurisdiction.

## Primary sources
- DPDP Act and Rules commencement: https://egazette.gov.in/WriteReadData/2025/267647.pdf
- DPDP Rules, 2025: https://www.meity.gov.in/static/uploads/2025/11/53450e6e5dc0bfa85ebd78686cadad39.pdf
- IT (SPDI) Rules, 2011: https://indiacode.ecourtsindia.com/rules/the-information-technology-reasonable-security-practices-and-a1af21b5/
- CERT-In Directions, 28 April 2022: https://www.cert-in.org.in/PDF/CERT-In_Directions_70B_28.04.2022.pdf
- CERT-In FAQ: https://www.cert-in.org.in/PDF/FAQs_on_CyberSecurityDirections_May2022.pdf
- NABCB management-system certification register: https://nabcb.qci.org.in/management-system-certification/
- ISO certification guidance: https://www.iso.org/certification.html

**Document owner:** ENFORD management — to assign.
**Version:** 1.0
**Prepared:** 12 December 2026.
