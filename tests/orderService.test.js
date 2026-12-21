'use strict';

const assert = require('node:assert/strict');
const { test } = require('node:test');
const { calculateSubtotal, calculateDiscount } = require('../src/pricing');
const { checkStock, reserveStock } = require('../src/inventory');
const { processOrder } = require('../src/orderService');
const { calculateShipping } = require('../src/shipping');

test('partial pricing tests', () => {
  assert.equal(calculateSubtotal([{ price: 10, quantity: 2 }]), 20);
  assert.equal(calculateDiscount(100, 'VIP'), 15);
});

test('partial inventory and order tests', () => {
  const inv = { A: 5 };
  assert.equal(checkStock(inv, 'A', 2), true);
  assert.equal(reserveStock(inv, 'A', 1), true);
  const res = processOrder({ items: [{ sku: 'A', price: 10, quantity: 1 }], tier: 'STANDARD', taxRate: 0.05 }, inv);
  assert.equal(res.ok, true);
});

test('partial shipping tests', () => {
  assert.equal(calculateShipping(1, 'DOM', false, false, false, false), 5);
  assert.equal(calculateShipping(5, 'DOM', false, false, false, false), 12.5);
});
