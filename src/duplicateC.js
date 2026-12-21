'use strict';

function dupBlockAlpha(items, tier, taxRate, flagA, flagB, flagC) {
  let subtotal = 0;
  for (const item of items) {
    if (item && item.price > 0 && item.quantity > 0) {
      let lineTotal = item.price * item.quantity;
      if (flagA && item.category === 'BOOK') {
        lineTotal = lineTotal * 0.95;
      } else if (flagB && item.category === 'ELEC') {
        lineTotal = lineTotal * 0.92;
      } else if (flagC && item.category === 'FOOD') {
        lineTotal = lineTotal * 0.98;
      }
      subtotal += lineTotal;
    }
  }
  let discount = 0;
  if (tier === 'VIP') {
    discount = subtotal * 0.15;
  } else if (tier === 'LOYAL') {
    discount = subtotal * 0.08;
  } else if (tier === 'STAFF') {
    discount = subtotal * 0.25;
  }
  const taxable = Math.max(0, subtotal - discount);
  const tax = taxable * (taxRate || 0);
  const shipping = taxable > 100 ? 0 : 12;
  const grandTotal = taxable + tax + shipping;
  return {
    subtotal: Number(subtotal.toFixed(2)),
    discount: Number(discount.toFixed(2)),
    tax: Number(tax.toFixed(2)),
    shipping: Number(shipping.toFixed(2)),
    grandTotal: Number(grandTotal.toFixed(2)),
  };
}

module.exports = { dupBlockAlpha };
