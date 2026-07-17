# Personal Portfolio

A modern, professional single-page portfolio website with a distinctive dark theme and warm gold accents.

## Quick Start

1. Open `data.js` and fill in your personal information
2. Add your images to `assets/images/` (profile photo, project screenshots, certificates)
3. Add your resume PDF to `assets/resume/resume.pdf`
4. Open `index.html` in your browser — that's it!

## Preview Locally

```bash
# Option 1: Just double-click index.html

# Option 2: Use a local server (recommended)
npx serve .
# Then open http://localhost:3000
```

## Deploy for Free

- **GitHub Pages**: Push to a repo, enable Pages in Settings → Pages → source: main branch
- **Netlify**: Drag & drop the folder at [netlify.com/drop](https://app.netlify.com/drop)
- **Vercel**: Import the folder at [vercel.com](https://vercel.com)

## Customize

| File | What to edit |
|------|-------------|
| `data.js` | All your content (name, projects, skills, etc.) |
| `styles.css` | Colors in `:root` variables at the top |
| `index.html` | Contact form action URL (Formspree or similar) |

## File Structure

```
portfolio/
├── index.html          # Main page
├── styles.css          # All styling
├── main.js             # Interactivity & rendering
├── data.js             # YOUR CONTENT — edit this!
├── assets/
│   ├── images/         # Photos & screenshots
│   └── resume/         # Your resume PDF
└── README.md
```

## Contact Form

Replace the form action in `index.html` with your [Formspree](https://formspree.io) form ID, or remove the form and use email links only.
