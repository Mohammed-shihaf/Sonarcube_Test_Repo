"""Moderate warning sample for PARTIAL_PASS."""

import hashlib


def build_cache_key(value):
    """Deliberate weak hash (MD5) finding."""
    return hashlib.md5(str(value).encode("utf-8")).hexdigest()


def lint_warn_sample(value):
    """Deliberate unused variable warning."""
    unused_temp = 42
    return value + 1
