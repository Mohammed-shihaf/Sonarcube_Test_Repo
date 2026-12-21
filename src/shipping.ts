export function calculateShipping(weightKg: number, zone: 'DOM' | 'INTL'): number {
  if (weightKg <= 0) {
    return 0;
  }
  const base = zone === 'INTL' ? 12 : 5;
  const rate = zone === 'INTL' ? 4 : 1.5;
  return Number((base + weightKg * rate).toFixed(2));
}

export function isFreeShippingEligible(subtotal: number, tier: string): boolean {
  return tier === 'VIP' ? subtotal >= 50 : subtotal >= 100;
}
