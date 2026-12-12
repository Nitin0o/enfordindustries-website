# ENFORD Industries website
Static corporate website. The source of truth is this GitHub repository; production response security headers are configured for Cloudflare Workers Static Assets.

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

See the private ENFORD DPDP Readiness Pack delivered separately for detailed deployment instructions, processing registers and internal compliance SOPs. Do not commit internal privacy registers, case records, passwords or access tokens to this public source repository.

## Product data
The product master is an initial starter directory. Listing means the product is open for a sourcing enquiry; it does not mean current stock, a confirmed supplier appointment, guaranteed availability or in-house manufacture. Confirm the exact grade, specification, documentation, compliance position, source and availability for each enquiry.

## Enquiry channel
WhatsApp: +91 75858 70505.


## Privacy and security deployment note

The root `_headers` file is a fallback for static hosts that support that convention; GitHub Pages by itself does not apply it. The production path configured in this repository is the Cloudflare Worker deployment above. Do not treat the presence of `_headers` or Worker source code as proof of deployment. Confirm that the GitHub Actions deployment succeeded and that the live HTTP responses for HTML pages include the expected security headers.
