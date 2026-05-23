import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Software Test Architect | QA/SDET Interview Prep & AI Practice",
  description:
    "AI-powered QA/SDET mock interviews, resume studio, automation toolkits, and test architecture learning resources from softwaretestarchitect.com.",
  metadataBase: new URL("https://softwaretestarchitect.com"),
  openGraph: {
    title: "Software Test Architect",
    description:
      "Practice QA/SDET interviews, sharpen automation skills, and prepare with AI-driven test engineering resources.",
    url: "https://softwaretestarchitect.com",
    siteName: "Software Test Architect",
    type: "website",
  },
};

function Header() {
  return (
    <header className="site-header">
      <div className="shell nav">
        <a className="logo" href="/" aria-label="Software Test Architect home">
          <span className="logo-mark">STA</span>
          <span>softwaretestarchitect.com</span>
        </a>
        <nav className="nav-links" aria-label="Main navigation">
          <a href="/#how">How it works</a>
          <a href="/mock">Mock Interview</a>
          <a href="/role-prep">Role Q&amp;A</a>
          <a href="/interview-questions">Questions</a>
          <a href="/store">Store</a>
          <a href="/blog">Blog</a>
          <a href="/pricing">Pricing</a>
        </nav>
        <div className="nav-actions">
          <a className="btn btn-small" href="/pricing">Plans</a>
          <a className="btn btn-primary btn-small" href="/mock">Start free</a>
        </div>
      </div>
    </header>
  );
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <Header />
        {children}
      </body>
    </html>
  );
}
