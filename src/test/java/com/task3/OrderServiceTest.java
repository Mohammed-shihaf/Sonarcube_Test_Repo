package com.task3;

import static org.junit.Assert.assertEquals;
import static org.junit.Assert.assertFalse;
import static org.junit.Assert.assertTrue;

import java.util.HashMap;
import java.util.Map;
import org.junit.Test;

public class OrderServiceTest {
    @Test
    public void testPricingAndInventory() {
        PricingService pricing = new PricingService();
        assertEquals(20.0, pricing.calculateSubtotal(new double[]{10.0}, new int[]{2}), 0.001);
        assertEquals(0.0, pricing.calculateSubtotal(null, null), 0.001);
        assertEquals(15.0, pricing.calculateDiscount(100.0, "VIP"), 0.001);
        assertEquals(8.0, pricing.calculateDiscount(100.0, "LOYAL"), 0.001);
        assertEquals(0.0, pricing.calculateDiscount(100.0, "STD"), 0.001);
        assertEquals(10.0, pricing.calculateTax(100.0, 0.1), 0.001);

        InventoryService inv = new InventoryService();
        Map<String, Integer> stock = new HashMap<>();
        stock.put("A", 5);
        assertTrue(inv.hasStock(stock, "A", 2));
        assertFalse(inv.hasStock(stock, "A", 10));
        assertTrue(inv.restock(stock, "A", 3));
        assertEquals(8, stock.get("A").intValue());
    }

    @Test
    public void testProcessOrder() {
        OrderService service = new OrderService();
        Map<String, Integer> stock = new HashMap<>();
        stock.put("A", 5);
        assertEquals("OK:37.4", service.processOrder(stock, "A", 20.0, 2, "VIP", 0.1));
        assertEquals("FAILED:OUT_OF_STOCK", service.processOrder(stock, "A", 20.0, 99, "VIP", 0.1));
    }
}
