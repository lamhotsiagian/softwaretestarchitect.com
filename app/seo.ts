import type { Metadata } from "next";

export const siteUrl = "https://softwaretestarchitect.com";
export const siteName = "Software Test Architect";
export const siteDescription =
  "Free QA and SDET interview prep with role-based question banks, automation lessons, mock practice, and test architecture career resources.";
export const donationUrl = "https://buymeacoffee.com/lamhot";
export const linkedinUrl = "https://www.linkedin.com/company/software-test-architect/";
export const githubRepoUrl = "https://github.com/lamhotsiagian/softwaretestarchitect.com";

export const primaryNav = [
  { name: "Roadmap", path: "/roadmap" },
  { name: "Catalog", path: "/catalog" },
  { name: "Lesson", path: "/lesson" },
  { name: "Role-Based Q&A", path: "/role-prep" },
  { name: "Glossary", path: "/glossary" },
  { name: "About", path: "/about" },
];

export function absoluteUrl(path = "/") {
  return new URL(path, siteUrl).toString();
}

export function pageMetadata({
  title,
  description,
  path,
  keywords = [],
}: {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
}): Metadata {
  const url = absoluteUrl(path);

  return {
    title,
    description,
    keywords,
    alternates: {
      canonical: path,
    },
    openGraph: {
      title,
      description,
      url,
      siteName,
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
  };
}

export function jsonLd(data: unknown) {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
