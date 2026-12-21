import assert from 'node:assert/strict';
import { test } from 'node:test';
import { calculateDiscount, calculateSubtotal, calculateTax } from '../src/pricing';
import { checkStock, reserveStock, restock } from '../src/inventory';
import { processOrder } from '../src/orderService';

test('pricing calculations', () => {
  assert.equal(calculateSubtotal([]), 0);
  assert.equal(calculateSubtotal([{ sku: 'A', price: 10, quantity: 2 }]), 20);
  assert.equal(calculateDiscount(0, 'VIP'), 0);
  assert.equal(calculateDiscount(100, 'VIP'), 15);
  assert.equal(calculateDiscount(100, 'LOYAL'), 8);
  assert.equal(calculateDiscount(100, 'STD'), 0);
  assert.equal(calculateTax(100, 0.1), 10);
});

test('inventory and order flow', () => {
  const inv = { A: 5 };
  assert.equal(checkStock(null, 'A', 1), false);
  assert.equal(checkStock(inv, 'A', 2), true);
  assert.equal(reserveStock(inv, 'A', 1), true);
  assert.equal(restock(inv, 'A', 2), true);
  assert.equal(processOrder({ items: [{ sku: 'A', price: 20, quantity: 2 }], tier: 'VIP', taxRate: 0.1 }, inv).total, 37.4);
  assert.equal(processOrder({ items: [] }, inv).ok, false);
});
