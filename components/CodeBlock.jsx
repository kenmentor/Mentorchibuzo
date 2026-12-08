"use client";

import { useState } from "react";
import { PrismLight as SyntaxHighlighter } from "react-syntax-highlighter";
import js from "react-syntax-highlighter/dist/esm/languages/prism/javascript";
import jsx from "react-syntax-highlighter/dist/esm/languages/prism/jsx";
import tsx from "react-syntax-highlighter/dist/esm/languages/prism/tsx";
import typescript from "react-syntax-highlighter/dist/esm/languages/prism/typescript";
import python from "react-syntax-highlighter/dist/esm/languages/prism/python";
import bash from "react-syntax-highlighter/dist/esm/languages/prism/bash";
import json from "react-syntax-highlighter/dist/esm/languages/prism/json";
import cssLang from "react-syntax-highlighter/dist/esm/languages/prism/css";

SyntaxHighlighter.registerLanguage("javascript", js);
SyntaxHighlighter.registerLanguage("js", js);
SyntaxHighlighter.registerLanguage("jsx", jsx);
SyntaxHighlighter.registerLanguage("tsx", tsx);
SyntaxHighlighter.registerLanguage("typescript", typescript);
SyntaxHighlighter.registerLanguage("ts", typescript);
SyntaxHighlighter.registerLanguage("python", python);
SyntaxHighlighter.registerLanguage("py", python);
SyntaxHighlighter.registerLanguage("bash", bash);
SyntaxHighlighter.registerLanguage("sh", bash);
SyntaxHighlighter.registerLanguage("json", json);
SyntaxHighlighter.registerLanguage("css", cssLang);

// Custom theme tuned to the site: deep black ground, soft blue-grey text,
// violet keywords, warm strings — readable on the portfolio palette.
const mentor = {
  'code[class*="language-"]': {
    color: "#d9ecff",
    background: "none",
    fontFamily:
      'ui-monospace, SFMono-Regular, Menlo, Consolas, "Liberation Mono", monospace',
    fontSize: "0.85em",
    textAlign: "left",
    whiteSpace: "pre",
    wordSpacing: "normal",
    wordBreak: "normal",
    lineHeight: "1.7",
  },
  'pre[class*="language-"]': {
    color: "#d9ecff",
    background: "none",
    fontFamily:
      'ui-monospace, SFMono-Regular, Menlo, Consolas, "Liberation Mono", monospace',
    fontSize: "0.85em",
    textAlign: "left",
    whiteSpace: "pre",
    wordSpacing: "normal",
    wordBreak: "normal",
    lineHeight: "1.7",
    margin: 0,
    padding: "1rem 1.25rem",
    overflow: "auto",
  },
  comment: { color: "#5b6b82", fontStyle: "italic" },
  prolog: { color: "#5b6b82" },
  doctype: { color: "#5b6b82" },
  cdata: { color: "#5b6b82" },
  punctuation: { color: "#839cb5" },
  property: { color: "#7dd3fc" },
  tag: { color: "#f472b6" },
  boolean: { color: "#fbbf24" },
  number: { color: "#fbbf24" },
  constant: { color: "#fbbf24" },
  symbol: { color: "#fbbf24" },
  deleted: { color: "#f87171" },
  selector: { color: "#c4b5fd" },
  "attr-name": { color: "#7dd3fc" },
  string: { color: "#86efac" },
  char: { color: "#86efac" },
  builtin: { color: "#7dd3fc" },
  inserted: { color: "#86efac" },
  operator: { color: "#93c5fd" },
  entity: { color: "#93c5fd" },
  url: { color: "#93c5fd" },
  atrule: { color: "#c4b5fd" },
  "attr-value": { color: "#86efac" },
  keyword: { color: "#c4b5fd" },
  function: { color: "#fde68a" },
  "class-name": { color: "#fde68a" },
  regex: { color: "#86efac" },
  important: { color: "#f472b6", fontWeight: "bold" },
  variable: { color: "#d9ecff" },
};

const LANG_ALIAS = {
  js: "javascript",
  jsx: "jsx",
  ts: "typescript",
  tsx: "tsx",
  typescript: "typescript",
  python: "python",
  py: "python",
  bash: "bash",
  sh: "bash",
  shell: "bash",
  json: "json",
  css: "css",
};

const CodeBlock = ({ lang, code }) => {
  const [copied, setCopied] = useState(false);
  const language = LANG_ALIAS[lang] || "javascript";

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      /* clipboard unavailable */
    }
  };

  return (
    <div className="my-6 overflow-hidden rounded-2xl border border-white/10 bg-[#0b0b0f]">
      <div className="flex items-center justify-between border-b border-white/10 bg-black-200/60 px-4 py-2">
        <span className="font-mono text-xs lowercase text-white/50">
          {lang}
        </span>
        <button
          onClick={copy}
          className="cursor-pointer rounded-md px-2 py-1 font-mono text-xs text-white/50 transition-colors hover:bg-white/10 hover:text-white"
        >
          {copied ? "Copied ✓" : "Copy"}
        </button>
      </div>
      <SyntaxHighlighter
        style={mentor}
        language={language}
        PreTag="div"
        customStyle={{ margin: 0, borderRadius: 0, background: "none" }}
      >
        {code.replace(/\n$/, "")}
      </SyntaxHighlighter>
    </div>
  );
};

export default CodeBlock;

