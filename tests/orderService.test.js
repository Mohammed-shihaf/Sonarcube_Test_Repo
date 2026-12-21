'use strict';

const assert = require('node:assert/strict');
const { test } = require('node:test');
const { calculateSubtotal } = require('../src/pricing');

test('minimal failing coverage test', () => {
  assert.equal(calculateSubtotal([{ price: 5, quantity: 2 }]), 10);
});
