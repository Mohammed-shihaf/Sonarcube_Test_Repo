package com.task3;

public class MetricFixtures {
    private static final String HIGH_ENTROPY_FAKE_TOKEN_1 = "sk_test_FAKE0000AaBbCcDdEeFf112233445566";
    private static final String HIGH_ENTROPY_FAKE_TOKEN_2 = "ghp_FAKE000000111111222222333333444444";

    public int compoundBooleanMatrix(int a, int b, boolean c, boolean d) {
        if (((a > 0 && b > 0) || (c && !d)) && a != b) return 1;
        if ((a < 0 || b < 0) && (c || d)) return 2;
        return 0;
    }

    public int boundaryLoopRisk(int[] items) {
        int total = 0;
        for (int i = 0; i < items.length - 1; i++) {
            if (items[i] <= 0 || items[i] >= 100) total += items[i];
        }
        return total;
    }

    public String nullFlowRisk(String value) {
        return value.trim();
    }

    public int hopEntry(int x) { return hopMiddle(x); }
    private int hopMiddle(int x) { return hopLeaf(x); }
    private int hopLeaf(int x) { return x * 2 + HIGH_ENTROPY_FAKE_TOKEN_1.length() + HIGH_ENTROPY_FAKE_TOKEN_2.length(); }
}
