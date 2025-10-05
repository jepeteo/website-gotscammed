import type { MDXComponents } from "mdx/types";
import { ReactNode } from "react";

export function useMDXComponents(components: MDXComponents): MDXComponents {
  return {
    // Custom heading components with proper styling
    h1: ({ children }: { children: ReactNode }) => (
      <h1 className="text-4xl font-bold text-asc-neutral-900 mb-6 mt-8">
        {children}
      </h1>
    ),
    h2: ({ children }: { children: ReactNode }) => (
      <h2 className="text-3xl font-semibold text-asc-neutral-900 mb-4 mt-8">
        {children}
      </h2>
    ),
    h3: ({ children }: { children: ReactNode }) => (
      <h3 className="text-2xl font-semibold text-asc-neutral-900 mb-3 mt-6">
        {children}
      </h3>
    ),
    // Paragraphs
    p: ({ children }: { children: ReactNode }) => (
      <p className="text-base text-asc-neutral-600 leading-relaxed mb-4">
        {children}
      </p>
    ),
    // Lists
    ul: ({ children }: { children: ReactNode }) => (
      <ul className="list-disc list-inside text-asc-neutral-600 mb-4 space-y-2 ml-4">
        {children}
      </ul>
    ),
    ol: ({ children }: { children: ReactNode }) => (
      <ol className="list-decimal list-inside text-asc-neutral-600 mb-4 space-y-2 ml-4">
        {children}
      </ol>
    ),
    li: ({ children }: { children: ReactNode }) => (
      <li className="leading-relaxed">{children}</li>
    ),
    // Links
    a: ({ children, href }: { children: ReactNode; href?: string }) => (
      <a
        href={href}
        className="text-asc-primary hover:text-blue-700 underline transition-colors"
        target={href?.startsWith("http") ? "_blank" : undefined}
        rel={href?.startsWith("http") ? "noopener noreferrer" : undefined}
      >
        {children}
      </a>
    ),
    // Code blocks
    code: ({ children }: { children: ReactNode }) => (
      <code className="bg-asc-neutral-100 text-asc-neutral-900 px-1.5 py-0.5 rounded text-sm font-mono">
        {children}
      </code>
    ),
    // Blockquotes
    blockquote: ({ children }: { children: ReactNode }) => (
      <blockquote className="border-l-4 border-asc-primary pl-4 italic text-asc-neutral-600 my-4">
        {children}
      </blockquote>
    ),
    // Strong/Bold
    strong: ({ children }: { children: ReactNode }) => (
      <strong className="font-semibold text-asc-neutral-900">{children}</strong>
    ),
    // Horizontal rule
    hr: () => <hr className="border-t border-asc-neutral-200 my-8" />,
    ...components,
  };
}
