import { readFileSync } from "node:fs";
import { join } from "node:path";
import { absoluteUrl, jsonLd, pageMetadata, siteName } from "../seo";
import LessonBrowser, { type Lesson } from "./LessonBrowser";

export const metadata = pageMetadata({
  title: "QA Automation Lessons",
  description:
    "Browse chapter-based testing foundation, Selenium, Playwright, API testing, Appium, and XCUITest interview prep lessons with guided Q&A, framework design notes, and saved progress.",
  path: "/lesson",
  keywords: [
    "ISTQB Foundation Level syllabus",
    "software testing foundation",
    "testing foundation lesson",
    "Selenium interview questions",
    "Playwright interview questions",
    "Playwright automation framework",
    "Playwright framework case study",
    "robust automation framework design",
    "API testing interview questions",
    "REST Assured interview questions",
    "Appium interview questions",
    "XCUITest interview questions",
    "iOS mobile testing interview prep",
    "mobile automation framework design",
    "QA automation lessons",
    "SDET interview lessons",
    "test automation framework design",
  ],
});

const lessonFiles = [
  {
    slug: "testing-foundation-outline",
    file: "testing-foundation-content-outline.md",
    title: "Testing Foundations",
    eyebrow: "MANUAL QA / 150 Q&A",
    description: "Testing principles, STLC, black-box and white-box techniques, static testing, test planning, defect management, non-functional testing, and senior QA strategy design.",
  },
  {
    slug: "selenium-interview-questions",
    file: "selenium-interview-questions-lesson.md",
    title: "Selenium Interview Questions",
    eyebrow: "SELENIUM / 109 Q&A",
    description: "Core Selenium concepts, locators, WebDriver commands, Grid, TestNG, and framework interview scenarios.",
  },
  {
    slug: "playwright-framework-design",
    file: "playwright_interview_questions_framework_design.md",
    title: "Playwright Framework Design",
    eyebrow: "PLAYWRIGHT / 120 Q&A",
    description: "Modern Playwright concepts, locators, fixtures, browser contexts, tracing, network mocking, CI, and senior framework design.",
  },
  {
    slug: "playwright-robust-automation-framework-case-study",
    file: "playwright-robust-automation-framework-case-study.md",
    title: "Playwright Robust Framework Case Study",
    eyebrow: "PLAYWRIGHT ARCHITECTURE / 48 CHECKPOINTS",
    description: "A senior Test Automation Architect case study for designing a robust Playwright framework with fixtures, data strategy, locators, CI/CD, reporting, flake control, and quality gates.",
  },
  {
    slug: "api-testing-rest-assured",
    file: "api-testing-rest-assured-interview-questions.md",
    title: "API Testing & REST Assured",
    eyebrow: "API TESTING / 150 Q&A",
    description: "REST Assured, HTTP fundamentals, authentication, schema validation, contract testing, CI/CD, observability, and API framework design.",
  },
  {
    slug: "appium-mobile-automation",
    file: "appium-interview-questions-mobile-automation-framework-design.md",
    title: "Appium Mobile Automation",
    eyebrow: "APPIUM / 151 Q&A",
    description: "Appium 2.x, Android and iOS automation, mobile locators, gestures, devices, cloud farms, CI/CD, debugging, and framework design.",
  },
  {
    slug: "xcuitest-ios-mobile-testing",
    file: "xcuitest_ios_mobile_testing_interview_prep.md",
    title: "XCUITest iOS Mobile Testing",
    eyebrow: "XCUITEST / 150 Q&A",
    description: "XCUITest, XCTest, Swift screen objects, accessibility identifiers, simulators, real devices, xcodebuild, fastlane, CI/CD, and iOS framework design.",
  },
  {
    slug: "cicd-pipeline-testing",
    file: "cicd-pipeline-testing-interview-questions.md",
    title: "CI/CD Pipeline Testing",
    eyebrow: "CI/CD / 150 Q&A",
    description: "GitHub Actions, Jenkins, GitLab CI, Docker, test sharding, quality gates, flaky test management, observability, and senior CI/CD architecture design.",
  },
  {
    slug: "cypress-framework-design",
    file: "cypress-interview-questions-framework-design.md",
    title: "Cypress Framework Design",
    eyebrow: "CYPRESS / 150 Q&A",
    description: "Cypress architecture, command chaining, cy.intercept(), cy.session(), component testing, CI/CD integration, debugging, and senior Cypress framework design.",
  },
] as const;

function slugify(text: string) {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

function extractChapters(markdown: string) {
  return markdown
    .split("\n")
    .map((line) => line.trim())
    .filter((line) => /^#{1,2}\s+Chapter \d+/.test(line))
    .map((line) => {
      const title = line.replace(/^#{1,2}\s+/, "");
      return {
        id: slugify(title),
        title,
      };
    });
}

function buildLessons(): Lesson[] {
  return lessonFiles.map((lesson) => {
    const markdown = readFileSync(join(process.cwd(), "doc", lesson.file), "utf8");
    const questionCount = (markdown.match(/^#{2,4}\s+Q\d+/gm) || []).length;

    return {
      ...lesson,
      markdown,
      questionCount,
      chapters: extractChapters(markdown),
    };
  });
}

const lessons = buildLessons();

const lessonSchema = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  name: "QA Automation Lessons",
  url: absoluteUrl("/lesson"),
  provider: {
    "@type": "Organization",
    name: siteName,
  },
  hasPart: lessons.map((lesson) => ({
    "@type": "LearningResource",
    name: lesson.title,
    url: `${absoluteUrl("/lesson")}?lesson=${lesson.slug}`,
    description: lesson.description,
    teaches: lesson.chapters.map((chapter) => chapter.title),
  })),
};

export default function LessonPage() {
  return (
    <main id="main-content">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(lessonSchema) }} />
      <LessonBrowser lessons={lessons} />
    </main>
  );
}
