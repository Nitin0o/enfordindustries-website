# Deploy ENFORD security headers with GitHub Actions — no TinyFish

This path runs from the GitHub repository and deploys a Cloudflare Worker to add response headers to the existing static website. It preserves GitHub as the source of truth. It does not change DNS records or email routing.

## Before running

1. Confirm that the Cloudflare account owns the DNS zone for enfordindustries.com and that www.enfordindustries.com is orange-cloud proxied.
2. In the Cloudflare dashboard, create an API Token scoped to the correct account and zone. It needs permission to deploy Workers and create/edit Worker routes. Do not use the Global API Key.
3. In GitHub, open repository Settings → Secrets and variables → Actions → New repository secret. Add:
   - CLOUDFLARE_API_TOKEN — the scoped token value.
   - CLOUDFLARE_ACCOUNT_ID — account ID from the Cloudflare dashboard.
4. Do not paste the token into a source file, issue, commit, chat, or log.

## Run the workflow

1. Open the repository's Actions tab.
2. Select Deploy ENFORD website to Cloudflare Workers.
3. Select Run workflow on branch main.
4. Wait for the job to finish and inspect the output. A failed permission check must be corrected at the API-token level; do not broaden permissions to account-wide administration unless Cloudflare documents that it is necessary.
5. The Worker is configured to attach to www.enfordindustries.com/*. Do not add another route or change DNS without checking for conflicts first.

## Build behaviour

cloudflare/build.mjs copies public static website files into dist/. It deliberately excludes the internal compliance/ directory, deployment source/configuration, Git metadata, README, CNAME and internal working CSV files. Verify the generated artifact before any major changes to that exclusion list.

## Post-deployment verification

Use a normal public HTTP header inspection tool or command-line request (not a screenshot alone). Check:
- https://www.enfordindustries.com/
- https://www.enfordindustries.com/privacy.html
- https://www.enfordindustries.com/contact.html
- a CSS file and a JavaScript file.

Confirm the production responses include:
- Strict-Transport-Security: max-age=31536000
- Content-Security-Policy (on HTML)
- X-Frame-Options: DENY
- X-Content-Type-Options: nosniff
- Referrer-Policy: strict-origin-when-cross-origin
- Permissions-Policy: camera=(), microphone=(), geolocation=()

Then test homepage/navigation on desktop and mobile; catalogue search and product detail pages; formulation page API request; contact form validation and WhatsApp draft opening (do not send a test message unless intended); fonts and external imagery; console CSP errors; and updated privacy/contact pages.

If CSP blocks a legitimate site feature, add only the exact required origin/directive after confirming the request. Do not replace the policy with a wildcard or unsafe-eval.

## Important

The existing _headers file is useful for hosts that support it, but GitHub Pages by itself does not apply it. This Worker is the intended response-header path for the Cloudflare-proxied custom domain.

No claim of security-header deployment should be made until the live HTTP responses show these headers.
