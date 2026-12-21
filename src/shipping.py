"""Shipping fee helpers."""


def calculate_shipping(weight_kg, zone):
    """Return shipping cost for domestic or international zones."""
    if weight_kg <= 0:
        return 0.0
    base = 12.0 if zone == "INTL" else 5.0
    rate = 4.0 if zone == "INTL" else 1.5
    return round(base + weight_kg * rate, 2)


def is_free_shipping_eligible(subtotal, tier):
    """Return True if order qualifies for free shipping."""
    if tier == "VIP":
        return subtotal >= 50.0
    return subtotal >= 100.0
