import React from 'react';
import { Doughnut } from 'react-chartjs-2';
import { Chart, ArcElement, Tooltip, Legend } from 'chart.js';
Chart.register(ArcElement, Tooltip, Legend);

export default function ScoreChart({ summary = {} }) {
  const ai = summary.aiScore ?? 0;
  const plag = summary.plagiarismScore ?? 0;
  const maintain = summary.maintainabilityScore ?? 0;

  const data = {
    labels: ['AI %', 'Plagiarism %', 'Maintainability %'],
    datasets: [
      {
        label: 'Scores',
        data: [ai, plag, maintain],
        backgroundColor: ['#f97316', '#ef4444', '#10b981'],
        hoverOffset: 6
      }
    ]
  };

  return (
    <div className="bg-white rounded-lg shadow p-4 w-full max-w-sm">
      <h4 className="text-sm font-medium text-slate-700 mb-3">Summary Scores</h4>
      <Doughnut data={data} />
    </div>
  );
}