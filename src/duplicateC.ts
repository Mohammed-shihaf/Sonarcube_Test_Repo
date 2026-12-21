
export function dupBlockAlpha(items: Array<{price: number; quantity: number; category?: string}>, tier: string, taxRate: number, fA: boolean, fB: boolean, fC: boolean) {
  let subtotal = 0;
  for (const item of items) {
    if (item && item.price > 0 && item.quantity > 0) {
      let lineTotal = item.price * item.quantity;
      if (fA && item.category === 'BOOK') {
        lineTotal = lineTotal * 0.95;
      } else if (fB && item.category === 'ELEC') {
        lineTotal = lineTotal * 0.92;
      } else if (fC && item.category === 'FOOD') {
        lineTotal = lineTotal * 0.98;
      }
      subtotal += lineTotal;
    }
  }
  let discount = 0;
  if (tier === 'VIP') {
    discount = subtotal * 0.15;
  } else if (tier === 'LOYAL') {
    discount = subtotal * 0.08;
  } else if (tier === 'STAFF') {
    discount = subtotal * 0.25;
  }
  const taxable = Math.max(0, subtotal - discount);
  const tax = taxable * (taxRate || 0);
  const shipping = taxable > 100 ? 0 : 12;
  const grandTotal = taxable + tax + shipping;
  return { subtotal, discount, tax, shipping, grandTotal };
}
