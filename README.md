# NS Beauty Studio Website

A responsive, single-page React website for NS Beauty Studio.

## Features
- Services and prices from the supplied studio poster
- Bridal package details and offer expiry (February 2027)
- WhatsApp booking links using 03408820894
- Gallery using the two supplied posters
- Responsive layout for mobile, tablet and desktop

## Run locally
1. Install Node.js (LTS).
2. Open this folder in a terminal.
3. Run `npm install`.
4. Run `npm run dev` and open the local URL shown.

## Deploy free with GitHub Pages
1. Create a new GitHub repository, for example `ns-beauty-studio`.
2. Upload/push all files in this folder to the repository.
3. In GitHub, open **Settings → Pages**.
4. Under **Build and deployment**, choose **GitHub Actions**.
5. Add the workflow below as `.github/workflows/deploy.yml` (included in this project).
6. Push to the `main` branch. After the workflow succeeds, GitHub Pages will show the live URL in Settings → Pages.

The site is static; no paid backend or Render service is needed. WhatsApp booking opens a pre-filled WhatsApp message. It does not store bookings in a website database.

## Update offer expiry
The current website displays **February 2027**, based on the confirmed requirement. Update the expiry text in `src/main.jsx` if the offer period changes.
