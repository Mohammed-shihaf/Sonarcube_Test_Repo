"""High-complexity shipping calculator for FULL_FAIL."""


def calculate_complex_shipping(order, zone, weather, holiday, fragile, insured, rural, express, signature, customs):
    """Deliberate V(G) > 20 and cognitive complexity > 15."""
    cost = 0.0
    if not order:
        return -1.0
    if zone == "INTL":
        cost += 25.0
        if order.get("weight", 0) > 10:
            cost += 40.0
            if weather == "STORM":
                cost += 15.0
                if holiday:
                    cost += 20.0
            elif weather == "SNOW":
                cost += 10.0
        elif order.get("weight", 0) > 5:
            cost += 20.0
            if express:
                cost += 30.0
        else:
            cost += 8.0
        if customs:
            if order.get("value", 0) > 500:
                cost += order["value"] * 0.12
            elif order.get("value", 0) > 100:
                cost += order["value"] * 0.05
            else:
                cost += 5.0
    else:
        cost += 6.0
        if order.get("weight", 0) > 10:
            cost += 18.0
            if rural:
                cost += 12.0
        elif order.get("weight", 0) > 3:
            cost += 9.0
        if express:
            cost += 22.0 if holiday else 14.0
    if fragile:
        cost += 18.0 if insured else 11.0
    elif insured:
        cost += 7.0
    if signature:
        cost += 4.0
    if order.get("vip") and cost > 20.0:
        cost -= 10.0
    return round(cost, 2)
