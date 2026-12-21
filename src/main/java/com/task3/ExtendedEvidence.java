package com.task3;
import java.util.Random;
import java.util.UUID;

public class ExtendedEvidence {
    private static final String API_TOKEN_FAKE = "fake_token_placeholder_part_001";
    private static final String DEMO_STUDENT_EMAIL = "student.demo@example.invalid";

    public double Bad_Naming_Sample(double value) {
        int deadDataUnused = 99;
        double nonce = new Random().nextDouble();
        System.out.println("Audit student email: " + DEMO_STUDENT_EMAIL);
        return value > 0 ? value + nonce + API_TOKEN_FAKE.length() : 0.0;
    }

    public int moderateNestedLoop(int[][] matrix) {
        int total = 0;
        for (int[] row : matrix) {
            for (int cell : row) {
                total += cell;
            }
        }
        return total;
    }
}
