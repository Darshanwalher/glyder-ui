"use client";

import dynamic from "next/dynamic";
import { FileCode } from "@phosphor-icons/react";
import { useTheme } from "./providers";
import { CopyButton } from "./copy-button";

const Editor = dynamic(() => import("@monaco-editor/react"), {
  ssr: false,
  loading: () => (
    <div className="flex h-[560px] items-center justify-center bg-[var(--code-bg)] text-sm text-fg-muted">
      Loading editor...
    </div>
  ),
});

interface MonacoCodeViewerProps {
  code: string;
  language?: string;
  title?: string;
  height?: string;
}

export function MonacoCodeViewer({
  code,
  language = "typescript",
  title,
  height = "560px",
}: MonacoCodeViewerProps) {
  const { theme } = useTheme();
  const trimmed = code.trimEnd();

  return (
    <div className="flex w-full min-w-0 flex-col overflow-hidden bg-[var(--code-bg)]">
      <div className="flex items-center justify-between gap-3 border-b border-border bg-surface-subtle/70 px-4 py-2.5">
        <div className="flex min-w-0 items-center gap-2">
          <FileCode className="h-4 w-4 shrink-0 text-fg-muted" aria-hidden />
          <span className="truncate font-mono text-xs text-fg-muted">
            {title ?? "Component.tsx"}
          </span>
          <span className="hidden rounded-md border border-border bg-surface px-1.5 py-0.5 font-mono text-[10px] font-medium uppercase text-fg-muted sm:inline">
            {language === "typescript" ? "TSX" : language}
          </span>
        </div>
        <CopyButton text={trimmed} />
      </div>

      <div className="w-full min-w-0" style={{ height }}>
        <Editor
          height="100%"
          language={language}
          value={trimmed}
          theme={theme === "dark" ? "vs-dark" : "vs"}
          beforeMount={(monaco) => {
            monaco.languages.typescript.typescriptDefaults.setDiagnosticsOptions({
              noSemanticValidation: true,
              noSyntaxValidation: true,
            });
            monaco.languages.typescript.typescriptDefaults.setCompilerOptions({
              jsx: monaco.languages.typescript.JsxEmit.ReactJSX,
              target: monaco.languages.typescript.ScriptTarget.ESNext,
              allowNonTsExtensions: true,
            });
          }}
          options={{
            readOnly: true,
            domReadOnly: true,
            minimap: { enabled: false },
            fontSize: 13,
            lineHeight: 22,
            fontFamily:
              "var(--font-jetbrains), 'JetBrains Mono', ui-monospace, SFMono-Regular, monospace",
            fontLigatures: true,
            scrollBeyondLastLine: false,
            automaticLayout: true,
            padding: { top: 18, bottom: 18 },
            lineNumbersMinChars: 3,
            renderLineHighlight: "line",
            overviewRulerBorder: false,
            hideCursorInOverviewRuler: true,
            smoothScrolling: true,
            scrollbar: {
              verticalScrollbarSize: 8,
              horizontalScrollbarSize: 8,
              alwaysConsumeMouseWheel: false,
            },
            guides: {
              indentation: true,
              bracketPairs: true,
            },
            bracketPairColorization: { enabled: true },
            wordWrap: "off",
            tabSize: 2,
          }}
        />
      </div>
    </div>
  );
}
