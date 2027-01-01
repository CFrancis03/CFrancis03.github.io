# Colton Francis

[View the portfolio](https://cfrancis03.github.io/)

GitHub Pages serves the root of the `master` branch. The site uses static HTML, CSS, and JavaScript and requires no build step.

## Edit the site

- `index.html` contains the homepage, all 12 projects, and their links. Set the space-separated categories for each project in `data-topics`.
- `projects/` contains the three detailed case studies.
- `portfolio.css` controls layout, typography, keyboard navigation styling, and both themes.
- `portfolio.js` handles theme preferences, project filters, and the project dialog.
- `assets/ink/` contains the illustrations. The four featured drawings share one image in reading order.
- `assets/projects/` contains screenshots and figures used by the projects.

The older TypeScript build and stylesheet are retained for reference. The redesigned pages load the root-level CSS and JavaScript directly.

## Preview and publish

Run `python3 -m http.server 8080` from the repository root and open [the local preview](http://localhost:8080/). Check both themes, filters, and case study links before pushing.

The site uses the default GitHub Pages URL. When switching domains, update the portfolio URLs in the page metadata, sitemap, robots file, and this README. Keep the project demo links pointed at their own deployments.
