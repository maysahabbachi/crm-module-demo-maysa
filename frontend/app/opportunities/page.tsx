'use client';

import { useEffect, useState } from 'react';
import { Opportunity, OpportunityStage, ClientType } from '../types';

export default function OpportunitiesList() {
  const [data, setData] = useState<Opportunity[]>([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [stageFilter, setStageFilter] = useState<string>('');
  const [clientTypeFilter, setClientTypeFilter] = useState<string>('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    const params = new URLSearchParams({
      page: page.toString(),
      limit: '10',
      ...(stageFilter && { stage: stageFilter }),
      ...(clientTypeFilter && { clientType: clientTypeFilter }),
    });

    fetch(`http://localhost:4000/opportunities?${params.toString()}`)
      .then((res) => res.json())
      .then((res) => {
        setData(res.data);
        setTotalPages(res.meta.pages);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [page, stageFilter, clientTypeFilter]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Deals Pipeline</h1>
          <p className="text-slate-500 text-sm mt-0.5">Manage and audit team workflows.</p>
        </div>
        
        <div className="flex flex-wrap items-center gap-3">
          <select 
            className="rounded-lg border-slate-200 bg-white px-3 py-2 text-sm shadow-xs focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500"
            value={stageFilter} 
            onChange={(e) => { setStageFilter(e.target.value); setPage(1); }}
          >
            <option value="">All Stages</option>
            <option value="PROSPECTING">Prospecting</option>
            <option value="QUALIFICATION">Qualification</option>
            <option value="PROPOSAL">Proposal</option>
            <option value="NEGOTIATION">Negotiation</option>
            <option value="WON">Won</option>
            <option value="LOST">Lost</option>
          </select>

          <select 
            className="rounded-lg border-slate-200 bg-white px-3 py-2 text-sm shadow-xs focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500"
            value={clientTypeFilter} 
            onChange={(e) => { setClientTypeFilter(e.target.value); setPage(1); }}
          >
            <option value="">All Customer Types</option>
            <option value="COMPANY">Companies</option>
            <option value="INDIVIDUAL">Individuals</option>
          </select>
        </div>
      </div>

      {loading ? (
        <div className="text-center py-12 text-slate-500 text-sm">Synchronizing data engine arrays...</div>
      ) : (
        <div className="bg-white rounded-xl border border-slate-200 shadow-xs overflow-hidden">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-xs font-semibold uppercase tracking-wider text-slate-500">
                <th className="p-4">Deal Details</th>
                <th className="p-4">Account Buyer</th>
                <th className="p-4">Stage</th>
                <th className="p-4">Value</th>
                <th className="p-4">Target Date</th>
                <th className="p-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-sm">
              {data.map((opp) => (
                <tr 
                  key={opp.id} 
                  className={`hover:bg-slate-50/70 transition-colors ${
                    opp.isOverdue ? 'bg-rose-50/40 hover:bg-rose-50/60' : opp.isStale ? 'bg-amber-50/40 hover:bg-amber-50/60' : ''
                  }`}
                >
                  <td className="p-4">
                    <div className="font-semibold text-slate-900">{opp.title}</div>
                    <div className="flex space-x-2 mt-1">
                      {opp.isOverdue && <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-rose-100 text-rose-700 tracking-wide uppercase">⚠️ OVERDUE</span>}
                      {opp.isStale && <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-amber-100 text-amber-700 tracking-wide uppercase">⏳ STAGNANT</span>}
                    </div>
                  </td>
                  <td className="p-4 text-slate-600">
                    {opp.client.type === 'COMPANY' ? opp.client.companyName : `${opp.client.firstName} ${opp.client.lastName}`}
                  </td>
                  <td className="p-4">
                    <span className="inline-flex items-center text-xs font-medium px-2 py-0.5 rounded-full bg-indigo-50 text-indigo-700">
                      {opp.stage}
                    </span>
                  </td>
                  <td className="p-4 font-medium text-slate-900">
                    {new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'EUR' }).format(opp.amount)}
                  </td>
                  <td className="p-4 text-slate-500">
                    {new Date(opp.expectedClose).toLocaleDateString('fr-FR')}
                  </td>
                  <td className="p-4 text-right">
                    <a href={`/opportunities/${opp.id}`} className="text-indigo-600 hover:text-indigo-900 font-medium text-xs">
                      Inspect &rarr;
                    </a>
                  </td>
                </tr>
              ))}
              {data.length === 0 && (
                <tr>
                  <td colSpan={6} className="p-8 text-center text-slate-400">No active deals found matching specified parameters.</td>
                </tr>
              )}
            </tbody>
          </table>

          <div className="bg-slate-50 border-t border-slate-200 px-4 py-3 flex items-center justify-between sm:px-6">
            <button 
              disabled={page === 1}
              onClick={() => setPage(p => Math.max(p - 1, 1))}
              className="px-3 py-1.5 rounded border border-slate-200 text-xs font-medium bg-white text-slate-600 hover:bg-slate-50 disabled:opacity-50 disabled:pointer-events-none"
            >
              Previous
            </button>
            <span className="text-xs text-slate-500">Page {page} of {totalPages}</span>
            <button 
              disabled={page === totalPages}
              onClick={() => setPage(p => Math.min(p + 1, totalPages))}
              className="px-3 py-1.5 rounded border border-slate-200 text-xs font-medium bg-white text-slate-600 hover:bg-slate-50 disabled:opacity-50 disabled:pointer-events-none"
            >
              Next
            </button>
          </div>
        </div>
      )}
    </div>
  );
}