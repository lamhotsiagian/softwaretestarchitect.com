# Contributing to Software Test Architect

Thank you for helping make this resource better for the QA/SDET community. Contributions of all sizes are welcome — fixing a typo, adding a glossary term, improving an answer, or writing an entire new lesson module.

---

## Getting started

### 1. Fork and clone

```bash
git clone https://github.com/Test-Architect/softwaretestarchitect-app.git
cd softwaretestarchitect-app
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to see the site running locally.

### 2. Create a branch

```bash
git checkout -b your-branch-name
# e.g. git checkout -b add-cypress-glossary-terms
```

### 3. Make your change

See the contribution areas below for guidance on where each type of change lives.

### 4. TypeScript check

```bash
npx tsc --noEmit
```

This must exit with zero errors before opening a PR.

### 5. Open a pull request

Push your branch and open a PR against `main`. Include a short description of what changed and why.

---

## Contribution areas

### Add or improve glossary terms

**File:** `app/data.ts` — `glossaryTerms[]` array

Each term follows this interface:

```ts
{
  term: string;
  acronym?: string;          // optional — e.g. "BDD"
  category: string;          // must match a value in glossaryCategories[]
  definition: string;        // 2–5 sentences, plain English
  related?: string[];        // other term names that link to each other
}
```

Categories: `Testing Fundamentals`, `Test Design`, `Automation`, `API Testing`, `Performance Testing`, `Mobile Testing`, `CI/CD & DevOps`, `Agile & Process`, `Tools & Frameworks`, `AI & ML Testing`.

---

### Add or improve role-prep Q&As

**File:** `app/data.ts` — `rolePrep[]` array

Each role has 10 Q&As. To add a role or improve existing answers:

```ts
{
  id: "your-role-id",
  title: "Role Title",
  icon: "🧪",
  color: "#67f6b1",
  tagline: "Short description of the role focus",
  qas: [
    { q: "Question text", a: "Answer text — 2–6 sentences, specific, no padding" },
    // ... 10 total
  ],
}
```

---

### Add mock interview questions

**File:** `app/mock/page.tsx` — `questionBank` object

Add questions to any existing category array or propose a new category:

```ts
const questionBank: Record<Category, string[]> = {
  Automation: [
    "Your existing or new question here.",
    // ...
  ],
};
```

---

### Add lesson content

**Files:** `doc/*.md`

Lesson files follow this structure:

```markdown
# Lesson Title

## Chapter 1: Topic Name

### Q1. Question text

**Answer:** Answer text...

### Q2. ...
```

- Chapter headings must match `## Chapter N:` for the sidebar to parse them
- Question headings must match `### QN.` for the question counter to work
- Place the file in `doc/` and register it in `app/lesson/page.tsx` in the `lessonFiles` array

---

### Fix broken secondary pages

The following pages use CSS classes that no longer exist after the design system rewrite. They need updating to use the current class names from `app/globals.css`:

| Page | Main issue |
|---|---|
| `/blog` | Uses `section-head`, `eyebrow`, `blog-item` |
| `/pricing` | Uses `section-head`, `eyebrow`, `grid-4`, `badge` |
| `/store` | Uses `section-head`, `eyebrow`, `grid-3`, `product-card`, `thumb`, `badge` |
| `/interview-questions` | Uses `section-head`, `eyebrow`, `grid-2`, `chips`, `cta`, `trial-note` |

Replace with equivalent current classes: `section-label`, `feat-grid`, `feat-card`, `price-card`, `catalog-card`, etc.

---

### Design system

All styles live in `app/globals.css`. The design tokens are:

```css
--bg: #faf9f7;
--bg-soft: #f3f1ec;
--bg-card: #fff;
--text: #111110;
--muted: #5a5a52;
--accent: #1a7a50;
--mono: ui-monospace, 'Cascadia Code', 'Source Code Pro', monospace;
--radius: 10px;
--radius-sm: 6px;
```

Keep new components consistent with the light-terminal aesthetic.

---

## What makes a good contribution

- **Q&A answers:** Specific, technical, no filler. Use concrete tool names, patterns, and tradeoffs. 3–6 sentences is the right length.
- **Glossary definitions:** Plain English, 2–5 sentences. Include what it is, why it matters, and any gotchas.
- **Code examples:** Use inline `code` formatting in Q&A answers where helpful.
- **No invented claims:** Do not add answers that fabricate metrics, tool features, or company names.

---

## Questions or ideas?

Open a GitHub issue or reach out directly:

- **Lamhot Siagian** — [linkedin.com/in/lamhotsiagian](https://www.linkedin.com/in/lamhotsiagian/) — [lamhotsiagian2025@gmail.com](mailto:lamhotsiagian2025@gmail.com)
