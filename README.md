# ENFORD Industries website
Static corporate website intended for GitHub Pages.

## Main areas
- `index.html`: homepage
- `catalogue.html`: searchable product catalogue
- `products/`: individual product pages
- `categories/`: category landing pages
- `products.json`: structured product data (213 enquiry listings across 36 categories)
- `product-detail.html` and `assets/product-detail.js`: shared detail route for newly added catalogue items
- `assets/product-images/`: original AI-generated illustrative product images
- `product-master.csv`: editable product master
- `brand/enford-logo.svg`: approved ENFORD logo
- `sitemap.xml` and `robots.txt`: search engine discovery

## Publishing

The production deployment is designed to run through a Cloudflare Worker with Static Assets. GitHub remains the source repository; the Worker serves the static files directly and applies response-security headers.

1. In GitHub repository Settings → Secrets and variables → Actions, add CLOUDFLARE_API_TOKEN and CLOUDFLARE_ACCOUNT_ID.
2. In Cloudflare, use a narrowly scoped API token with the permissions required to deploy the Worker and manage the www.enfordindustries.com route.
3. Open the repository Actions tab and manually run **Deploy ENFORD website to Cloudflare Workers** on main.
4. Verify the workflow succeeds, then check the live response headers and website flows before treating deployment as complete.
5. Do not change DNS or email records as part of this deployment unless separately planned. Preserve Zoho MX, SPF, DKIM and DMARC records.

See compliance/CLOUDFLARE_DEPLOYMENT.md for detailed deployment and verification steps. The internal compliance directory is excluded from the public website build, but is present in this source repository and must not contain secrets, customer data, credentials or live case records.

## Product data
The product master is an initial starter directory. Listing means the product is open for a sourcing enquiry; it does not mean current stock, a confirmed supplier appointment, guaranteed availability or in-house manufacture. Confirm the exact grade, specification, documentation, compliance position, source and availability for each enquiry.

## Enquiry channel
WhatsApp: +91 75858 70505.


## Privacy and security deployment note

The repository includes a root `_headers` file with response-security policies and cache controls. These rules are applied by **Cloudflare Pages** (and some other static hosts that support a `_headers` file). **GitHub Pages does not apply this file**, so the security headers will not be active if the custom domain is served directly from GitHub Pages.

For production security-header enforcement, deploy this static site through Cloudflare Pages with the repository root as the output directory, or keep GitHub Pages behind a Cloudflare proxy and configure equivalent response-header rules at the edge. After deployment, verify the live response headers for the homepage, privacy page, CSS and JavaScript assets. Do not treat the presence of `_headers` in the repository as proof that headers are live.
