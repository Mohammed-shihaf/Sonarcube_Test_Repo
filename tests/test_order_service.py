"""Partial test suite targeting ~55-65% coverage."""

from src.inventory import check_stock, reserve_stock
from src.order_service import process_order
from src.pricing import calculate_discount, calculate_subtotal
from src.shipping import calculate_shipping


def test_partial_core():
    assert calculate_subtotal([{"price": 10, "quantity": 2}]) == 20.0
    assert calculate_discount(100, "VIP") == 15.0
    inv = {"A": 5}
    assert check_stock(inv, "A", 2)
    assert reserve_stock(inv, "A", 1)
    assert process_order({"items": [{"sku": "A", "price": 10, "quantity": 1}]}, inv)["ok"]
    assert calculate_shipping(1, "DOM", False, False, False, False) == 5.0
    assert calculate_shipping(5, "DOM", False, False, False, False) == 12.5
