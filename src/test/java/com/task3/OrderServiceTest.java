package com.task3;

import static org.junit.Assert.assertEquals;
import static org.junit.Assert.assertTrue;

import java.util.HashMap;
import java.util.Map;
import org.junit.Test;

public class OrderServiceTest {
    @Test
    public void testPartialCoverage() {
        PricingService pricing = new PricingService();
        assertEquals(20.0, pricing.calculateSubtotal(new double[]{10.0}, new int[]{2}), 0.001);
        assertEquals(15.0, pricing.calculateDiscount(100.0, "VIP"), 0.001);

        InventoryService inv = new InventoryService();
        Map<String, Integer> stock = new HashMap<>();
        stock.put("A", 5);
        assertTrue(inv.hasStock(stock, "A", 2));

        ShippingService svc = new ShippingService();
        assertEquals(5.0, svc.calculateFee(1.0, false, false, false, false), 0.001);
    }

    @Test
    public void testOrderAndShippingPartial() {
        OrderService order = new OrderService();
        Map<String, Integer> stock = new HashMap<>();
        stock.put("A", 5);
        assertEquals("OK:37.4", order.processOrder(stock, "A", 20.0, 2, "VIP", 0.1));

        InventoryService inv = new InventoryService();
        assertTrue(inv.restock(stock, "A", 3));

        PricingService pricing = new PricingService();
        assertEquals(8.0, pricing.calculateDiscount(100.0, "LOYAL"), 0.001);
        assertEquals(10.0, pricing.calculateTax(100.0, 0.1), 0.001);

        ShippingService svc = new ShippingService();
        assertEquals(12.5, svc.calculateFee(5.0, false, false, false, false), 0.001);
        assertEquals(48.0, svc.calculateFee(4.0, true, true, false, false), 0.001);
    }
}
