# Context handoff — Physics 130 website (`130_website`)

**Use this file:** Open a new Cursor chat, `@`-mention this file (or paste the whole thing), and say: *"Continue from this context."*

---

## Project summary

Next.js 15 static site for **Physics 130 lecture notes**. Content is markdown in `content/notes/`; each file becomes a page at `/notes/<slug>`. Home and `/notes` list all notes automatically (sorted by `date` in frontmatter). Deployed via **GitHub Actions** to **GitHub Pages**.

- **Repo:** https://github.com/NathanFontanilla/130_website
- **Live URL (when deploy succeeds):** https://nathanfontanilla.github.io/130_website/
- **Local dev:** `npm run dev` → http://localhost:3000

---

## Stack & key paths

| Piece | Location |
|-------|----------|
| Note content | `content/notes/*.md` |
| Note loader / types | `lib/notes.ts` |
| Dynamic note pages | `app/notes/[slug]/page.tsx` (`generateStaticParams`) |
| Home timeline | `app/page.tsx` + `components/NoteTimeline.tsx` |
| Nav | `components/Header.tsx` — Home, Notes, About |
| Static export + Pages base path | `next.config.ts` (`GITHUB_PAGES=true` → `basePath: /130_website`) |
| Deploy workflow | `.github/workflows/deploy.yml` |

**Dependencies:** Next 15, React 19, Tailwind 4, gray-matter, remark → HTML.

---

## How to add a new lecture (main workflow)

1. Create `content/notes/lecture-NN-topic.md` with frontmatter:

```yaml
---
title: "Lecture N: Topic"
date: "YYYY-MM-DD"
summary: "One line for the timeline."
featured: false
links:
  slides: "/files/lecN.pdf"
  textbook: "Chapter X"
---
```

2. Optional PDFs/slides → `public/files/` (link as `/files/...`).
3. Preview: `npm run dev`.
4. Publish: `git add` → `git commit` → `git push origin main` → wait for Actions (build + deploy green).

**Do not** add new React routes per lecture — the `[slug]` route handles all markdown files.

Remove or rename `_example-lecture-*.md` when using real content (files starting with `_` still publish).

---

## GitHub Pages / deploy (important history)

- Site uses `output: "export"` for static HTML in `out/`.
- Production builds set `GITHUB_PAGES=true` for `/130_website` base path.
- **Settings → Pages → Source:** GitHub Actions.
- **Settings → Environments → `github-pages`:** Deployment branches must allow **`main`** (or "No restriction"). A failed deploy showed: *"Branch main is not allowed to deploy to github-pages due to environment protection rules."*
- **Actions tab:** "Deploy to GitHub Pages" — blue = running, green = live, red = check logs and re-run.
- Workflow adds `out/.nojekyll` before upload.

---

## Prior chat topics (for continuity)

1. **Saving to GitHub** — repo created and pushed.
2. **GitHub Pages setup** — `next.config.ts`, workflow, environment fix for `main`.
3. **Cursor UI** — sidebar under repo name lists **past chats**, not separate repos.
4. **Workflow question** — add lectures via markdown only; new top-level sections need new `app/...` pages + `Header` links.

---

## Current state (update this section when you hand off)

- **Branch:** `main`, clean / synced with `origin/main`
- **Latest commit message:** "Add Physics 130 notes site with GitHub Pages deployment."
- **Example content:** `_example-lecture-1.md`, `_example-lecture-2.md` still in `content/notes/`
- **Open / unknown:** Confirm GitHub Pages deploy is green and live URL works after environment fix

---

## Preferences & constraints

- Prefer simple changes; one markdown file per lecture.
- User may use another Cursor account — same repo clone + this handoff file.
- Do not change unrelated code when adding notes.

---

## Regenerate this file

In any chat, ask:

> Read the repo and our conversation. Update `CONTEXT_HANDOFF.md` with current project state, decisions, open issues, and workflow. Keep it paste-friendly for a new chat.
