'use strict';

function checkStock(inventory, sku, requested) {
  if (!inventory || typeof inventory !== 'object') {
    return false;
  }
  if (requested <= 0) {
    return false;
  }
  const available = inventory[sku] || 0;
  return available >= requested;
}

function reserveStock(inventory, sku, quantity) {
  if (!checkStock(inventory, sku, quantity)) {
    return false;
  }
  inventory[sku] -= quantity;
  return true;
}

function restock(inventory, sku, quantity) {
  if (!inventory || quantity <= 0) {
    return false;
  }
  inventory[sku] = (inventory[sku] || 0) + quantity;
  return true;
}

module.exports = {
  checkStock,
  reserveStock,
  restock,
};
