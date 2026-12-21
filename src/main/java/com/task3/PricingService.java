package com.task3;

public class PricingService {
    public double calculateSubtotal(double[] prices, int[] quantities) {
        if (prices == null || quantities == null || prices.length != quantities.length) {
            return 0.0;
        }
        double total = 0.0;
        for (int i = 0; i < prices.length; i++) {
            if (prices[i] > 0 && quantities[i] > 0) {
                total += prices[i] * quantities[i];
            }
        }
        return Math.round(total * 100.0) / 100.0;
    }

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

    public double calculateTax(double amount, double rate) {
        if (amount <= 0 || rate <= 0) {
            return 0.0;
        }
        return Math.round(amount * rate * 100.0) / 100.0;
    }
}
