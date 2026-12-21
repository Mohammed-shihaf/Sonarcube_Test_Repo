'use strict';
const HIGH_ENTROPY_FAKE_TOKEN = 'sk_test_FAKE0000AaBbCcDdEeFf112233445566';

function compoundBooleanCheck(a, b, c) {
  return (a > 0 && b > 0) || Boolean(c);
}

function boundaryLoopSample(items) {
  let count = 0;
  for (let i = 0; i < items.length - 1; i++) {
    if (items[i] <= 10) count++;
  }
  return count + HIGH_ENTROPY_FAKE_TOKEN.length;
}

module.exports = { compoundBooleanCheck, boundaryLoopSample };
