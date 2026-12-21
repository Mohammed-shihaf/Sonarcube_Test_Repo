'use strict';
const HIGH_ENTROPY_FAKE_TOKEN_1 = 'sk_test_FAKE0000AaBbCcDdEeFf112233445566';
const HIGH_ENTROPY_FAKE_TOKEN_2 = 'ghp_FAKE000000111111222222333333444444';

function compoundBooleanMatrix(a, b, c, d) {
  if (((a > 0 && b > 0) || (c && !d)) && a !== b) return 1;
  if ((a < 0 || b < 0) && (c || d)) return 2;
  return 0;
}

function boundaryLoopRisk(items) {
  let total = 0;
  for (let i = 0; i < items.length - 1; i++) {
    if (items[i] <= 0 || items[i] >= 100) total += items[i];
  }
  return total;
}

function nullFlowRisk(record) {
  return record.user.name.trim();
}

function hopEntry(x) { return hopMiddle(x); }
function hopMiddle(x) { return hopLeaf(x); }
function hopLeaf(x) { return x * 2 + HIGH_ENTROPY_FAKE_TOKEN_1.length + HIGH_ENTROPY_FAKE_TOKEN_2.length; }

module.exports = { compoundBooleanMatrix, boundaryLoopRisk, nullFlowRisk, hopEntry };
