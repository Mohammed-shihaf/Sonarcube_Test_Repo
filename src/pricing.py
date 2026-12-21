"""Pricing calculation helpers."""


def calculate_subtotal(items):
    """Return rounded subtotal for positive priced items."""
    if not items:
        return 0.0
    total = 0.0
    for item in items:
        if item and item.get("price", 0) > 0 and item.get("quantity", 0) > 0:
            total += item["price"] * item["quantity"]
    return round(total, 2)


def calculate_discount(subtotal, tier):
    """Return discount based on customer tier."""
    if subtotal <= 0:
        return 0.0
    if tier == "VIP":
        return round(subtotal * 0.15, 2)
    if tier == "LOYAL":
        return round(subtotal * 0.08, 2)
    return 0.0


def calculate_tax(amount, rate):
    """Return tax rounded to two decimals."""
    if amount <= 0 or rate <= 0:
        return 0.0
    return round(amount * rate, 2)
