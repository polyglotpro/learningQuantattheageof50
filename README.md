# Learning Quant at the age of 50

A living resource by Prakash Jothiramalingam.

## Layout

- `index.html`: initial page, introduction and navigation container.
- `chapters/`: 16 numbered chapters and glossary; each is an independently readable HTML page with its own stable URL. The shared JavaScript swaps just the chapter content when navigating, preserving the sidebar and reading mode. If JavaScript is unavailable, standard chapter links still work.
- `assets/css/site.css`: shared styling.
- `assets/js/site.js`: navigation, legacy anchor routing, search, section rail and reading mode.
- `assets/js/labs.js`: three independently initialised interactive exercises.
- `assets/images/`: all 14 original diagrams and illustrations, extracted byte-for-byte. The largest are intentionally preserved at full resolution. Images are lazy-loaded.
- `assets/downloads/`: worksheets, synthetic data, example Python, decision journal and the updated Markdown source.
- `assets/data/search-index.json`: searchable sections and stable anchor routes, fetched only when a reader searches.

No runtime framework, npm dependencies or build step is required. The only external presentation dependency is the existing Google Fonts stylesheet; Arial is the fallback.

## Preview locally

From the folder containing this README, run `python -m http.server 8000` and open `http://localhost:8000/`. Use HTTP rather than opening an HTML file directly: browser restrictions on file URLs can prevent fetch-based chapter navigation and search.

## Deploy to Vercel

Extract the ZIP and copy the contents of `learning-quant-site/` into the existing repository root (or set the Vercel project root to that folder). Replace the old `index.html`, and commit the `chapters/` and `assets/` folders together. Existing plain static HTML deployment settings should work without a build command. Do not copy only the new index file.

## Maintaining the site

Edit the appropriate chapter file in `chapters/`, rather than adding all content to `index.html`. Keep existing section IDs stable because old single-page bookmarks are redirected to the corresponding chapter. If adding or renaming chapters, update the navigation and previous/next links, route mapping in `assets/js/site.js`, and the search index. Use chapter-relative paths (`../assets/...`) for assets from a chapter. Update `assets/downloads/learning-quant.md` when making content revisions.

## Validation

- Static audit: 18 HTML files; 545 local links and asset references checked; no missing targets, broken anchors or duplicate IDs; all 124 registered routes and 107 search entries resolve.
- All original paragraphs retained (allowing renumbered chapter references). All 14 original images and original downloadable binaries/data preserved byte-for-byte; Markdown was regenerated to reflect the refactor and no longer contains embedded image data.
- JavaScript syntax and the three lab logic tests passed: `node --check assets/js/site.js`, `node --check assets/js/labs.js`, `node tests/labs.test.cjs`.
- Browser testing was attempted but the execution environment blocked Chromium navigation with `ERR_BLOCKED_BY_ADMINISTRATOR`. Browser rendering, interactive routing and mobile layout remain unverified end-to-end. Before deployment, check the introduction, all chapter links, browser back/forward, reading mode, mobile contents, cross-chapter search, all three exercises, asset downloads and a legacy bookmark such as `index.html#observability-know-what-the-system-is-doing-before-trusting-it`.
- External resource URLs have not been independently checked for availability. External hyperlinks retain their new-tab behaviour.
