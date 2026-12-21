package com.task3;

public class ShippingService {
    // Deliberate high cyclomatic (>20) and cognitive (>15) complexity
    public double calculateComplexShipping(double weight, double value, boolean intl, String weather,
                                           boolean holiday, boolean fragile, boolean insured, boolean rural,
                                           boolean express, boolean signature, boolean customs, boolean vip) {
        double cost = 0.0;
        if (intl) {
            cost += 25.0;
            if (weight > 10) {
                cost += 40.0;
                if ("STORM".equals(weather)) {
                    cost += 15.0;
                    if (holiday) {
                        cost += 20.0;
                    }
                } else if ("SNOW".equals(weather)) {
                    cost += 10.0;
                }
            } else if (weight > 5) {
                cost += 20.0;
                if (express) {
                    cost += 30.0;
                }
            } else {
                cost += 8.0;
            }
            if (customs) {
                if (value > 500) {
                    cost += value * 0.12;
                } else if (value > 100) {
                    cost += value * 0.05;
                } else {
                    cost += 5.0;
                }
            }
        } else {
            cost += 6.0;
            if (weight > 10) {
                cost += 18.0;
                if (rural) {
                    cost += 12.0;
                }
            } else if (weight > 3) {
                cost += 9.0;
            }
            if (express) {
                cost += holiday ? 22.0 : 14.0;
            }
        }
        if (fragile) {
            cost += insured ? 18.0 : 11.0;
        } else if (insured) {
            cost += 7.0;
        }
        if (signature) {
            cost += 4.0;
        }
        if (vip && cost > 20.0) {
            cost -= 10.0;
        }
        return cost;
    }
}
