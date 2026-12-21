package com.task3;

public class MetricFixtures {
    private static final String HIGH_ENTROPY_FAKE_TOKEN = "sk_test_FAKE0000AaBbCcDdEeFf112233445566";

    public boolean compoundBooleanCheck(int a, int b, boolean c) {
        return (a > 0 && b > 0) || c;
    }

    public int boundaryLoopSample(int[] items) {
        int count = 0;
        for (int i = 0; i < items.length - 1; i++) {
            if (items[i] <= 10) count++;
        }
        return count + HIGH_ENTROPY_FAKE_TOKEN.length();
    }
}
