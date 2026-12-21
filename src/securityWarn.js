'use strict';

const crypto = require('crypto');

// Deliberate moderate finding for PARTIAL_PASS (weak hash algorithm MD5)
function buildCacheKey(input) {
  return crypto.createHash('md5').update(String(input || '')).digest('hex');
}

// Deliberate lint warning (unused variable) and false-positive annotation
function lintWarnSample(value) {
  const unusedTemp = 42; // eslint-disable-line no-unused-vars
  let result = value + 1;
  if (result == 0) {
    return 0;
  }
  return result;
}

module.exports = {
  buildCacheKey,
  lintWarnSample,
};
