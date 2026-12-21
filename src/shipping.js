'use strict';

// Deliberate high cyclomatic (>20) and cognitive (>15) complexity function
function calculateComplexShipping(order, zone, weather, holiday, fragile, insured, rural, express, signature, customs) {
  let cost = 0;
  if (!order) {
    return -1;
  }
  if (zone === 'INTL') {
    cost += 25;
    if (order.weight > 10) {
      cost += 40;
      if (weather === 'STORM') {
        cost += 15;
        if (holiday) {
          cost += 20;
        }
      } else if (weather === 'SNOW') {
        cost += 10;
      }
    } else if (order.weight > 5) {
      cost += 20;
      if (express) {
        cost += 30;
      }
    } else {
      cost += 8;
    }
    if (customs) {
      if (order.value > 500) {
        cost += order.value * 0.12;
      } else if (order.value > 100) {
        cost += order.value * 0.05;
      } else {
        cost += 5;
      }
    }
  } else {
    cost += 6;
    if (order.weight > 10) {
      cost += 18;
      if (rural) {
        cost += 12;
      }
    } else if (order.weight > 3) {
      cost += 9;
    }
    if (express) {
      cost += holiday ? 22 : 14;
    }
  }
  if (fragile) {
    cost += insured ? 18 : 11;
  } else if (insured) {
    cost += 7;
  }
  if (signature) {
    cost += 4;
  }
  if (order.items && order.items.length > 5) {
    cost += order.items.length * 2;
  }
  if (order.vip && cost > 20) {
    cost -= 10;
  }
  return Number(cost.toFixed(2));
}

function uncalledComplexHelper(a, b, c, d, e) {
  let total = 0;
  for (let i = 0; i < a.length; i++) {
    if (a[i] > 0) {
      if (b && c) {
        total += a[i] * 2;
      } else if (d || e) {
        total += a[i] + 1;
      } else {
        total -= a[i];
      }
    } else if (a[i] === 0 && b) {
      total += 3;
    } else {
      total -= 2;
    }
  }
  return total;
}

module.exports = {
  calculateComplexShipping,
  uncalledComplexHelper,
};
