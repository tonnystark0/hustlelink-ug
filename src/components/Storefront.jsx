import React, { useState } from 'react';
import { 
  Search, 
  ShoppingBag, 
  MapPin, 
  Check, 
  Plus, 
  Minus, 
  Trash2, 
  X, 
  MessageCircle, 
  ArrowRight, 
  Share2, 
  Truck, 
  Phone, 
  Store, 
  ZoomIn, 
  Sparkles,
  ShieldCheck
} from 'lucide-react';
import { formatCurrency } from '../utils/helpers';
import MomoCheckoutModal from './MomoCheckoutModal';
import ImageZoomModal from './ImageZoomModal';

export default function Storefront({ 
  activeStore, 
  products, 
  deliveryZones, 
  cartItems, 
  setCartItems, 
  isCartOpen, 
  setIsCartOpen,
  onOrderCompleted,
  onOpenStoreCreator
}) {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [zoomedProduct, setZoomedProduct] = useState(null);
  const [selectedDeliveryZone, setSelectedDeliveryZone] = useState(deliveryZones[0]);
  
  // Checkout fields
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [deliveryAddress, setDeliveryAddress] = useState('');
  const [isMoMoModalOpen, setIsMoMoModalOpen] = useState(false);

  const storeProducts = products.filter(p => p.storeId === activeStore.id || !p.storeId);
  const categories = ['All', ...new Set(storeProducts.map(p => p.category))];

  const filteredProducts = storeProducts.filter(p => {
    const matchesCat = selectedCategory === 'All' || p.category === selectedCategory;
    const matchesSearch = p.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          p.category.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCat && matchesSearch;
  });

  const addToCart = (product, size) => {
    const sizeToUse = size || (product.sizes && product.sizes[0]) || '';
    const existingIndex = cartItems.findIndex(
      item => item.id === product.id && item.selectedSize === sizeToUse
    );

    if (existingIndex > -1) {
      const updated = [...cartItems];
      updated[existingIndex].quantity += 1;
      setCartItems(updated);
    } else {
      setCartItems([
        ...cartItems,
        {
          ...product,
          selectedSize: sizeToUse,
          quantity: 1,
        }
      ]);
    }
  };

  const updateQuantity = (index, delta) => {
    const updated = [...cartItems];
    const newQty = updated[index].quantity + delta;
    if (newQty <= 0) {
      updated.splice(index, 1);
    } else {
      updated[index].quantity = newQty;
    }
    setCartItems(updated);
  };

  const removeFromCart = (index) => {
    const updated = [...cartItems];
    updated.splice(index, 1);
    setCartItems(updated);
  };

  const subtotal = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const total = subtotal + (selectedDeliveryZone ? selectedDeliveryZone.fee : 0);

  const handleCheckoutClick = () => {
    if (!customerPhone || customerPhone.length < 9) {
      alert('Please enter your phone number for Mobile Money and delivery confirmation.');
      return;
    }
    if (!customerName) {
      alert('Please enter your name.');
      return;
    }
    if (!deliveryAddress && selectedDeliveryZone?.fee > 0) {
      alert('Please enter your delivery street or landmark.');
      return;
    }
    setIsMoMoModalOpen(true);
  };

  return (
    <div className="w-full max-w-full overflow-x-hidden min-h-screen pb-24">
      
      {/* Brand Header Banner */}
      <div className="border-b border-[#21262D] bg-[#161B22]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6 sm:py-8">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            
            {/* Store Monogram & Identity */}
            <div className="flex items-center gap-3 sm:gap-4 min-w-0">
              {activeStore.logoUrl ? (
                <img 
                  src={activeStore.logoUrl} 
                  alt={activeStore.name} 
                  className="w-14 h-14 sm:w-16 sm:h-16 rounded-xl object-cover border border-[#30363D] bg-[#0D1117] shrink-0"
                />
              ) : (
                <div 
                  className="w-14 h-14 sm:w-16 sm:h-16 rounded-xl flex items-center justify-center font-bold text-base sm:text-lg text-white border border-[#30363D] shrink-0 shadow-sm"
                  style={{ backgroundColor: activeStore.logoBg || '#059669' }}
                >
                  {activeStore.logoText || activeStore.name.slice(0, 2).toUpperCase()}
                </div>
              )}

              <div className="space-y-0.5 min-w-0">
                <div className="flex items-center gap-1.5 flex-wrap">
                  <h1 className="text-base sm:text-xl font-bold text-white tracking-tight truncate">
                    {activeStore.name}
                  </h1>
                  {activeStore.verified && (
                    <span className="p-0.5 rounded bg-emerald-950 text-emerald-400 border border-emerald-800 shrink-0" title="Verified Merchant">
                      <Check className="w-3 h-3" />
                    </span>
                  )}
                </div>
                
                <p className="text-xs text-slate-400 font-mono">@{activeStore.handle}</p>
                
                <div className="flex items-center gap-2 text-[11px] text-slate-400 flex-wrap">
                  <span className="px-2 py-0.5 rounded bg-[#21262D] text-slate-300 font-medium">
                    {activeStore.category}
                  </span>
                  <span>•</span>
                  <span className="flex items-center gap-1 truncate">
                    <MapPin className="w-3 h-3 text-slate-400 shrink-0" />
                    {activeStore.physicalAddress || activeStore.pickupLocation || 'Kampala, Uganda'}
                  </span>
                </div>
              </div>
            </div>

            {/* Merchant Actions */}
            <div className="flex items-center gap-2 w-full sm:w-auto">
              <a 
                href={`https://wa.me/${activeStore.whatsappNumber}?text=Hello%20${encodeURIComponent(activeStore.name)}%2C%20I%20am%20viewing%20your%20store%20catalog.`}
                target="_blank"
                rel="noreferrer"
                className="flex-1 sm:flex-none px-3.5 py-2 bg-[#25D366]/15 hover:bg-[#25D366]/25 text-[#25D366] border border-[#25D366]/30 rounded-lg text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors"
              >
                <MessageCircle className="w-3.5 h-3.5" />
                <span>WhatsApp Store</span>
              </a>

              <button 
                onClick={() => {
                  navigator.clipboard.writeText(window.location.href);
                  alert('Store link copied!');
                }}
                className="p-2 bg-[#0D1117] hover:bg-[#21262D] text-slate-300 rounded-lg border border-[#30363D]"
                title="Share Store Link"
              >
                <Share2 className="w-4 h-4" />
              </button>
            </div>

          </div>

          {/* Store Tagline */}
          {activeStore.tagline && (
            <p className="mt-3.5 text-xs text-slate-300 pt-3 border-t border-[#21262D] leading-relaxed">
              {activeStore.tagline}
            </p>
          )}
        </div>
      </div>

      {/* Main Catalog Container (Fluid 100% responsive) */}
      <div className="max-w-6xl mx-auto px-3 sm:px-6 mt-6 space-y-6">
        
        {/* Search & Category Filter Toolbar */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
          
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
            <input 
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search products in store..."
              className="w-full bg-[#161B22] border border-[#30363D] rounded-lg pl-9 pr-8 py-2 text-xs text-white placeholder:text-slate-500 focus:outline-none focus:border-slate-500"
            />
            {searchQuery && (
              <button 
                onClick={() => setSearchQuery('')}
                className="absolute right-2.5 top-2.5 text-slate-400 hover:text-white"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          {/* Category Filter Pills (Smooth inner scroll) */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0 scrollbar-none max-w-full">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition-all ${
                  selectedCategory === cat
                    ? 'bg-slate-200 text-slate-900 font-semibold'
                    : 'bg-[#161B22] text-slate-400 hover:text-slate-200 border border-[#30363D]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

        </div>

        {/* Product Grid (2 columns on mobile, 3 on tablet, 4 on desktop) */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2.5 sm:gap-4">
          {filteredProducts.map(product => (
            <div 
              key={product.id}
              className="group bg-[#161B22] border border-[#30363D] hover:border-slate-500 rounded-xl overflow-hidden flex flex-col justify-between transition-all"
            >
              {/* Product Image (Tap to Zoom) */}
              <div 
                onClick={() => setZoomedProduct(product)}
                className="relative aspect-square w-full bg-[#0D1117] cursor-pointer overflow-hidden group"
              >
                {product.image ? (
                  <img 
                    src={product.image} 
                    alt={product.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-200"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-slate-600">
                    <Store className="w-8 h-8 stroke-1" />
                  </div>
                )}

                {/* Tap to Zoom Badge */}
                <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <span className="bg-black/80 text-white text-[10px] font-bold px-2 py-1 rounded-md flex items-center gap-1 border border-white/20">
                    <ZoomIn className="w-3 h-3" /> Tap to Zoom
                  </span>
                </div>

                {product.badge && (
                  <span className="absolute top-2 left-2 bg-[#0D1117]/90 text-slate-200 text-[9px] sm:text-[10px] font-semibold px-2 py-0.5 rounded border border-[#30363D]">
                    {product.badge}
                  </span>
                )}
              </div>

              {/* Product Info */}
              <div className="p-2.5 sm:p-3.5 space-y-2 flex-1 flex flex-col justify-between">
                <div 
                  onClick={() => setZoomedProduct(product)}
                  className="cursor-pointer space-y-0.5"
                >
                  <p className="text-[9px] sm:text-[10px] font-medium uppercase tracking-wider text-slate-400">{product.category}</p>
                  <h3 className="text-xs font-semibold text-white line-clamp-2 leading-tight">
                    {product.title}
                  </h3>
                </div>

                <div className="pt-2 border-t border-[#21262D] flex items-center justify-between gap-1">
                  <div>
                    <span className="text-xs sm:text-sm font-bold text-white font-mono">
                      {formatCurrency(product.price, activeStore.currency)}
                    </span>
                    {product.originalPrice && (
                      <p className="text-[10px] text-slate-500 line-through font-mono">
                        {formatCurrency(product.originalPrice, activeStore.currency)}
                      </p>
                    )}
                  </div>

                  <button
                    onClick={() => addToCart(product)}
                    className="p-1.5 sm:p-2 bg-[#21262D] hover:bg-emerald-600 hover:text-white text-slate-200 rounded-lg text-xs font-semibold transition-colors"
                    title="Add to Bag"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
              </div>

            </div>
          ))}
        </div>

        {filteredProducts.length === 0 && (
          <div className="text-center py-12 bg-[#161B22] border border-[#30363D] rounded-xl p-6 space-y-2">
            <p className="text-slate-400 text-xs">No products found matching your search.</p>
          </div>
        )}

      </div>

      {/* Floating Bottom Bag Pill for Mobile */}
      {cartItems.length > 0 && !isCartOpen && (
        <div className="fixed bottom-3 inset-x-3 max-w-md mx-auto z-30">
          <button
            onClick={() => setIsCartOpen(true)}
            className="w-full bg-emerald-600 hover:bg-emerald-500 text-white p-3 rounded-xl shadow-xl flex items-center justify-between font-bold text-xs transition-colors"
          >
            <div className="flex items-center gap-2">
              <span className="bg-white text-emerald-900 px-2 py-0.5 rounded-full text-[10px]">
                {cartItems.reduce((c, i) => c + i.quantity, 0)}
              </span>
              <span>Review Shopping Bag</span>
            </div>
            <div className="flex items-center gap-1">
              <span className="font-mono">{formatCurrency(subtotal, activeStore.currency)}</span>
              <ArrowRight className="w-4 h-4" />
            </div>
          </button>
        </div>
      )}

      {/* Full Resolution Image Zoom Lightbox Modal */}
      <ImageZoomModal 
        isOpen={Boolean(zoomedProduct)}
        onClose={() => setZoomedProduct(null)}
        product={zoomedProduct}
        currency={activeStore.currency}
        onAddToCart={addToCart}
      />

      {/* SHOPPING BAG DRAWER */}
      {isCartOpen && (
        <div className="fixed inset-0 z-50 overflow-hidden">
          <div className="absolute inset-0 bg-black/75 backdrop-blur-sm" onClick={() => setIsCartOpen(false)}></div>
          
          <div className="fixed inset-y-0 right-0 max-w-full flex pl-6 sm:pl-10">
            <div className="w-screen max-w-md bg-[#161B22] border-l border-[#30363D] p-4 sm:p-5 flex flex-col justify-between shadow-2xl overflow-y-auto">
              
              {/* Header */}
              <div>
                <div className="flex items-center justify-between pb-3 border-b border-[#21262D]">
                  <div className="flex items-center gap-2">
                    <ShoppingBag className="w-4 h-4 text-emerald-400" />
                    <h2 className="text-sm font-bold text-white">Your Shopping Bag</h2>
                    <span className="text-xs bg-[#21262D] text-slate-300 px-2 py-0.5 rounded font-mono">
                      {cartItems.reduce((c, i) => c + i.quantity, 0)}
                    </span>
                  </div>
                  <button 
                    onClick={() => setIsCartOpen(false)}
                    className="p-1 rounded-md text-slate-400 hover:text-white"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                {/* Items List */}
                <div className="mt-3 space-y-2.5 max-h-[32vh] overflow-y-auto pr-1">
                  {cartItems.length === 0 ? (
                    <div className="text-center py-10 text-slate-500 text-xs">
                      Your bag is empty.
                    </div>
                  ) : (
                    cartItems.map((item, index) => (
                      <div key={index} className="flex items-center gap-2.5 p-2 bg-[#0D1117] rounded-lg border border-[#30363D]">
                        {item.image && (
                          <img src={item.image} alt={item.title} className="w-12 h-12 rounded object-cover bg-gray-900 shrink-0" />
                        )}
                        
                        <div className="flex-1 min-w-0">
                          <h4 className="text-xs font-semibold text-white truncate">{item.title}</h4>
                          {item.selectedSize && (
                            <p className="text-[10px] text-slate-400">Option: {item.selectedSize}</p>
                          )}
                          <p className="text-xs font-bold text-slate-200 font-mono mt-0.5">
                            {formatCurrency(item.price, activeStore.currency)}
                          </p>
                        </div>

                        <div className="flex items-center gap-1 bg-[#161B22] p-1 rounded border border-[#30363D]">
                          <button onClick={() => updateQuantity(index, -1)} className="p-0.5 text-slate-400 hover:text-white">
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="text-xs font-mono font-bold px-1">{item.quantity}</span>
                          <button onClick={() => updateQuantity(index, 1)} className="p-0.5 text-slate-400 hover:text-white">
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>

                        <button onClick={() => removeFromCart(index)} className="p-1 text-slate-500 hover:text-red-400">
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    ))
                  )}
                </div>
              </div>

              {/* Checkout Form */}
              {cartItems.length > 0 && (
                <div className="space-y-3 pt-3 border-t border-[#21262D]">
                  
                  {/* Delivery Zone Selector */}
                  <div className="space-y-1">
                    <label className="flex items-center justify-between text-xs font-semibold text-slate-300">
                      <span className="flex items-center gap-1">
                        <Truck className="w-3.5 h-3.5 text-slate-400" />
                        Delivery / Collection Zone:
                      </span>
                      <span className="text-emerald-400 font-mono font-bold">
                        {selectedDeliveryZone ? formatCurrency(selectedDeliveryZone.fee, activeStore.currency) : 'UGX 0'}
                      </span>
                    </label>

                    <select
                      value={selectedDeliveryZone?.id}
                      onChange={(e) => {
                        const found = deliveryZones.find(z => z.id === e.target.value);
                        if (found) setSelectedDeliveryZone(found);
                      }}
                      className="w-full bg-[#0D1117] border border-[#30363D] rounded-lg px-2.5 py-1.5 text-xs text-white focus:outline-none focus:border-slate-500"
                    >
                      {deliveryZones.map(zone => (
                        <option key={zone.id} value={zone.id}>
                          {zone.name} — {formatCurrency(zone.fee, activeStore.currency)}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Customer Information */}
                  <div className="grid grid-cols-2 gap-2">
                    <input 
                      type="text"
                      placeholder="Your Name"
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      className="w-full bg-[#0D1117] border border-[#30363D] rounded-lg px-2.5 py-1.5 text-xs text-white placeholder:text-slate-500 focus:outline-none focus:border-slate-500"
                    />
                    <input 
                      type="tel"
                      placeholder="MoMo Phone (078...)"
                      value={customerPhone}
                      onChange={(e) => setCustomerPhone(e.target.value)}
                      className="w-full bg-[#0D1117] border border-[#30363D] rounded-lg px-2.5 py-1.5 text-xs text-white placeholder:text-slate-500 focus:outline-none focus:border-slate-500 font-mono"
                    />
                  </div>

                  <input 
                    type="text"
                    placeholder="Delivery Landmark / Street / Shop Location"
                    value={deliveryAddress}
                    onChange={(e) => setDeliveryAddress(e.target.value)}
                    className="w-full bg-[#0D1117] border border-[#30363D] rounded-lg px-2.5 py-1.5 text-xs text-white placeholder:text-slate-500 focus:outline-none focus:border-slate-500"
                  />

                  {/* Totals */}
                  <div className="bg-[#0D1117] p-2.5 rounded-lg border border-[#30363D] space-y-1 text-xs font-mono">
                    <div className="flex justify-between text-slate-400">
                      <span>Subtotal:</span>
                      <span className="text-white">{formatCurrency(subtotal, activeStore.currency)}</span>
                    </div>
                    <div className="flex justify-between text-slate-400">
                      <span>Delivery Fee:</span>
                      <span className="text-slate-200">{formatCurrency(selectedDeliveryZone?.fee || 0, activeStore.currency)}</span>
                    </div>
                    <div className="flex justify-between text-white font-bold pt-1 border-t border-[#21262D]">
                      <span>Total:</span>
                      <span className="text-emerald-400">{formatCurrency(total, activeStore.currency)}</span>
                    </div>
                  </div>

                  <button
                    onClick={handleCheckoutClick}
                    className="w-full py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs rounded-lg transition-colors flex items-center justify-center gap-1.5"
                  >
                    <span>Proceed to MoMo Checkout</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              )}

            </div>
          </div>
        </div>
      )}

      {/* MoMo Checkout Modal */}
      <MomoCheckoutModal 
        isOpen={isMoMoModalOpen}
        onClose={() => {
          setIsMoMoModalOpen(false);
          setIsCartOpen(false);
        }}
        cartItems={cartItems}
        subtotal={subtotal}
        deliveryZone={selectedDeliveryZone}
        customerInfo={{
          name: customerName,
          phone: customerPhone,
          address: deliveryAddress,
        }}
        activeStore={activeStore}
        onOrderSuccess={(order) => {
          setCartItems([]);
          onOrderCompleted(order);
        }}
      />

    </div>
  );
}
