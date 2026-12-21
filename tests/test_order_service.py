"""Unit tests for baseline OrderService."""

from src.inventory import check_stock, reserve_stock, restock
from src.order_service import process_order, summarize_order
from src.pricing import calculate_discount, calculate_subtotal, calculate_tax


def test_pricing():
    assert calculate_subtotal([]) == 0.0
    assert calculate_subtotal([{"price": 10, "quantity": 2}]) == 20.0
    assert calculate_discount(0, "VIP") == 0.0
    assert calculate_discount(100, "VIP") == 15.0
    assert calculate_discount(100, "LOYAL") == 8.0
    assert calculate_discount(100, "STANDARD") == 0.0
    assert calculate_tax(100, 0.1) == 10.0
    assert calculate_tax(0, 0.1) == 0.0


def test_inventory():
    inv = {"A": 5}
    assert not check_stock(None, "A", 1)
    assert not check_stock(inv, "A", 0)
    assert check_stock(inv, "A", 3)
    assert reserve_stock(inv, "A", 2)
    assert inv["A"] == 3
    assert not reserve_stock(inv, "A", 10)
    assert not restock(None, "A", 1)
    assert restock(inv, "A", 4)
    assert inv["A"] == 7


def test_order_service():
    inv = {"A": 5}
    ok = process_order(
        {"items": [{"sku": "A", "price": 20, "quantity": 2}], "tier": "VIP", "tax_rate": 0.1},
        inv,
    )
    assert ok["ok"] is True
    assert summarize_order(ok) == "OK:total=37.40"
    assert process_order({"items": []}, inv)["ok"] is False
    assert process_order({"items": [{"sku": "A", "price": 20, "quantity": 99}]}, inv)["ok"] is False
    assert summarize_order({"ok": False, "reason": "EMPTY_ORDER"}) == "FAILED:EMPTY_ORDER"
