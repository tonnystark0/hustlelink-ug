import React, { useState } from 'react';
import { Database, X, ShieldCheck, Check, Key, Link2, ExternalLink } from 'lucide-react';

export default function DatabaseSettingsModal({ isOpen, onClose, onSaveKeys }) {
  const [url, setUrl] = useState(localStorage.getItem('hustlelink_supabase_url') || '');
  const [anonKey, setAnonKey] = useState(localStorage.getItem('hustlelink_supabase_anon_key') || '');
  const [saved, setSaved] = useState(false);

  if (!isOpen) return null;

  const handleSave = (e) => {
    e.preventDefault();
    localStorage.setItem('hustlelink_supabase_url', url.trim());
    localStorage.setItem('hustlelink_supabase_anon_key', anonKey.trim());
    setSaved(true);
    setTimeout(() => {
      setSaved(false);
      onSaveKeys(url.trim(), anonKey.trim());
      onClose();
    }, 1000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
      <div className="bg-[#161B22] border border-[#30363D] rounded-xl max-w-lg w-full p-6 shadow-2xl space-y-4">
        
        <div className="flex items-center justify-between pb-3 border-b border-[#21262D]">
          <div className="flex items-center gap-2">
            <Database className="w-5 h-5 text-emerald-400" />
            <h3 className="text-sm font-bold text-white">Connect Supabase Cloud Database</h3>
          </div>
          <button onClick={onClose} className="text-slate-400 hover:text-white">
            <X className="w-4 h-4" />
          </button>
        </div>

        <p className="text-xs text-slate-300">
          Paste your Project URL and Anon API key from your Supabase Dashboard (<span className="text-emerald-400 font-mono">Settings &rarr; API</span>).
        </p>

        <form onSubmit={handleSave} className="space-y-4 text-xs">
          <div>
            <label className="block text-slate-300 font-semibold mb-1">Project URL:</label>
            <div className="relative">
              <Link2 className="w-3.5 h-3.5 text-slate-500 absolute left-3 top-2.5" />
              <input
                type="url"
                placeholder="https://xyzcompany.supabase.co"
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                className="w-full bg-[#0D1117] border border-[#30363D] rounded-lg pl-8 pr-3 py-2 text-white font-mono focus:outline-none focus:border-emerald-500"
                required
              />
            </div>
          </div>

          <div>
            <label className="block text-slate-300 font-semibold mb-1">Project API Anon Key (public):</label>
            <div className="relative">
              <Key className="w-3.5 h-3.5 text-slate-500 absolute left-3 top-2.5" />
              <textarea
                rows={3}
                placeholder="eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
                value={anonKey}
                onChange={(e) => setAnonKey(e.target.value)}
                className="w-full bg-[#0D1117] border border-[#30363D] rounded-lg pl-8 pr-3 py-2 text-white font-mono focus:outline-none focus:border-emerald-500"
                required
              ></textarea>
            </div>
          </div>

          <div className="p-3 bg-[#0D1117] rounded-lg border border-[#30363D] text-[11px] text-slate-400 flex items-start gap-2">
            <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
            <span>
              Your keys are stored securely in your browser and used to sync live orders, products, and stores.
            </span>
          </div>

          <div className="flex items-center justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="px-3 py-2 bg-[#0D1117] text-slate-300 hover:bg-[#21262D] rounded-lg border border-[#30363D]"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 bg-emerald-600 hover:bg-emerald-500 text-white font-bold rounded-lg flex items-center gap-1.5"
            >
              {saved ? <Check className="w-4 h-4" /> : null}
              <span>{saved ? 'Connected!' : 'Save & Connect'}</span>
            </button>
          </div>
        </form>

      </div>
    </div>
  );
}
