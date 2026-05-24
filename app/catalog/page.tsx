import { absoluteUrl, jsonLd, pageMetadata, siteName } from "../seo";
import { catalogRepos } from "./repos";

export const metadata = pageMetadata({
  title: "QA Automation Catalog",
  description:
    "Browse the Test-Architect GitHub catalog of open-source QA, SDET, automation framework, interview, resume, cheatsheet, and testing sample repositories.",
  path: "/catalog",
  keywords: [
    "QA automation catalog",
    "SDET GitHub repositories",
    "Test Architect GitHub",
    "automation framework samples",
    "software testing repositories",
  ],
});

const catalogSchema = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  name: "QA Automation Catalog",
  url: absoluteUrl("/catalog"),
  provider: {
    "@type": "Organization",
    name: siteName,
    sameAs: "https://github.com/Test-Architect",
  },
  hasPart: catalogRepos.map((repo) => ({
    "@type": "SoftwareSourceCode",
    name: repo.name,
    description: repo.description,
    codeRepository: repo.url,
    programmingLanguage: repo.language,
  })),
};

export default function CatalogPage() {
  const totalStars = catalogRepos.reduce((sum, repo) => sum + repo.stars, 0);
  const totalForks = catalogRepos.reduce((sum, repo) => sum + repo.forks, 0);
  const languages = Array.from(new Set(catalogRepos.map((repo) => repo.language))).sort();

  return (
    <main id="main-content">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(catalogSchema) }} />
      <section className="catalog-hero">
        <div className="shell">
          <p className="section-label">CATALOG / TEST-ARCHITECT.GITHUB</p>
          <h1>Open-source QA automation catalog.</h1>
          <p>
            A curated index of public Test-Architect repositories for automation frameworks,
            SDET interview prep, cheatsheets, resumes, certification resources, and sample projects.
          </p>
          <div className="catalog-stats" aria-label="Catalog summary">
            <span>{catalogRepos.length} repositories</span>
            <span>{totalStars} stars</span>
            <span>{totalForks} forks</span>
            <span>{languages.length} categories</span>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="shell">
          <div className="catalog-toolbar">
            <div>
              <p className="preview-label">SOURCE</p>
              <a href="https://github.com/Test-Architect" target="_blank" rel="noopener noreferrer">github.com/Test-Architect</a>
            </div>
            <div>
              <p className="preview-label">LANGUAGES / TYPES</p>
              <p>{languages.join(" · ")}</p>
            </div>
          </div>

          <div className="catalog-grid">
            {catalogRepos.map((repo) => (
              <article className="catalog-card" key={repo.name}>
                <div className="catalog-card-head">
                  <div>
                    <p className="catalog-card-type">{repo.language}</p>
                    <h2>{repo.name}</h2>
                  </div>
                  <span className="catalog-card-stars">{repo.stars} stars</span>
                </div>
                <p>{repo.description}</p>
                <div className="catalog-tags">
                  {repo.topics.map((topic) => <span key={topic}>{topic}</span>)}
                </div>
                <div className="catalog-card-foot">
                  <span>Updated {repo.updated}</span>
                  <span>{repo.forks} forks</span>
                </div>
                <div className="catalog-actions">
                  <a className="btn btn-small btn-primary" href={repo.url} target="_blank" rel="noopener noreferrer">GitHub</a>
                  {repo.homepage ? (
                    <a className="btn btn-small btn-ghost" href={repo.homepage} target="_blank" rel="noopener noreferrer">Live site</a>
                  ) : null}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
