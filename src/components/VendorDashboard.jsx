import React, { useState } from 'react';
import { 
  TrendingUp, 
  ShoppingBag, 
  Wallet, 
  Eye, 
  Plus, 
  Bike, 
  MessageCircle, 
  FileText, 
  CheckCircle2, 
  Clock, 
  AlertCircle, 
  Search, 
  Filter, 
  ExternalLink,
  DollarSign,
  ArrowUpRight,
  ShieldCheck,
  Package,
  Layers,
  Edit2,
  Trash2,
  Sparkles,
  Zap
} from 'lucide-react';
import { formatUGX, generateBodaDispatchMessage, generateCustomerReceiptMessage } from '../utils/helpers';
import confetti from 'canvas-confetti';

export default function VendorDashboard({ 
  activeStore, 
  products, 
  setProducts, 
  orders, 
  setOrders, 
  deliveryZones,
  setDeliveryZones
}) {
  const [activeTab, setActiveTab] = useState('orders'); // 'orders', 'inventory', 'delivery', 'payouts'
  const [orderFilter, setOrderFilter] = useState('all'); // 'all', 'paid', 'dispatched', 'delivered'
  const [isAddProductModalOpen, setIsAddProductModalOpen] = useState(false);
  const [withdrawing, setWithdrawing] = useState(false);
  const [withdrawnSuccess, setWithdrawnSuccess] = useState(false);

  // New Product Form State
  const [newTitle, setNewTitle] = useState('');
  const [newPrice, setNewPrice] = useState('');
  const [newOriginalPrice, setNewOriginalPrice] = useState('');
  const [newCategory, setNewCategory] = useState('Jackets');
  const [newSizes, setNewSizes] = useState('M, L, XL');
  const [newStock, setNewStock] = useState('3');
  const [newBadge, setNewBadge] = useState('🔥 New Drop');
  const [newImage, setNewImage] = useState('');
  const [newDescription, setNewDescription] = useState('');

  // Sample quick image presets
  const sampleImages = [
    { label: 'Vintage Denim', url: 'https://images.unsplash.com/photo-1542272604-780c96856592?w=600&auto=format&fit=crop&q=80' },
    { label: 'Leather Jacket', url: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=600&auto=format&fit=crop&q=80' },
    { label: 'Oversized Tee', url: 'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=600&auto=format&fit=crop&q=80' },
    { label: 'Sneakers Heat', url: 'https://images.unsplash.com/photo-1552346154-21d32810aba3?w=600&auto=format&fit=crop&q=80' },
  ];

  // Calculated Metrics
  const totalRevenue = orders.reduce((sum, ord) => sum + ord.total, 0);
  const totalItemsSold = orders.reduce((sum, ord) => sum + ord.items.reduce((s, i) => s + i.qty, 0), 0);
  const pendingDispatches = orders.filter(o => o.status === 'paid').length;
  const availablePayout = orders.filter(o => o.status === 'paid' || o.status === 'dispatched' || o.status === 'delivered')
                               .reduce((sum, ord) => sum + ord.subtotal, 0);

  // Update order status
  const updateOrderStatus = (orderId, newStatus) => {
    const updated = orders.map(o => {
      if (o.id === orderId) {
        return { ...o, status: newStatus };
      }
      return o;
    });
    setOrders(updated);
  };

  // Assign Boda Rider
  const assignBodaRider = (orderId) => {
    const riderName = prompt('Enter Boda Rider Name & Phone (e.g. Kigozi Dan - 0752 901 882):', 'Kigozi Dan (0752 901 882)');
    if (riderName) {
      const updated = orders.map(o => {
        if (o.id === orderId) {
          return { ...o, bodaAssigned: riderName, status: 'dispatched' };
        }
        return o;
      });
      setOrders(updated);
    }
  };

  // Handle Instant MoMo Withdrawal
  const handleWithdrawPayout = () => {
    setWithdrawing(true);
    setTimeout(() => {
      setWithdrawing(false);
      setWithdrawnSuccess(true);
      confetti({ particleCount: 80, spread: 60 });
      setTimeout(() => setWithdrawnSuccess(false), 5000);
    }, 1800);
  };

  // Handle Add Product Submit
  const handleAddProduct = (e) => {
    e.preventDefault();
    if (!newTitle || !newPrice) {
      alert('Please provide product title and price');
      return;
    }

    const created = {
      id: 'prod-' + Date.now(),
      storeId: activeStore.id,
      title: newTitle,
      category: newCategory,
      price: parseInt(newPrice, 10),
      originalPrice: newOriginalPrice ? parseInt(newOriginalPrice, 10) : null,
      stock: parseInt(newStock, 10) || 1,
      badge: newBadge,
      image: newImage || sampleImages[0].url,
      sizes: newSizes.split(',').map(s => s.trim()).filter(Boolean),
      description: newDescription || 'Fresh Kampala drop item.',
      trending: true,
    };

    setProducts([created, ...products]);
    setIsAddProductModalOpen(false);
    // Reset form
    setNewTitle('');
    setNewPrice('');
    setNewOriginalPrice('');
    setNewImage('');
  };

  // Delete product
  const handleDeleteProduct = (productId) => {
    if (confirm('Are you sure you want to remove this product?')) {
      setProducts(products.filter(p => p.id !== productId));
    }
  };

  const filteredOrders = orders.filter(o => {
    if (orderFilter === 'all') return true;
    return o.status === orderFilter;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      
      {/* Top Banner / Store status */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-gradient-to-r from-[#171924] to-[#12141C] p-6 rounded-3xl border border-gray-800 shadow-xl">
        <div className="flex items-center gap-4">
          <img 
            src={activeStore.avatar} 
            alt={activeStore.name} 
            className="w-16 h-16 rounded-2xl object-cover border-2 border-purple-500/40 shadow-lg"
          />
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-xl font-black text-white">{activeStore.name} Dashboard</h1>
              <span className="bg-emerald-500/20 text-emerald-400 text-[10px] font-extrabold px-2 py-0.5 rounded-full border border-emerald-500/30">
                MoMo Live
              </span>
            </div>
            <p className="text-xs text-gray-400 mt-0.5">
              Payouts linked to: <span className="font-mono text-purple-300 font-bold">{activeStore.momoNumber}</span> ({activeStore.momoName})
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => setIsAddProductModalOpen(true)}
            className="flex items-center gap-2 px-4 py-2.5 bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white rounded-xl text-xs font-bold shadow-lg shadow-purple-600/25 transition-all"
          >
            <Plus className="w-4 h-4" />
            <span>Add New Drop</span>
          </button>

          <button
            onClick={handleWithdrawPayout}
            disabled={withdrawing || availablePayout === 0}
            className="flex items-center gap-2 px-4 py-2.5 bg-[#FFCC00] hover:bg-[#e6b800] text-black font-extrabold rounded-xl text-xs shadow-lg shadow-yellow-500/20 transition-all disabled:opacity-50"
          >
            <Wallet className="w-4 h-4" />
            <span>{withdrawing ? 'Processing MoMo...' : `Withdraw ${formatUGX(availablePayout)}`}</span>
          </button>
        </div>
      </div>

      {/* Withdrawal Notification Banner */}
      {withdrawnSuccess && (
        <div className="p-4 bg-emerald-950/60 border border-emerald-500/50 rounded-2xl flex items-center justify-between animate-in fade-in slide-in-from-top-4">
          <div className="flex items-center gap-3">
            <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
            <div>
              <p className="text-xs font-bold text-white">MoMo Withdrawal Sent to {activeStore.momoNumber}!</p>
              <p className="text-[11px] text-gray-400">UGX {availablePayout.toLocaleString()} transferred via MTN / Airtel Instant USSD Payout.</p>
            </div>
          </div>
          <span className="text-xs font-mono text-emerald-300 font-bold">TXN: #WD-8921</span>
        </div>
      )}

      {/* 4 Metric Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        
        {/* Total Revenue */}
        <div className="bg-[#12141C] p-5 rounded-2xl border border-gray-800 space-y-1">
          <div className="flex items-center justify-between text-gray-400 text-xs">
            <span>Total Sales Volume</span>
            <div className="p-2 rounded-xl bg-purple-500/10 text-purple-400">
              <TrendingUp className="w-4 h-4" />
            </div>
          </div>
          <h3 className="text-xl sm:text-2xl font-black text-white font-mono">{formatUGX(totalRevenue)}</h3>
          <p className="text-[11px] text-emerald-400 font-medium flex items-center gap-1">
            <ArrowUpRight className="w-3 h-3" /> +32% from TikTok drops
          </p>
        </div>

        {/* Ready to Dispatch */}
        <div className="bg-[#12141C] p-5 rounded-2xl border border-gray-800 space-y-1">
          <div className="flex items-center justify-between text-gray-400 text-xs">
            <span>Paid & Awaiting Boda</span>
            <div className="p-2 rounded-xl bg-yellow-500/10 text-yellow-400">
              <Bike className="w-4 h-4" />
            </div>
          </div>
          <h3 className="text-xl sm:text-2xl font-black text-yellow-400 font-mono">{pendingDispatches} Orders</h3>
          <p className="text-[11px] text-gray-400">
            Click "Dispatch Boda" below
          </p>
        </div>

        {/* Items Sold */}
        <div className="bg-[#12141C] p-5 rounded-2xl border border-gray-800 space-y-1">
          <div className="flex items-center justify-between text-gray-400 text-xs">
            <span>Total Items Sold</span>
            <div className="p-2 rounded-xl bg-indigo-500/10 text-indigo-400">
              <Package className="w-4 h-4" />
            </div>
          </div>
          <h3 className="text-xl sm:text-2xl font-black text-white font-mono">{totalItemsSold} Items</h3>
          <p className="text-[11px] text-gray-400">
            Across {orders.length} unique buyers
          </p>
        </div>

        {/* Available MoMo Balance */}
        <div className="bg-[#12141C] p-5 rounded-2xl border border-gray-800 space-y-1">
          <div className="flex items-center justify-between text-gray-400 text-xs">
            <span>Available MoMo Balance</span>
            <div className="p-2 rounded-xl bg-emerald-500/10 text-emerald-400">
              <Wallet className="w-4 h-4" />
            </div>
          </div>
          <h3 className="text-xl sm:text-2xl font-black text-emerald-400 font-mono">{formatUGX(availablePayout)}</h3>
          <p className="text-[11px] text-gray-400">
            Daily automatic 9 PM sweep
          </p>
        </div>

      </div>

      {/* Main Tabs Navigation */}
      <div className="flex items-center gap-2 border-b border-gray-800 pb-3">
        <button
          onClick={() => setActiveTab('orders')}
          className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all ${
            activeTab === 'orders'
              ? 'bg-purple-600 text-white shadow-md shadow-purple-600/30'
              : 'text-gray-400 hover:text-gray-200 hover:bg-gray-800/40'
          }`}
        >
          <ShoppingBag className="w-4 h-4" />
          <span>Live Orders ({orders.length})</span>
          {pendingDispatches > 0 && (
            <span className="bg-yellow-400 text-black text-[10px] font-black px-1.5 py-0.2 rounded-full">
              {pendingDispatches} new
            </span>
          )}
        </button>

        <button
          onClick={() => setActiveTab('inventory')}
          className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all ${
            activeTab === 'inventory'
              ? 'bg-purple-600 text-white shadow-md shadow-purple-600/30'
              : 'text-gray-400 hover:text-gray-200 hover:bg-gray-800/40'
          }`}
        >
          <Layers className="w-4 h-4" />
          <span>Drop Inventory ({products.length})</span>
        </button>

        <button
          onClick={() => setActiveTab('delivery')}
          className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all ${
            activeTab === 'delivery'
              ? 'bg-purple-600 text-white shadow-md shadow-purple-600/30'
              : 'text-gray-400 hover:text-gray-200 hover:bg-gray-800/40'
          }`}
        >
          <Bike className="w-4 h-4" />
          <span>Boda Delivery Rates</span>
        </button>
      </div>

      {/* TAB 1: LIVE ORDERS MANAGER */}
      {activeTab === 'orders' && (
        <div className="space-y-4">
          
          {/* Order Filter Pills */}
          <div className="flex items-center justify-between flex-wrap gap-3">
            <div className="flex items-center gap-2">
              <span className="text-xs text-gray-400">Filter:</span>
              {['all', 'paid', 'dispatched', 'delivered'].map((filterKey) => (
                <button
                  key={filterKey}
                  onClick={() => setOrderFilter(filterKey)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold uppercase tracking-wider transition-all ${
                    orderFilter === filterKey
                      ? 'bg-[#232738] text-white border border-gray-700'
                      : 'text-gray-500 hover:text-gray-300'
                  }`}
                >
                  {filterKey}
                </button>
              ))}
            </div>

            <div className="text-xs text-gray-400">
              Showing {filteredOrders.length} orders
            </div>
          </div>

          {/* Orders Cards Grid */}
          <div className="space-y-3">
            {filteredOrders.map((order) => (
              <div 
                key={order.id}
                className="bg-[#12141C] border border-gray-800/90 hover:border-gray-700 rounded-2xl p-4 sm:p-5 transition-all space-y-4"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-gray-800">
                  <div className="flex items-center gap-3">
                    <span className="text-sm font-black text-white font-mono">#{order.id}</span>
                    <span className="text-xs text-gray-400">{order.createdAt}</span>
                    
                    {/* Status badge */}
                    <span className={`text-[10px] font-extrabold uppercase px-2.5 py-0.5 rounded-full ${
                      order.status === 'paid' 
                        ? 'bg-yellow-400/20 text-yellow-300 border border-yellow-400/30'
                        : order.status === 'dispatched'
                        ? 'bg-purple-500/20 text-purple-300 border border-purple-500/30'
                        : 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                    }`}>
                      {order.status === 'paid' ? '● MoMo Paid (Awaiting Boda)' : order.status === 'dispatched' ? '🛵 Out with Boda' : '✓ Delivered'}
                    </span>
                  </div>

                  {/* MoMo Reference */}
                  <div className="flex items-center gap-2">
                    <span className="text-[11px] font-mono bg-[#181a24] text-purple-300 px-2 py-0.5 rounded border border-gray-800">
                      {order.momoRef}
                    </span>
                    <span className="text-xs font-black text-white font-mono">
                      {formatUGX(order.total)}
                    </span>
                  </div>
                </div>

                {/* Order Details Body */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
                  {/* Customer Info */}
                  <div className="space-y-1">
                    <p className="text-gray-400 uppercase text-[10px] font-bold tracking-wider">Customer & Delivery</p>
                    <p className="font-bold text-white text-sm">{order.customerName}</p>
                    <p className="text-purple-400 font-mono">{order.phone}</p>
                    <p className="text-gray-300">{order.deliveryAddress}</p>
                    <p className="text-gray-500 text-[11px]">Area: {order.deliveryZone}</p>
                  </div>

                  {/* Items List */}
                  <div className="space-y-1">
                    <p className="text-gray-400 uppercase text-[10px] font-bold tracking-wider">Ordered Items</p>
                    <div className="space-y-1">
                      {order.items.map((item, idx) => (
                        <div key={idx} className="flex items-center justify-between text-gray-200">
                          <span>{item.qty}x {item.title} ({item.size})</span>
                          <span className="font-mono text-gray-400">{formatUGX(item.price * item.qty)}</span>
                        </div>
                      ))}
                      <div className="flex items-center justify-between text-gray-400 pt-1 border-t border-gray-800">
                        <span>Boda Fee:</span>
                        <span className="font-mono text-yellow-400">{formatUGX(order.deliveryFee)}</span>
                      </div>
                    </div>
                  </div>

                  {/* Boda Assignment & Quick Actions */}
                  <div className="space-y-2 flex flex-col justify-between">
                    <div>
                      <p className="text-gray-400 uppercase text-[10px] font-bold tracking-wider mb-1">Boda Rider Status</p>
                      {order.bodaAssigned ? (
                        <p className="text-xs text-emerald-400 font-semibold flex items-center gap-1.5">
                          <Bike className="w-3.5 h-3.5" /> Assigned: {order.bodaAssigned}
                        </p>
                      ) : (
                        <p className="text-xs text-yellow-400 font-medium">⚠️ No Boda Rider Assigned Yet</p>
                      )}
                    </div>

                    {/* Action Buttons */}
                    <div className="flex flex-wrap gap-2 pt-2">
                      {/* WhatsApp Dispatch to Boda */}
                      <a
                        href={`https://wa.me/?text=${generateBodaDispatchMessage(order, activeStore)}`}
                        target="_blank"
                        rel="noreferrer"
                        onClick={() => {
                          if (order.status === 'paid') assignBodaRider(order.id);
                        }}
                        className="flex-1 px-3 py-2 bg-[#25D366]/20 hover:bg-[#25D366]/30 text-[#25D366] border border-[#25D366]/40 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 transition-colors"
                      >
                        <Bike className="w-3.5 h-3.5" />
                        <span>Dispatch Boda (WhatsApp)</span>
                      </a>

                      {/* WhatsApp Customer */}
                      <a
                        href={`https://wa.me/${order.phone.replace(/[^0-9]/g, '')}?text=${generateCustomerReceiptMessage(order, activeStore)}`}
                        target="_blank"
                        rel="noreferrer"
                        className="px-3 py-2 bg-purple-600/20 hover:bg-purple-600/30 text-purple-300 border border-purple-500/40 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 transition-colors"
                      >
                        <MessageCircle className="w-3.5 h-3.5" />
                        <span>Chat Buyer</span>
                      </a>

                      {/* Status Toggle */}
                      {order.status === 'dispatched' && (
                        <button
                          onClick={() => updateOrderStatus(order.id, 'delivered')}
                          className="px-3 py-2 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl text-xs font-bold flex items-center gap-1 transition-colors"
                        >
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          <span>Mark Delivered</span>
                        </button>
                      )}
                    </div>
                  </div>
                </div>

              </div>
            ))}
          </div>

        </div>
      )}

      {/* TAB 2: INVENTORY & DROPS MANAGER */}
      {activeTab === 'inventory' && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-white">Active Product Drops ({products.length})</h3>
            <button
              onClick={() => setIsAddProductModalOpen(true)}
              className="flex items-center gap-1.5 px-3.5 py-2 bg-purple-600 text-white rounded-xl text-xs font-bold shadow hover:bg-purple-500"
            >
              <Plus className="w-3.5 h-3.5" /> Add Drop
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {products.map(product => (
              <div 
                key={product.id}
                className="bg-[#12141C] border border-gray-800 rounded-2xl p-3.5 flex items-start gap-3 relative group"
              >
                <img 
                  src={product.image} 
                  alt={product.title} 
                  className="w-20 h-20 rounded-xl object-cover bg-gray-900 shrink-0"
                />

                <div className="flex-1 min-w-0 space-y-1">
                  <span className="text-[10px] font-bold text-purple-400 uppercase">{product.category}</span>
                  <h4 className="text-xs font-bold text-white truncate">{product.title}</h4>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-black text-white">{formatUGX(product.price)}</span>
                    <span className="text-[10px] text-gray-400">Stock: {product.stock}</span>
                  </div>
                  <div className="flex items-center gap-1 pt-1 text-[10px] text-gray-400">
                    Sizes: {product.sizes?.join(', ')}
                  </div>
                </div>

                <button
                  onClick={() => handleDeleteProduct(product.id)}
                  className="p-1.5 text-gray-500 hover:text-red-400 hover:bg-red-500/10 rounded-lg transition-colors"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 3: BODA DELIVERY ZONES */}
      {activeTab === 'delivery' && (
        <div className="bg-[#12141C] border border-gray-800 rounded-3xl p-6 space-y-6">
          <div>
            <h3 className="text-base font-bold text-white">Kampala & Wakiso Boda Transport Matrix</h3>
            <p className="text-xs text-gray-400 mt-1">
              These delivery rates are automatically added to customer carts based on their location.
            </p>
          </div>

          <div className="space-y-3">
            {deliveryZones.map(zone => (
              <div 
                key={zone.id}
                className="flex items-center justify-between p-3 bg-[#171922] rounded-xl border border-gray-800 text-xs"
              >
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-yellow-500/10 text-yellow-400">
                    <Bike className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="font-bold text-white">{zone.name}</p>
                    <p className="text-[11px] text-gray-400">Estimated delivery: {zone.time}</p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <span className="font-mono font-bold text-emerald-400">{formatUGX(zone.fee)}</span>
                  <span className="text-[10px] px-2 py-0.5 rounded bg-gray-800 text-gray-300">Active</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* MODAL: ADD PRODUCT DROP */}
      {isAddProductModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
          <div className="bg-[#12141C] border border-gray-800 rounded-3xl max-w-lg w-full p-6 space-y-4 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between pb-3 border-b border-gray-800">
              <h3 className="text-base font-bold text-white">Add New Kampala Drop Item 🔥</h3>
              <button 
                onClick={() => setIsAddProductModalOpen(false)}
                className="text-gray-400 hover:text-white"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleAddProduct} className="space-y-4 text-xs">
              <div>
                <label className="block text-gray-300 font-semibold mb-1">Item Title / Brand:</label>
                <input
                  type="text"
                  placeholder="e.g. Vintage 90s Nike Windbreaker Jacket"
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  className="w-full bg-[#181a24] border border-gray-800 rounded-xl px-3 py-2.5 text-white focus:outline-none focus:border-purple-500"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-gray-300 font-semibold mb-1">Price (UGX):</label>
                  <input
                    type="number"
                    placeholder="45000"
                    value={newPrice}
                    onChange={(e) => setNewPrice(e.target.value)}
                    className="w-full bg-[#181a24] border border-gray-800 rounded-xl px-3 py-2.5 text-white font-mono focus:outline-none focus:border-purple-500"
                    required
                  />
                </div>
                <div>
                  <label className="block text-gray-300 font-semibold mb-1">Original / Slash Price (UGX):</label>
                  <input
                    type="number"
                    placeholder="60000"
                    value={newOriginalPrice}
                    onChange={(e) => setNewOriginalPrice(e.target.value)}
                    className="w-full bg-[#181a24] border border-gray-800 rounded-xl px-3 py-2.5 text-white font-mono focus:outline-none focus:border-purple-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-gray-300 font-semibold mb-1">Category:</label>
                  <select
                    value={newCategory}
                    onChange={(e) => setNewCategory(e.target.value)}
                    className="w-full bg-[#181a24] border border-gray-800 rounded-xl px-3 py-2.5 text-white focus:outline-none focus:border-purple-500"
                  >
                    <option value="Jackets">Jackets & Coats</option>
                    <option value="Denim">Baggy Denim & Pants</option>
                    <option value="Graphic Tees">Graphic Tees</option>
                    <option value="Sneakers">Sneakers & Shoes</option>
                    <option value="Accessories">Jewelry & Tech</option>
                    <option value="Skincare">Skincare & Beauty</option>
                  </select>
                </div>
                <div>
                  <label className="block text-gray-300 font-semibold mb-1">Available Sizes (comma separated):</label>
                  <input
                    type="text"
                    placeholder="S, M, L, XL"
                    value={newSizes}
                    onChange={(e) => setNewSizes(e.target.value)}
                    className="w-full bg-[#181a24] border border-gray-800 rounded-xl px-3 py-2.5 text-white focus:outline-none focus:border-purple-500"
                  />
                </div>
              </div>

              {/* Quick Image Presets */}
              <div>
                <label className="block text-gray-300 font-semibold mb-1.5">Pick Item Image / Paste URL:</label>
                <div className="grid grid-cols-4 gap-2 mb-2">
                  {sampleImages.map((img, idx) => (
                    <button
                      type="button"
                      key={idx}
                      onClick={() => setNewImage(img.url)}
                      className={`relative aspect-square rounded-xl overflow-hidden border-2 transition-all ${
                        newImage === img.url ? 'border-purple-500 ring-2 ring-purple-500/50' : 'border-gray-800 hover:border-gray-700'
                      }`}
                    >
                      <img src={img.url} alt={img.label} className="w-full h-full object-cover" />
                      <span className="absolute inset-x-0 bottom-0 bg-black/70 text-[9px] text-white p-0.5 text-center truncate">
                        {img.label}
                      </span>
                    </button>
                  ))}
                </div>
                <input
                  type="text"
                  placeholder="Or paste any image URL..."
                  value={newImage}
                  onChange={(e) => setNewImage(e.target.value)}
                  className="w-full bg-[#181a24] border border-gray-800 rounded-xl px-3 py-2 text-white text-xs focus:outline-none focus:border-purple-500"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3 bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white font-bold rounded-xl shadow-lg shadow-purple-600/30 text-xs"
              >
                Publish Drop to Store 🚀
              </button>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
