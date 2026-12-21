from src.cycle_a import helper_a

def helper_b(x):
    return helper_a(x - 1) if x > 0 else 1
