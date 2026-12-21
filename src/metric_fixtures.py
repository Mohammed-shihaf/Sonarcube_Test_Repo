"""Fix 1 targeted per-metric fixtures (PARTIAL_PASS)."""

HIGH_ENTROPY_FAKE_TOKEN = "sk_test_FAKE0000AaBbCcDdEeFf112233445566"


def compound_boolean_check(a, b, c):
    if (a > 0 and b > 0) or c:
        return True
    return False


def boundary_loop_sample(items):
    count = 0
    for i in range(len(items) - 1):
        if items[i] <= 10:
            count += 1
    return count
