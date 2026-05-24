import type { Metadata } from "next";
import "./globals.css";
import { absoluteUrl, donationUrl, jsonLd, linkedinUrl, primaryNav, siteDescription, siteName, siteUrl } from "./seo";

export const metadata: Metadata = {
  title: {
    default: "Software Test Architect | QA/SDET Interview Prep",
    template: "%s | Software Test Architect",
  },
  description: siteDescription,
  metadataBase: new URL(siteUrl),
  applicationName: siteName,
  authors: [{ name: "Lamhot Siagian", url: absoluteUrl("/") }],
  creator: "Lamhot Siagian",
  publisher: siteName,
  category: "Education",
  keywords: [
    "QA interview prep",
    "SDET interview questions",
    "software testing interview",
    "QA mock interview",
    "test automation interview",
    "Playwright interview questions",
    "Selenium interview questions",
    "API testing interview",
    "test architect",
  ],
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  openGraph: {
    title: "Software Test Architect | QA/SDET Interview Prep",
    description: siteDescription,
    url: siteUrl,
    siteName,
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Software Test Architect | QA/SDET Interview Prep",
    description: siteDescription,
  },
};

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: siteName,
  url: siteUrl,
  sameAs: ["https://github.com/Test-Architect/", linkedinUrl],
  founder: {
    "@type": "Person",
    name: "Lamhot Siagian",
    jobTitle: "AI Engineering, AI Evaluation, Test Architect, and PhD Candidate",
  },
};

const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: siteName,
  url: siteUrl,
  description: siteDescription,
  publisher: {
    "@type": "Organization",
    name: siteName,
  },
};

const navigationSchema = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "Software Test Architect primary navigation",
  itemListElement: primaryNav.map((item, index) => ({
    "@type": "SiteNavigationElement",
    position: index + 1,
    name: item.name,
    url: absoluteUrl(item.path),
  })),
};

function Header() {
  return (
    <header className="site-header">
      <div className="shell nav">
        <a className="logo" href="/" aria-label="Software Test Architect home">
          <span className="logo-mark">STA</span>
          <span>STA / QA PREP</span>
        </a>

        <nav className="nav-links" aria-label="Main navigation">
          <a href="/#curriculum">Curriculum</a>
          <a href="/roadmap">Roadmap</a>
          <a href="/catalog">Catalog</a>
          <a href="/lesson">Lesson</a>
          <a href="/role-prep">Role Q&amp;A</a>
          <a href="/glossary">Glossary</a>
          <a href="/about">About</a>
          <a href={linkedinUrl} aria-label="LinkedIn" target="_blank" rel="noopener noreferrer">LinkedIn</a>
          <a href="https://github.com/Test-Architect/" aria-label="GitHub" target="_blank" rel="noopener noreferrer">[GitHub]</a>
        </nav>

        <div className="nav-actions">
          <a className="btn btn-small btn-ghost" href={donationUrl} target="_blank" rel="noopener noreferrer">Donate</a>
        </div>
      </div>
    </header>
  );
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: jsonLd([organizationSchema, websiteSchema, navigationSchema]) }}
        />
        <a href="#main-content" className="btn btn-small" style={{ position: "absolute", left: -9999 }}>Skip to main content</a>
        <Header />
        {children}
      </body>
    </html>
  );
}
