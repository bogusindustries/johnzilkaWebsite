# Running johnzilka.com on GitHub Pages

## Goal
One build that works at both addresses:

- Preview: `https://bogusindustries.github.io/johnzilkaWebsite/`
- Final: `https://johnzilka.com/`

## Design
- **Relative links.** Every page sits at the site root, so `about.html` and `./` resolve
  correctly at either address. Vite `base` is `./`. No per-environment setting, so what is
  checked on the preview is exactly what goes live.
- **Rule for new code:** never start a site link or asset path with `/`.
  A page in a subfolder would need this design revisited.
- **Exact letter case.** GitHub Pages is case-sensitive; a Mac usually is not.
- **No source maps** in the published build.
- **Build files are tracked** (`package.json`, `package-lock.json`, `vite.config.js`).
- **Publishing:** `.github/workflows/pages.yml` tests, builds and deploys on a push to
  `master` (the repository's default branch), or when run by hand.

## Not covered
Domain, DNS, the Pages custom domain setting and repository visibility.

## Check
`npm test` builds the site and verifies links and files at both addresses.
It does not run the pages in a browser.
