package com.task3;

import static org.junit.Assert.assertEquals;
import static org.junit.Assert.assertFalse;
import static org.junit.Assert.assertTrue;

import org.junit.Test;

public class ShippingServiceTest {
    @Test
    public void testShipping() {
        ShippingService svc = new ShippingService();
        assertEquals(0.0, svc.calculateFee(0.0, false), 0.001);
        assertEquals(8.0, svc.calculateFee(2.0, false), 0.001);
        assertEquals(20.0, svc.calculateFee(2.0, true), 0.001);
        assertTrue(svc.isFreeEligible(60.0, true));
        assertFalse(svc.isFreeEligible(40.0, true));
        assertTrue(svc.isFreeEligible(120.0, false));
        assertFalse(svc.isFreeEligible(80.0, false));
    }
}
