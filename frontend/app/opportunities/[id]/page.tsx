'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { Opportunity } from '../../types';

export default function OpportunityDetail() {
  const { id } = useParams();
  const router = useRouter();
  const [opp, setOpp] = useState<Opportunity | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`http://localhost:4000/opportunities/${id}`)
      .then((res) => {
        if (!res.ok) throw new Error();
        return res.json();
      })
      .then((data) => {
        setOpp(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [id]);

  const handleDelete = async () => {
    if (!confirm('Confirm immediate removal of this pipeline item?')) return;
    const res = await fetch(`http://localhost:4000/opportunities/${id}`, { method: 'DELETE' });
    if (res.ok) router.push('/opportunities');
  };

  if (loading) return <div className="text-center py-12 text-slate-500 text-sm">Assembling profile metadata...</div>;
  if (!opp) return <div className="text-center py-12 text-rose-500">Target deal matrix record not located.</div>;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between border-b border-slate-200 pb-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">{opp.title}</h1>
          <p className="text-xs text-slate-400 mt-1">Ref ID Identifier: {opp.id}</p>
        </div>
        <button 
          onClick={handleDelete}
          className="bg-rose-50 text-rose-600 hover:bg-rose-100 text-xs font-semibold px-4 py-2 rounded-lg border border-rose-200 transition"
        >
          Delete Record
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Deal Metrics Left Column */}
        <div className="lg:col-span-2 bg-white p-6 rounded-xl border border-slate-200 shadow-xs space-y-4">
          <h2 className="text-base font-bold text-slate-900 border-b pb-2">Financial Pipeline Status</h2>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="text-xs text-slate-400 font-medium uppercase tracking-wider">Projected Revenue</p>
              <p className="text-xl font-bold text-slate-900 mt-1">
                {new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'EUR' }).format(opp.amount)}
              </p>
            </div>
            <div>
              <p className="text-xs text-slate-400 font-medium uppercase tracking-wider">Current Funnel Tier</p>
              <p className="text-xl font-semibold text-indigo-600 mt-1">{opp.stage}</p>
            </div>
            <div className="pt-2">
              <p className="text-xs text-slate-400 font-medium uppercase tracking-wider">Expected Close Date</p>
              <p className="text-sm text-slate-700 mt-1 font-medium">{new Date(opp.expectedClose).toLocaleDateString('fr-FR')}</p>
            </div>
            <div className="pt-2">
              <p className="text-xs text-slate-400 font-medium uppercase tracking-wider">Last Sync Modification</p>
              <p className="text-sm text-slate-700 mt-1 font-medium">{new Date(opp.lastActivityAt).toLocaleString('fr-FR')}</p>
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-xs space-y-4">
          <h2 className="text-base font-bold text-slate-900 border-b pb-2">Account Owner Profile</h2>
          <div className="space-y-3 text-sm">
            <div>
              <span className="text-xs font-bold px-2 py-0.5 rounded bg-slate-100 text-slate-600">{opp.client.type}</span>
            </div>
            {opp.client.type === 'COMPANY' ? (
              <>
                <div><label className="text-xs text-slate-400 font-medium">Corporate Legal Name</label><p className="font-semibold text-slate-800">{opp.client.companyName}</p></div>
                <div><label className="text-xs text-slate-400 font-medium">SIRET Number ID</label><p className="text-slate-700 font-mono text-xs mt-0.5">{opp.client.siret}</p></div>
                <div><label className="text-xs text-slate-400 font-medium">Vertical Domain</label><p className="text-slate-700">{opp.client.industry || 'Unspecified'}</p></div>
              </>
            ) : (
              <>
                <div><label className="text-xs text-slate-400 font-medium">Full Name</label><p className="font-semibold text-slate-800">{opp.client.firstName} {opp.client.lastName}</p></div>
              </>
            )}
            <div className="pt-2 border-t border-slate-100">
              <label className="text-xs text-slate-400 font-medium">Secure Email Anchor</label>
              <p className="text-indigo-600 font-medium break-all">{opp.client.email}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}