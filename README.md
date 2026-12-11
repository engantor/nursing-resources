# Nursing Student Resources

An unofficial, student-run wiki of free and legal study resources for nursing students, built around Victoria University's Diploma of Nursing (HLT54121) → Bachelor of Nursing (HBNB) pathway and useful for any Australian nursing student. **Not affiliated with Victoria University.** Built with [VitePress](https://vitepress.dev/) and published to GitHub Pages.

**Live site:** https://engantor.github.io/nursing-resources/

## Contributing

Contributions are welcome. Pull requests that don't meet the rules below will be closed.

### Ground rules

These rules protect you and everyone who uses this wiki.

1. **Legal sources only.** Link to the official publisher: government bodies, professional organisations, universities, open-licence textbooks (such as OpenStax), or a publisher's own free content. **No pirated textbooks, Libgen-style shadow libraries, unofficial PDF uploads or file-sharing links.** Sharing those with your cohort could get you into academic integrity trouble.
2. **No VU course materials or assessment answers.** Lecture slides, unit guides, quizzes, exam papers and assessment tasks belong to Victoria University (or whichever institution produced them), and sharing answers is academic misconduct. This applies to every university, not just VU.
3. **No patient information, ever.** Not even "anonymised" placement stories. No case notes, photos, charts, handover sheets or screenshots, in entries, issues or pull requests.
4. **Tag Australian vs overseas resources.** Every entry needs exactly one region tag:
   - 🇦🇺 **Australian**: published by an Australian body or written for Australian practice.
   - 🌏 **International**: everything else.

   This matters because guidelines differ between countries. For example, US sepsis guidance doesn't match the Australian Sepsis Clinical Care Standard.
5. **VU links go to public pages or official portals only.** Linking to VU's public website, ASKVU or the InPlace login is fine. Don't link to, quote or screenshot anything from inside VU Collaborate or other logged-in course spaces.
6. **Use the standard entry format** (below): name, link, one-line description, tags.

> **Disclaimer:** Study aid only; always follow your course and facility guidelines. See the full [disclaimer](docs/disclaimer.md).

### Entry format

Add entries to the right page under `docs/`, in this format:

```md
### [Resource name](https://official-link.example)

One-line description of what it is and why a nursing student would use it.

**Tags:** 🇦🇺 Australian · Free · Guideline
```

Tags go in this order: **region** (required, one), **access** (required, one: `Free`, `Free account`, `Institutional`, `Paid`), **type** (one or more: `Textbook`, `Guideline`, `Standard`, `Database`, `Video`, `Tool`, `Calculator`, `Podcast`, `Support service`, `Government`, `VU`), then an optional **pathway stage** (`Diploma (EN)` or `Bachelor (RN)`) if it only applies to one. The full reference is on the [Entry format & tags](docs/entry-format.md) page.

### How to contribute

- **Quick edit:** use the "Suggest an edit to this page" link at the bottom of any page on the site. GitHub will walk you through making a fork and pull request.
- **Locally:**
  ```sh
  npm install
  npm run docs:dev      # live preview at http://localhost:5173/nursing-resources/
  npm run docs:build    # check that the site builds before opening a PR
  ```
- **Adding a new section:** create a `.md` file in the right folder under `docs/`, then add it to the `sidebar` in `docs/.vitepress/config.mts`.

### Before you open a pull request

- [ ] The link goes to the official source and is legally free or legitimately accessible (no pirated or shadow-library links).
- [ ] It contains no VU or other university course materials or assessment answers.
- [ ] It contains no patient information, including "anonymised" stories.
- [ ] It has exactly one region tag (🇦🇺 Australian or 🌏 International) and one access tag.
- [ ] The description is one sentence.
- [ ] It isn't already listed on that page.

### Reporting a problem

Found a broken link, outdated resource or something that breaks the rules? Please open an issue.

## Deployment

Every push to `main` builds the site and deploys it to GitHub Pages through `.github/workflows/deploy.yml`. One-time setup: in the repo go to **Settings → Pages → Build and deployment → Source** and choose **GitHub Actions**.

## Disclaimer

Study aid only; always follow your course and facility guidelines. The full disclaimer is in [docs/disclaimer.md](docs/disclaimer.md).
