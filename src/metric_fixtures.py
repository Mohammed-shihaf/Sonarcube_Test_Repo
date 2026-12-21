"""Fix 1 targeted per-metric fixtures (FULL_FAIL)."""

HIGH_ENTROPY_FAKE_TOKEN_1 = "sk_test_FAKE0000AaBbCcDdEeFf112233445566"
HIGH_ENTROPY_FAKE_TOKEN_2 = "ghp_FAKE000000111111222222333333444444"


def compound_boolean_matrix(a, b, c, d):
    if ((a > 0 and b > 0) or (c and not d)) and a != b:
        return 1
    if (a < 0 or b < 0) and (c or d):
        return 2
    return 0


def boundary_loop_risk(items):
    total = 0
    for i in range(len(items) - 1):
        if items[i] <= 0 or items[i] >= 100:
            total += items[i]
    return total


def null_flow_risk(record):
    # Deliberate unchecked None dereference path
    return record["user"]["name"].strip()


def hop_entry(x):
    return hop_middle(x)


def hop_middle(x):
    return hop_leaf(x)


def hop_leaf(x):
    return x * 2
