import assert from 'node:assert/strict';
import { test } from 'node:test';
import { calculateSubtotal } from '../src/pricing';

test('perf batch subtotal', () => {
  const items = Array.from({ length: 100 }, (_, i) => ({ sku: 'S' + i, price: 10, quantity: 1 }));
  assert.equal(calculateSubtotal(items), 1000);
});
