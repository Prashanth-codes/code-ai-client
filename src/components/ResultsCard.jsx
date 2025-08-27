import React from 'react';

export default function ResultsCard({ summary = {}, repoUrl, analyzedAt }) {
  const ai = summary.aiScore ?? '-';
  const plag = summary.plagiarismScore ?? '-';
  const maintain = summary.maintainabilityScore ?? '-';
  return (
    <div className="bg-white rounded-lg shadow p-4 mb-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <a href={repoUrl} target="_blank" rel="noreferrer" className="text-slate-800 font-medium hover:underline">
            {repoUrl}
          </a>
          <div className="text-sm text-slate-500">{analyzedAt ? new Date(analyzedAt).toLocaleString() : '—'}</div>
        </div>

        <div className="flex gap-3">
          <div className="text-center p-3 bg-slate-50 rounded-md w-32">
            <div className="text-xs text-slate-500"><span className="font-semibold">AI</span></div>
            <div className="text-lg font-semibold text-amber-500">{ai}%</div>
          </div>
          <div className="text-center p-3 bg-slate-50 rounded-md w-32">
            <div className="text-xs text-slate-500"><span className="font-semibold">PL</span></div>
            <div className="text-lg font-semibold text-red-500">{plag}%</div>
          </div>
          <div className="text-center p-3 bg-slate-50 rounded-md w-32">
            <div className="text-xs text-slate-500"><span className="font-semibold">Q</span></div>
            <div className="text-lg font-semibold text-green-600">{maintain}%</div>
          </div>
        </div>
      </div>
    </div>
  );
}