import React, { useState } from 'react';
import { 
  Code2, 
  Database, 
  Terminal, 
  Check, 
  Copy, 
  Play, 
  ShieldCheck, 
  Server, 
  Zap,
  Globe,
  Radio,
  FileCode
} from 'lucide-react';

export default function DeveloperApiHub() {
  const [activeTab, setActiveTab] = useState('schema'); // 'schema', 'webhook', 'momo-api', 'sms'
  const [copied, setCopied] = useState(false);
  const [testWebhookStatus, setTestWebhookStatus] = useState('idle'); // 'idle', 'sending', 'received'

  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSimulateWebhook = () => {
    setTestWebhookStatus('sending');
    setTimeout(() => {
      setTestWebhookStatus('received');
      setTimeout(() => setTestWebhookStatus('idle'), 4000);
    }, 1200);
  };

  const SQL_SCHEMA = `-- ==========================================
-- HUSTLELINK UGANDA (PRODUCTION SUPABASE SCHEMA)
-- Mobile-first Commerce Engine for Ugandan Youth
-- ==========================================

-- 1. EXTENSIONS
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- 2. VENDORS TABLE
CREATE TABLE vendors (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    handle VARCHAR(50) UNIQUE NOT NULL,
    store_name VARCHAR(120) NOT NULL,
    tagline TEXT,
    category VARCHAR(50) DEFAULT 'Thrift & Vintage Clothing',
    brand_color VARCHAR(20) DEFAULT '#8b5cf6',
    avatar_url TEXT,
    banner_url TEXT,
    momo_number VARCHAR(20) NOT NULL,
    momo_network VARCHAR(10) CHECK (momo_network IN ('MTN', 'Airtel')),
    momo_account_name VARCHAR(100),
    whatsapp_number VARCHAR(20) NOT NULL,
    tiktok_handle VARCHAR(50),
    instagram_handle VARCHAR(50),
    pickup_stage TEXT DEFAULT 'Ntinda Shopping Centre Stage',
    is_verified BOOLEAN DEFAULT true,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 3. PRODUCTS TABLE
CREATE TABLE products (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    vendor_id UUID REFERENCES vendors(id) ON DELETE CASCADE,
    title VARCHAR(200) NOT NULL,
    category VARCHAR(50) NOT NULL,
    price_ugx INTEGER NOT NULL,
    original_price_ugx INTEGER,
    stock_count INTEGER DEFAULT 1,
    badge VARCHAR(50),
    image_url TEXT NOT NULL,
    available_sizes TEXT[], -- e.g. ['S', 'M', 'L', 'XL']
    description TEXT,
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 4. DELIVERY ZONES (KAMPALA & WAKISO MATRIX)
CREATE TABLE delivery_zones (
    id VARCHAR(50) PRIMARY KEY,
    name VARCHAR(120) NOT NULL,
    boda_fee_ugx INTEGER NOT NULL,
    estimated_time VARCHAR(50),
    is_active BOOLEAN DEFAULT true
);

-- 5. ORDERS TABLE (MOMO SETTLED)
CREATE TABLE orders (
    id VARCHAR(20) PRIMARY KEY, -- e.g. HL-9421
    vendor_id UUID REFERENCES vendors(id) ON DELETE CASCADE,
    customer_name VARCHAR(100) NOT NULL,
    customer_phone VARCHAR(20) NOT NULL,
    delivery_address TEXT NOT NULL,
    delivery_zone_id VARCHAR(50) REFERENCES delivery_zones(id),
    subtotal_ugx INTEGER NOT NULL,
    delivery_fee_ugx INTEGER NOT NULL,
    total_ugx INTEGER NOT NULL,
    status VARCHAR(20) DEFAULT 'pending' CHECK (status IN ('pending', 'paid', 'dispatched', 'delivered', 'cancelled')),
    momo_ref VARCHAR(50),
    momo_network VARCHAR(10) CHECK (momo_network IN ('MTN', 'Airtel')),
    boda_rider_info TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 6. ORDER LINE ITEMS
CREATE TABLE order_items (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    order_id VARCHAR(20) REFERENCES orders(id) ON DELETE CASCADE,
    product_id UUID REFERENCES products(id) ON DELETE SET NULL,
    product_title VARCHAR(200) NOT NULL,
    size_selected VARCHAR(20),
    quantity INTEGER DEFAULT 1,
    unit_price_ugx INTEGER NOT NULL
);

-- 7. ROW LEVEL SECURITY (RLS) POLICIES
ALTER TABLE vendors ENABLE ROW LEVEL SECURITY;
ALTER TABLE products ENABLE ROW LEVEL SECURITY;
ALTER TABLE orders ENABLE ROW LEVEL SECURITY;

-- Public can view active stores and products
CREATE POLICY "Public stores viewable" ON vendors FOR SELECT USING (true);
CREATE POLICY "Public products viewable" ON products FOR SELECT USING (is_active = true);

-- Performance Indexes
CREATE INDEX idx_products_vendor ON products(vendor_id);
CREATE INDEX idx_orders_vendor ON orders(vendor_id);
CREATE INDEX idx_orders_status ON orders(status);`;

  const MOMO_WEBHOOK_CODE = `// ========================================================
// HUSTLELINK UGANDA - MOMO INSTANT WEBHOOK CONTROLLER
// Handles MTN MoMo / Airtel Money / Pesapal Instant IPN
// ========================================================

import { createClient } from '@supabase/supabase-js';

const supabase = createClient(
  process.env.SUPABASE_URL,
  process.env.SUPABASE_SERVICE_ROLE_KEY
);

export async function POST(req) {
  try {
    const payload = await req.json();
    
    // Example Pesapal / MTN MoMo webhook payload structure
    const { OrderNotificationType, OrderTrackingId, OrderMerchantReference, Status } = payload;

    // Verify cryptographic signature / Bearer token from Pesapal/MoMo
    const authToken = req.headers.get('authorization');
    if (!verifyMomoSignature(authToken)) {
      return new Response(JSON.stringify({ error: 'Unauthorized webhook' }), { status: 401 });
    }

    if (Status === 'COMPLETED' || Status === 'SUCCESSFUL') {
      // 1. Update Order in Supabase to 'paid'
      const { data: order, error } = await supabase
        .from('orders')
        .update({
          status: 'paid',
          momo_ref: OrderTrackingId,
        })
        .eq('id', OrderMerchantReference)
        .select('*, vendors(*)')
        .single();

      if (error) throw error;

      // 2. Trigger Africa's Talking Automated SMS to Vendor & Customer
      await sendVendorMoMoAlertSMS({
        vendorPhone: order.vendors.momo_number,
        amount: order.total_ugx,
        orderId: order.id,
        customerName: order.customer_name
      });

      console.log(\`✅ Order \${order.id} verified via MoMo. Total: UGX \${order.total_ugx}\`);
    }

    return new Response(JSON.stringify({ status: 'ACKNOWLEDGED', ref: OrderTrackingId }), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    });
  } catch (err) {
    console.error('MoMo Webhook Error:', err);
    return new Response(JSON.stringify({ error: err.message }), { status: 500 });
  }
}`;

  const SMS_GATEWAY_CODE = `// ========================================================
// AFRICA'S TALKING UGANDA SMS NOTIFICATION ENGINE
// Rate: ~UGX 28 per instant SMS in Kampala
// ========================================================

const credentials = {
  apiKey: process.env.AFRICASTALKING_API_KEY,
  username: process.env.AFRICASTALKING_USERNAME, // 'sandbox' or your live brand
};

const AfricasTalking = require('africastalking')(credentials);
const sms = AfricasTalking.SMS;

export async function sendVendorMoMoAlertSMS({ vendorPhone, amount, orderId, customerName }) {
  const options = {
    to: [vendorPhone], // e.g. '+256782449892'
    message: \`⚡ HUSTLELINK UG: Order #\${orderId} PAID! UGX \${amount.toLocaleString()} received for \${customerName}. Open app to dispatch Boda.\`,
    from: 'HUSTLELINK'
  };

  try {
    const response = await sms.send(options);
    return response;
  } catch (error) {
    console.error('SMS Error:', error);
  }
}`;

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 space-y-8">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-[#12141C] p-6 rounded-3xl border border-gray-800">
        <div>
          <div className="flex items-center gap-2">
            <span className="p-2 rounded-xl bg-purple-500/10 text-purple-400">
              <Terminal className="w-5 h-5" />
            </span>
            <h1 className="text-xl font-black text-white">Developer & API Integration Hub</h1>
          </div>
          <p className="text-xs text-gray-400 mt-1">
            Production PostgreSQL Schema, MoMo Webhook Controllers, and Africa's Talking SMS Engines.
          </p>
        </div>

        {/* Live Webhook Simulator Trigger */}
        <div className="flex items-center gap-3">
          <button
            onClick={handleSimulateWebhook}
            disabled={testWebhookStatus !== 'idle'}
            className="flex items-center gap-2 px-4 py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl text-xs font-bold shadow-lg shadow-emerald-600/20 transition-all disabled:opacity-50"
          >
            <Play className="w-3.5 h-3.5 fill-white" />
            <span>
              {testWebhookStatus === 'sending' ? 'Sending Payload...' : testWebhookStatus === 'received' ? 'Webhook 200 OK! ✅' : 'Simulate Live MoMo Webhook'}
            </span>
          </button>
        </div>
      </div>

      {/* Webhook Test Alert Box */}
      {testWebhookStatus === 'received' && (
        <div className="p-4 bg-emerald-950/60 border border-emerald-500/50 rounded-2xl text-xs text-emerald-300 flex items-center justify-between animate-in fade-in">
          <div className="flex items-center gap-2">
            <Radio className="w-4 h-4 text-emerald-400 animate-pulse" />
            <span><strong>MTN MoMo Gateway Webhook Received:</strong> TXN_REF: MOMO-UG-98310 • Status: COMPLETED • Order #HL-9421 auto-reconciled to database.</span>
          </div>
          <span className="font-mono text-[11px] bg-emerald-900/80 px-2 py-0.5 rounded">HTTP 200</span>
        </div>
      )}

      {/* Code Tabs */}
      <div className="flex items-center gap-2 border-b border-gray-800 pb-3">
        <button
          onClick={() => setActiveTab('schema')}
          className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all ${
            activeTab === 'schema'
              ? 'bg-purple-600 text-white shadow-md shadow-purple-600/30'
              : 'text-gray-400 hover:text-gray-200 hover:bg-gray-800/40'
          }`}
        >
          <Database className="w-4 h-4" />
          <span>Supabase / Postgres Schema (schema.sql)</span>
        </button>

        <button
          onClick={() => setActiveTab('webhook')}
          className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all ${
            activeTab === 'webhook'
              ? 'bg-purple-600 text-white shadow-md shadow-purple-600/30'
              : 'text-gray-400 hover:text-gray-200 hover:bg-gray-800/40'
          }`}
        >
          <Zap className="w-4 h-4" />
          <span>MoMo Webhook Controller (Node/Next.js)</span>
        </button>

        <button
          onClick={() => setActiveTab('sms')}
          className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all ${
            activeTab === 'sms'
              ? 'bg-purple-600 text-white shadow-md shadow-purple-600/30'
              : 'text-gray-400 hover:text-gray-200 hover:bg-gray-800/40'
          }`}
        >
          <Radio className="w-4 h-4" />
          <span>Africa's Talking SMS Dispatcher</span>
        </button>
      </div>

      {/* Code Box */}
      <div className="relative bg-[#0A0B10] border border-gray-800 rounded-3xl overflow-hidden shadow-2xl">
        <div className="flex items-center justify-between px-6 py-3 bg-[#11131B] border-b border-gray-800">
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-red-500/80"></span>
            <span className="w-3 h-3 rounded-full bg-yellow-500/80"></span>
            <span className="w-3 h-3 rounded-full bg-green-500/80"></span>
            <span className="text-xs font-mono text-gray-400 ml-2">
              {activeTab === 'schema' ? 'supabase_schema.sql' : activeTab === 'webhook' ? 'api/momo/webhook.js' : 'services/africasTalkingSMS.js'}
            </span>
          </div>

          <button
            onClick={() => {
              const code = activeTab === 'schema' ? SQL_SCHEMA : activeTab === 'webhook' ? MOMO_WEBHOOK_CODE : SMS_GATEWAY_CODE;
              copyToClipboard(code);
            }}
            className="flex items-center gap-1.5 px-3 py-1 bg-[#1c1f2b] hover:bg-gray-800 text-gray-300 rounded-lg text-xs font-medium border border-gray-700 transition-colors"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
            <span>{copied ? 'Copied to Clipboard!' : 'Copy Code'}</span>
          </button>
        </div>

        <pre className="p-6 text-xs font-mono text-gray-300 overflow-x-auto leading-relaxed max-h-[500px]">
          <code>
            {activeTab === 'schema' && SQL_SCHEMA}
            {activeTab === 'webhook' && MOMO_WEBHOOK_CODE}
            {activeTab === 'sms' && SMS_GATEWAY_CODE}
          </code>
        </pre>
      </div>

      {/* Payment Gateway Guide for Uganda */}
      <div className="bg-[#12141C] border border-gray-800 rounded-3xl p-6 space-y-4">
        <h3 className="text-base font-bold text-white flex items-center gap-2">
          <ShieldCheck className="w-5 h-5 text-emerald-400" />
          Recommended Payment Gateways for Uganda MoMo Deployment
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
          <div className="p-4 bg-[#171922] rounded-2xl border border-gray-800 space-y-2">
            <h4 className="font-bold text-white text-sm text-yellow-400">1. Pesapal v3 API</h4>
            <p className="text-gray-400">
              Directly certified by Bank of Uganda. Handles MTN MoMo, Airtel Money, and Visa/Mastercard with 3.5% processing fee. Instant USSD push prompts.
            </p>
            <p className="text-[11px] text-purple-300">Docs: pesapal.com/integration</p>
          </div>

          <div className="p-4 bg-[#171922] rounded-2xl border border-gray-800 space-y-2">
            <h4 className="font-bold text-white text-sm text-emerald-400">2. Yo! Payments Uganda</h4>
            <p className="text-gray-400">
              Local Ugandan payment aggregator based in Kololo. Lowest transaction fee for MTN and Airtel Mobile Money push. Instant MoMo webhook callbacks.
            </p>
            <p className="text-[11px] text-purple-300">Docs: payments.yo.co.ug</p>
          </div>

          <div className="p-4 bg-[#171922] rounded-2xl border border-gray-800 space-y-2">
            <h4 className="font-bold text-white text-sm text-pink-400">3. Flutterwave / Beyonic</h4>
            <p className="text-gray-400">
              Great for pan-African scaling (Uganda, Kenya, Rwanda, Tanzania). Supports instant automated MoMo payouts directly to vendor wallets.
            </p>
            <p className="text-[11px] text-purple-300">Docs: developer.flutterwave.com</p>
          </div>
        </div>
      </div>

    </div>
  );
}
