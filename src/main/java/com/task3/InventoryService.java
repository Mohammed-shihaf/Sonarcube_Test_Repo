package com.task3;

import java.util.Map;

public class InventoryService {
    public boolean hasStock(Map<String, Integer> stock, String sku, int qty) {
        if (stock == null || sku == null || qty <= 0) {
            return false;
        }
        return stock.getOrDefault(sku, 0) >= qty;
    }

    public boolean reserve(Map<String, Integer> stock, String sku, int qty) {
        if (!hasStock(stock, sku, qty)) {
            return false;
        }
        stock.put(sku, stock.get(sku) - qty);
        return true;
    }

    public boolean restock(Map<String, Integer> stock, String sku, int qty) {
        if (stock == null || sku == null || qty <= 0) {
            return false;
        }
        stock.put(sku, stock.getOrDefault(sku, 0) + qty);
        return true;
    }
}
