# Bharath Chat Website (Cloudflare Pages-ready)

## Included
- Mobile-friendly landing/download page
- Bharath Chat logo and app home screenshot
- Feature sections and download call-to-action
- APK link is intentionally not set yet

## Important: APK size
The supplied APK is about 45 MB. Cloudflare Pages has a per-file upload limit, so don't put this APK in the Pages website folder. Host it separately (for example, a GitHub Release asset) and set the direct download URL in `config.js`.

## Set APK URL
Open `config.js` and replace:
`const APK_DOWNLOAD_URL = "";`
with your HTTPS direct APK download URL, keeping the quotation marks.

## Deploy for free
1. Create a GitHub repository and upload the contents of this folder (not the folder itself).
2. In Cloudflare, open Workers & Pages → Create → Pages → Connect to Git.
3. Choose the repository. Build command: leave blank. Output directory: `/`.
4. Deploy. Cloudflare will give a free `*.pages.dev` website address.

The website is static HTML/CSS/JS and does not require a backend.
