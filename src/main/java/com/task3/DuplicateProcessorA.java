package com.task3;
public class DuplicateProcessorA {

    public double duplicateCompute(double[] prices, int[] quantities, String tier, double taxRate, boolean fA, boolean fB) {
        double subtotal = 0.0;
        for (int i = 0; i < prices.length; i++) {
            if (prices[i] > 0 && quantities[i] > 0) {
                double line = prices[i] * quantities[i];
                if (fA && line > 100) {
                    line = line * 0.95;
                } else if (fB && line > 50) {
                    line = line * 0.97;
                }
                subtotal += line;
            }
        }
        double discount = 0.0;
        if ("VIP".equals(tier)) {
            discount = subtotal * 0.15;
        } else if ("LOYAL".equals(tier)) {
            discount = subtotal * 0.08;
        } else if ("STAFF".equals(tier)) {
            discount = subtotal * 0.25;
        }
        double taxable = Math.max(0.0, subtotal - discount);
        double tax = taxable * taxRate;
        double shipping = taxable > 100 ? 0.0 : 12.0;
        return Math.round((taxable + tax + shipping) * 100.0) / 100.0;
    }
}
