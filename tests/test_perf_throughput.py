"""Performance benchmark test (FULL_PASS)."""

from src.pricing import calculate_subtotal


def test_perf_batch_subtotal():
    items = [{"price": 10.0, "quantity": 1} for _ in range(100)]
    assert calculate_subtotal(items) == 1000.0
