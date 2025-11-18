/* eslint-disable @typescript-eslint/no-explicit-any */
import React from 'react'
import ReactMarkdown from 'react-markdown'
import type { Components } from 'react-markdown'
import rehypeHighlight from 'rehype-highlight'
import rehypeRaw from 'rehype-raw'
import remarkGfm from 'remark-gfm'

interface MarkdownRendererProps {
  content: string
  className?: string
}

/**
 * Markdown Renderer Component
 * Renders markdown content with syntax highlighting and custom styling
 * Supports:
 * - GitHub Flavored Markdown (tables, task lists, strikethrough)
 * - Code syntax highlighting
 * - Custom component styling for better readability
 */
export const MarkdownRenderer: React.FC<MarkdownRendererProps> = ({
  content,
  className = '',
}) => {
  const components: Components = {
    // Inline code styling
    code: ({ _node, className: codeClassName, children, ...props }: any) => {
      const inline = !codeClassName

      if (inline) {
        return (
          <code
            className="px-1.5 py-0.5 rounded bg-gray-100 dark:bg-gray-800 text-sm font-mono text-red-600 dark:text-red-400 border border-gray-200 dark:border-gray-700"
            {...props}
          >
            {children}
          </code>
        )
      }

      // Code block with syntax highlighting
      return (
        <code className={codeClassName} {...props}>
          {children}
        </code>
      )
    },

    // Link styling
    a: ({ _node, children, ...props }: any) => {
      return (
        <a
          className="text-blue-600 dark:text-blue-400 hover:underline hover:text-blue-700 dark:hover:text-blue-300 transition-colors"
          target="_blank"
          rel="noopener noreferrer"
          {...props}
        >
          {children}
        </a>
      )
    },

    // Table styling
    table: ({ _node, children, ...props }: any) => {
      return (
        <div className="overflow-x-auto my-4 rounded-lg border border-gray-200 dark:border-gray-700">
          <table
            className="min-w-full divide-y divide-gray-300 dark:divide-gray-700"
            {...props}
          >
            {children}
          </table>
        </div>
      )
    },

    // Table header styling
    thead: ({ _node, children, ...props }: any) => {
      return (
        <thead className="bg-gray-50 dark:bg-gray-800" {...props}>
          {children}
        </thead>
      )
    },

    // Table header cell styling
    th: ({ _node, children, ...props }: any) => {
      return (
        <th
          className="px-4 py-3 text-left text-xs font-semibold text-gray-700 dark:text-gray-300 uppercase tracking-wider"
          {...props}
        >
          {children}
        </th>
      )
    },

    // Table data cell styling
    td: ({ _node, children, ...props }: any) => {
      return (
        <td
          className="px-4 py-3 text-sm text-gray-900 dark:text-gray-100 border-t border-gray-200 dark:border-gray-700"
          {...props}
        >
          {children}
        </td>
      )
    },

    // Heading styling
    h1: ({ _node, children, ...props }: any) => {
      return (
        <h1
          className="text-3xl font-bold text-gray-900 dark:text-gray-100 mt-6 mb-4 pb-2 border-b border-gray-200 dark:border-gray-700"
          {...props}
        >
          {children}
        </h1>
      )
    },

    h2: ({ _node, children, ...props }: any) => {
      return (
        <h2
          className="text-2xl font-bold text-gray-900 dark:text-gray-100 mt-5 mb-3 pb-2 border-b border-gray-200 dark:border-gray-700"
          {...props}
        >
          {children}
        </h2>
      )
    },

    h3: ({ _node, children, ...props }: any) => {
      return (
        <h3
          className="text-xl font-semibold text-gray-900 dark:text-gray-100 mt-4 mb-2"
          {...props}
        >
          {children}
        </h3>
      )
    },

    h4: ({ _node, children, ...props }: any) => {
      return (
        <h4
          className="text-lg font-semibold text-gray-900 dark:text-gray-100 mt-3 mb-2"
          {...props}
        >
          {children}
        </h4>
      )
    },

    // Paragraph styling
    p: ({ _node, children, ...props }: any) => {
      return (
        <p
          className="text-sm leading-relaxed text-gray-800 dark:text-gray-200 mb-4"
          {...props}
        >
          {children}
        </p>
      )
    },

    // List styling
    ul: ({ _node, children, ...props }: any) => {
      return (
        <ul
          className="list-disc list-inside space-y-2 mb-4 text-gray-800 dark:text-gray-200"
          {...props}
        >
          {children}
        </ul>
      )
    },

    ol: ({ _node, children, ...props }: any) => {
      return (
        <ol
          className="list-decimal list-inside space-y-2 mb-4 text-gray-800 dark:text-gray-200"
          {...props}
        >
          {children}
        </ol>
      )
    },

    li: ({ _node, children, ...props }: any) => {
      return (
        <li className="text-sm leading-relaxed ml-4" {...props}>
          {children}
        </li>
      )
    },

    // Blockquote styling
    blockquote: ({ _node, children, ...props }: any) => {
      return (
        <blockquote
          className="border-l-4 border-blue-500 dark:border-blue-400 pl-4 py-2 my-4 italic text-gray-700 dark:text-gray-300 bg-blue-50 dark:bg-gray-800 rounded-r"
          {...props}
        >
          {children}
        </blockquote>
      )
    },

    // Pre (code block container) styling
    pre: ({ _node, children, ...props }: any) => {
      return (
        <pre
          className="bg-gray-900 dark:bg-gray-950 rounded-lg p-4 overflow-x-auto my-4 border border-gray-700"
          {...props}
        >
          {children}
        </pre>
      )
    },

    // Strong (bold) styling
    strong: ({ _node, children, ...props }: any) => {
      return (
        <strong
          className="font-bold text-gray-900 dark:text-gray-100"
          {...props}
        >
          {children}
        </strong>
      )
    },

    // Emphasis (italic) styling
    em: ({ _node, children, ...props }: any) => {
      return (
        <em className="italic text-gray-800 dark:text-gray-200" {...props}>
          {children}
        </em>
      )
    },

    // Horizontal rule styling
    hr: ({ _node, ...props }: any) => {
      return (
        <hr
          className="my-6 border-t-2 border-gray-300 dark:border-gray-700"
          {...props}
        />
      )
    },
  }

  return (
    <div className={`markdown-content ${className}`}>
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        rehypePlugins={[rehypeHighlight, rehypeRaw]}
        components={components}
      >
        {content}
      </ReactMarkdown>
    </div>
  )
}
