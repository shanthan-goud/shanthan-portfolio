# Shanthan Goud Gaddamidi — Portfolio

Plain HTML, CSS and vanilla JavaScript. No frameworks, no build step.

## Files
- `index.html` — page structure and fixed text (hero, about, contact)
- `style.css` — design system (colors and fonts are CSS variables at the top)
- `script.js` — interactions
- `data.js` — **all editable content**: links, skills, projects, education, certifications
- `assets/images/profile.jpg` — profile photo in the About section
- `assets/resume/Shanthan_Goud_Gaddamidi_Resume.pdf` — the resume behind the download buttons

## Run it
Open `index.html` in a browser, or serve the folder: `python3 -m http.server 8000`.

## Host it
Upload the folder to GitHub Pages, Netlify, Vercel or any static host.

## Common edits (all in `data.js`)
- **Resume**: replace the PDF, keeping the same file name (or change `SITE.resume`).
- **Project links**: fill `repo` / `demo` on a project. Empty shows "coming soon".
- **Profile photo**: replace `assets/images/profile.jpg` with a square image of the same name.
- **More social profiles**: add `{ label, url }` to `SITE.socials`.

## Contact form
By default the form opens the visitor's email app with the message filled in (mailto). Nothing is stored or sent by the site itself.
To receive messages directly, create a form endpoint at a service such as Formspree and paste the URL into `SITE.formEndpoint`. The form then posts JSON with `name`, `email`, `subject`, `message`.

## Fonts
Loaded from Google Fonts (Space Grotesk, Inter, JetBrains Mono). The site falls back to system fonts offline.
