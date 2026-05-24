# Software Test Architect

**softwaretestarchitect.com** — A free, open-source QA and SDET interview prep platform.

Mock interview practice, role-based Q&A banks, deep-dive automation lessons, a QA/SDET glossary, an interactive learning roadmap, and a curated open-source catalog — all free, no account required.

---

## What is included

| Section | Description |
|---|---|
| `/` | Homepage — curriculum accordion, hero, roadmap preview, FAQ |
| `/lesson` | 5 lesson modules with 680+ Q&As (Selenium, Playwright, API, Appium, XCUITest) |
| `/role-prep` | 8 roles × 10 expert Q&As (Manual QA, SDET, Playwright, API, Selenium, Android, iOS, QA Lead) |
| `/mock` | Interactive mock interview with category/difficulty/company selection and scoring |
| `/glossary` | 85+ QA/SDET definitions across 10 categories |
| `/roadmap` | Interactive 11-phase learning path from Testing Foundations to AI-Driven QA |
| `/catalog` | Curated index of Test-Architect open-source GitHub repositories |
| `/about` | Project docs, open-source info, contribution guide, contact |

---

## Tech stack

- **Next.js 14** — App Router, TypeScript, server and client components
- **Plain CSS** — Custom light-terminal design system, no UI framework dependency
- **JSON-LD structured data** — Organisation, WebSite, LearningResource, FAQPage schemas
- **Markdown lessons** — Chapter-based Q&A files in `doc/`, rendered with the LessonBrowser

---

## Run locally

```bash
git clone https://github.com/lamhotsiagian/softwaretestarchitect.com.git
cd softwaretestarchitect.com
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

TypeScript check (no build required):

```bash
npx tsc --noEmit
```

---

## Project structure

```
app/
  data.ts              # All Q&A, glossary, pricing, blog, and role-prep data
  seo.ts               # Metadata helpers, primaryNav, JSON-LD utilities
  globals.css          # Full design system — tokens, components, responsive
  layout.tsx           # Root layout, header, nav
  page.tsx             # Homepage
  lesson/              # Lesson browser (reads from doc/)
  role-prep/           # Role-based Q&A page
  mock/                # Interactive mock interview
  glossary/            # QA/SDET glossary
  roadmap/             # Interactive learning roadmap
  catalog/             # GitHub repo catalog
  about/               # About, open source, contributing, contact
doc/
  *.md                 # Lesson content files (Selenium, Playwright, API, Appium, XCUITest)
```

---

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md) for full details.

Quick start:

1. Fork the repo and open a branch
2. Make your change — content, bug fix, or new feature
3. Run `npx tsc --noEmit` — must pass with zero errors
4. Open a pull request against `main`

Good first contributions: adding glossary terms in `app/data.ts`, improving Q&A answers in `app/data.ts`, writing new mock questions in `app/mock/page.tsx`, or fixing CSS on secondary pages (`/blog`, `/pricing`, `/store`, `/interview-questions`).

---

## Contact

**Lamhot Siagian** — Founder of Software Test Architect

- LinkedIn: [linkedin.com/in/lamhotsiagian](https://www.linkedin.com/in/lamhotsiagian/)
- Email: [lamhotsiagian2025@gmail.com](mailto:lamhotsiagian2025@gmail.com)
- GitHub repo: [github.com/lamhotsiagian/softwaretestarchitect.com](https://github.com/lamhotsiagian/softwaretestarchitect.com)
- Support: [buymeacoffee.com/lamhot](https://buymeacoffee.com/lamhot)

---

## License

MIT — free to use, fork, and adapt. Attribution appreciated but not required.
