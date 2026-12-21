import assert from 'node:assert/strict';
import { test } from 'node:test';
import { calculateDiscount, calculateSubtotal } from '../src/pricing';
import { calculateShipping } from '../src/shipping';

test('partial TS coverage', () => {
  assert.equal(calculateSubtotal([{ sku: 'A', price: 10, quantity: 2 }]), 20);
  assert.equal(calculateDiscount(100, 'VIP'), 15);
  assert.equal(calculateShipping(1, 'DOM', false, false, false, false), 5);
});
