export function calculateComplexShipping(
  weight: number,
  value: number,
  zone: string,
  weather: string,
  holiday: boolean,
  fragile: boolean,
  insured: boolean,
  rural: boolean,
  express: boolean,
  signature: boolean,
  customs: boolean,
  vip: boolean
): number {
  let cost = 0;
  if (zone === 'INTL') {
    cost += 25;
    if (weight > 10) {
      cost += 40;
      if (weather === 'STORM') {
        cost += 15;
        if (holiday) {
          cost += 20;
        }
      } else if (weather === 'SNOW') {
        cost += 10;
      }
    } else if (weight > 5) {
      cost += 20;
      if (express) {
        cost += 30;
      }
    } else {
      cost += 8;
    }
    if (customs) {
      if (value > 500) {
        cost += value * 0.12;
      } else if (value > 100) {
        cost += value * 0.05;
      } else {
        cost += 5;
      }
    }
  } else {
    cost += 6;
    if (weight > 10) {
      cost += 18;
      if (rural) {
        cost += 12;
      }
    } else if (weight > 3) {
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
  if (vip && cost > 20) {
    cost -= 10;
  }
  return cost;
}
