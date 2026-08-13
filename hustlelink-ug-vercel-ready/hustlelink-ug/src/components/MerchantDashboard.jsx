import React, { useState } from 'react';
import { 
  TrendingUp, 
  ShoppingBag, 
  Wallet, 
  Plus, 
  Truck, 
  MessageCircle, 
  CheckCircle2, 
  Search, 
  Trash2, 
  Edit3, 
  Settings, 
  Layers, 
  Store, 
  ExternalLink,
  Upload,
  Image as ImageIcon,
  Copy,
  Check,
  Building2,
  FileText,
  DollarSign,
  ArrowRight
} from 'lucide-react';
import { formatCurrency, generateCourierDispatchMessage, generateWhatsAppOrderMessage } from '../utils/helpers';
import { STORE_CATEGORIES } from '../data/categories';

export default function MerchantDashboard({ 
  activeStore, 
  setActiveStore,
  products, 
  setProducts, 
  orders, 
  setOrders, 
  deliveryZones,
  setDeliveryZones
}) {
  const [activeTab, setActiveTab] = useState('orders'); // 'orders', 'products', 'profile', 'delivery'
  const [orderFilter, setOrderFilter] = useState('all');
  const [isAddProductOpen, setIsAddProductOpen] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);

  // Edit Store Profile Form State
  const [editName, setEditName] = useState(activeStore.name);
  const [editHandle, setEditHandle] = useState(activeStore.handle);
  const [editTagline, setEditTagline] = useState(activeStore.tagline || '');
  const [editCategory, setEditCategory] = useState(activeStore.category);
  const [editWhatsApp, setEditWhatsApp] = useState(activeStore.whatsappNumber || '');
  const [editMomoNumber, setEditMomoNumber] = useState(activeStore.momoNumber || '');
  const [editMomoName, setEditMomoName] = useState(activeStore.momoAccountName || '');
  const [editAddress, setEditAddress] = useState(activeStore.physicalAddress || '');
  const [editPickup, setEditPickup] = useState(activeStore.pickupLocation || '');
  const [editLogoUrl, setEditLogoUrl] = useState(activeStore.logoUrl || '');
  const [saveSuccess, setSaveSuccess] = useState(false);

  // New Product Form State
  const [prodTitle, setProdTitle] = useState('');
  const [prodCategory, setProdCategory] = useState(activeStore.category || STORE_CATEGORIES[0]);
  const [prodPrice, setProdPrice] = useState('');
  const [prodOriginalPrice, setProdOriginalPrice] = useState('');
  const [prodStock, setProdStock] = useState('10');
  const [prodSizes, setProdSizes] = useState('');
  const [prodDescription, setProdDescription] = useState('');
  const [prodImageUrl, setProdImageUrl] = useState('');
  const [prodBadge, setProdBadge] = useState('In Stock');

  // Handle local file upload for product image
  const handleProductImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setProdImageUrl(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  // Handle store logo upload
  const handleStoreLogoUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setEditLogoUrl(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  // Metrics
  const grossRevenue = orders.reduce((sum, o) => sum + (o.status === 'paid' ? o.total : 0), 0);
  const totalOrdersCount = orders.length;
  const pendingOrders = orders.filter(o => o.status === 'paid' || o.status === 'pending').length;

  // Add Product
  const handleCreateProduct = (e) => {
    e.preventDefault();
    if (!prodTitle || !prodPrice) {
      alert('Please enter product title and price.');
      return;
    }

    const newProduct = {
      id: 'prod-' + Date.now(),
      storeId: activeStore.id,
      title: prodTitle,
      category: prodCategory,
      price: parseInt(prodPrice, 10),
      originalPrice: prodOriginalPrice ? parseInt(prodOriginalPrice, 10) : null,
      stock: parseInt(prodStock, 10) || 1,
      badge: prodBadge,
      image: prodImageUrl || '',
      zoomImages: prodImageUrl ? [prodImageUrl] : [],
      sizes: prodSizes ? prodSizes.split(',').map(s => s.trim()).filter(Boolean) : [],
      description: prodDescription || '',
      isActive: true,
    };

    setProducts([newProduct, ...products]);
    setIsAddProductOpen(false);
    // Reset
    setProdTitle('');
    setProdPrice('');
    setProdOriginalPrice('');
    setProdSizes('');
    setProdDescription('');
    setProdImageUrl('');
  };

  // Delete product
  const handleDeleteProduct = (id) => {
    if (confirm('Delete this product from your store catalog?')) {
      setProducts(products.filter(p => p.id !== id));
    }
  };

  // Update order status
  const handleUpdateOrderStatus = (orderId, newStatus) => {
    setOrders(orders.map(o => o.id === orderId ? { ...o, status: newStatus } : o));
  };

  // Save Store Settings
  const handleSaveStoreProfile = (e) => {
    e.preventDefault();
    const updatedStore = {
      ...activeStore,
      name: editName,
      handle: editHandle.toLowerCase().replace(/[^a-z0-9_]/g, ''),
      tagline: editTagline,
      category: editCategory,
      whatsappNumber: editWhatsApp.replace(/[^0-9]/g, ''),
      momoNumber: editMomoNumber,
      momoAccountName: editMomoName,
      physicalAddress: editAddress,
      pickupLocation: editPickup,
      logoUrl: editLogoUrl,
    };

    setActiveStore(updatedStore);
    setSaveSuccess(true);
    setTimeout(() => setSaveSuccess(false), 3000);
  };

  const filteredOrders = orders.filter(o => {
    if (orderFilter === 'all') return true;
    return o.status === orderFilter;
  });

  return (
    <div className="w-full max-w-full overflow-x-hidden max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-6">
      
      {/* Top Merchant Summary Banner */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-[#161B22] p-4 sm:p-5 rounded-xl border border-[#30363D]">
        <div className="flex items-center gap-3 min-w-0">
          {activeStore.logoUrl ? (
            <img src={activeStore.logoUrl} alt={activeStore.name} className="w-12 h-12 rounded-lg object-cover border border-[#30363D] shrink-0" />
          ) : (
            <div 
              className="w-12 h-12 rounded-lg flex items-center justify-center font-bold text-white text-base border border-[#30363D] shrink-0"
              style={{ backgroundColor: activeStore.logoBg || '#059669' }}
            >
              {activeStore.logoText || activeStore.name.slice(0, 2).toUpperCase()}
            </div>
          )}
          <div className="min-w-0">
            <h1 className="text-base font-bold text-white truncate">{activeStore.name}</h1>
            <p className="text-xs text-slate-400 font-mono truncate">
              Link: <span className="text-emerald-400">hustlelink.ug/@{activeStore.handle}</span>
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setIsAddProductOpen(true)}
            className="flex-1 md:flex-none flex items-center justify-center gap-1.5 px-3.5 py-2 bg-emerald-600 hover:bg-emerald-500 text-white rounded-lg text-xs font-semibold transition-colors"
          >
            <Plus className="w-4 h-4" />
            <span>Add Product</span>
          </button>

          <button
            onClick={() => {
              const url = `${window.location.origin}/#store/${activeStore.handle}`;
              navigator.clipboard.writeText(url);
              setCopiedLink(true);
              setTimeout(() => setCopiedLink(false), 2000);
            }}
            className="flex items-center gap-1.5 px-3 py-2 bg-[#0D1117] hover:bg-[#21262D] text-slate-300 rounded-lg text-xs font-semibold border border-[#30363D] transition-colors"
          >
            {copiedLink ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
            <span>{copiedLink ? 'Copied!' : 'Copy Link'}</span>
          </button>
        </div>
      </div>

      {/* Metrics Row (Responsive 2 cols on mobile, 4 on desktop) */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-4">
        
        <div className="bg-[#161B22] p-3.5 sm:p-4 rounded-xl border border-[#30363D] space-y-1">
          <span className="text-xs text-slate-400 font-medium">Sales Volume</span>
          <h3 className="text-base sm:text-xl font-bold text-white font-mono truncate">{formatCurrency(grossRevenue, activeStore.currency)}</h3>
          <p className="text-[11px] text-emerald-400 font-medium">MoMo Settled</p>
        </div>

        <div className="bg-[#161B22] p-3.5 sm:p-4 rounded-xl border border-[#30363D] space-y-1">
          <span className="text-xs text-slate-400 font-medium">Total Orders</span>
          <h3 className="text-base sm:text-xl font-bold text-white font-mono">{totalOrdersCount}</h3>
          <p className="text-[11px] text-slate-400">{pendingOrders} pending</p>
        </div>

        <div className="bg-[#161B22] p-3.5 sm:p-4 rounded-xl border border-[#30363D] space-y-1">
          <span className="text-xs text-slate-400 font-medium">Active Catalog</span>
          <h3 className="text-base sm:text-xl font-bold text-white font-mono">{products.length} Items</h3>
          <p className="text-[11px] text-slate-400">Published online</p>
        </div>

        <div className="bg-[#161B22] p-3.5 sm:p-4 rounded-xl border border-[#30363D] space-y-1">
          <span className="text-xs text-slate-400 font-medium">Settlement MoMo</span>
          <h3 className="text-xs sm:text-sm font-bold text-white font-mono truncate">{activeStore.momoNumber || 'Not set'}</h3>
          <p className="text-[11px] text-slate-400 truncate">{activeStore.momoAccountName || activeStore.momoNetwork}</p>
        </div>

      </div>

      {/* Navigation Tabs */}
      <div className="flex items-center gap-1 border-b border-[#21262D] pb-2 overflow-x-auto scrollbar-none">
        <button
          onClick={() => setActiveTab('orders')}
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-semibold whitespace-nowrap transition-colors ${
            activeTab === 'orders'
              ? 'bg-[#21262D] text-white border border-[#30363D]'
              : 'text-slate-400 hover:text-white'
          }`}
        >
          <ShoppingBag className="w-3.5 h-3.5 text-emerald-400" />
          <span>Orders ({orders.length})</span>
        </button>

        <button
          onClick={() => setActiveTab('products')}
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-semibold whitespace-nowrap transition-colors ${
            activeTab === 'products'
              ? 'bg-[#21262D] text-white border border-[#30363D]'
              : 'text-slate-400 hover:text-white'
          }`}
        >
          <Layers className="w-3.5 h-3.5 text-blue-400" />
          <span>Products ({products.length})</span>
        </button>

        <button
          onClick={() => setActiveTab('profile')}
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-semibold whitespace-nowrap transition-colors ${
            activeTab === 'profile'
              ? 'bg-[#21262D] text-white border border-[#30363D]'
              : 'text-slate-400 hover:text-white'
          }`}
        >
          <Settings className="w-3.5 h-3.5 text-slate-400" />
          <span>Store Settings & Profile</span>
        </button>

        <button
          onClick={() => setActiveTab('delivery')}
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-semibold whitespace-nowrap transition-colors ${
            activeTab === 'delivery'
              ? 'bg-[#21262D] text-white border border-[#30363D]'
              : 'text-slate-400 hover:text-white'
          }`}
        >
          <Truck className="w-3.5 h-3.5 text-amber-400" />
          <span>Delivery Rates</span>
        </button>
      </div>

      {/* TAB 1: ORDERS */}
      {activeTab === 'orders' && (
        <div className="space-y-4">
          <div className="flex items-center justify-between flex-wrap gap-2">
            <div className="flex items-center gap-1 overflow-x-auto pb-1 sm:pb-0">
              {['all', 'paid', 'pending', 'dispatched', 'delivered'].map((f) => (
                <button
                  key={f}
                  onClick={() => setOrderFilter(f)}
                  className={`px-2.5 py-1 rounded text-xs font-medium uppercase tracking-wider whitespace-nowrap ${
                    orderFilter === f
                      ? 'bg-[#30363D] text-white font-bold'
                      : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  {f}
                </button>
              ))}
            </div>

            <span className="text-xs text-slate-400">{filteredOrders.length} orders</span>
          </div>

          <div className="space-y-3">
            {filteredOrders.map(order => (
              <div 
                key={order.id}
                className="bg-[#161B22] border border-[#30363D] rounded-xl p-3.5 sm:p-4 space-y-3"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-2.5 border-b border-[#21262D]">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="text-xs font-bold text-white font-mono">#{order.id}</span>
                    <span className="text-[11px] text-slate-400">{order.createdAt}</span>
                    <span className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded ${
                      order.status === 'paid'
                        ? 'bg-emerald-950 text-emerald-400 border border-emerald-800'
                        : order.status === 'pending'
                        ? 'bg-amber-950 text-amber-400 border border-amber-800'
                        : 'bg-blue-950 text-blue-400 border border-blue-800'
                    }`}>
                      {order.status}
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    {order.momoRef && (
                      <span className="text-[11px] font-mono text-slate-400 bg-[#0D1117] px-2 py-0.5 rounded border border-[#30363D]">
                        {order.momoRef}
                      </span>
                    )}
                    <span className="text-xs font-bold text-white font-mono">
                      {formatCurrency(order.total, activeStore.currency)}
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
                  <div>
                    <p className="text-[10px] text-slate-400 uppercase font-semibold">Customer</p>
                    <p className="font-bold text-white">{order.customerName}</p>
                    <p className="text-slate-300 font-mono">{order.customerPhone}</p>
                    <p className="text-slate-400">{order.deliveryAddress}</p>
                  </div>

                  <div>
                    <p className="text-[10px] text-slate-400 uppercase font-semibold">Items Ordered</p>
                    <div className="space-y-0.5">
                      {order.items.map((item, idx) => (
                        <p key={idx} className="text-slate-200">
                          {item.qty}x {item.title} {item.size ? `(${item.size})` : ''}
                        </p>
                      ))}
                      <p className="text-slate-400 pt-1 border-t border-[#21262D]">
                        Delivery: {formatCurrency(order.deliveryFee, activeStore.currency)}
                      </p>
                    </div>
                  </div>

                  <div className="space-y-2 flex flex-col justify-between">
                    <div>
                      <p className="text-[10px] text-slate-400 uppercase font-semibold mb-1">Status Update</p>
                      <select
                        value={order.status}
                        onChange={(e) => handleUpdateOrderStatus(order.id, e.target.value)}
                        className="w-full bg-[#0D1117] border border-[#30363D] rounded-md px-2 py-1 text-xs text-white"
                      >
                        <option value="pending">Pending Payment</option>
                        <option value="paid">Paid (Processing)</option>
                        <option value="dispatched">Dispatched to Courier</option>
                        <option value="delivered">Delivered / Completed</option>
                      </select>
                    </div>

                    <div className="flex gap-2">
                      <a
                        href={`https://wa.me/?text=${generateCourierDispatchMessage(order, activeStore)}`}
                        target="_blank"
                        rel="noreferrer"
                        className="flex-1 px-2.5 py-1.5 bg-[#0D1117] hover:bg-[#21262D] text-slate-200 border border-[#30363D] rounded-md text-xs font-medium flex items-center justify-center gap-1"
                      >
                        <Truck className="w-3 h-3 text-amber-400" />
                        <span>Dispatch Courier</span>
                      </a>

                      <a
                        href={`https://wa.me/${order.customerPhone.replace(/[^0-9]/g, '')}?text=${generateWhatsAppOrderMessage(order, activeStore)}`}
                        target="_blank"
                        rel="noreferrer"
                        className="px-2.5 py-1.5 bg-[#25D366]/15 hover:bg-[#25D366]/25 text-[#25D366] border border-[#25D366]/30 rounded-md text-xs font-medium flex items-center justify-center gap-1"
                      >
                        <MessageCircle className="w-3 h-3" />
                        <span>Chat Buyer</span>
                      </a>
                    </div>
                  </div>
                </div>

              </div>
            ))}

            {filteredOrders.length === 0 && (
              <div className="text-center py-12 text-slate-500 text-xs">
                No orders recorded under this status.
              </div>
            )}
          </div>
        </div>
      )}

      {/* TAB 2: PRODUCTS */}
      {activeTab === 'products' && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-white">Catalog Products ({products.length})</h3>
            <button
              onClick={() => setIsAddProductOpen(true)}
              className="flex items-center gap-1.5 px-3 py-1.5 bg-emerald-600 hover:bg-emerald-500 text-white rounded-lg text-xs font-semibold"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Add Product</span>
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {products.map(prod => (
              <div 
                key={prod.id}
                className="bg-[#161B22] border border-[#30363D] rounded-xl p-3 flex items-start gap-3 relative group"
              >
                {prod.image ? (
                  <img src={prod.image} alt={prod.title} className="w-16 h-16 rounded-lg object-cover bg-[#0D1117] shrink-0" />
                ) : (
                  <div className="w-16 h-16 rounded-lg bg-[#0D1117] border border-[#30363D] flex items-center justify-center text-slate-600 shrink-0">
                    <Store className="w-6 h-6 stroke-1" />
                  </div>
                )}

                <div className="flex-1 min-w-0 space-y-0.5 text-xs">
                  <span className="text-[10px] text-slate-400 font-medium uppercase">{prod.category}</span>
                  <h4 className="font-semibold text-white truncate">{prod.title}</h4>
                  <p className="font-bold text-white font-mono">{formatCurrency(prod.price, activeStore.currency)}</p>
                  <p className="text-[11px] text-slate-400">Stock: {prod.stock} units</p>
                </div>

                <button
                  onClick={() => handleDeleteProduct(prod.id)}
                  className="p-1 text-slate-500 hover:text-red-400 rounded transition-colors"
                  title="Remove Product"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 3: STORE PROFILE & SETTINGS */}
      {activeTab === 'profile' && (
        <div className="bg-[#161B22] border border-[#30363D] rounded-xl p-4 sm:p-6 space-y-5">
          <div className="flex items-center justify-between pb-3 border-b border-[#21262D]">
            <div>
              <h3 className="text-sm font-bold text-white">Store Identity & Settlement Details</h3>
              <p className="text-xs text-slate-400">Customize how your store appears to customers.</p>
            </div>
            {saveSuccess && (
              <span className="text-xs font-semibold text-emerald-400 flex items-center gap-1">
                <Check className="w-4 h-4" /> Settings Saved!
              </span>
            )}
          </div>

          <form onSubmit={handleSaveStoreProfile} className="space-y-4 text-xs">
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-slate-300 font-semibold mb-1">Store / Business Name:</label>
                <input
                  type="text"
                  value={editName}
                  onChange={(e) => setEditName(e.target.value)}
                  className="w-full bg-[#0D1117] border border-[#30363D] rounded-lg px-3 py-2 text-white focus:outline-none focus:border-slate-500"
                  required
                />
              </div>

              <div>
                <label className="block text-slate-300 font-semibold mb-1">Store Handle (Public URL):</label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-slate-500 font-mono text-xs">
                    hustlelink.ug/@
                  </span>
                  <input
                    type="text"
                    value={editHandle}
                    onChange={(e) => setEditHandle(e.target.value)}
                    className="w-full bg-[#0D1117] border border-[#30363D] rounded-lg pl-28 pr-3 py-2 text-white font-mono focus:outline-none focus:border-slate-500"
                    required
                  />
                </div>
              </div>
            </div>

            <div>
              <label className="block text-slate-300 font-semibold mb-1">Primary Business Category:</label>
              <select
                value={editCategory}
                onChange={(e) => setEditCategory(e.target.value)}
                className="w-full bg-[#0D1117] border border-[#30363D] rounded-lg px-3 py-2 text-white focus:outline-none focus:border-slate-500"
              >
                {STORE_CATEGORIES.map(cat => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-slate-300 font-semibold mb-1">Store Tagline / Bio:</label>
              <input
                type="text"
                value={editTagline}
                onChange={(e) => setEditTagline(e.target.value)}
                className="w-full bg-[#0D1117] border border-[#30363D] rounded-lg px-3 py-2 text-white focus:outline-none focus:border-slate-500"
              />
            </div>

            {/* Logo Upload */}
            <div className="p-3 bg-[#0D1117] rounded-lg border border-[#30363D] space-y-2">
              <label className="block text-slate-300 font-semibold">Store Brand Logo:</label>
              <div className="flex items-center gap-3">
                {editLogoUrl ? (
                  <img src={editLogoUrl} alt="Store logo" className="w-12 h-12 rounded-lg object-cover border border-[#30363D]" />
                ) : (
                  <div className="w-12 h-12 rounded-lg bg-[#161B22] border border-[#30363D] flex items-center justify-center font-bold text-white">
                    {editName.slice(0, 2).toUpperCase()}
                  </div>
                )}
                <div className="space-y-1 flex-1">
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleStoreLogoUpload}
                    className="text-xs text-slate-400 file:mr-2 file:py-1 file:px-2.5 file:rounded file:border-0 file:text-xs file:bg-[#21262D] file:text-slate-200 hover:file:bg-[#30363D] cursor-pointer"
                  />
                  <input
                    type="text"
                    placeholder="Or paste direct image URL..."
                    value={editLogoUrl}
                    onChange={(e) => setEditLogoUrl(e.target.value)}
                    className="w-full bg-[#161B22] border border-[#30363D] rounded px-2 py-1 text-[11px] text-white"
                  />
                </div>
              </div>
            </div>

            {/* Settlement */}
            <div className="p-3 bg-[#0D1117] rounded-lg border border-[#30363D] space-y-2">
              <h4 className="font-bold text-white text-xs">Mobile Money Settlement Settings</h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-400 mb-1">Settlement MoMo Phone Number:</label>
                  <input
                    type="tel"
                    value={editMomoNumber}
                    onChange={(e) => setEditMomoNumber(e.target.value)}
                    className="w-full bg-[#161B22] border border-[#30363D] rounded-md px-3 py-1.5 text-white font-mono"
                  />
                </div>
                <div>
                  <label className="block text-slate-400 mb-1">Registered Account Name:</label>
                  <input
                    type="text"
                    value={editMomoName}
                    onChange={(e) => setEditMomoName(e.target.value)}
                    className="w-full bg-[#161B22] border border-[#30363D] rounded-md px-3 py-1.5 text-white"
                  />
                </div>
              </div>
            </div>

            {/* Location & WhatsApp */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-slate-300 font-semibold mb-1">WhatsApp Customer Support Number:</label>
                <input
                  type="tel"
                  value={editWhatsApp}
                  onChange={(e) => setEditWhatsApp(e.target.value)}
                  className="w-full bg-[#0D1117] border border-[#30363D] rounded-lg px-3 py-2 text-white font-mono"
                />
              </div>

              <div>
                <label className="block text-slate-300 font-semibold mb-1">Physical Store Address / Landmark:</label>
                <input
                  type="text"
                  value={editAddress}
                  onChange={(e) => setEditAddress(e.target.value)}
                  className="w-full bg-[#0D1117] border border-[#30363D] rounded-lg px-3 py-2 text-white"
                />
              </div>
            </div>

            <button
              type="submit"
              className="py-2.5 px-5 bg-emerald-600 hover:bg-emerald-500 text-white font-bold rounded-lg transition-colors"
            >
              Save Profile Changes
            </button>
          </form>
        </div>
      )}

      {/* TAB 4: DELIVERY RATES */}
      {activeTab === 'delivery' && (
        <div className="bg-[#161B22] border border-[#30363D] rounded-xl p-4 sm:p-5 space-y-4">
          <div>
            <h3 className="text-sm font-bold text-white">Delivery Transport Fee Matrix</h3>
            <p className="text-xs text-slate-400">These rates are automatically calculated during customer checkout.</p>
          </div>

          <div className="space-y-2">
            {deliveryZones.map(zone => (
              <div key={zone.id} className="p-3 bg-[#0D1117] rounded-lg border border-[#30363D] flex items-center justify-between text-xs">
                <div>
                  <p className="font-semibold text-white">{zone.name}</p>
                  <p className="text-[11px] text-slate-400">Estimated transit: {zone.time}</p>
                </div>
                <span className="font-mono font-bold text-emerald-400">{formatCurrency(zone.fee, activeStore.currency)}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* MODAL: ADD PRODUCT */}
      {isAddProductOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/75 backdrop-blur-sm">
          <div className="bg-[#161B22] border border-[#30363D] rounded-xl max-w-lg w-full p-4 sm:p-5 space-y-3.5 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between pb-2 border-b border-[#21262D]">
              <h3 className="text-sm font-bold text-white">Add New Product to Catalog</h3>
              <button onClick={() => setIsAddProductOpen(false)} className="text-slate-400 hover:text-white">
                ✕
              </button>
            </div>

            <form onSubmit={handleCreateProduct} className="space-y-3 text-xs">
              <div>
                <label className="block text-slate-300 font-semibold mb-1">Product Title:</label>
                <input
                  type="text"
                  placeholder="e.g. Wireless Noise Cancelling Earbuds"
                  value={prodTitle}
                  onChange={(e) => setProdTitle(e.target.value)}
                  className="w-full bg-[#0D1117] border border-[#30363D] rounded-lg px-3 py-2 text-white focus:outline-none focus:border-slate-500"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-300 font-semibold mb-1">Selling Price ({activeStore.currency}):</label>
                  <input
                    type="number"
                    placeholder="45000"
                    value={prodPrice}
                    onChange={(e) => setProdPrice(e.target.value)}
                    className="w-full bg-[#0D1117] border border-[#30363D] rounded-lg px-3 py-2 text-white font-mono"
                    required
                  />
                </div>
                <div>
                  <label className="block text-slate-300 font-semibold mb-1">Original Price (Slash):</label>
                  <input
                    type="number"
                    placeholder="60000"
                    value={prodOriginalPrice}
                    onChange={(e) => setProdOriginalPrice(e.target.value)}
                    className="w-full bg-[#0D1117] border border-[#30363D] rounded-lg px-3 py-2 text-white font-mono"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-300 font-semibold mb-1">Category:</label>
                  <select
                    value={prodCategory}
                    onChange={(e) => setProdCategory(e.target.value)}
                    className="w-full bg-[#0D1117] border border-[#30363D] rounded-lg px-3 py-2 text-white"
                  >
                    {STORE_CATEGORIES.map(cat => (
                      <option key={cat} value={cat}>{cat}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-slate-300 font-semibold mb-1">Stock Count:</label>
                  <input
                    type="number"
                    value={prodStock}
                    onChange={(e) => setProdStock(e.target.value)}
                    className="w-full bg-[#0D1117] border border-[#30363D] rounded-lg px-3 py-2 text-white"
                  />
                </div>
              </div>

              <div>
                <label className="block text-slate-300 font-semibold mb-1">Available Sizes / Variants (comma separated):</label>
                <input
                  type="text"
                  placeholder="e.g. S, M, L, XL or Black, White, 500ml"
                  value={prodSizes}
                  onChange={(e) => setProdSizes(e.target.value)}
                  className="w-full bg-[#0D1117] border border-[#30363D] rounded-lg px-3 py-2 text-white"
                />
              </div>

              {/* Product Image File Upload */}
              <div className="p-3 bg-[#0D1117] rounded-lg border border-[#30363D] space-y-2">
                <label className="block text-slate-300 font-semibold">Product Image:</label>
                <div className="flex items-center gap-3">
                  {prodImageUrl ? (
                    <img src={prodImageUrl} alt="Preview" className="w-14 h-14 rounded object-cover border border-[#30363D]" />
                  ) : (
                    <div className="w-14 h-14 rounded bg-[#161B22] border border-[#30363D] flex items-center justify-center text-slate-600">
                      <ImageIcon className="w-5 h-5" />
                    </div>
                  )}
                  <div className="flex-1 space-y-1">
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleProductImageUpload}
                      className="text-xs text-slate-400 file:mr-2 file:py-1 file:px-2.5 file:rounded file:border-0 file:text-xs file:bg-[#21262D] file:text-slate-200 hover:file:bg-[#30363D]"
                    />
                    <input
                      type="text"
                      placeholder="Or paste image URL..."
                      value={prodImageUrl}
                      onChange={(e) => setProdImageUrl(e.target.value)}
                      className="w-full bg-[#161B22] border border-[#30363D] rounded px-2 py-1 text-[11px] text-white"
                    />
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-slate-300 font-semibold mb-1">Product Description:</label>
                <textarea
                  rows={2}
                  placeholder="Details about quality, specifications, materials..."
                  value={prodDescription}
                  onChange={(e) => setProdDescription(e.target.value)}
                  className="w-full bg-[#0D1117] border border-[#30363D] rounded-lg p-2 text-white"
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white font-bold rounded-lg transition-colors text-xs"
              >
                Publish Product to Store
              </button>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
