# prasadbiswal.github.io

Personal portfolio of **Debiprasad Biswal**, Cloud & DevOps Engineer.

**Live site:** https://prasadbiswal.github.io

Plain HTML, CSS and JavaScript, hosted on GitHub Pages. No build step.

## Updating the site

| To change | Edit |
|---|---|
| Featured projects, stats, skills, "currently exploring" | `assets/js/data.js` |
| Text in the hero, about, platform diagram and contact sections | `index.html` |
| Colours, fonts, layout | `assets/css/style.css` |

The **Repositories** section is fetched live from the GitHub API, so every new public repository
appears there automatically. To feature a project at the top, add an entry to `featured` in
`assets/js/data.js` (a `demo` URL adds a "Live demo" button).

Push to `main` and GitHub Pages republishes within a minute or two.

## Run locally

Open `index.html` in a browser, or serve the folder:

```powershell
npx serve .
```
