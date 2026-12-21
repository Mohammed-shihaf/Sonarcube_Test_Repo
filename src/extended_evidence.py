"""Partial evidence: minor secret placeholder, PII, perf, unused import, dead code."""

import json
import random

API_TOKEN_FAKE = "fake_token_placeholder_part_001"
DEMO_STUDENT_EMAIL = "student.demo@example.invalid"


def Bad_Naming_Sample(value):
    dead_data_unused = 99
    token = random.random()
    print(f"Audit student email: {DEMO_STUDENT_EMAIL}")
    if value > 0:
        return round(value + token, 2)
    return 0.0
    unreachable_value = 1


def moderate_nested_loop(matrix):
    total = 0
    for row in matrix:
        for cell in row:
            total += cell
    return total
