// Currency formatter for Ugandan Shillings (UGX) or foreign currencies
export const formatCurrency = (amount, currency = 'UGX') => {
  if (typeof amount !== 'number') return `${currency} 0`;
  return `${currency} ` + amount.toLocaleString('en-US');
};

// Clean WhatsApp message generator for customer orders
export const generateWhatsAppOrderMessage = (order, store) => {
  const itemsText = order.items
    .map(item => `• ${item.qty}x ${item.title} ${item.size ? `[${item.size}]` : ''} - ${formatCurrency(item.price * item.qty, store.currency)}`)
    .join('\n');

  const message = `*🛍️ NEW ORDER - ${store.name.toUpperCase()}*
---------------------------------------
*Order Reference:* #${order.id}
*Customer:* ${order.customerName}
*Phone / MoMo:* ${order.customerPhone}

*Ordered Items:*
${itemsText}

*Delivery Area:* ${order.deliveryZone}
*Address / Landmark:* ${order.deliveryAddress}
*Delivery Fee:* ${formatCurrency(order.deliveryFee, store.currency)}

*Total Paid / Due:* ${formatCurrency(order.total, store.currency)}
*Payment Status:* ${order.status === 'paid' ? '✅ Paid via Mobile Money' : '⏳ Pending Payment'}
${order.momoRef ? `*MoMo Ref:* ${order.momoRef}\n` : ''}
---------------------------------------
_Sent via ${store.name} Online Store_`;

  return encodeURIComponent(message);
};

// Dispatch message formatted for delivery rider/courier
export const generateCourierDispatchMessage = (order, store) => {
  const message = `*📦 DISPATCH TASK - ${store.name.toUpperCase()}*
---------------------------------------
*Order Ref:* #${order.id}
*Pickup Location:* ${store.pickupLocation || store.physicalAddress}
*Store Contact:* ${store.whatsappNumber}

*Deliver To:* ${order.customerName}
*Customer Phone:* ${order.customerPhone}
*Destination:* ${order.deliveryZone}
*Address / Directions:* ${order.deliveryAddress}

*Delivery Fee:* ${formatCurrency(order.deliveryFee, store.currency)}
*Package Summary:* ${order.items.map(i => `${i.qty}x ${i.title}`).join(', ')}

_Please confirm pickup time._`;

  return encodeURIComponent(message);
};

// Generate unique order ID
export const generateOrderId = () => {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let result = '';
  for (let i = 0; i < 4; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return `ORD-${result}`;
};
