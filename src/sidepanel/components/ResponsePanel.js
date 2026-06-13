/**
 *
 * src/sidepanel/components/ResponsePanel.js
 *
 */

import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';

export default function ResponsePanel({ title, text }) {
  return (
    <div className="bg-slate-900 rounded border border-slate-800 overflow-auto">
      <div className="p-2 border-b border-slate-800 font-semibold">{title}</div>

      <div className="p-3 prose prose-invert max-w-none">
        <ReactMarkdown remarkPlugins={[remarkGfm]}>{text}</ReactMarkdown>
      </div>
    </div>
  );
}
