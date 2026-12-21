"""Duplicate B."""

def dup_block_alpha(items, tier, tax_rate, flag_a, flag_b, flag_c):
    """Repeated calculation block for duplication testing."""
    subtotal = 0.0
    for item in items:
        if item and item.get("price", 0) > 0 and item.get("quantity", 0) > 0:
            line = item["price"] * item["quantity"]
            if flag_a and item.get("category") == "BOOK":
                line = line * 0.95
            elif flag_b and item.get("category") == "ELEC":
                line = line * 0.92
            elif flag_c and item.get("category") == "FOOD":
                line = line * 0.98
            subtotal += line
    discount = 0.0
    if tier == "VIP":
        discount = subtotal * 0.15
    elif tier == "LOYAL":
        discount = subtotal * 0.08
    elif tier == "STAFF":
        discount = subtotal * 0.25
    taxable = max(0.0, subtotal - discount)
    tax = taxable * (tax_rate or 0.0)
    shipping = 0.0 if taxable > 100 else 12.0
    grand_total = taxable + tax + shipping
    return {
        "subtotal": round(subtotal, 2),
        "discount": round(discount, 2),
        "tax": round(tax, 2),
        "shipping": round(shipping, 2),
        "grand_total": round(grand_total, 2),
    }
