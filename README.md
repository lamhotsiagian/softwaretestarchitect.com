# Software Test Architect — Next.js App

An original Next.js implementation inspired by the public structure of AssertHired, rebranded for **softwaretestarchitect.com**.

## What is included

- Landing page with hero, AI mock interview preview, company chips, how-it-works, comparison, QA coverage, founder section, career suite, pricing, product store cards, blog cards, FAQ, CTA, and footer.
- `/mock` interactive local mock interview demo with category, difficulty, target company style, answer input, and local scoring.
- `/pricing` pricing page.
- `/store` product/toolkit page.
- `/interview-questions` SEO-style topic index.
- `/blog` blog index.
- `/api/mock` sample API route for future AI scoring integration.

## Run locally

```bash
npm install
npm run dev
```

Then open `http://localhost:3000`.

## Production next steps

1. Replace local scoring in `/app/mock/page.tsx` and `/app/api/mock/route.ts` with an LLM scoring workflow.
2. Add authentication with Clerk, Auth.js, or Supabase Auth.
3. Add Stripe checkout for pricing plans and store products.
4. Add database persistence for interviews, scores, resumes, job board cards, and purchases.
5. Add CMS support for blog and question pages.
6. Add legal pages: Privacy Policy, Terms of Service, refund policy, and AI usage disclosure.

## Implementation note

This project intentionally uses original copy and layout patterns rather than copying AssertHired’s exact source, images, visual assets, or proprietary text.
