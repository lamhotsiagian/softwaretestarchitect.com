"use client";

import { useEffect, useState } from "react";
import { githubRepoUrl } from "./seo";

type GitHubRepoResponse = {
  stargazers_count?: number;
};

function formatStars(count: number) {
  if (count >= 1000) {
    const formatted = (count / 1000).toFixed(count >= 10000 ? 1 : 1).replace(/\.0$/, "");
    return `${formatted}K`;
  }

  return count.toString();
}

export default function GitHubNavLink() {
  const [stars, setStars] = useState<number | null>(null);

  useEffect(() => {
    const controller = new AbortController();

    fetch("https://api.github.com/repos/lamhotsiagian/softwaretestarchitect.com", {
      signal: controller.signal,
      headers: {
        Accept: "application/vnd.github+json",
      },
    })
      .then((response) => {
        if (!response.ok) return null;
        return response.json() as Promise<GitHubRepoResponse>;
      })
      .then((data) => {
        if (typeof data?.stargazers_count === "number") {
          setStars(data.stargazers_count);
        }
      })
      .catch(() => {
        setStars(null);
      });

    return () => controller.abort();
  }, []);

  return (
    <a
      className="github-nav-link"
      href={githubRepoUrl}
      aria-label={stars === null ? "GitHub repository" : `GitHub repository with ${stars} stars`}
      target="_blank"
      rel="noopener noreferrer"
      title={stars === null ? "GitHub repository" : `${stars} GitHub stars`}
    >
      <svg aria-hidden="true" viewBox="0 0 24 24" className="github-nav-icon">
        <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.56v-2.03c-3.2.7-3.87-1.36-3.87-1.36-.52-1.33-1.27-1.68-1.27-1.68-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.18 1.76 1.18 1.02 1.75 2.68 1.24 3.33.95.1-.74.4-1.24.73-1.53-2.55-.29-5.23-1.28-5.23-5.68 0-1.25.45-2.28 1.18-3.08-.12-.29-.51-1.46.11-3.04 0 0 .96-.31 3.16 1.18A10.94 10.94 0 0 1 12 6.17c.98 0 1.96.13 2.88.39 2.19-1.49 3.15-1.18 3.15-1.18.63 1.58.23 2.75.12 3.04.73.8 1.17 1.83 1.17 3.08 0 4.41-2.69 5.38-5.25 5.67.41.36.78 1.06.78 2.14v3.18c0 .31.21.67.8.56A11.52 11.52 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
      </svg>
      <span>{stars === null ? "..." : formatStars(stars)}</span>
    </a>
  );
}
