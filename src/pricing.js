'use strict';

function calculateSubtotal(items) {
  if (!Array.isArray(items) || items.length === 0) {
    return 0;
  }
  let total = 0;
  for (const item of items) {
    if (item && item.price > 0 && item.quantity > 0) {
      total += item.price * item.quantity;
    }
  }
  return Number(total.toFixed(2));
}

function calculateDiscount(subtotal, tier) {
  if (subtotal <= 0) {
    return 0;
  }
  if (tier === 'VIP') {
    return Number((subtotal * 0.15).toFixed(2));
  }
  if (tier === 'LOYAL') {
    return Number((subtotal * 0.08).toFixed(2));
  }
  return 0;
}

function calculateTax(amount, rate) {
  if (amount <= 0 || rate <= 0) {
    return 0;
  }
  return Number((amount * rate).toFixed(2));
}

module.exports = {
  calculateSubtotal,
  calculateDiscount,
  calculateTax,
};
