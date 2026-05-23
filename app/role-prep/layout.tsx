import type { ReactNode } from "react";
import { rolePrep } from "../data";
import { absoluteUrl, jsonLd, pageMetadata, siteName } from "../seo";

export const metadata = pageMetadata({
  title: "Role-Based QA Interview Q&A",
  description:
    "Study role-specific QA interview questions and expert answer rubrics for Manual QA, SDET, Playwright, API testing, Selenium, Android, iOS, and QA leadership.",
  path: "/role-prep",
  keywords: [
    "role based QA interview questions",
    "SDET interview Q&A",
    "Manual QA interview questions",
    "Playwright engineer interview questions",
    "API tester interview questions",
    "QA lead interview questions",
  ],
});

const rolePrepSchema = {
  "@context": "https://schema.org",
  "@type": "LearningResource",
  name: "Role-Based QA Interview Q&A",
  url: absoluteUrl("/role-prep"),
  provider: {
    "@type": "Organization",
    name: siteName,
  },
  teaches: rolePrep.map((role) => `${role.title} interview preparation`),
  hasPart: rolePrep.map((role) => ({
    "@type": "CreativeWork",
    name: `${role.title} interview Q&A`,
    description: role.tagline,
    url: absoluteUrl("/role-prep"),
  })),
};

export default function RolePrepLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(rolePrepSchema) }} />
      {children}
    </>
  );
}
