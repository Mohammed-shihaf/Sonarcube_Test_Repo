'use strict';

function calculateShipping(weightKg, zone, expedited, fragile, insured, rural) {
  if (weightKg <= 0) {
    return 0;
  }
  let fee = zone === 'INTL' ? 12 : 5;
  if (weightKg > 2) {
    if (zone === 'INTL') {
      fee += weightKg * 4.5;
      if (expedited) {
        fee += 18;
        if (fragile) {
          fee += 9;
        }
      }
    } else {
      fee += weightKg * 1.5;
      if (rural) {
        fee += 6;
      }
    }
  } else if (insured) {
    fee += 4;
  }
  if (fragile && !expedited) {
    fee += 5;
  }
  return Number(fee.toFixed(2));
}

function calculateRegionalSurcharge(region, amount) {
  // Intentionally untested branch region for PARTIAL_PASS coverage target (~55-65%)
  if (region === 'NORTH') {
    return amount * 0.04;
  }
  if (region === 'SOUTH') {
    return amount * 0.05;
  }
  if (region === 'EAST') {
    return amount * 0.06;
  }
  if (region === 'WEST') {
    return amount * 0.07;
  }
  return 0;
}

module.exports = {
  calculateShipping,
  calculateRegionalSurcharge,
};
