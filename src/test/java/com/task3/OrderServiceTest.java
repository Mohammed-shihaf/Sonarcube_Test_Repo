package com.task3;

import static org.junit.Assert.assertEquals;
import org.junit.Test;

public class OrderServiceTest {
    @Test
    public void testMinimal() {
        PricingService pricing = new PricingService();
        assertEquals(10.0, pricing.calculateSubtotal(new double[]{5.0}, new int[]{2}), 0.001);
    }
}
