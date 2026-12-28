# Riya's Sunflower Garden 🌻

A small, animated sunflower garden with two moods:

- **Day:** both sunflowers lean toward the sun.
- **Night:** the flowers turn toward each other and glow around a warm, heart-shaped light.

You can also tap either sunflower, switch on a breeze, and water the garden.

## Run locally

No build tools, packages, or framework are required.

1. Download or clone this repository.
2. Open `index.html` in a browser.

For a local development server, you can also run:

```bash
python -m http.server 8000
```

Then visit <http://localhost:8000>.

## Deploy to GitHub Pages

1. Create a new GitHub repository.
2. Upload the contents of this folder to the repository root (`index.html`, `styles.css`, `script.js`, and `.nojekyll`).
3. Open **Settings → Pages** in the repository.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Select the `main` branch and `/ (root)`, then save.
6. GitHub Pages will publish the garden at the URL shown in the Pages settings.

## Project files

```text
riya-sunflower-garden/
├── index.html      # Garden structure and SVG scene
├── styles.css      # Layout, colors, responsive styling, and animations
├── script.js       # Day/night behavior and interactions
├── README.md       # Run and deployment instructions
└── .nojekyll       # Tells GitHub Pages to serve files as-is
```

## Notes

- The garden is built with plain HTML, CSS, SVG, and JavaScript.
- There are no runtime dependencies or build steps.
- The fonts use Google Fonts when a network connection is available; system fallbacks are included.
- The scene respects the user's reduced-motion accessibility preference.
