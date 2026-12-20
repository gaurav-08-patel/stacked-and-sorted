"use client";
import { useMemo, useState, type ReactNode } from "react";

const LANGUAGE_LABELS: Record<string, string> = {
  js: "JavaScript", javascript: "JavaScript",
  ts: "TypeScript", typescript: "TypeScript",
  py: "Python", python: "Python",
  cpp: "C++", "c++": "C++", c: "C",
  java: "Java", bash: "Bash", sh: "Shell", shell: "Shell",
  html: "HTML", css: "CSS", json: "JSON", text: "Text", txt: "Text",
  groq: "GROQ", sql: "SQL", go: "Go", rust: "Rust",
};

const KEYWORDS = new Set([
  "const","let","var","function","return","if","else","for","while","import","from","export","default",
  "new","await","async","class","extends","typeof","in","of","try","catch","throw",
  "def","print","None","True","False","and","or","not","with","as","pass","lambda",
  "int","void","public","private","static","include","using","namespace","std",
  "echo","then","fi","do","done",
]);

/** Tiny dependency-free syntax highlighter: comments, strings, numbers, keywords. */
function highlight(code: string): ReactNode[] {
  const pattern = /(\/\/.*$|#.*$|\/\*[\s\S]*?\*\/)|("(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*'|`(?:[^`\\]|\\.)*`)|\b(\d+(?:\.\d+)?)\b|([A-Za-z_$][\w$]*)/gm;
  const out: ReactNode[] = [];
  let last = 0;
  let m: RegExpExecArray | null;
  let key = 0;
  while ((m = pattern.exec(code)) !== null) {
    if (m.index > last) out.push(code.slice(last, m.index));
    const [full, comment, str, num, word] = m;
    if (comment) out.push(<span key={key++} className="italic text-[#8a7d68]">{full}</span>);
    else if (str) out.push(<span key={key++} className="text-[#e8b07d]">{full}</span>);
    else if (num) out.push(<span key={key++} className="text-[#d98c5f]">{full}</span>);
    else if (word && KEYWORDS.has(word)) out.push(<span key={key++} className="font-medium text-[#f0a35e]">{full}</span>);
    else out.push(full);
    last = m.index + full.length;
  }
  if (last < code.length) out.push(code.slice(last));
  return out;
}

export default function CodeBlock({
  code, filename, language,
}: { code: string; filename?: string; language?: string }) {
  const [copied, setCopied] = useState(false);
  const label = LANGUAGE_LABELS[(language || "text").toLowerCase()] ?? language ?? "Text";
  const highlighted = useMemo(() => highlight(code), [code]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(code);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = code;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      document.body.removeChild(ta);
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <figure className="my-8 overflow-hidden rounded-xl border border-[#333333] bg-[#1e1e1e] shadow-sm">
      <figcaption className="flex items-center justify-between gap-4 border-b border-white/10 bg-white/[0.03] px-4 py-2">
        <span className="flex min-w-0 items-center gap-3 text-xs">
          <span className="flex shrink-0 gap-1.5" aria-hidden>
            <span className="h-2.5 w-2.5 rounded-full bg-[#c7501f]/80" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#e8b07d]/70" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#8a7d68]/70" />
          </span>
          <span className="font-semibold uppercase tracking-[0.14em] text-[#e8b07d]">{label}</span>
          {filename && <span className="truncate font-mono text-[#a8a8a3]">{filename}</span>}
        </span>
        <button
          onClick={copy}
          aria-label={copied ? "Copied" : "Copy code"}
          className={`flex min-h-8 shrink-0 items-center gap-1.5 rounded-md border px-2.5 text-xs font-medium transition-colors ${
            copied
              ? "border-[#c7501f] text-[#f0a35e]"
              : "border-white/15 text-[#d6d6d2] hover:border-[#c7501f] hover:text-[#f0a35e]"
          }`}
        >
          {copied ? (
            <><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden><path d="M20 6 9 17l-5-5" /></svg> Copied</>
          ) : (
            <><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden><rect x="9" y="9" width="12" height="12" rx="2" /><path d="M5 15V5a2 2 0 0 1 2-2h10" /></svg> Copy</>
          )}
        </button>
      </figcaption>
      <pre className="overflow-x-auto p-4 font-mono text-[13.5px] leading-relaxed text-[#ececec] sm:text-sm">
        <code>{highlighted}</code>
      </pre>
    </figure>
  );
}
