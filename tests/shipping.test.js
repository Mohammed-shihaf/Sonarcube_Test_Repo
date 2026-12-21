'use strict';

const assert = require('node:assert/strict');
const { test } = require('node:test');
const { calculateShipping, isFreeShippingEligible } = require('../src/shipping');

test('shipping calculates domestic and international rates', () => {
  assert.equal(calculateShipping(0, 'DOM'), 0);
  assert.equal(calculateShipping(2, 'DOM'), 8);
  assert.equal(calculateShipping(2, 'INTL'), 20);
});

test('free shipping eligibility checks tier thresholds', () => {
  assert.equal(isFreeShippingEligible(60, 'VIP'), true);
  assert.equal(isFreeShippingEligible(40, 'VIP'), false);
  assert.equal(isFreeShippingEligible(120, 'STANDARD'), true);
  assert.equal(isFreeShippingEligible(80, 'STANDARD'), false);
});
