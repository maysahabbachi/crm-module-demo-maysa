'use client';

import { useEffect, useState } from 'react';
import { PipelineStats } from './types';

export default function DashboardPage() {
  const [stats, setStats] = useState<PipelineStats | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('http://localhost:4000/opportunities/stats/pipeline')
      .then((res) => res.json())
      .then((data) => {
        setStats(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  if (loading) return <div className="text-center py-12 text-slate-500 text-sm">Loading analytics metrics...</div>;
  if (!stats) return <div className="text-center py-12 text-red-500">Failed to connect to CRM API engine.</div>;

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-slate-900">Pipeline Insights</h1>
        <p className="text-slate-500 text-sm mt-1">Real-time performance metrics tracking internal revenue velocity.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">Total Active Pipeline</p>
          <p className="text-3xl font-bold text-slate-900 mt-2">
            {new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'EUR' }).format(stats.totalPipelineValue)}
          </p>
        </div>
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">Closing Efficiency (Win Rate)</p>
          <p className="text-3xl font-bold text-emerald-600 mt-2">{stats.winRate.toFixed(1)}%</p>
        </div>
      </div>

      <div>
        <h2 className="text-lg font-bold text-slate-900 mb-4">Stage-by-Stage Funnel Status</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {Object.entries(stats.stageDistribution).map(([stage, metrics]) => (
            <div key={stage} className="bg-white p-4 rounded-lg border border-slate-200 shadow-xs flex flex-col justify-between">
              <span className="text-xs font-bold px-2 py-1 rounded bg-slate-100 text-slate-700 w-max mb-3">
                {stage}
              </span>
              <div>
                <p className="text-2xl font-bold text-slate-900">
                  {new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'EUR' }).format(metrics.value)}
                </p>
                <p className="text-xs text-slate-400 mt-1">{metrics.count} active deals</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}