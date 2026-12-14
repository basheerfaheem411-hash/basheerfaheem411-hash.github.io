# Alpine Ascents — SEO Assignment Website

## Files
- `index.html` — single-page website and on-page SEO metadata
- `style.css` — responsive styling
- `script.js` — mobile navigation, active navigation state, current year and demo contact form
- `SEO-REPORT-TEMPLATE.md` — report template for your actual SEO test results

## Run locally
1. Extract this folder.
2. Keep `index.html`, `style.css` and `script.js` in the same folder.
3. Open `index.html` in Chrome, or use VS Code Live Server.
4. An internet connection is needed for Google Fonts and the remote Unsplash photos.

## Before submission
- Replace the sample contact email with your own real contact address.
- The contact form is front-end only. Connect a backend or form service if you need to receive messages.
- Add your final public website URL as the canonical URL after publishing. Do not leave a made-up canonical URL.
- Check every image and link after opening the page.
- Take desktop and mobile screenshots.
- Run an SEO audit and add your real result screenshot and score to the assignment report.

## SEO features included
- Descriptive title and meta description
- Meta keywords and robots directive
- Open Graph title, description and image
- One H1 and a logical H2/H3 heading structure
- Descriptive image alt text
- Semantic header, nav, main, section, article and footer elements
- Internal anchor navigation
- Responsive layout and mobile menu
- Lazy loading for below-the-fold images


## SEO audit fixes added
- Canonical link added in `index.html`.
- JSON-LD `WebSite` structured data added.
- Explicit same-site navigation links added.
- `robots.txt` added with an Allow rule and sitemap reference.
- `sitemap.xml` added for the homepage.

IMPORTANT: Before publishing, replace every `https://YOUR-DOMAIN.com/` placeholder in `index.html`, `sitemap.xml`, and `robots.txt` with your actual live website URL. A canonical URL and sitemap must use your real public domain; do not submit the placeholder URL.


## Publish to GitHub Pages
Configured URL: `https://basheerfaheem411-hash.github.io/SEO-TEST1/`
Upload all files, including `robots.txt` and `sitemap.xml`, into the published repository folder beside `index.html`, then commit and push. Wait for GitHub Pages to deploy. Check the two files at the matching site paths. Note: a standards-compliant robots.txt is normally served from the host root (`https://basheerfaheem411-hash.github.io/robots.txt`); a project site cannot control that host-root file from its repository subfolder.
