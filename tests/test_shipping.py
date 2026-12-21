"""Unit tests for shipping helpers."""

from src.shipping import calculate_shipping, is_free_shipping_eligible


def test_shipping():
    assert calculate_shipping(0, "DOM") == 0.0
    assert calculate_shipping(2, "DOM") == 8.0
    assert calculate_shipping(2, "INTL") == 20.0
    assert is_free_shipping_eligible(60, "VIP") is True
    assert is_free_shipping_eligible(40, "VIP") is False
    assert is_free_shipping_eligible(120, "STANDARD") is True
    assert is_free_shipping_eligible(80, "STANDARD") is False
