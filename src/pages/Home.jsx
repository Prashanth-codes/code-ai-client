import React from 'react';
import RepoForm from '../components/RepoForm';

export default function Home() {
  return (
    <div className="page container">
      <h2>Analyze a GitHub repository</h2>
      <p>Enter a GitHub repo URL to start analysis (public repos supported).</p>
      <RepoForm />
    </div>
  );
}