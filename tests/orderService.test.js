'use strict';

const assert = require('node:assert/strict');
const { test } = require('node:test');
const { calculateSubtotal, calculateDiscount, calculateTax } = require('../src/pricing');
const { checkStock, reserveStock, restock } = require('../src/inventory');
const { processOrder, summarizeOrder } = require('../src/orderService');
const { formatCurrency, formatLineItem, formatReceipt } = require('../src/formatter');

test('pricing handles items, discounts, and tax', () => {
  assert.equal(calculateSubtotal([]), 0);
  assert.equal(calculateSubtotal([{ price: 10, quantity: 2 }]), 20);
  assert.equal(calculateDiscount(0, 'VIP'), 0);
  assert.equal(calculateDiscount(100, 'VIP'), 15);
  assert.equal(calculateDiscount(100, 'LOYAL'), 8);
  assert.equal(calculateDiscount(100, 'STANDARD'), 0);
  assert.equal(calculateTax(100, 0.1), 10);
  assert.equal(calculateTax(0, 0.1), 0);
});

test('inventory checks, reserves, and restocks', () => {
  const inv = { A: 5 };
  assert.equal(checkStock(null, 'A', 1), false);
  assert.equal(checkStock(inv, 'A', 0), false);
  assert.equal(checkStock(inv, 'A', 3), true);
  assert.equal(reserveStock(inv, 'A', 2), true);
  assert.equal(inv.A, 3);
  assert.equal(reserveStock(inv, 'A', 10), false);
  assert.equal(restock(inv, 'A', 4), true);
  assert.equal(inv.A, 7);
});

test('order service processes and summarizes', () => {
  const inv = { A: 5 };
  const ok = processOrder({ items: [{ sku: 'A', price: 20, quantity: 2 }], tier: 'VIP', taxRate: 0.1 }, inv);
  assert.equal(ok.ok, true);
  assert.equal(summarizeOrder(ok), 'OK:total=37.40');
  assert.equal(processOrder({ items: [] }, inv).ok, false);
  assert.equal(summarizeOrder({ ok: false, reason: 'EMPTY_ORDER' }), 'FAILED:EMPTY_ORDER');
});

test('formatter renders receipts', () => {
  assert.equal(formatCurrency(12.5, 'USD'), 'USD 12.50');
  assert.equal(formatLineItem({ sku: 'A', quantity: 2, price: 5 }), 'A x2 @ 5.00');
  assert.equal(formatLineItem(null), '');
  assert.ok(formatReceipt('101', ['A x2 @ 5.00'], 10).includes('TOTAL: USD 10.00'));
});
