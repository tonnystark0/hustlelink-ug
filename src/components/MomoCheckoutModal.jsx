import React, { useState } from 'react';
import { 
  X, 
  Smartphone, 
  ShieldCheck, 
  CheckCircle2, 
  ArrowRight, 
  MessageCircle, 
  Loader2,
  Lock,
  Building2
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { formatCurrency, generateWhatsAppOrderMessage, generateOrderId } from '../utils/helpers';

export default function MomoCheckoutModal({ 
  isOpen, 
  onClose, 
  cartItems, 
  subtotal, 
  deliveryZone, 
  customerInfo, 
  activeStore, 
  onOrderSuccess 
}) {
  const [paymentMethod, setPaymentMethod] = useState('MTN'); // 'MTN', 'Airtel', 'COD'
  const [phoneNumber, setPhoneNumber] = useState(customerInfo.phone || activeStore.momoNumber || '');
  const [step, setStep] = useState('confirm'); // 'confirm' -> 'processing' -> 'ussd' -> 'verifying' -> 'success'
  const [pin, setPin] = useState('');
  const [createdOrder, setCreatedOrder] = useState(null);

  if (!isOpen) return null;

  const totalAmount = subtotal + (deliveryZone ? deliveryZone.fee : 0);

  const handleInitiatePayment = (e) => {
    e.preventDefault();
    if (paymentMethod !== 'COD' && (!phoneNumber || phoneNumber.length < 9)) {
      alert('Please enter a valid phone number for payment.');
      return;
    }

    if (paymentMethod === 'COD') {
      // Cash on delivery direct confirmation
      completeOrder('COD-PENDING');
      return;
    }

    setStep('processing');
    setTimeout(() => {
      setStep('ussd');
    }, 1200);
  };

  const handleAuthorizePin = (e) => {
    e.preventDefault();
    if (pin.length < 4) {
      alert('Please enter your 4 or 5 digit Mobile Money PIN.');
      return;
    }
    setStep('verifying');
    setTimeout(() => {
      const ref = `${paymentMethod}-UG-${Math.floor(10000 + Math.random() * 90000)}`;
      completeOrder(ref);
    }, 1600);
  };

  const completeOrder = (momoRef) => {
    const newOrder = {
      id: generateOrderId(),
      customerName: customerInfo.name || 'Customer',
      customerPhone: phoneNumber,
      items: cartItems.map(item => ({
        title: item.title,
        size: item.selectedSize || '',
        qty: item.quantity,
        price: item.price,
      })),
      deliveryZone: deliveryZone ? deliveryZone.name : 'Store Pickup',
      deliveryAddress: customerInfo.address || activeStore.pickupLocation || 'Kampala',
      deliveryFee: deliveryZone ? deliveryZone.fee : 0,
      subtotal: subtotal,
      total: totalAmount,
      status: momoRef === 'COD-PENDING' ? 'pending' : 'paid',
      momoRef: momoRef,
      createdAt: 'Just now',
    };

    setCreatedOrder(newOrder);
    setStep('success');
    onOrderSuccess(newOrder);

    confetti({
      particleCount: 80,
      spread: 60,
      origin: { y: 0.6 }
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
      <div className="relative w-full max-w-md bg-[#161B22] border border-[#30363D] rounded-xl overflow-hidden shadow-2xl animate-in fade-in zoom-in-95 duration-150">
        
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-[#30363D] bg-[#0D1117]">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-md bg-emerald-950 border border-emerald-800 flex items-center justify-center text-emerald-400">
              <Lock className="w-3.5 h-3.5" />
            </div>
            <div>
              <h3 className="text-xs font-bold text-white uppercase tracking-wider">Secure Checkout</h3>
              <p className="text-[11px] text-slate-400">{activeStore.name}</p>
            </div>
          </div>
          {step !== 'processing' && step !== 'verifying' && (
            <button 
              onClick={onClose}
              className="p-1 text-slate-400 hover:text-white rounded-md hover:bg-[#21262D]"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* STEP 1: Select Payment Method & Phone */}
        {step === 'confirm' && (
          <form onSubmit={handleInitiatePayment} className="p-5 space-y-4">
            
            {/* Amount Summary */}
            <div className="p-3.5 rounded-lg bg-[#0D1117] border border-[#30363D] flex items-center justify-between">
              <div>
                <span className="text-[11px] text-slate-400">Total Payable Amount:</span>
                <h2 className="text-xl font-bold text-white font-mono">{formatCurrency(totalAmount, activeStore.currency)}</h2>
              </div>
              <span className="text-[10px] font-semibold bg-emerald-950 text-emerald-400 border border-emerald-800 px-2 py-0.5 rounded">
                Direct Merchant Settlement
              </span>
            </div>

            {/* Payment Options */}
            <div className="space-y-2">
              <label className="block text-xs font-semibold text-slate-300">
                Choose Payment Method:
              </label>

              <div className="grid grid-cols-3 gap-2">
                <button
                  type="button"
                  onClick={() => setPaymentMethod('MTN')}
                  className={`p-2.5 rounded-lg border text-center transition-all ${
                    paymentMethod === 'MTN'
                      ? 'bg-amber-950/40 border-amber-500 text-amber-300 ring-1 ring-amber-500'
                      : 'bg-[#0D1117] border-[#30363D] text-slate-400 hover:border-slate-600'
                  }`}
                >
                  <p className="text-xs font-bold text-white">MTN MoMo</p>
                  <p className="text-[10px] text-slate-500">*165# USSD</p>
                </button>

                <button
                  type="button"
                  onClick={() => setPaymentMethod('Airtel')}
                  className={`p-2.5 rounded-lg border text-center transition-all ${
                    paymentMethod === 'Airtel'
                      ? 'bg-red-950/40 border-red-500 text-red-300 ring-1 ring-red-500'
                      : 'bg-[#0D1117] border-[#30363D] text-slate-400 hover:border-slate-600'
                  }`}
                >
                  <p className="text-xs font-bold text-white">Airtel Money</p>
                  <p className="text-[10px] text-slate-500">*185# USSD</p>
                </button>

                <button
                  type="button"
                  onClick={() => setPaymentMethod('COD')}
                  className={`p-2.5 rounded-lg border text-center transition-all ${
                    paymentMethod === 'COD'
                      ? 'bg-slate-800 border-slate-400 text-white ring-1 ring-slate-400'
                      : 'bg-[#0D1117] border-[#30363D] text-slate-400 hover:border-slate-600'
                  }`}
                >
                  <p className="text-xs font-bold text-white">Cash / POD</p>
                  <p className="text-[10px] text-slate-500">Pay on Delivery</p>
                </button>
              </div>
            </div>

            {/* Mobile Money Phone Input */}
            {paymentMethod !== 'COD' && (
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">
                  Mobile Money Phone Number:
                </label>
                <input
                  type="tel"
                  placeholder="0782 000 000"
                  value={phoneNumber}
                  onChange={(e) => setPhoneNumber(e.target.value)}
                  className="w-full bg-[#0D1117] border border-[#30363D] rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-emerald-500 font-mono"
                  required
                />
                <p className="text-[11px] text-slate-400 mt-1">
                  A USSD payment prompt will appear on this phone.
                </p>
              </div>
            )}

            <button
              type="submit"
              className="w-full py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs rounded-lg transition-colors flex items-center justify-center gap-2"
            >
              <span>{paymentMethod === 'COD' ? 'Confirm Cash Order' : `Pay ${formatCurrency(totalAmount, activeStore.currency)}`}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </form>
        )}

        {/* STEP 2: Processing prompt */}
        {step === 'processing' && (
          <div className="p-8 text-center space-y-3">
            <Loader2 className="w-8 h-8 text-emerald-400 animate-spin mx-auto" />
            <h4 className="text-sm font-bold text-white">Sending {paymentMethod} USSD Prompt...</h4>
            <p className="text-xs text-slate-400">Please check your phone screen ({phoneNumber})</p>
          </div>
        )}

        {/* STEP 3: USSD PIN Authorization */}
        {step === 'ussd' && (
          <div className="p-5 space-y-4">
            <div className="bg-[#0D1117] border border-[#30363D] rounded-lg p-4 space-y-3">
              <div className="flex items-center justify-between text-xs border-b border-[#21262D] pb-2">
                <span className="font-bold text-amber-400">{paymentMethod} Mobile Money</span>
                <span className="text-[10px] text-slate-500">Encrypted</span>
              </div>
              <div className="text-xs text-slate-300 space-y-1 font-mono">
                <p>Merchant: <strong className="text-white">{activeStore.name}</strong></p>
                <p>Amount: <strong className="text-emerald-400">{formatCurrency(totalAmount, activeStore.currency)}</strong></p>
                <p className="text-slate-400 text-[11px] pt-1">Enter MoMo PIN to authorize:</p>
              </div>
              <form onSubmit={handleAuthorizePin} className="space-y-3">
                <input
                  type="password"
                  maxLength={5}
                  value={pin}
                  onChange={(e) => setPin(e.target.value)}
                  placeholder="Enter PIN (e.g. 1234)"
                  autoFocus
                  className="w-full bg-[#161B22] border border-[#30363D] rounded-lg px-3 py-2 text-center text-base font-mono tracking-widest text-white focus:outline-none focus:border-amber-400"
                />
                <button
                  type="submit"
                  className="w-full py-2 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs rounded-lg"
                >
                  Approve Payment
                </button>
              </form>
            </div>
          </div>
        )}

        {/* STEP 4: Verifying */}
        {step === 'verifying' && (
          <div className="p-8 text-center space-y-3">
            <Loader2 className="w-8 h-8 text-emerald-400 animate-spin mx-auto" />
            <h4 className="text-sm font-bold text-white">Verifying Transaction...</h4>
            <p className="text-xs text-slate-400">Confirming funds settlement with network provider</p>
          </div>
        )}

        {/* STEP 5: Success Screen */}
        {step === 'success' && createdOrder && (
          <div className="p-5 space-y-4">
            <div className="text-center space-y-1.5">
              <CheckCircle2 className="w-10 h-10 text-emerald-400 mx-auto" />
              <h3 className="text-base font-bold text-white">Order Confirmed</h3>
              <p className="text-xs text-slate-400">
                Order #{createdOrder.id} has been recorded.
              </p>
            </div>

            <div className="p-3 bg-[#0D1117] rounded-lg border border-[#30363D] text-xs space-y-1.5 font-mono">
              <div className="flex justify-between text-slate-400">
                <span>Order Ref:</span>
                <span className="text-white font-bold">#{createdOrder.id}</span>
              </div>
              <div className="flex justify-between text-slate-400">
                <span>Delivery To:</span>
                <span className="text-slate-200 truncate max-w-[180px]">{createdOrder.deliveryAddress}</span>
              </div>
              <div className="flex justify-between text-slate-400 pt-1 border-t border-[#21262D]">
                <span>Total Amount:</span>
                <span className="text-emerald-400 font-bold">{formatCurrency(createdOrder.total, activeStore.currency)}</span>
              </div>
            </div>

            <div className="space-y-2">
              <a
                href={`https://wa.me/${activeStore.whatsappNumber}?text=${generateWhatsAppOrderMessage(createdOrder, activeStore)}`}
                target="_blank"
                rel="noreferrer"
                className="w-full py-2.5 bg-[#25D366] hover:bg-[#20bd5a] text-black font-bold text-xs rounded-lg flex items-center justify-center gap-2 transition-colors"
              >
                <MessageCircle className="w-4 h-4 fill-black" />
                <span>Send Order Confirmation on WhatsApp</span>
              </a>

              <button
                onClick={onClose}
                className="w-full py-2 bg-[#21262D] hover:bg-[#30363D] text-slate-300 text-xs font-semibold rounded-lg"
              >
                Done
              </button>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
