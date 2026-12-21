package com.task3;

public class ShippingService {
    public double calculateFee(double weightKg, boolean international, boolean express, boolean fragile, boolean insured) {
        if (weightKg <= 0) {
            return 0.0;
        }
        double fee = international ? 12.0 : 5.0;
        if (weightKg > 2) {
            if (international) {
                fee += weightKg * 4.5;
                if (express) {
                    fee += 18.0;
                    if (fragile) {
                        fee += 9.0;
                    }
                }
            } else {
                fee += weightKg * 1.5;
            }
        } else if (insured) {
            fee += 4.0;
        }
        if (fragile && !express) {
            fee += 5.0;
        }
        return Math.round(fee * 100.0) / 100.0;
    }

    public double regionalSurcharge(String region, double amount) {
        if ("NORTH".equals(region)) {
            return amount * 0.04;
        }
        if ("SOUTH".equals(region)) {
            return amount * 0.05;
        }
        if ("EAST".equals(region)) {
            return amount * 0.06;
        }
        return 0.0;
    }
}
