package com.task3;

public class ShippingService {
    public double calculateFee(double weightKg, boolean international) {
        if (weightKg <= 0) {
            return 0.0;
        }
        double base = international ? 12.0 : 5.0;
        double rate = international ? 4.0 : 1.5;
        return Math.round((base + weightKg * rate) * 100.0) / 100.0;
    }

    public boolean isFreeEligible(double subtotal, boolean vip) {
        return vip ? subtotal >= 50.0 : subtotal >= 100.0;
    }
}
