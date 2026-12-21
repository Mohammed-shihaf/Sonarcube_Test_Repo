'use strict';

const { calculateSubtotal, calculateDiscount, calculateTax } = require('./pricing');
const { reserveStock } = require('./inventory');

function processOrder(order, inventory) {
  if (!order || !Array.isArray(order.items) || order.items.length === 0) {
    return { ok: false, reason: 'EMPTY_ORDER' };
  }
  for (const item of order.items) {
    if (!reserveStock(inventory, item.sku, item.quantity)) {
      return { ok: false, reason: 'OUT_OF_STOCK', sku: item.sku };
    }
  }
  const subtotal = calculateSubtotal(order.items);
  const discount = calculateDiscount(subtotal, order.tier || 'STANDARD');
  const taxable = Math.max(0, subtotal - discount);
  const tax = calculateTax(taxable, order.taxRate || 0);
  const total = Number((taxable + tax).toFixed(2));
  return { ok: true, subtotal, discount, tax, total };
}

function summarizeOrder(result) {
  if (!result || !result.ok) {
    return 'FAILED:' + (result ? result.reason : 'UNKNOWN');
  }
  return 'OK:total=' + result.total.toFixed(2);
}

module.exports = {
  processOrder,
  summarizeOrder,
};
