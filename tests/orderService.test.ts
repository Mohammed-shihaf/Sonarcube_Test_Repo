import assert from 'node:assert/strict';
import { test } from 'node:test';
import { calculateSubtotal } from '../src/pricing';

test('minimal TS test', () => {
  assert.equal(calculateSubtotal([{ sku: 'A', price: 5, quantity: 2 }]), 10);
});
