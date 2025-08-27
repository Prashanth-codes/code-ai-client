import React, { useEffect, useState, useRef } from 'react';
import { useParams } from 'react-router-dom';
import api from '../api/api';
import ResultsCard from '../components/ResultsCard';
import ScoreChart from '../charts/ScoreChart';
import FileList from '../components/FileList';

export default function Dashboard() {
  const { id } = useParams();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const mountedRef = useRef(true);

  const isSummaryComplete = (summary) => {
    if (!summary) return false;
    const vals = [summary.aiScore, summary.plagiarismScore, summary.maintainabilityScore];
    return vals.every(v => typeof v === 'number' && !isNaN(v));
  };

  useEffect(() => {
    mountedRef.current = true;
    let pollId = null;

    async function fetchOnce() {
      setLoading(true);
      setError(null);
      try {
        const res = await api.get(`/results/${id}`);
        if (!mountedRef.current) return;
        setData(res.data);
      } catch (err) {
        if (!mountedRef.current) return;
        setError(err?.response?.data?.error || err.message);
      } finally {
        if (mountedRef.current) setLoading(false);
      }
    }

    fetchOnce().then(() => {
      if (!isSummaryComplete(data?.summary)) {
        pollId = setInterval(async () => {
          try {
            const res = await api.get(`/results/${id}`);
            if (!mountedRef.current) return;
            setData(res.data);
            if (isSummaryComplete(res.data.summary) && pollId) {
              clearInterval(pollId);
              pollId = null;
            }
          } catch (e) {
          }
        }, 8000);
      }
    });

    return () => {
      mountedRef.current = false;
      if (pollId) clearInterval(pollId);
    };
  }, [id]);

  if (loading) return <div className="container">Loading analysis...</div>;
  if (error) return <div className="container error">Error: {error}</div>;
  if (!data) return <div className="container">No data</div>;

  return (
    <div className="page container">
      <h2>Analysis — {data.owner}/{data.repo}</h2>
      <ResultsCard summary={data.summary} repoUrl={data.repoUrl} analyzedAt={data.analyzedAt} />
      <div className="charts-row">
        <ScoreChart summary={data.summary} />
      </div>
      <h3>Files</h3>
      <FileList files={data.files} />
      <details style={{ marginTop: 12 }}>
        <summary>Raw responses</summary>
        <pre className="raw-output">{JSON.stringify(data.raw, null, 2)}</pre>
      </details>
    </div>
  );
}