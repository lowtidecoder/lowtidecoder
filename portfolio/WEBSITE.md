# LowTideCoder portfolio website

This is a self-contained, dependency-free static HTML/CSS/JavaScript portfolio alongside the pre-existing Markdown case-study page and artwork. Its features are a responsive navigation menu, category-filtered project gallery, interactive local architecture examples, local-only Discord-style command simulation, validated inquiry builder that prepares an email draft, and links to source repositories and public project pages.

## Preview locally

From the repository root:

```sh
python -m http.server 8080
```

Open http://localhost:8080/portfolio/. No build is required. The site requests no third-party scripts and has no backend, API keys, tracking, payment features, or automatic email submission. A visitor must explicitly open an email application and send a draft themselves.

## Publish with GitHub Pages

1. Review and merge the branch containing the portfolio changes.
2. In the **lowtidecoder/lowtidecoder** repository, go to **Settings → Pages**. Choose **Deploy from a branch**, branch **main**, directory **/(root)**. The public URL is expected to be https://lowtidecoder.github.io/lowtidecoder/portfolio/.
3. Wait for Pages deployment to complete. Verify the URL and its mobile layout and controls before announcing it publicly. Set the GitHub profile Website field to the verified link if desired. The existing Markdown portfolio remains accessible at its GitHub path.
4. The GitHub profile README already links to the new URL and to the Markdown case studies; if publishing at a different URL, update the profile links, the page canonical and Open Graph URLs.

## Maintaining the content

Project and contribution information is in `portfolio/index.html` (including statuses). Confirm links and features against the upstream repositories before changing claims. New project cards need a `data-category` attribute with one or more of `discord`, `web`, and `ai`. Status labels are descriptive, not automated uptime checks. The command examples run on this page with canned responses and don't connect to Discord or load music. Pricing in the inquiry form represents the client's proposed budget only, not published service prices.

The systems lab switches between illustrative Discord, web and AI workflows using local data only. It does not connect to a running server or model; the visual animations respect reduced-motion preferences.

## Cache-safe static assets

The HTML references content-fingerprinted CSS and JavaScript filenames (the first 12 hexadecimal characters of SHA-256) so browsers cannot mix a new page with an older cached stylesheet or script. Whenever either asset changes, copy the new bytes to a fresh fingerprinted filename, update the corresponding HTML reference, and deploy the files together. Keep previously published filenames available for cached documents.
