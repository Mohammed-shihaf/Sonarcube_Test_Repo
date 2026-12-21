from src.cycle_b import helper_b

def helper_a(x):
    return helper_b(x - 1) if x > 0 else 0
