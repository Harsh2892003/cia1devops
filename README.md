# Simple Multi-Page Front-End Demo

This folder contains a minimal static website with separate files for each page.

Files created:
- `index.html` — Home page
- `about.html` — About page
- `contact.html` — Contact page (small demo form)
- `styles.css` — Shared stylesheet
- `script.js` — Tiny script for nav toggles and form handling

How to open locally
1. Open `website/index.html` directly in your browser (double-click or "Open File").
2. Or serve the folder with a simple HTTP server (recommended if you want consistent behavior):

   - Using Python 3 (from PowerShell):

```powershell
cd 'C:\Users\Harsh\CIA3-Devops\website'
python -m http.server 8000
# then open http://localhost:8000 in your browser
```

Next steps / ideas
- Add images and an assets folder.
- Improve styles and accessibility (focus states, ARIA labels).
- Hook the contact form to a backend or a service like Formspree for a working submission pipeline.

Enjoy — open `index.html` to view the site.
