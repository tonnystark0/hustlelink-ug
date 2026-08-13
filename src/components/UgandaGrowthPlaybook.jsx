import React, { useState } from 'react';
import { 
  Sparkles, 
  Flame, 
  MessageCircle, 
  Share2, 
  TrendingUp, 
  Users, 
  DollarSign, 
  CheckCircle2, 
  ArrowRight,
  Target,
  Zap,
  Copy,
  Check
} from 'lucide-react';
import { formatUGX } from '../utils/helpers';

export default function UgandaGrowthPlaybook() {
  const [storeCount, setStoreCount] = useState(35);
  const [avgWeeklySales, setAvgWeeklySales] = useState(400000); // 400k UGX per store per week
  const [takeRate, setTakeRate] = useState(3.5); // 3.5%
  const [copiedPitch, setCopiedPitch] = useState(false);

  const totalWeeklyVolume = storeCount * avgWeeklySales;
  const weeklyPlatformRevenue = (totalWeeklyVolume * takeRate) / 100;
  const monthlyPlatformRevenue = weeklyPlatformRevenue * 4;

  const PITCH_SCRIPT = `Yo [Name]! Saw your recent drop on TikTok 🔥

I noticed you're having buyers DM you manually on WhatsApp for prices and delivery locations. You must be spending half your day answering "How much?" and dealing with people who ghost after asking for your MoMo number.

I built a free tool for young sellers in Kla called HustleLink (hustle.ug). It gives you a sleek link in bio with:
1. Instant MTN / Airtel MoMo checkout (stops ghosting — they pay upfront).
2. Auto-calculates Kampala Boda fees (Ntinda, Kololo, Naalya, Kira, etc.).
3. 1-Click WhatsApp dispatch to your Boda guy.

Here is a 30-sec demo of how your shop would look: [Link]

I can set yours up for free today in 2 mins if you want to try it on your next drop?`;

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8 space-y-8">
      
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-purple-900/60 via-indigo-900/40 to-[#12141C] p-6 sm:p-8 rounded-3xl border border-purple-500/30 space-y-3">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-yellow-400/20 text-yellow-300 text-xs font-bold border border-yellow-400/30">
          <Flame className="w-3.5 h-3.5 fill-yellow-400 text-yellow-400" />
          <span>The Zero-Shilling Launch Playbook</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-black text-white">
          How to Sign Up 50 Paying Youth Vendors in Kampala in 14 Days
        </h1>
        <p className="text-xs sm:text-sm text-gray-300 max-w-2xl leading-relaxed">
          You don't need money for Facebook ads. Ugandan youth live on TikTok and WhatsApp. Here is the exact guerrilla strategy to build a million-shilling monthly recurring software business.
        </p>
      </div>

      {/* Interactive Revenue Calculator */}
      <div className="bg-[#12141C] border border-gray-800 rounded-3xl p-6 sm:p-8 space-y-6">
        <div className="flex items-center gap-2">
          <DollarSign className="w-5 h-5 text-emerald-400" />
          <h3 className="text-base font-bold text-white">Interactive SaaS Revenue Projection (UGX)</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-4 text-xs">
            <div>
              <div className="flex justify-between font-semibold text-gray-300 mb-1">
                <span>Active Youth Stores on Platform:</span>
                <span className="text-purple-400 font-mono font-bold text-sm">{storeCount} stores</span>
              </div>
              <input
                type="range"
                min={5}
                max={200}
                step={5}
                value={storeCount}
                onChange={(e) => setStoreCount(parseInt(e.target.value, 10))}
                className="w-full accent-purple-500 bg-gray-800 rounded-lg cursor-pointer"
              />
            </div>

            <div>
              <div className="flex justify-between font-semibold text-gray-300 mb-1">
                <span>Avg Weekly Sales per Store:</span>
                <span className="text-purple-400 font-mono font-bold text-sm">{formatUGX(avgWeeklySales)}</span>
              </div>
              <input
                type="range"
                min={100000}
                max={1500000}
                step={50000}
                value={avgWeeklySales}
                onChange={(e) => setAvgWeeklySales(parseInt(e.target.value, 10))}
                className="w-full accent-purple-500 bg-gray-800 rounded-lg cursor-pointer"
              />
            </div>

            <div>
              <div className="flex justify-between font-semibold text-gray-300 mb-1">
                <span>Platform Transaction Cut:</span>
                <span className="text-yellow-400 font-mono font-bold text-sm">{takeRate}%</span>
              </div>
              <input
                type="range"
                min={2.0}
                max={5.0}
                step={0.5}
                value={takeRate}
                onChange={(e) => setTakeRate(parseFloat(e.target.value))}
                className="w-full accent-yellow-500 bg-gray-800 rounded-lg cursor-pointer"
              />
            </div>
          </div>

          {/* Result Card */}
          <div className="bg-[#171924] p-5 rounded-2xl border border-purple-500/20 flex flex-col justify-between space-y-4">
            <div className="space-y-2">
              <span className="text-[11px] uppercase tracking-wider font-bold text-purple-400">
                Your Monthly Recurring Income:
              </span>
              <h2 className="text-2xl sm:text-3xl font-black text-emerald-400 font-mono">
                {formatUGX(Math.round(monthlyPlatformRevenue))} / month
              </h2>
              <p className="text-xs text-gray-400">
                Weekly GMV Processed: <span className="font-mono text-white font-bold">{formatUGX(totalWeeklyVolume)}</span>
              </p>
            </div>

            <div className="p-3 bg-black/40 rounded-xl border border-gray-800 text-[11px] text-gray-300">
              💡 At only 50 stores doing 2 drops a week, you make over <span className="text-yellow-400 font-bold">UGX 2,800,000 / month</span> in pure automated MoMo fee splits.
            </div>
          </div>
        </div>
      </div>

      {/* 3-Step Execution Plan */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        
        {/* Step 1 */}
        <div className="bg-[#12141C] p-5 rounded-2xl border border-gray-800 space-y-3">
          <div className="w-8 h-8 rounded-xl bg-purple-500/20 border border-purple-500/30 flex items-center justify-center text-purple-300 font-black text-sm">
            1
          </div>
          <h3 className="text-sm font-bold text-white">Scout 30 TikTok Sellers</h3>
          <p className="text-xs text-gray-400 leading-relaxed">
            Open TikTok and search <span className="text-purple-300 font-mono">#kampalathrift</span>, <span className="text-purple-300 font-mono">#ugandabusiness</span>, and <span className="text-purple-300 font-mono">#kampalasneakers</span>. Find sellers with 1k–20k followers who have WhatsApp links in their bio.
          </p>
        </div>

        {/* Step 2 */}
        <div className="bg-[#12141C] p-5 rounded-2xl border border-gray-800 space-y-3">
          <div className="w-8 h-8 rounded-xl bg-yellow-500/20 border border-yellow-500/30 flex items-center justify-center text-yellow-300 font-black text-sm">
            2
          </div>
          <h3 className="text-sm font-bold text-white">Pre-Build Their Store</h3>
          <p className="text-xs text-gray-400 leading-relaxed">
            Take 3 screenshots from their recent TikTok drop, upload them into HustleLink, and create <span className="text-yellow-300 font-mono">hustle.ug/@theirsellerhandle</span> in 60 seconds before you even message them.
          </p>
        </div>

        {/* Step 3 */}
        <div className="bg-[#12141C] p-5 rounded-2xl border border-gray-800 space-y-3">
          <div className="w-8 h-8 rounded-xl bg-emerald-500/20 border border-emerald-500/30 flex items-center justify-center text-emerald-300 font-black text-sm">
            3
          </div>
          <h3 className="text-sm font-bold text-white">Send The WhatsApp Pitch</h3>
          <p className="text-xs text-gray-400 leading-relaxed">
            Send them their completed live link. When they see their own clothes with MoMo checkout and Boda delivery already configured, their jaw drops and they put it in their bio immediately.
          </p>
        </div>

      </div>

      {/* Copy-Paste Outreach Script Box */}
      <div className="bg-[#12141C] border border-gray-800 rounded-3xl p-6 space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-bold text-white flex items-center gap-2">
            <MessageCircle className="w-4 h-4 text-[#25D366]" />
            The High-Converting WhatsApp Outreach Script
          </h3>

          <button
            onClick={() => {
              navigator.clipboard.writeText(PITCH_SCRIPT);
              setCopiedPitch(true);
              setTimeout(() => setCopiedPitch(false), 2000);
            }}
            className="flex items-center gap-1.5 px-3 py-1 bg-[#1e2230] hover:bg-gray-800 text-gray-200 rounded-lg text-xs font-semibold border border-gray-700 transition-colors"
          >
            {copiedPitch ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
            <span>{copiedPitch ? 'Copied!' : 'Copy Script'}</span>
          </button>
        </div>

        <div className="p-4 bg-[#0B0D13] rounded-2xl border border-gray-800 text-xs font-mono text-gray-300 leading-relaxed whitespace-pre-wrap">
          {PITCH_SCRIPT}
        </div>
      </div>

    </div>
  );
}
