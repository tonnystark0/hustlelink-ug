import React, { useState } from 'react';
import { 
  ShoppingBag, 
  Store, 
  LayoutDashboard, 
  PlusCircle, 
  Copy, 
  Check,
  Database,
  Menu,
  X,
  Sparkles,
  ArrowRight
} from 'lucide-react';
import DatabaseSettingsModal from './DatabaseSettingsModal';

export default function Navbar({ 
  currentView, 
  setCurrentView, 
  cartCount, 
  onOpenCart, 
  activeStore, 
  stores, 
  setActiveStore,
  isCloudConnected,
  onSaveDatabaseKeys
}) {
  const [copiedLink, setCopiedLink] = useState(false);
  const [isDbModalOpen, setIsDbModalOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const handleCopyStoreLink = () => {
    const fullUrl = `${window.location.origin}/#store/${activeStore.handle}`;
    navigator.clipboard.writeText(fullUrl);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2500);
  };

  const navTo = (view) => {
    setCurrentView(view);
    setIsMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 w-full border-b border-[#21262D] bg-[#161B22]/95 backdrop-blur-md">
      
      {/* Top Banner (Shopify Style Brand Callout) */}
      <div className="bg-[#0D1117] border-b border-[#21262D] px-3 py-1.5 text-center text-xs text-slate-300 flex items-center justify-center gap-2">
        <span className="font-semibold text-emerald-400">Launch your brand online in Uganda:</span>
        <button 
          onClick={() => navTo('create-store')}
          className="font-bold text-white hover:text-emerald-400 underline flex items-center gap-1"
        >
          Create your own store <ArrowRight className="w-3 h-3" />
        </button>
      </div>

      <div className="max-w-7xl mx-auto px-3 sm:px-6">
        <div className="flex items-center justify-between h-14 sm:h-16 gap-2">
          
          {/* Brand Logo & Merchant Switcher */}
          <div className="flex items-center gap-2 sm:gap-3 min-w-0">
            <div 
              onClick={() => navTo('dashboard')}
              className="flex items-center gap-2 cursor-pointer shrink-0"
            >
              <div className="w-8 h-8 rounded-lg bg-emerald-600 flex items-center justify-center font-bold text-white shadow-sm">
                <Store className="w-4 h-4" />
              </div>
              <div className="hidden xs:block">
                <span className="font-bold text-sm text-white tracking-tight">HustleLink</span>
              </div>
            </div>

            {/* Active Store Badge / Picker */}
            <div className="flex items-center bg-[#0D1117] border border-[#30363D] rounded-lg px-2 py-1 max-w-[130px] sm:max-w-[200px]">
              <span className="w-2 h-2 rounded-full bg-emerald-400 shrink-0 mr-1.5"></span>
              <select
                value={activeStore.id}
                onChange={(e) => {
                  const found = stores.find(s => s.id === e.target.value);
                  if (found) setActiveStore(found);
                }}
                className="bg-transparent text-xs text-slate-200 font-medium truncate focus:outline-none cursor-pointer w-full"
              >
                {stores.map(s => (
                  <option key={s.id} value={s.id} className="bg-[#161B22] text-white">
                    {s.name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Desktop Navigation Tabs (Never Overlaps) */}
          <nav className="hidden md:flex items-center gap-1 bg-[#0D1117] p-1 rounded-lg border border-[#30363D]">
            <button
              onClick={() => navTo('storefront')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-semibold transition-all ${
                currentView === 'storefront'
                  ? 'bg-[#21262D] text-white shadow-sm border border-[#30363D]'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-[#161B22]'
              }`}
            >
              <Store className="w-3.5 h-3.5 text-emerald-400" />
              <span>Live Storefront</span>
            </button>

            <button
              onClick={() => navTo('dashboard')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-semibold transition-all ${
                currentView === 'dashboard'
                  ? 'bg-[#21262D] text-white shadow-sm border border-[#30363D]'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-[#161B22]'
              }`}
            >
              <LayoutDashboard className="w-3.5 h-3.5 text-blue-400" />
              <span>Dashboard</span>
            </button>

            <button
              onClick={() => navTo('create-store')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-bold transition-all ${
                currentView === 'create-store'
                  ? 'bg-emerald-600 text-white'
                  : 'text-emerald-400 hover:bg-emerald-950/40'
              }`}
            >
              <PlusCircle className="w-3.5 h-3.5" />
              <span>Create Store</span>
            </button>
          </nav>

          {/* Right Action Icons */}
          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            
            {/* Database Cloud Pill */}
            <button
              onClick={() => setIsDbModalOpen(true)}
              className={`hidden sm:flex items-center gap-1.5 px-2.5 py-1.5 rounded-md text-xs font-medium border transition-colors ${
                isCloudConnected
                  ? 'bg-emerald-950/50 text-emerald-400 border-emerald-800'
                  : 'bg-[#0D1117] text-slate-400 border-[#30363D] hover:text-slate-200'
              }`}
              title="Supabase Database Settings"
            >
              <Database className="w-3.5 h-3.5" />
              <span className="hidden lg:inline">{isCloudConnected ? 'Cloud DB' : 'Connect DB'}</span>
            </button>

            {/* Copy Store Link Button */}
            <button
              onClick={handleCopyStoreLink}
              className="hidden sm:flex items-center gap-1 px-2.5 py-1.5 bg-[#0D1117] hover:bg-[#21262D] text-slate-300 text-xs font-medium rounded-md border border-[#30363D]"
              title="Copy your store link"
            >
              {copiedLink ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
              <span className="hidden md:inline">{copiedLink ? 'Copied' : 'Link'}</span>
            </button>

            {/* Shopping Bag Button */}
            {currentView === 'storefront' && (
              <button
                onClick={onOpenCart}
                className="relative flex items-center gap-1.5 bg-emerald-600 hover:bg-emerald-500 text-white px-3 py-1.5 rounded-lg text-xs font-bold shadow-sm transition-transform active:scale-95"
              >
                <ShoppingBag className="w-4 h-4" />
                <span>Bag</span>
                {cartCount > 0 && (
                  <span className="bg-white text-emerald-900 text-[10px] font-black px-1.5 py-0.2 rounded-full ml-0.5">
                    {cartCount}
                  </span>
                )}
              </button>
            )}

            {/* Mobile Menu Toggle Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden p-1.5 rounded-lg text-slate-300 hover:text-white bg-[#0D1117] border border-[#30363D]"
              aria-label="Toggle navigation"
            >
              {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer Menu (Never overflows or overlaps) */}
      {isMobileMenuOpen && (
        <div className="md:hidden border-t border-[#21262D] bg-[#161B22] px-4 py-3 space-y-2 animate-in slide-in-from-top-2">
          <button
            onClick={() => navTo('storefront')}
            className={`w-full flex items-center justify-between p-2.5 rounded-lg text-xs font-semibold ${
              currentView === 'storefront' ? 'bg-emerald-600 text-white' : 'bg-[#0D1117] text-slate-300'
            }`}
          >
            <div className="flex items-center gap-2">
              <Store className="w-4 h-4" />
              <span>Customer Storefront</span>
            </div>
            <span className="text-[10px] opacity-80">View Store</span>
          </button>

          <button
            onClick={() => navTo('dashboard')}
            className={`w-full flex items-center justify-between p-2.5 rounded-lg text-xs font-semibold ${
              currentView === 'dashboard' ? 'bg-emerald-600 text-white' : 'bg-[#0D1117] text-slate-300'
            }`}
          >
            <div className="flex items-center gap-2">
              <LayoutDashboard className="w-4 h-4" />
              <span>Merchant Dashboard</span>
            </div>
            <span className="text-[10px] opacity-80">Manage Orders & Products</span>
          </button>

          <button
            onClick={() => navTo('create-store')}
            className={`w-full flex items-center justify-between p-2.5 rounded-lg text-xs font-bold ${
              currentView === 'create-store' ? 'bg-emerald-600 text-white' : 'bg-emerald-950/40 text-emerald-400 border border-emerald-800'
            }`}
          >
            <div className="flex items-center gap-2">
              <PlusCircle className="w-4 h-4" />
              <span>Create Your Own Store</span>
            </div>
            <span className="text-[10px]">Start Free &rarr;</span>
          </button>

          <div className="pt-2 border-t border-[#21262D] flex items-center justify-between gap-2">
            <button
              onClick={() => {
                handleCopyStoreLink();
                setIsMobileMenuOpen(false);
              }}
              className="flex-1 py-2 bg-[#0D1117] text-slate-300 rounded-lg text-xs font-medium border border-[#30363D] flex items-center justify-center gap-1.5"
            >
              <Copy className="w-3.5 h-3.5" />
              <span>Copy Store Link</span>
            </button>

            <button
              onClick={() => {
                setIsDbModalOpen(true);
                setIsMobileMenuOpen(false);
              }}
              className="py-2 px-3 bg-[#0D1117] text-slate-300 rounded-lg text-xs font-medium border border-[#30363D] flex items-center justify-center gap-1.5"
            >
              <Database className="w-3.5 h-3.5" />
              <span>DB</span>
            </button>
          </div>
        </div>
      )}

      {/* Database Modal */}
      <DatabaseSettingsModal 
        isOpen={isDbModalOpen} 
        onClose={() => setIsDbModalOpen(false)}
        onSaveKeys={onSaveDatabaseKeys}
      />

    </header>
  );
}
