export type StockMap = Record<string, number>;

export function checkStock(inventory: StockMap | null, sku: string, requested: number): boolean {
  if (!inventory || requested <= 0) {
    return false;
  }
  return (inventory[sku] ?? 0) >= requested;
}

export function reserveStock(inventory: StockMap | null, sku: string, quantity: number): boolean {
  if (!inventory || !checkStock(inventory, sku, quantity)) {
    return false;
  }
  inventory[sku] -= quantity;
  return true;
}

export function restock(inventory: StockMap | null, sku: string, quantity: number): boolean {
  if (!inventory || quantity <= 0) {
    return false;
  }
  inventory[sku] = (inventory[sku] ?? 0) + quantity;
  return true;
}
