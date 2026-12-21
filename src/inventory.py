"""Inventory stock helpers."""


def check_stock(inventory, sku, requested):
    """Return True if stock covers requested quantity."""
    if not isinstance(inventory, dict) or requested <= 0:
        return False
    return inventory.get(sku, 0) >= requested


def reserve_stock(inventory, sku, quantity):
    """Reserve stock in-place if available."""
    if not check_stock(inventory, sku, quantity):
        return False
    inventory[sku] -= quantity
    return True


def restock(inventory, sku, quantity):
    """Add stock to inventory for a SKU."""
    if not isinstance(inventory, dict) or quantity <= 0:
        return False
    inventory[sku] = inventory.get(sku, 0) + quantity
    return True
