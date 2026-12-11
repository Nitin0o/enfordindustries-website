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
1. Open repository **Settings → Pages**.
2. Under **Build and deployment**, choose **Deploy from a branch**.
3. Set branch to `main`, folder to `/(root)`, then save.
4. Test the GitHub Pages URL before adding the custom domain.
5. Add `www.enfordindustries.com` in GitHub Pages custom domain settings.
6. Follow the exact DNS instructions GitHub shows in GoDaddy.
7. Preserve existing Zoho MX, SPF, DKIM and DMARC records. Do not replace email DNS records while setting up the website.
8. Enable HTTPS after GitHub verifies the domain.

## Product data
The product master is an initial starter directory. Listing means the product is open for a sourcing enquiry; it does not mean current stock, a confirmed supplier appointment, guaranteed availability or in-house manufacture. Confirm the exact grade, specification, documentation, compliance position, source and availability for each enquiry.

## Enquiry channel
WhatsApp: +91 75858 70505.


## Privacy and security deployment note

The repository includes a root `_headers` file with response-security policies and cache controls. These rules are applied by **Cloudflare Pages** (and some other static hosts that support a `_headers` file). **GitHub Pages does not apply this file**, so the security headers will not be active if the custom domain is served directly from GitHub Pages.

For production security-header enforcement, deploy this static site through Cloudflare Pages with the repository root as the output directory, or keep GitHub Pages behind a Cloudflare proxy and configure equivalent response-header rules at the edge. After deployment, verify the live response headers for the homepage, privacy page, CSS and JavaScript assets. Do not treat the presence of `_headers` in the repository as proof that headers are live.
