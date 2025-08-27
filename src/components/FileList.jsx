import React, { useState } from 'react';
import FileDetail from './FileDetail';

export default function FileList({ files = [] }) {
  const [selected, setSelected] = useState(null);
  const [filter, setFilter] = useState('');

  const filtered = files.filter(f => f.path.toLowerCase().includes(filter.toLowerCase()));

  return (
    <div className="bg-white rounded-lg shadow p-4">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-3">
        <input
          placeholder="Filter files..."
          value={filter}
          onChange={e => setFilter(e.target.value)}
          className="w-full sm:w-64 rounded-md border border-slate-200 px-3 py-2 focus:ring-2 focus:ring-amber-300"
        />
        <div className="text-sm text-slate-500">Files: {filtered.length}</div>
      </div>

      <div className="flex flex-col sm:flex-row gap-4">
        <ul className="w-full sm:w-72 max-h-[60vh] overflow-auto border border-slate-100 rounded-md scroll-shadow">
          {filtered.map(f => (
            <li
              key={f.path}
              onClick={() => setSelected(f)}
              className={`p-3 border-b last:border-b-0 cursor-pointer flex justify-between items-center hover:bg-slate-50 ${selected?.path === f.path ? 'bg-amber-50' : ''}`}
            >
              <div className="text-sm text-slate-700">{f.path}</div>
              <div className="text-xs text-slate-500 flex gap-3">
                <span>AI:{f.aiScore ?? '-'}</span>
                <span>PL:{f.plagiarismScore ?? '-'}</span>
                <span>Q:{f.qualityScore ?? '-'}</span>
              </div>
            </li>
          ))}
        </ul>

        <div className="flex-1">
          {selected ? <FileDetail file={selected} /> : <div className="text-sm text-slate-500 p-6">Select a file to view details</div>}
        </div>
      </div>
    </div>
  );
}