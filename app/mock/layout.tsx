import type { ReactNode } from "react";
import { jsonLd, pageMetadata, siteName } from "../seo";

export const metadata = pageMetadata({
  title: "Free QA Mock Interview Practice",
  description:
    "Practice a realistic QA or SDET mock interview with categories for automation, API testing, CI/CD, performance, mobile, behavioral, and AI-driven testing.",
  path: "/mock",
  keywords: [
    "QA mock interview",
    "SDET mock interview",
    "software testing mock interview",
    "test automation interview practice",
    "QA interview practice",
  ],
});

const mockInterviewSchema = {
  "@context": "https://schema.org",
  "@type": "LearningResource",
  name: "QA Mock Interview Practice",
  description:
    "Interactive QA and SDET mock interview practice with scoring across technical depth, clarity, coverage, and seniority signal.",
  provider: {
    "@type": "Organization",
    name: siteName,
  },
  educationalLevel: ["Entry", "Mid", "Senior", "Principal"],
  teaches: [
    "test automation",
    "API testing",
    "CI/CD testing",
    "performance testing",
    "mobile testing",
    "AI-driven testing",
  ],
};

export default function MockLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(mockInterviewSchema) }} />
      {children}
    </>
  );
}
