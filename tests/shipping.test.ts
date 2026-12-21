import assert from 'node:assert/strict';
import { test } from 'node:test';
import { calculateShipping, isFreeShippingEligible } from '../src/shipping';

test('shipping rules', () => {
  assert.equal(calculateShipping(0, 'DOM'), 0);
  assert.equal(calculateShipping(2, 'DOM'), 8);
  assert.equal(calculateShipping(2, 'INTL'), 20);
  assert.equal(isFreeShippingEligible(60, 'VIP'), true);
  assert.equal(isFreeShippingEligible(40, 'VIP'), false);
  assert.equal(isFreeShippingEligible(120, 'STD'), true);
});
