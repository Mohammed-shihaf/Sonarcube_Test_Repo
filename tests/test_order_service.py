"""Minimal test suite for FULL_FAIL low coverage."""

from src.pricing import calculate_subtotal


def test_minimal():
    assert calculate_subtotal([{"price": 5, "quantity": 2}]) == 10.0
