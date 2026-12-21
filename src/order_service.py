"""Order orchestration service."""

from src.inventory import reserve_stock
from src.pricing import calculate_discount, calculate_subtotal, calculate_tax


def process_order(order, inventory):
    """Validate stock and compute order totals."""
    if not order or not order.get("items"):
        return {"ok": False, "reason": "EMPTY_ORDER"}
    for item in order["items"]:
        if not reserve_stock(inventory, item["sku"], item["quantity"]):
            return {"ok": False, "reason": "OUT_OF_STOCK", "sku": item["sku"]}
    subtotal = calculate_subtotal(order["items"])
    discount = calculate_discount(subtotal, order.get("tier", "STANDARD"))
    taxable = max(0.0, subtotal - discount)
    tax = calculate_tax(taxable, order.get("tax_rate", 0.0))
    total = round(taxable + tax, 2)
    return {"ok": True, "subtotal": subtotal, "discount": discount, "tax": tax, "total": total}


def summarize_order(result):
    """Return short status string for an order result."""
    if not result or not result.get("ok"):
        reason = result.get("reason", "UNKNOWN") if result else "UNKNOWN"
        return f"FAILED:{reason}"
    return f"OK:total={result['total']:.2f}"
