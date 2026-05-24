import { absoluteUrl, jsonLd, pageMetadata, siteName } from "../seo";
import { roadmapPhases } from "./data";
import RoadmapGraph from "./RoadmapGraph";

export const metadata = pageMetadata({
  title: "QA Automation Roadmap",
  description:
    "Explore a free QA and SDET learning roadmap from testing foundations through automation, API testing, mobile testing, CI/CD, framework design, and test architecture.",
  path: "/roadmap",
  keywords: [
    "QA roadmap",
    "SDET roadmap",
    "test automation roadmap",
    "software testing learning path",
    "QA interview prep roadmap",
  ],
});

const roadmapSchema = {
  "@context": "https://schema.org",
  "@type": "LearningResource",
  name: "QA Automation Roadmap",
  url: absoluteUrl("/roadmap"),
  provider: {
    "@type": "Organization",
    name: siteName,
  },
  teaches: roadmapPhases.map((phase) => phase.title),
  hasPart: roadmapPhases.map((phase, index) => ({
    "@type": "LearningResource",
    position: index + 1,
    name: phase.title,
    description: phase.description,
    url: `${absoluteUrl("/roadmap")}#${phase.id}`,
  })),
};

export default function RoadmapPage() {
  return (
    <main id="main-content">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(roadmapSchema) }} />
      <RoadmapGraph />
    </main>
  );
}
