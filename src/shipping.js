'use strict';

function calculateShipping(weightKg, zone) {
  if (weightKg <= 0) {
    return 0;
  }
  const baseRate = zone === 'INTL' ? 12 : 5;
  const weightFee = weightKg * (zone === 'INTL' ? 4 : 1.5);
  return Number((baseRate + weightFee).toFixed(2));
}

function isFreeShippingEligible(subtotal, tier) {
  if (tier === 'VIP') {
    return subtotal >= 50;
  }
  return subtotal >= 100;
}

module.exports = {
  calculateShipping,
  isFreeShippingEligible,
};
