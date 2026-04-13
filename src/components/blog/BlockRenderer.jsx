import Image from "next/image";

function componentKind(block) {
  const c = block.__component || block.component || "";
  if (c.includes("text-block")) return "text";
  if (c.includes("heading-block")) return "heading";
  if (c.includes("image-block")) return "image";
  if (c.includes("image-content-block")) return "image-content";
  if (c.includes("quote-block")) return "quote";
  if (c.includes("code-block")) return "code";
  if (c.includes("divider-block")) return "divider";
  if (c.includes("cta-block")) return "cta";
  return "unknown";
}

function renderInline(text) {
  const parts = [];
  const regex = /(\*\*[^*]+\*\*|`[^`]+`|\[[^\]]+\]\([^)]+\))/g;
  let lastIndex = 0;
  let m;

  while ((m = regex.exec(text)) !== null) {
    if (m.index > lastIndex) {
      parts.push(text.slice(lastIndex, m.index));
    }
    const token = m[0];
    if (token.startsWith("**") && token.endsWith("**")) {
      parts.push(<strong key={`${m.index}-strong`}>{token.slice(2, -2)}</strong>);
    } else if (token.startsWith("`") && token.endsWith("`")) {
      parts.push(<code key={`${m.index}-code`}>{token.slice(1, -1)}</code>);
    } else if (token.startsWith("[")) {
      const linkMatch = token.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
      if (linkMatch) {
        const [, label, href] = linkMatch;
        parts.push(
          <a
            key={`${m.index}-link`}
            href={href}
            target={href.startsWith("http") ? "_blank" : undefined}
            rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
          >
            {label}
          </a>
        );
      } else {
        parts.push(token);
      }
    }
    lastIndex = regex.lastIndex;
  }

  if (lastIndex < text.length) {
    parts.push(text.slice(lastIndex));
  }
  return parts.length ? parts : text;
}

function RichTextParagraphs({ text }) {
  if (!text) return null;
  const lines = String(text).split("\n");
  const nodes = [];
  let i = 0;

  while (i < lines.length) {
    const line = lines[i].trim();
    if (!line) {
      i += 1;
      continue;
    }

    if (line.startsWith("```")) {
      const codeLines = [];
      i += 1;
      while (i < lines.length && !lines[i].trim().startsWith("```")) {
        codeLines.push(lines[i]);
        i += 1;
      }
      nodes.push(
        <pre key={`pre-${i}`}>
          <code>{codeLines.join("\n")}</code>
        </pre>
      );
      i += 1;
      continue;
    }

    const headingMatch = line.match(/^(#{1,6})\s+(.+)$/);
    if (headingMatch) {
      const level = headingMatch[1].length;
      const content = headingMatch[2];
      const Tag = `h${level}`;
      nodes.push(<Tag key={`h-${i}`}>{renderInline(content)}</Tag>);
      i += 1;
      continue;
    }

    if (/^[-*_]{3,}$/.test(line)) {
      nodes.push(<hr key={`hr-${i}`} />);
      i += 1;
      continue;
    }

    if (line.startsWith("> ")) {
      const quoteLines = [];
      while (i < lines.length && lines[i].trim().startsWith("> ")) {
        quoteLines.push(lines[i].trim().replace(/^>\s?/, ""));
        i += 1;
      }
      nodes.push(
        <blockquote key={`quote-${i}`}>
          <p>{renderInline(quoteLines.join(" "))}</p>
        </blockquote>
      );
      continue;
    }

    if (/^\d+\.\s+/.test(line)) {
      const items = [];
      while (i < lines.length && /^\d+\.\s+/.test(lines[i].trim())) {
        items.push(lines[i].trim().replace(/^\d+\.\s+/, ""));
        i += 1;
      }
      nodes.push(
        <ol key={`ol-${i}`}>
          {items.map((item, idx) => (
            <li key={`oli-${idx}`}>{renderInline(item)}</li>
          ))}
        </ol>
      );
      continue;
    }

    if (/^[-*]\s+/.test(line)) {
      const items = [];
      while (i < lines.length && /^[-*]\s+/.test(lines[i].trim())) {
        items.push(lines[i].trim().replace(/^[-*]\s+/, ""));
        i += 1;
      }
      nodes.push(
        <ul key={`ul-${i}`}>
          {items.map((item, idx) => (
            <li key={`uli-${idx}`}>{renderInline(item)}</li>
          ))}
        </ul>
      );
      continue;
    }

    const paraLines = [line];
    i += 1;
    while (
      i < lines.length &&
      lines[i].trim() &&
      !/^(#{1,6})\s+/.test(lines[i].trim()) &&
      !/^[-*_]{3,}$/.test(lines[i].trim()) &&
      !/^>\s+/.test(lines[i].trim()) &&
      !/^\d+\.\s+/.test(lines[i].trim()) &&
      !/^[-*]\s+/.test(lines[i].trim()) &&
      !lines[i].trim().startsWith("```")
    ) {
      paraLines.push(lines[i].trim());
      i += 1;
    }
    nodes.push(<p key={`p-${i}`}>{renderInline(paraLines.join(" "))}</p>);
  }

  return <div className="prose-article">{nodes}</div>;
}

export default function BlockRenderer({ blocks, strapiOrigin = "" }) {
  if (!blocks?.length) return null;

  return (
    <div className="space-y-10">
      {blocks.map((block, index) => {
        const kind = componentKind(block);
        const key = `${kind}-${index}`;

        if (kind === "text") {
          return (
            <div key={key}>
              <RichTextParagraphs text={block.content} />
            </div>
          );
        }

        if (kind === "heading") {
          const level = ["h1", "h2", "h3", "h4", "h5", "h6"].includes(block.level) ? block.level : "h2";
          const cls = "tracking-tight";
          const text = block.text;
          if (level === "h1")
            return (
              <h1 key={key} className={cls}>
                {text}
              </h1>
            );
          if (level === "h3")
            return (
              <h3 key={key} className={cls}>
                {text}
              </h3>
            );
          if (level === "h4")
            return (
              <h4 key={key} className={cls}>
                {text}
              </h4>
            );
          if (level === "h5")
            return (
              <h5 key={key} className={cls}>
                {text}
              </h5>
            );
          if (level === "h6")
            return (
              <h6 key={key} className={cls}>
                {text}
              </h6>
            );
          return (
            <h2 key={key} className={cls}>
              {text}
            </h2>
          );
        }

        if (kind === "image" || kind === "image-content") {
          const media = block.image?.data?.attributes || block.image?.data || block.image;
          const url =
            media?.url ||
            media?.formats?.large?.url ||
            (typeof block.image === "string" ? block.image : null);
          const fullUrl =
            url && !url.startsWith("http") && strapiOrigin
              ? `${strapiOrigin}${url.startsWith("/") ? "" : "/"}${url}`
              : url;
          const isExternalImage = typeof fullUrl === "string" && /^https?:\/\//.test(fullUrl);
          const alt = block.alt_text || block.caption || "";

          return (
            <figure key={key} className="space-y-2">
              {fullUrl ? (
                <div className="relative aspect-[16/9] overflow-hidden rounded-2xl border border-zinc-200 bg-zinc-100 dark:border-zinc-800 dark:bg-zinc-900">
                  <Image
                    src={fullUrl}
                    alt={alt}
                    fill
                    unoptimized={isExternalImage}
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 720px"
                  />
                </div>
              ) : (
                <div className="flex aspect-[16/9] items-center justify-center rounded-2xl border border-dashed border-zinc-300 bg-zinc-50 text-sm text-zinc-500 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-400">
                  Image placeholder
                </div>
              )}
              {block.caption ? (
                <figcaption className="text-center text-sm text-zinc-500 dark:text-zinc-400">{block.caption}</figcaption>
              ) : null}
            </figure>
          );
        }

        if (kind === "quote") {
          return (
            <blockquote
              key={key}
              className="border-l-4 border-teal-500 py-1 pl-6 text-lg italic text-zinc-800 dark:border-teal-400 dark:text-zinc-200"
            >
              <p>{block.quote}</p>
              {(block.author || block.author_title) && (
                <footer className="mt-3 text-sm not-italic text-zinc-600 dark:text-zinc-400">
                  — {block.author}
                  {block.author && block.author_title ? ", " : ""}
                  {block.author_title}
                </footer>
              )}
            </blockquote>
          );
        }

        if (kind === "code") {
          return (
            <pre
              key={key}
              className="overflow-x-auto rounded-2xl border border-zinc-200 bg-zinc-950 p-4 text-sm text-zinc-100 dark:border-zinc-800"
            >
              <code>{block.code}</code>
            </pre>
          );
        }

        if (kind === "divider") {
          return <hr key={key} className="border-zinc-200 dark:border-zinc-800" />;
        }

        if (kind === "cta") {
          return (
            <div
              key={key}
              className="rounded-2xl border border-teal-200 bg-teal-50/80 p-6 dark:border-teal-900 dark:bg-teal-950/30"
            >
              {block.title ? (
                <p className="text-lg font-semibold text-zinc-900 dark:text-zinc-50">{block.title}</p>
              ) : null}
              {block.description ? (
                <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">{block.description}</p>
              ) : null}
              {block.button_text && block.button_url ? (
                <a
                  href={block.button_url}
                  className="mt-4 inline-flex rounded-lg bg-teal-600 px-4 py-2 text-sm font-medium text-white hover:bg-teal-500"
                >
                  {block.button_text}
                </a>
              ) : null}
            </div>
          );
        }

        return null;
      })}
    </div>
  );
}
