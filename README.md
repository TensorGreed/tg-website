# tg-website

The TensorGreed home page. Plain HTML, CSS and vanilla JS: no framework, no build step, no dependencies.

- Live (GitHub Pages): https://tensorgreed.github.io/tg-website/
- Future domain: https://www.tensorgreed.com/

## Files

| File | What it is |
| --- | --- |
| `index.html` | The page. All three workflow flows are in the HTML; JS only switches tabs. |
| `styles.css` | All styles. Colours and sizes are CSS variables at the top of the file. |
| `script.js` | Workflow tabs (ARIA tabs pattern, arrow keys, Home/End) and the switch animation. |
| `favicon.svg` | Tab icon: a "t" with the three product colours. |
| `og.png` | 1200x630 social preview image. |
| `404.html` | Not-found page. Styles are inline so it works at any path depth. |
| `robots.txt`, `sitemap.xml` | Point at https://www.tensorgreed.com/. |
| `.nojekyll` | Tells GitHub Pages to serve the files as they are. |

All asset paths are relative (no leading slash), so the site works both under `/tg-website/` and at a domain root.

## Preview locally

```sh
python3 -m http.server 8000
# open http://localhost:8000/
```

## Deploy

GitHub Pages, source: branch `main`, folder `/ (root)`. Every push to `main` publishes.

## TODO placeholders

Search for `TODO_` to find each one. Each sits on a single line in `index.html`, under an HTML comment that names it.

| Placeholder | Where | Replace with |
| --- | --- | --- |
| `TODO_LSQUAREM_UDEMY_URL` | Courses section, first card `href` | Udemy URL of "Production AI Agents with MCP: tools, approvals and testing" |
| `TODO_BREWSLM_UDEMY_URL` | Courses section, second card `href` | Udemy URL of the BrewSLM course |
| `TODO_BREWSLM_COURSE_TITLE` | Courses section, second card heading | Title of the BrewSLM course |
| `TODO_LINKEDIN_URL` | Footer, LinkedIn link `href` | LinkedIn profile or page URL |

Until they are filled in, those links point at a missing page and show the 404.

## Moving to www.tensorgreed.com later

1. Add a `CNAME` file at the repo root containing `www.tensorgreed.com`.
2. At the DNS provider, add a `CNAME` record for `www` pointing to `tensorgreed.github.io`. For the apex `tensorgreed.com`, add `A` records to GitHub Pages' IPs (185.199.108.153, 185.199.109.153, 185.199.110.153, 185.199.111.153) so it redirects to `www`.
3. In the repo's Settings > Pages, set the custom domain and tick "Enforce HTTPS" once the certificate is issued.

The canonical URL, `og:image`, `twitter:image`, `robots.txt` and `sitemap.xml` already use `https://www.tensorgreed.com/`, so link previews show the image only once that domain is live.

## Privacy

No analytics, no cookies, no trackers. The only third-party request is Google Fonts (Space Grotesk, Inter, JetBrains Mono).
