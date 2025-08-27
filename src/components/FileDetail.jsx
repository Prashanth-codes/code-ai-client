import React from 'react';

export default function FileDetail({ file }) {
  if (!file) return null;
  const { path, size, ext, aiScore, plagiarismScore, qualityScore, content } = file;
  return (
    <div className="bg-white border border-slate-100 rounded-md p-4 max-h-[60vh] overflow-auto">
      <h4 className="font-medium text-slate-800">{path}</h4>
      <div className="text-xs text-slate-500 flex gap-4 mt-2 mb-3">
        <span>Size: {size} bytes</span>
        <span>Ext: {ext}</span>
        <span><strong>AI:</strong> {aiScore ?? '-'}</span>
        <span><strong>PL:</strong> {plagiarismScore ?? '-'}</span>
        <span><strong>Q:</strong> {qualityScore ?? '-'}</span>
      </div>
      <div className="bg-slate-900 text-slate-100 rounded-md p-3 font-mono text-sm whitespace-pre-wrap">
        {typeof content === 'string' ? content.slice(0, 20000) : '[binary]'}
      </div>
    </div>
  );
}