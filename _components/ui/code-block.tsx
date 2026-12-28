"use client";

interface CodeBlockProps {
  language: string;
  code: string;
}

export function CodeBlock({ language, code }: CodeBlockProps) {
  return (
    <div className="overflow-hidden rounded-xl border border-[#123d4a] bg-[#08242d]">
      <div className="flex items-center justify-between border-b border-[#123d4a] px-4 py-2">
        <span className="font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-[#8fc7d1]">
          {language}
        </span>
        <span className="flex gap-1" aria-hidden="true">
          <span className="h-1.5 w-1.5 rounded-full bg-[#1d5564]" />
          <span className="h-1.5 w-1.5 rounded-full bg-[#1d5564]" />
          <span className="h-1.5 w-1.5 rounded-full bg-[#1d5564]" />
        </span>
      </div>
      <pre className="overflow-x-auto p-4 font-mono text-[13px] leading-[1.7] text-[#dff4f7]">
        <code>{code}</code>
      </pre>
    </div>
  );
}
