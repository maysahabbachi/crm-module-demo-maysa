'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Client } from '../../types';

export default function NewOpportunityForm() {
  const router = useRouter();
  const [clients, setClients] = useState<Client[]>([]);
  
  const [title, setTitle] = useState('');
  const [amount, setAmount] = useState('');
  const [stage, setStage] = useState('PROSPECTING');
  const [expectedClose, setExpectedClose] = useState('');
  const [clientId, setClientId] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    fetch('http://localhost:4000/clients')
      .then((res) => res.json())
      .then((data) => {
        setClients(data);
        if (data.length > 0) setClientId(data[0].id);
      });
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!title || !amount || !expectedClose || !clientId) {
      setError('All pipeline initialization metadata arguments must be provided.');
      return;
    }

    const res = await fetch('http://localhost:4000/opportunities', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        title,
        amount: parseFloat(amount),
        stage,
        expectedClose: new Date(expectedClose).toISOString(),
        clientId,
      }),
    });

    if (res.ok) {
      router.push('/opportunities');
      router.refresh();
    } else {
      setError('Validation assertion anomaly on backend node schema matching.');
    }
  };

  return (
    <div className="max-w-xl mx-auto bg-white p-8 rounded-xl border border-slate-200 shadow-sm space-y-6">
      <div>
        <h1 className="text-xl font-bold text-slate-900">Initialize Deal Log</h1>
        <p className="text-xs text-slate-400 mt-1">Map configuration metrics downstream to tracking registers.</p>
      </div>

      {error && <div className="bg-rose-50 border border-rose-200 text-rose-600 rounded-lg p-3 text-xs font-semibold">{error}</div>}

      <form onSubmit={handleSubmit} className="space-y-4 text-sm">
        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1">Deal Title Label</label>
          <input type="text" value={title} onChange={(e) => setTitle(e.target.value)} className="w-full rounded-lg border-slate-200 px-3 py-2 text-sm" placeholder="e.g., Q3 Cloud Migration Pipeline Package" />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1">Value (EUR)</label>
            <input type="number" value={amount} onChange={(e) => setAmount(e.target.value)} className="w-full rounded-lg border-slate-200 px-3 py-2 text-sm" placeholder="15000" />
          </div>
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1">Target Phase Step</label>
            <select value={stage} onChange={(e) => setStage(e.target.value)} className="w-full rounded-lg border-slate-200 px-3 py-2 text-sm">
              <option value="PROSPECTING">Prospecting</option>
              <option value="QUALIFICATION">Qualification</option>
              <option value="PROPOSAL">Proposal</option>
              <option value="NEGOTIATION">Negotiation</option>
            </select>
          </div>
        </div>

        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1">Target Close Date</label>
          <input type="date" value={expectedClose} onChange={(e) => setExpectedClose(e.target.value)} className="w-full rounded-lg border-slate-200 px-3 py-2 text-sm" />
        </div>

        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1">Map to Account Client Anchor</label>
          <select value={clientId} onChange={(e) => setClientId(e.target.value)} className="w-full rounded-lg border-slate-200 px-3 py-2 text-sm">
            {clients.map((c) => (
              <option key={c.id} value={c.id}>
                {c.type === 'COMPANY' ? `[Corp] ${c.companyName}` : `[Indiv] ${c.firstName} ${c.lastName}`} — {c.email}
              </option>
            ))}
            {clients.length === 0 && <option disabled>No customer registries found in data array nodes.</option>}
          </select>
          <p className="text-[10px] text-slate-400 mt-1.5 italic">Note: To provision mock testing data nodes, inject a mock database record into your target database manually or run a direct SQL insertion script.</p>
        </div>

        <button type="submit" className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-2 rounded-lg text-sm transition shadow-xs mt-2">
          Deploy Deal to Ledger
        </button>
      </form>
    </div>
  );
}