import type { Metadata } from "next";

export const siteUrl = "https://softwaretestarchitect.com";
export const siteName = "Software Test Architect";
export const siteDescription =
  "QA and SDET interview prep with role-based question banks, realistic mock interviews, automation toolkits, and test architecture career resources.";

export const primaryNav = [
  { name: "QA Mock Interview", path: "/mock" },
  { name: "Role-Based Q&A", path: "/role-prep" },
  { name: "Interview Questions", path: "/interview-questions" },
  { name: "Pricing", path: "/pricing" },
  { name: "Store", path: "/store" },
  { name: "Blog", path: "/blog" },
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
