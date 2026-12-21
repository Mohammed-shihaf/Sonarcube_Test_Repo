package com.task3;

import java.util.Map;

public class OrderService {
    private final PricingService pricing = new PricingService();
    private final InventoryService inventory = new InventoryService();

    public String processOrder(Map<String, Integer> stock, String sku, double price, int qty, String tier, double taxRate) {
        if (!inventory.reserve(stock, sku, qty)) {
            return "FAILED:OUT_OF_STOCK";
        }
        double sub = pricing.calculateSubtotal(new double[]{price}, new int[]{qty});
        double disc = pricing.calculateDiscount(sub, tier);
        double taxable = Math.max(0.0, sub - disc);
        double tax = pricing.calculateTax(taxable, taxRate);
        double total = Math.round((taxable + tax) * 100.0) / 100.0;
        return "OK:" + total;
    }
}
