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
}
