-- =========================================================
-- HUSTLELINK UGANDA — SUPABASE DATABASE SETUP SCRIPT
-- Paste this entire code into your Supabase SQL Editor and click RUN
-- =========================================================

-- 1. CREATE STORES TABLE
CREATE TABLE IF NOT EXISTS public.stores (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    handle TEXT UNIQUE NOT NULL,
    tagline TEXT,
    category TEXT DEFAULT 'General Retail & Wholesale',
    logo_url TEXT,
    logo_text TEXT,
    logo_bg TEXT DEFAULT '#1E293B',
    banner_url TEXT,
    whatsapp_number TEXT NOT NULL,
    contact_email TEXT,
    momo_number TEXT,
    momo_name TEXT,
    momo_network TEXT DEFAULT 'MTN',
    physical_address TEXT,
    pickup_location TEXT,
    currency TEXT DEFAULT 'UGX',
    instagram TEXT,
    tiktok TEXT,
    verified BOOLEAN DEFAULT true,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 2. CREATE PRODUCTS TABLE
CREATE TABLE IF NOT EXISTS public.products (
    id TEXT PRIMARY KEY,
    store_id TEXT REFERENCES public.stores(id) ON DELETE CASCADE,
    title TEXT NOT NULL,
    category TEXT NOT NULL,
    price INTEGER NOT NULL,
    original_price INTEGER,
    stock INTEGER DEFAULT 10,
    badge TEXT,
    image TEXT,
    sizes TEXT[],
    description TEXT,
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 3. CREATE ORDERS TABLE
CREATE TABLE IF NOT EXISTS public.orders (
    id TEXT PRIMARY KEY,
    store_id TEXT REFERENCES public.stores(id) ON DELETE CASCADE,
    customer_name TEXT NOT NULL,
    customer_phone TEXT NOT NULL,
    delivery_address TEXT NOT NULL,
    delivery_zone TEXT,
    delivery_fee INTEGER DEFAULT 0,
    subtotal INTEGER NOT NULL,
    total INTEGER NOT NULL,
    status TEXT DEFAULT 'pending' CHECK (status IN ('pending', 'paid', 'dispatched', 'delivered', 'cancelled')),
    momo_ref TEXT,
    items JSONB NOT NULL DEFAULT '[]'::jsonb,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 4. ENABLE ROW LEVEL SECURITY (RLS)
ALTER TABLE public.stores ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.products ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.orders ENABLE ROW LEVEL SECURITY;

-- 5. CREATE PUBLIC ACCESS POLICIES (Allows Stores, Products & Orders to be Read/Written)
DROP POLICY IF EXISTS "Public stores are viewable and creatable" ON public.stores;
CREATE POLICY "Public stores are viewable and creatable" 
ON public.stores FOR ALL USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "Public products are viewable and manageable" ON public.products;
CREATE POLICY "Public products are viewable and manageable" 
ON public.products FOR ALL USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "Public orders are viewable and insertable" ON public.orders;
CREATE POLICY "Public orders are viewable and insertable" 
ON public.orders FOR ALL USING (true) WITH CHECK (true);

-- 6. PERFORMANCE INDEXES
CREATE INDEX IF NOT EXISTS idx_stores_handle ON public.stores(handle);
CREATE INDEX IF NOT EXISTS idx_products_store_id ON public.products(store_id);
CREATE INDEX IF NOT EXISTS idx_orders_store_id ON public.orders(store_id);
