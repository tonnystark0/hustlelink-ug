import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || '';
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || '';

export const isSupabaseConfigured = () => {
  return Boolean(
    supabaseUrl && 
    supabaseAnonKey && 
    supabaseUrl.startsWith('https://') &&
    supabaseAnonKey.length > 20
  );
};

export const supabase = isSupabaseConfigured()
  ? createClient(supabaseUrl, supabaseAnonKey)
  : null;

// ==========================================
// STORE DATABASE HELPERS
// ==========================================

export async function dbFetchStores() {
  if (!supabase) return null;
  try {
    const { data, error } = await supabase
      .from('stores')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) {
      console.warn('Supabase fetchStores error:', error.message);
      return null;
    }
    return data;
  } catch (err) {
    console.warn('Supabase fetch error:', err);
    return null;
  }
}

export async function dbSaveStore(store) {
  if (!supabase) return null;
  try {
    const payload = {
      id: store.id,
      name: store.name,
      handle: store.handle,
      tagline: store.tagline || '',
      category: store.category || '',
      logo_url: store.logoUrl || '',
      logo_text: store.logoText || '',
      logo_bg: store.logoBg || '#1E293B',
      whatsapp_number: store.whatsappNumber || '',
      momo_number: store.momoNumber || '',
      momo_name: store.momoAccountName || '',
      momo_network: store.momoNetwork || 'MTN',
      physical_address: store.physicalAddress || '',
      pickup_location: store.pickupLocation || '',
      currency: store.currency || 'UGX',
      instagram: store.instagram || '',
      tiktok: store.tiktok || '',
      verified: store.verified !== false,
    };

    const { data, error } = await supabase
      .from('stores')
      .upsert(payload, { onConflict: 'id' })
      .select()
      .single();

    if (error) throw error;
    return data;
  } catch (err) {
    console.error('Supabase save store error:', err);
    return null;
  }
}

// ==========================================
// PRODUCTS DATABASE HELPERS
// ==========================================

export async function dbFetchProducts(storeId) {
  if (!supabase) return null;
  try {
    let query = supabase.from('products').select('*');
    if (storeId) {
      query = query.eq('store_id', storeId);
    }
    const { data, error } = await query.order('created_at', { ascending: false });
    if (error) throw error;
    
    // Map DB fields to camelCase
    return data.map(p => ({
      id: p.id,
      storeId: p.store_id,
      title: p.title,
      category: p.category,
      price: p.price,
      originalPrice: p.original_price,
      stock: p.stock,
      badge: p.badge,
      image: p.image,
      sizes: p.sizes || [],
      description: p.description,
      isActive: p.is_active,
    }));
  } catch (err) {
    console.warn('Supabase fetch products error:', err);
    return null;
  }
}

export async function dbSaveProduct(product) {
  if (!supabase) return null;
  try {
    const payload = {
      id: product.id,
      store_id: product.storeId,
      title: product.title,
      category: product.category,
      price: product.price,
      original_price: product.originalPrice || null,
      stock: product.stock || 10,
      badge: product.badge || '',
      image: product.image || '',
      sizes: product.sizes || [],
      description: product.description || '',
      is_active: product.isActive !== false,
    };

    const { data, error } = await supabase
      .from('products')
      .upsert(payload, { onConflict: 'id' })
      .select()
      .single();

    if (error) throw error;
    return data;
  } catch (err) {
    console.error('Supabase save product error:', err);
    return null;
  }
}

export async function dbDeleteProduct(productId) {
  if (!supabase) return null;
  try {
    const { error } = await supabase.from('products').delete().eq('id', productId);
    if (error) throw error;
    return true;
  } catch (err) {
    console.error('Supabase delete product error:', err);
    return false;
  }
}

// ==========================================
// ORDERS DATABASE HELPERS
// ==========================================

export async function dbFetchOrders(storeId) {
  if (!supabase) return null;
  try {
    let query = supabase.from('orders').select('*');
    if (storeId) {
      query = query.eq('store_id', storeId);
    }
    const { data, error } = await query.order('created_at', { ascending: false });
    if (error) throw error;

    return data.map(o => ({
      id: o.id,
      storeId: o.store_id,
      customerName: o.customer_name,
      customerPhone: o.customer_phone,
      deliveryAddress: o.delivery_address,
      deliveryZone: o.delivery_zone,
      deliveryFee: o.delivery_fee,
      subtotal: o.subtotal,
      total: o.total,
      status: o.status,
      momoRef: o.momo_ref,
      items: o.items || [],
      createdAt: new Date(o.created_at).toLocaleDateString(),
    }));
  } catch (err) {
    console.warn('Supabase fetch orders error:', err);
    return null;
  }
}

export async function dbSaveOrder(order, storeId) {
  if (!supabase) return null;
  try {
    const payload = {
      id: order.id,
      store_id: storeId,
      customer_name: order.customerName,
      customer_phone: order.customerPhone,
      delivery_address: order.deliveryAddress,
      delivery_zone: order.deliveryZone,
      delivery_fee: order.deliveryFee || 0,
      subtotal: order.subtotal,
      total: order.total,
      status: order.status || 'pending',
      momo_ref: order.momoRef || '',
      items: order.items || [],
    };

    const { data, error } = await supabase.from('orders').insert(payload).select().single();
    if (error) throw error;
    return data;
  } catch (err) {
    console.error('Supabase save order error:', err);
    return null;
  }
}

export async function dbUpdateOrderStatus(orderId, newStatus) {
  if (!supabase) return null;
  try {
    const { error } = await supabase
      .from('orders')
      .update({ status: newStatus })
      .eq('id', orderId);

    if (error) throw error;
    return true;
  } catch (err) {
    console.error('Supabase update order status error:', err);
    return false;
  }
}
