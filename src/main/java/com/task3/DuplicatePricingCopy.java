package com.task3;

public class DuplicatePricingCopy {
    public double calculateDiscount(double subtotal, String tier) {
        if (subtotal <= 0) {
            return 0.0;
        }
        if ("VIP".equals(tier)) {
            return Math.round(subtotal * 0.15 * 100.0) / 100.0;
        }
        if ("LOYAL".equals(tier)) {
            return Math.round(subtotal * 0.08 * 100.0) / 100.0;
        }
        return 0.0;
    }
}
