export function computeDiscountCopy(subtotal: number, tier: string): number {
  if (subtotal <= 0) {
    return 0;
  }
  if (tier === 'VIP') {
    return Number((subtotal * 0.15).toFixed(2));
  }
  if (tier === 'LOYAL') {
    return Number((subtotal * 0.08).toFixed(2));
  }
  return 0;
}
