import React, { useState } from 'react';
import { 
  Store, 
  ArrowRight, 
  ShieldCheck, 
  Upload, 
  Building2,
  CheckCircle2,
  Sparkles
} from 'lucide-react';
import { STORE_CATEGORIES } from '../data/categories';
import confetti from 'canvas-confetti';

export default function StoreCreatorWizard({ onStoreCreated }) {
  const [storeName, setStoreName] = useState('');
  const [handle, setHandle] = useState('');
  const [category, setCategory] = useState(STORE_CATEGORIES[0]);
  const [tagline, setTagline] = useState('');
  const [whatsappNumber, setWhatsappNumber] = useState('');
  const [physicalAddress, setPhysicalAddress] = useState('');
  const [pickupLocation, setPickupLocation] = useState('');
  const [momoNumber, setMomoNumber] = useState('');
  const [momoName, setMomoName] = useState('');
  const [momoNetwork, setMomoNetwork] = useState('MTN');
  const [logoUrl, setLogoUrl] = useState('');
  const [currency, setCurrency] = useState('UGX');

  // Handle Logo Upload
  const handleLogoUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setLogoUrl(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleCreateStoreSubmit = (e) => {
    e.preventDefault();
    if (!storeName || !handle) {
      alert('Please enter your store name and custom store handle.');
      return;
    }

    const cleanHandle = handle.toLowerCase().replace(/[^a-z0-9_]/g, '');

    const newStore = {
      id: 'store-' + Date.now(),
      name: storeName,
      handle: cleanHandle,
      tagline: tagline || `Official ${category} store in Kampala. Order online with instant delivery.`,
      category: category,
      logoText: storeName.slice(0, 2).toUpperCase(),
      logoBg: '#059669',
      logoUrl: logoUrl || '',
      bannerUrl: '',
      whatsappNumber: whatsappNumber.replace(/[^0-9]/g, '') || '256700000000',
      contactEmail: '',
      momoNumber: momoNumber || '',
      momoAccountName: momoName || storeName.toUpperCase(),
      momoNetwork: momoNetwork,
      physicalAddress: physicalAddress || 'Kampala, Uganda',
      pickupLocation: pickupLocation || 'Main Store Stage, Kampala',
      currency: currency,
      instagram: `@${cleanHandle}`,
      tiktok: `@${cleanHandle}`,
      verified: true,
      published: true,
    };

    confetti({
      particleCount: 90,
      spread: 70,
      origin: { y: 0.5 }
    });

    onStoreCreated(newStore);
  };

  return (
    <div className="w-full max-w-2xl mx-auto px-3 sm:px-6 py-6 sm:py-10">
      <div className="bg-[#161B22] border border-[#30363D] rounded-xl p-5 sm:p-8 shadow-xl space-y-6">
        
        {/* Header */}
        <div className="border-b border-[#21262D] pb-4 space-y-1">
          <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-950/60 text-emerald-400 text-[11px] font-semibold border border-emerald-800">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Create your store in 60 seconds</span>
          </div>
          <h1 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
            Register Your Brand Storefront
          </h1>
          <p className="text-xs text-slate-400">
            Sell to customers anywhere in Uganda with automated MTN/Airtel MoMo collections and courier dispatch.
          </p>
        </div>

        <form onSubmit={handleCreateStoreSubmit} className="space-y-5 text-xs">
          
          {/* Section 1: Store Basics */}
          <div className="space-y-3">
            <h3 className="text-xs font-bold text-slate-200 uppercase tracking-wider">
              1. Brand Identity & Profile
            </h3>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-slate-300 font-semibold mb-1">Store / Business Name *</label>
                <input
                  type="text"
                  placeholder="e.g. Kampala Home & Living, Pearl Kicks"
                  value={storeName}
                  onChange={(e) => {
                    setStoreName(e.target.value);
                    if (!handle) {
                      setHandle(e.target.value.toLowerCase().replace(/\s+/g, '_'));
                    }
                  }}
                  className="w-full bg-[#0D1117] border border-[#30363D] rounded-lg px-3 py-2 text-white focus:outline-none focus:border-slate-500"
                  required
                />
              </div>

              <div>
                <label className="block text-slate-300 font-semibold mb-1">Public Store Link *</label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-slate-500 font-mono text-xs">
                    hustlelink.ug/@
                  </span>
                  <input
                    type="text"
                    placeholder="brandname"
                    value={handle}
                    onChange={(e) => setHandle(e.target.value.replace(/[^a-zA-Z0-9_]/g, ''))}
                    className="w-full bg-[#0D1117] border border-[#30363D] rounded-lg pl-28 pr-3 py-2 text-emerald-400 font-mono focus:outline-none focus:border-slate-500"
                    required
                  />
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-slate-300 font-semibold mb-1">Primary Business Category *</label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full bg-[#0D1117] border border-[#30363D] rounded-lg px-3 py-2 text-white focus:outline-none focus:border-slate-500"
                >
                  {STORE_CATEGORIES.map((cat) => (
                    <option key={cat} value={cat}>{cat}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-slate-300 font-semibold mb-1">Store Currency</label>
                <select
                  value={currency}
                  onChange={(e) => setCurrency(e.target.value)}
                  className="w-full bg-[#0D1117] border border-[#30363D] rounded-lg px-3 py-2 text-white focus:outline-none focus:border-slate-500"
                >
                  <option value="UGX">UGX — Ugandan Shillings</option>
                  <option value="USD">USD — US Dollars</option>
                  <option value="KES">KES — Kenyan Shillings</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-slate-300 font-semibold mb-1">Store Tagline / Bio</label>
              <input
                type="text"
                placeholder="Brief description of what you sell and delivery speed..."
                value={tagline}
                onChange={(e) => setTagline(e.target.value)}
                className="w-full bg-[#0D1117] border border-[#30363D] rounded-lg px-3 py-2 text-white focus:outline-none focus:border-slate-500"
              />
            </div>

            {/* Logo upload */}
            <div className="p-3 bg-[#0D1117] rounded-lg border border-[#30363D] space-y-2">
              <label className="block text-slate-300 font-semibold">Store Brand Logo (Upload or Paste URL):</label>
              <div className="flex items-center gap-3">
                {logoUrl ? (
                  <img src={logoUrl} alt="Logo preview" className="w-12 h-12 rounded-lg object-cover border border-[#30363D]" />
                ) : (
                  <div className="w-12 h-12 rounded-lg bg-[#161B22] border border-[#30363D] flex items-center justify-center font-bold text-white">
                    {storeName ? storeName.slice(0, 2).toUpperCase() : 'ST'}
                  </div>
                )}
                <div className="flex-1 space-y-1">
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleLogoUpload}
                    className="text-xs text-slate-400 file:mr-2 file:py-1 file:px-2.5 file:rounded file:border-0 file:text-xs file:bg-[#21262D] file:text-slate-200 hover:file:bg-[#30363D] cursor-pointer"
                  />
                  <input
                    type="text"
                    placeholder="Or paste direct image URL..."
                    value={logoUrl}
                    onChange={(e) => setLogoUrl(e.target.value)}
                    className="w-full bg-[#161B22] border border-[#30363D] rounded px-2 py-1 text-[11px] text-white"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Section 2: Contact & Location */}
          <div className="space-y-3 pt-3 border-t border-[#21262D]">
            <h3 className="text-xs font-bold text-slate-200 uppercase tracking-wider">
              2. Contact & Physical Location
            </h3>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-slate-300 font-semibold mb-1">WhatsApp Customer Support Phone *</label>
                <input
                  type="tel"
                  placeholder="256782000000"
                  value={whatsappNumber}
                  onChange={(e) => setWhatsappNumber(e.target.value)}
                  className="w-full bg-[#0D1117] border border-[#30363D] rounded-lg px-3 py-2 text-white font-mono"
                  required
                />
              </div>

              <div>
                <label className="block text-slate-300 font-semibold mb-1">Physical Address / Landmark</label>
                <input
                  type="text"
                  placeholder="e.g. Plot 12, Kampala Road, City Centre"
                  value={physicalAddress}
                  onChange={(e) => setPhysicalAddress(e.target.value)}
                  className="w-full bg-[#0D1117] border border-[#30363D] rounded-lg px-3 py-2 text-white"
                />
              </div>
            </div>

            <div>
              <label className="block text-slate-300 font-semibold mb-1">Free Pickup Collection Stage / Location</label>
              <input
                type="text"
                placeholder="e.g. Ntinda Shopping Centre Stage / Shop Front"
                value={pickupLocation}
                onChange={(e) => setPickupLocation(e.target.value)}
                className="w-full bg-[#0D1117] border border-[#30363D] rounded-lg px-3 py-2 text-white"
              />
            </div>
          </div>

          {/* Section 3: Mobile Money Settlement */}
          <div className="space-y-3 pt-3 border-t border-[#21262D]">
            <h3 className="text-xs font-bold text-slate-200 uppercase tracking-wider">
              3. Settlement Mobile Money Details
            </h3>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-slate-300 font-semibold mb-1">Settlement MoMo Phone Number</label>
                <input
                  type="tel"
                  placeholder="0782 000 000"
                  value={momoNumber}
                  onChange={(e) => setMomoNumber(e.target.value)}
                  className="w-full bg-[#0D1117] border border-[#30363D] rounded-lg px-3 py-2 text-white font-mono"
                />
              </div>

              <div>
                <label className="block text-slate-300 font-semibold mb-1">Registered Account Name</label>
                <input
                  type="text"
                  placeholder="e.g. KAMPALA RETAIL LTD"
                  value={momoName}
                  onChange={(e) => setMomoName(e.target.value)}
                  className="w-full bg-[#0D1117] border border-[#30363D] rounded-lg px-3 py-2 text-white"
                />
              </div>
            </div>
          </div>

          <button
            type="submit"
            className="w-full py-3 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs rounded-lg transition-colors flex items-center justify-center gap-2 shadow-lg"
          >
            <span>Launch Your Store</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </form>

      </div>
    </div>
  );
}
