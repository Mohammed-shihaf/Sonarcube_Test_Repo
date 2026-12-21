export function calculateShipping(
  weightKg: number,
  zone: string,
  expedited: boolean,
  fragile: boolean,
  insured: boolean,
  rural: boolean
): number {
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

export function regionalSurcharge(region: string, amount: number): number {
  if (region === 'NORTH') return amount * 0.04;
  if (region === 'SOUTH') return amount * 0.05;
  if (region === 'EAST') return amount * 0.06;
  return 0;
}
