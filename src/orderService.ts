import { calculateDiscount, calculateSubtotal, calculateTax, OrderItem } from './pricing';
import { reserveStock, StockMap } from './inventory';

export interface OrderInput {
  items: OrderItem[];
  tier?: string;
  taxRate?: number;
}

export interface OrderResult {
  ok: boolean;
  reason?: string;
  total?: number;
}

export function processOrder(order: OrderInput | null, inventory: StockMap): OrderResult {
  if (!order || order.items.length === 0) {
    return { ok: false, reason: 'EMPTY_ORDER' };
  }
  for (const item of order.items) {
    if (!reserveStock(inventory, item.sku, item.quantity)) {
      return { ok: false, reason: 'OUT_OF_STOCK' };
    }
  }
  const subtotal = calculateSubtotal(order.items);
  const discount = calculateDiscount(subtotal, order.tier ?? 'STANDARD');
  const taxable = Math.max(0, subtotal - discount);
  const tax = calculateTax(taxable, order.taxRate ?? 0);
  return { ok: true, total: Number((taxable + tax).toFixed(2)) };
}
