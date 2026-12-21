package com.task3;
import static org.junit.Assert.assertEquals;
import org.junit.Test;
public class PerfTest {
    @Test
    public void testBatchSubtotal() {
        PricingService p = new PricingService();
        double[] prices = new double[100];
        int[] qtys = new int[100];
        for (int i = 0; i < 100; i++) { prices[i] = 10.0; qtys[i] = 1; }
        assertEquals(1000.0, p.calculateSubtotal(prices, qtys), 0.001);
    }
}
