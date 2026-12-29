import { codeToHtml } from "shiki";
import { CopyButton } from "./copy-button";

interface CodeBlockProps {
  code: string;
  lang?: string;
  title?: string;
  embedded?: boolean;
}

export async function CodeBlock({
  code,
  lang = "tsx",
  title,
  embedded = false,
}: CodeBlockProps) {
  const trimmed = code.trimEnd();
  const html = await codeToHtml(trimmed, {
    lang,
    themes: {
      light: "github-light",
      dark: "github-dark",
    },
    defaultColor: "light",
  });

  return (
    <div
      className={
        embedded
          ? "w-full min-w-0 bg-[var(--code-bg)]"
          : "w-full min-w-0 overflow-hidden rounded-xl border border-border bg-[var(--code-bg)]"
      }
    >
      {title && (
        <div className="flex items-center justify-between gap-3 border-b border-border bg-surface-subtle/60 px-4 py-2">
          <span className="truncate font-mono text-xs text-fg-muted">{title}</span>
          <CopyButton text={trimmed} />
        </div>
      )}
      <div className="relative">
        {!title && (
          <div className="absolute right-2.5 top-2.5 z-10">
            <CopyButton text={trimmed} />
          </div>
        )}
        <div
          className="overflow-x-auto p-4 font-mono text-[13px] leading-relaxed [&_pre]:!m-0 [&_pre]:!bg-transparent [&_pre]:!p-0"
          dangerouslySetInnerHTML={{ __html: html }}
        />
      </div>
    </div>
  );
}
