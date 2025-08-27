import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api/api';

export default function RepoForm() {
  const [repoUrl, setRepoUrl] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  async function submit(e) {
    e.preventDefault();
    setError(null);
    if (!repoUrl) return setError('Repo URL is required');
    setLoading(true);
    try {
      const res = await api.post('/analyze', { repoUrl });
      if (res.data && res.data.id) navigate(`/results/${res.data.id}`);
      else setError('Unexpected server response');
    } catch (err) {
      setError(err?.response?.data?.error || err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={submit} className="bg-white shadow rounded-lg p-6 space-y-4">
      <div>
        <label className="block text-sm font-medium text-slate-600">GitHub repo URL</label>
        <input
          type="url"
          value={repoUrl}
          onChange={e => setRepoUrl(e.target.value)}
          placeholder="https://github.com/owner/repo"
          className="mt-2 w-full rounded-md border border-slate-200 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-amber-400"
          required
        />
      </div>

      <div className="flex items-center gap-3">
        <button
          type="submit"
          disabled={loading}
          className="inline-flex items-center px-4 py-2 bg-slate-900 text-white rounded-md hover:bg-slate-800 disabled:opacity-60"
        >
          {loading ? 'Analyzing...' : 'Analyze'}
        </button>
        <button
          type="button"
          onClick={() => setRepoUrl('')}
          className="text-sm text-slate-600 hover:underline"
        >
          Clear
        </button>
      </div>

      {error && <div className="text-sm text-red-600">{error}</div>}
      <div className="text-xs text-slate-500">Public repos only unless you configured a GitHub token.</div>
    </form>
  );
}