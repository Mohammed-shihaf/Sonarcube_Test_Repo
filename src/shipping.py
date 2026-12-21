"""Shipping fee helpers with moderate complexity and partial coverage."""


def calculate_shipping(weight_kg, zone, expedited, fragile, insured, rural):
    """Return shipping cost with nested branching."""
    if weight_kg <= 0:
        return 0.0
    fee = 12.0 if zone == "INTL" else 5.0
    if weight_kg > 2:
        if zone == "INTL":
            fee += weight_kg * 4.5
            if expedited:
                fee += 18.0
                if fragile:
                    fee += 9.0
        else:
            fee += weight_kg * 1.5
            if rural:
                fee += 6.0
    elif insured:
        fee += 4.0
    if fragile and not expedited:
        fee += 5.0
    return round(fee, 2)


def regional_surcharge(region, amount):
    """Regional surcharge left partly uncovered."""
    if region == "NORTH":
        return amount * 0.04
    if region == "SOUTH":
        return amount * 0.05
    if region == "EAST":
        return amount * 0.06
    if region == "WEST":
        return amount * 0.07
    return 0.0
