"use client";

import { useEffect, useMemo, useState, type ReactNode } from "react";

export type Lesson = {
  slug: string;
  file: string;
  title: string;
  eyebrow: string;
  description: string;
  markdown: string;
  questionCount: number;
  chapters: { id: string; title: string }[];
};

type ProgressMap = Record<string, string[]>;

function slugify(text: string) {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

function renderInline(text: string): ReactNode[] {
  return text.split(/(\*\*[^*]+\*\*|`[^`]+`|\[[^\]]+\]\([^)]+\))/g).map((part, index) => {
    if (part.startsWith("**") && part.endsWith("**")) {
      return <strong key={index}>{part.slice(2, -2)}</strong>;
    }
    if (part.startsWith("`") && part.endsWith("`")) {
      return <code key={index}>{part.slice(1, -1)}</code>;
    }
    const link = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (link) {
      return (
        <a key={index} href={link[2]} target={link[2].startsWith("http") ? "_blank" : undefined} rel={link[2].startsWith("http") ? "noopener noreferrer" : undefined}>
          {link[1]}
        </a>
      );
    }
    return part;
  });
}

function renderParagraphLines(lines: string[]) {
  const nodes: ReactNode[] = [];
  let sentenceLines: string[] = [];

  function flushSentenceLines() {
    if (!sentenceLines.length) return;
    nodes.push(
      <span className="lesson-paragraph-line" key={`text-${nodes.length}`}>
        {renderInline(sentenceLines.join(" "))}
      </span>
    );
    sentenceLines = [];
  }

  lines.forEach((line) => {
    if (line.startsWith("↳")) {
      flushSentenceLines();
      nodes.push(
        <span className="lesson-arrow-line" key={`arrow-${nodes.length}`}>
          {renderInline(line)}
        </span>
      );
      return;
    }

    sentenceLines.push(line);
  });

  flushSentenceLines();
  return nodes;
}

function splitTableRow(line: string) {
  return line
    .trim()
    .replace(/^\|/, "")
    .replace(/\|$/, "")
    .split("|")
    .map((cell) => cell.trim());
}

function renderMarkdown(markdown: string) {
  const lines = markdown.split("\n");
  const blocks: ReactNode[] = [];
  let i = 0;
  let key = 0;

  while (i < lines.length) {
    const line = lines[i];
    const trimmed = line.trim();

    if (!trimmed) {
      i += 1;
      continue;
    }

    if (/^-{3,}$/.test(trimmed)) {
      i += 1;
      continue;
    }

    const codeStart = trimmed.match(/^```(\w*)/);
    if (codeStart) {
      const code: string[] = [];
      i += 1;
      while (i < lines.length && !lines[i].trim().startsWith("```")) {
        code.push(lines[i]);
        i += 1;
      }
      i += 1;
      blocks.push(
        <pre key={key++}>
          <code>{code.join("\n")}</code>
        </pre>
      );
      continue;
    }

    if (trimmed.startsWith("|") && lines[i + 1]?.trim().startsWith("|")) {
      const header = splitTableRow(trimmed);
      i += 2;
      const rows: string[][] = [];
      while (i < lines.length && lines[i].trim().startsWith("|")) {
        rows.push(splitTableRow(lines[i]));
        i += 1;
      }
      blocks.push(
        <div className="lesson-table-wrap" key={key++}>
          <table>
            <thead>
              <tr>{header.map((cell) => <th key={cell}>{renderInline(cell)}</th>)}</tr>
            </thead>
            <tbody>
              {rows.map((row, rowIndex) => (
                <tr key={rowIndex}>{row.map((cell, cellIndex) => <td key={cellIndex}>{renderInline(cell)}</td>)}</tr>
              ))}
            </tbody>
          </table>
        </div>
      );
      continue;
    }

    if (trimmed.startsWith("- ")) {
      const items: string[] = [];
      while (i < lines.length && lines[i].trim().startsWith("- ")) {
        items.push(lines[i].trim().slice(2));
        i += 1;
      }
      blocks.push(<ul key={key++}>{items.map((item) => <li key={item}>{renderInline(item)}</li>)}</ul>);
      continue;
    }

    if (/^\d+\.\s/.test(trimmed)) {
      const items: string[] = [];
      while (i < lines.length && /^\d+\.\s/.test(lines[i].trim())) {
        items.push(lines[i].trim().replace(/^\d+\.\s/, ""));
        i += 1;
      }
      blocks.push(<ol key={key++}>{items.map((item) => <li key={item}>{renderInline(item)}</li>)}</ol>);
      continue;
    }

    if (trimmed.startsWith("> ")) {
      blocks.push(<blockquote key={key++}>{renderInline(trimmed.slice(2))}</blockquote>);
      i += 1;
      continue;
    }

    const heading = trimmed.match(/^(#{1,4})\s+(.+)$/);
    if (heading) {
      const level = heading[1].length;
      const text = heading[2];
      const isChapter = /^Chapter \d+/.test(text);
      const id = isChapter ? slugify(text) : undefined;
      if (level === 1 && isChapter) blocks.push(<h2 id={id} key={key++}>{renderInline(text)}</h2>);
      else if (level === 1) blocks.push(<h1 key={key++}>{renderInline(text)}</h1>);
      if (level === 2) blocks.push(<h2 id={id} key={key++}>{renderInline(text)}</h2>);
      if (level === 3) blocks.push(<h3 key={key++}>{renderInline(text)}</h3>);
      if (level === 4) blocks.push(<h4 key={key++}>{renderInline(text)}</h4>);
      i += 1;
      continue;
    }

    const paragraph: string[] = [trimmed];
    i += 1;
    while (
      i < lines.length &&
      lines[i].trim() &&
      !/^(#{1,4})\s+/.test(lines[i].trim()) &&
      !lines[i].trim().startsWith("- ") &&
      !/^\d+\.\s/.test(lines[i].trim()) &&
      !lines[i].trim().startsWith("|") &&
      !lines[i].trim().startsWith("> ") &&
      !lines[i].trim().startsWith("```")
    ) {
      paragraph.push(lines[i].trim());
      i += 1;
    }
    blocks.push(<p key={key++}>{renderParagraphLines(paragraph)}</p>);
  }

  return blocks;
}

function getStoredProgress(): ProgressMap {
  try {
    return JSON.parse(localStorage.getItem("sta.lesson.progress") || "{}");
  } catch {
    return {};
  }
}

export default function LessonBrowser({ lessons }: { lessons: Lesson[] }) {
  const [activeSlug, setActiveSlug] = useState(lessons[0]?.slug || "");
  const [progress, setProgress] = useState<ProgressMap>({});

  const activeLesson = useMemo(
    () => lessons.find((lesson) => lesson.slug === activeSlug) || lessons[0],
    [activeSlug, lessons]
  );

  const completed = progress[activeLesson.slug] || [];
  const progressPercent = activeLesson.chapters.length
    ? Math.round((completed.length / activeLesson.chapters.length) * 100)
    : 0;

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const lessonFromUrl = params.get("lesson");
    if (lessonFromUrl && lessons.some((lesson) => lesson.slug === lessonFromUrl)) {
      setActiveSlug(lessonFromUrl);
    }
    setProgress(getStoredProgress());
  }, [lessons]);

  useEffect(() => {
    localStorage.setItem("sta.lesson.progress", JSON.stringify(progress));
  }, [progress]);

  function selectLesson(slug: string) {
    setActiveSlug(slug);
    const url = new URL(window.location.href);
    url.searchParams.set("lesson", slug);
    url.hash = "";
    window.history.replaceState(null, "", url);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function openChapter(chapterId: string) {
    const url = new URL(window.location.href);
    url.searchParams.set("lesson", activeLesson.slug);
    url.hash = chapterId;
    window.history.replaceState(null, "", url);
    document.getElementById(chapterId)?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function toggleChapter(chapterId: string) {
    setProgress((current) => {
      const set = new Set(current[activeLesson.slug] || []);
      if (set.has(chapterId)) {
        set.delete(chapterId);
      } else {
        set.add(chapterId);
      }
      return {
        ...current,
        [activeLesson.slug]: Array.from(set),
      };
    });
  }

  return (
    <section className="lesson-browser">
      <aside className="lesson-sidebar-panel" aria-label="Lesson navigation">
        <div className="lesson-sidebar-inner">
          <p className="lesson-sidebar-label">Lessons</p>
          <div className="lesson-list">
            {lessons.map((lesson) => {
              const lessonCompleted = progress[lesson.slug]?.length || 0;
              const pct = lesson.chapters.length ? Math.round((lessonCompleted / lesson.chapters.length) * 100) : 0;
              return (
                <button
                  className={`lesson-list-item ${lesson.slug === activeLesson.slug ? "active" : ""}`}
                  key={lesson.slug}
                  onClick={() => selectLesson(lesson.slug)}
                >
                  <span className={`sidebar-lesson-dot ${pct === 100 ? "complete" : pct > 0 ? "in-progress" : "planned"}`} />
                  <span>
                    <strong>{lesson.title}</strong>
                    <small>{lesson.questionCount} Q&A · {pct}% complete</small>
                  </span>
                </button>
              );
            })}
          </div>

          <div className="lesson-progress-card">
            <div className="lesson-progress-head">
              <span>Progress</span>
              <strong>{progressPercent}%</strong>
            </div>
            <div className="lesson-progress-bar">
              <span style={{ width: `${progressPercent}%` }} />
            </div>
            <p>{completed.length} of {activeLesson.chapters.length} chapters complete</p>
          </div>

          <p className="lesson-sidebar-label">Chapters</p>
          <nav className="lesson-chapter-nav" aria-label={`${activeLesson.title} chapters`}>
            {activeLesson.chapters.map((chapter) => {
              const isDone = completed.includes(chapter.id);
              return (
                <div className="lesson-chapter-row" key={chapter.id}>
                  <button className="lesson-chapter-link" onClick={() => openChapter(chapter.id)}>
                    <span className={`sidebar-lesson-dot ${isDone ? "complete" : "planned"}`} />
                    <span>{chapter.title}</span>
                  </button>
                  <button
                    className={`lesson-check ${isDone ? "done" : ""}`}
                    onClick={() => toggleChapter(chapter.id)}
                    aria-label={`${isDone ? "Mark incomplete" : "Mark complete"}: ${chapter.title}`}
                    title={isDone ? "Mark incomplete" : "Mark complete"}
                  >
                    {isDone ? "✓" : ""}
                  </button>
                </div>
              );
            })}
          </nav>
        </div>
      </aside>

      <article className="lesson-page">
        <div className="shell lesson-shell">
          <div className="lesson-current-meta">
            <span>{activeLesson.eyebrow}</span>
            <span>{activeLesson.chapters.length} chapters</span>
            <span>{activeLesson.questionCount} questions</span>
          </div>
          {renderMarkdown(activeLesson.markdown)}
        </div>
      </article>
    </section>
  );
}
