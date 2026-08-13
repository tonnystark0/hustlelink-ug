import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Storefront from './components/Storefront';
import MerchantDashboard from './components/MerchantDashboard';
import StoreCreatorWizard from './components/StoreCreatorWizard';
import { 
  INITIAL_MERCHANT_STORE, 
  INITIAL_MERCHANT_PRODUCTS, 
  DEFAULT_DELIVERY_ZONES 
} from './data/categories';
import { 
  isSupabaseConfigured,
  dbFetchStores,
  dbSaveStore,
  dbFetchProducts,
  dbSaveProduct,
  dbDeleteProduct,
  dbFetchOrders,
  dbSaveOrder,
  dbUpdateOrderStatus
} from './lib/supabase';

export default function App() {
  const [isCloudConnected, setIsCloudConnected] = useState(() => {
    return isSupabaseConfigured() || Boolean(localStorage.getItem('hustlelink_supabase_url'));
  });

  // Load initial state from localStorage or defaults
  const [stores, setStores] = useState(() => {
    const saved = localStorage.getItem('hustlelink_merchant_stores');
    return saved ? JSON.parse(saved) : [INITIAL_MERCHANT_STORE];
  });

  const [activeStore, setActiveStore] = useState(() => {
    const savedActiveId = localStorage.getItem('hustlelink_active_store_id');
    const savedStores = localStorage.getItem('hustlelink_merchant_stores');
    const storeList = savedStores ? JSON.parse(savedStores) : [INITIAL_MERCHANT_STORE];
    const found = storeList.find(s => s.id === savedActiveId);
    return found || storeList[0];
  });

  const [products, setProducts] = useState(() => {
    const saved = localStorage.getItem('hustlelink_merchant_products');
    return saved ? JSON.parse(saved) : INITIAL_MERCHANT_PRODUCTS;
  });

  const [deliveryZones, setDeliveryZones] = useState(() => {
    const saved = localStorage.getItem('hustlelink_delivery_zones');
    return saved ? JSON.parse(saved) : DEFAULT_DELIVERY_ZONES;
  });

  const [orders, setOrders] = useState(() => {
    const saved = localStorage.getItem('hustlelink_merchant_orders');
    return saved ? JSON.parse(saved) : [];
  });

  const [cartItems, setCartItems] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [currentView, setCurrentView] = useState('dashboard'); // 'storefront' | 'dashboard' | 'create-store'

  // Sync with Supabase on mount if configured
  useEffect(() => {
    async function loadCloudData() {
      const cloudStores = await dbFetchStores();
      if (cloudStores && cloudStores.length > 0) {
        setStores(cloudStores);
        if (!activeStore || !cloudStores.find(s => s.id === activeStore.id)) {
          setActiveStore(cloudStores[0]);
        }
      }

      if (activeStore) {
        const cloudProducts = await dbFetchProducts(activeStore.id);
        if (cloudProducts && cloudProducts.length > 0) {
          setProducts(cloudProducts);
        }

        const cloudOrders = await dbFetchOrders(activeStore.id);
        if (cloudOrders) {
          setOrders(cloudOrders);
        }
      }
    }

    if (isCloudConnected) {
      loadCloudData();
    }
  }, [isCloudConnected, activeStore?.id]);

  // Persist state to localStorage
  useEffect(() => {
    localStorage.setItem('hustlelink_merchant_stores', JSON.stringify(stores));
  }, [stores]);

  useEffect(() => {
    if (activeStore) {
      localStorage.setItem('hustlelink_active_store_id', activeStore.id);
    }
  }, [activeStore]);

  useEffect(() => {
    localStorage.setItem('hustlelink_merchant_products', JSON.stringify(products));
  }, [products]);

  useEffect(() => {
    localStorage.setItem('hustlelink_delivery_zones', JSON.stringify(deliveryZones));
  }, [deliveryZones]);

  useEffect(() => {
    localStorage.setItem('hustlelink_merchant_orders', JSON.stringify(orders));
  }, [orders]);

  // Handle URL hash routing (#store/handle)
  useEffect(() => {
    const handleHash = () => {
      const hash = window.location.hash;
      if (hash.startsWith('#store/')) {
        const handle = hash.replace('#store/', '');
        const targetStore = stores.find(s => s.handle === handle);
        if (targetStore) {
          setActiveStore(targetStore);
          setCurrentView('storefront');
        }
      }
    };
    handleHash();
    window.addEventListener('hashchange', handleHash);
    return () => window.removeEventListener('hashchange', handleHash);
  }, [stores]);

  // Create store
  const handleStoreCreated = async (newStore) => {
    const updatedStores = [newStore, ...stores];
    setStores(updatedStores);
    setActiveStore(newStore);
    setCurrentView('dashboard');
    window.location.hash = `store/${newStore.handle}`;

    // Cloud sync
    await dbSaveStore(newStore);
  };

  // Save/Update store profile
  const handleUpdateStore = async (updatedStore) => {
    setActiveStore(updatedStore);
    setStores(stores.map(s => s.id === updatedStore.id ? updatedStore : s));
    await dbSaveStore(updatedStore);
  };

  // Complete Order
  const handleOrderCompleted = async (newOrder) => {
    setOrders([newOrder, ...orders]);
    await dbSaveOrder(newOrder, activeStore.id);
  };

  // Update order status
  const handleUpdateOrderStatus = async (orderId, newStatus) => {
    setOrders(orders.map(o => o.id === orderId ? { ...o, status: newStatus } : o));
    await dbUpdateOrderStatus(orderId, newStatus);
  };

  // Create Product
  const handleAddProduct = async (newProd) => {
    setProducts([newProd, ...products]);
    await dbSaveProduct(newProd);
  };

  // Delete Product
  const handleDeleteProduct = async (prodId) => {
    setProducts(products.filter(p => p.id !== prodId));
    await dbDeleteProduct(prodId);
  };

  // Save database keys from modal
  const handleSaveDatabaseKeys = (url, key) => {
    setIsCloudConnected(Boolean(url && key));
    window.location.reload();
  };

  return (
    <div className="min-h-screen bg-[#0D1117] text-slate-100 flex flex-col font-sans selection:bg-emerald-600 selection:text-white">
      {/* Top Navbar */}
      <Navbar
        currentView={currentView}
        setCurrentView={setCurrentView}
        cartCount={cartItems.reduce((c, i) => c + i.quantity, 0)}
        onOpenCart={() => setIsCartOpen(true)}
        activeStore={activeStore}
        stores={stores}
        setActiveStore={setActiveStore}
        isCloudConnected={isCloudConnected}
        onSaveDatabaseKeys={handleSaveDatabaseKeys}
      />

      {/* Main View Router */}
      <main className="flex-1">
        {currentView === 'storefront' && (
          <Storefront
            activeStore={activeStore}
            products={products}
            deliveryZones={deliveryZones}
            cartItems={cartItems}
            setCartItems={setCartItems}
            isCartOpen={isCartOpen}
            setIsCartOpen={setIsCartOpen}
            onOrderCompleted={handleOrderCompleted}
          />
        )}

        {currentView === 'dashboard' && (
          <MerchantDashboard
            activeStore={activeStore}
            setActiveStore={handleUpdateStore}
            products={products.filter(p => p.storeId === activeStore.id || !p.storeId)}
            setProducts={setProducts}
            orders={orders}
            setOrders={setOrders}
            deliveryZones={deliveryZones}
            setDeliveryZones={setDeliveryZones}
          />
        )}

        {currentView === 'create-store' && (
          <StoreCreatorWizard
            onStoreCreated={handleStoreCreated}
          />
        )}
      </main>
    </div>
  );
}
