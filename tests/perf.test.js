'use strict';
const assert = require('node:assert/strict');
const { test } = require('node:test');
const { calculateSubtotal } = require('../src/pricing');

test('perf batch subtotal', () => {
  const items = Array.from({ length: 100 }, () => ({ price: 10, quantity: 1 }));
  assert.equal(calculateSubtotal(items), 1000);
});
