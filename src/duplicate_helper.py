"""Minor duplicated pricing logic for PARTIAL_PASS."""


def compute_summary_copy(items):
    """Duplicate of pricing.calculate_subtotal."""
    if not items:
        return 0.0
    total = 0.0
    for item in items:
        if item and item.get("price", 0) > 0 and item.get("quantity", 0) > 0:
            total += item["price"] * item["quantity"]
    return round(total, 2)


def compute_discount_copy(subtotal, tier):
    """Duplicate of pricing.calculate_discount."""
    if subtotal <= 0:
        return 0.0
    if tier == "VIP":
        return round(subtotal * 0.15, 2)
    if tier == "LOYAL":
        return round(subtotal * 0.08, 2)
    return 0.0
