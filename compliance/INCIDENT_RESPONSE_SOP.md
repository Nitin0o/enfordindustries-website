# Personal data and cybersecurity incident response SOP

**Incident lead:** to be formally appointed.
**Internal escalation:** immediately to management and the IT/application owner.
**Do not wait for full facts before making a time-critical statutory report.**

## 1. Trigger
Use this SOP for suspected or confirmed:
- unauthorised access to email, WhatsApp Business, CRM/ERP, shared drives, website administration or hosting accounts;
- data leakage, public exposure, misdirected message/export or lost device;
- malware, ransomware, web defacement, account takeover, credential compromise, denial-of-service or unauthorised change to website/data;
- a vendor or cloud incident that may affect ENFORD-controlled personal data.

## 2. First response
1. Record the discovery time in IST and who discovered it.
2. Preserve evidence: logs, email headers, message IDs, screenshots, file hashes, access records and provider ticket numbers. Do not edit original evidence.
3. Contain: disable compromised sessions/tokens, rotate affected credentials, suspend compromised accounts, block malicious access or take an affected endpoint offline as appropriate.
4. Keep a timeline and decision log. Use an NTP-synchronised clock.
5. Notify incident lead, management and legal/privacy contact immediately.
6. Determine systems, vendors, data categories, number of affected people, access method, likely exposure period and likely harm.

## 3. CERT-In reporting — current
The CERT-In Directions dated 28 April 2022 require specified cyber incidents in Annexure I to be reported within **6 hours** of noticing them or being brought to notice. The listed categories include data breaches/data leaks and other specified cyber incidents. Send information available at the time; additional information may be supplied later within a reasonable time. Use the current reporting channel published by CERT-In; the Directions list incident@cert-in.org.in and telephone 1800-11-4949.

The Directions also require:
- ICT system logs to be enabled and kept securely for a rolling **180 days**, within Indian jurisdiction;
- ICT system clocks to synchronise with NIC/NPL NTP servers or traceable servers;
- a point of contact to interface with CERT-In.

The incident lead must check the current CERT-In reporting form and Annexure I before classifying an event. This SOP does not replace those official directions.

## 4. DPDP Rule 7 — prepare for 13 May 2027
When Rule 7 commences, on becoming aware of a personal data breach:
- intimate each affected Data Principal without delay in concise, clear and plain language, describing the breach, relevant likely consequences, mitigation measures, practical safety steps and a business contact;
- intimate the Data Protection Board without delay with the nature, extent, timing, location and likely impact;
- submit updated and detailed information within **72 hours** of becoming aware, unless the Board allows a longer period on a written request.

The 72-hour update is not permission to delay the initial Board intimation or affected-person notification. Confirm the final operative rule and Board procedures at commencement.

## 5. Close and learn
Complete root-cause analysis, assess whether any records need restriction/erasure, notify affected vendors, test remediation, update the processing register and vendor register, and conduct a lessons-learned review. Keep evidence under restricted access and do not delete it while a legal, regulatory or insurance hold applies.
