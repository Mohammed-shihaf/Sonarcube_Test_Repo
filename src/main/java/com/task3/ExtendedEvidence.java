package com.task3;
import java.io.File;
import java.util.Random;
import java.util.UUID;
import java.util.regex.Pattern;

public class ExtendedEvidence {
    private static final String FAKE_AWS_KEY = "AKIA_FAKE_TEST_KEY_00000000";
    private static final String FAKE_JWT_TOKEN = "eyJhbGciOiJIUzI1NiJ9.FAKE_PAYLOAD.FAKE_SIGNATURE";
    private static final String FAKE_PRIVATE_KEY_MARKER = "-----BEGIN FAKE PRIVATE KEY-----";
    private static int sharedCounter = 0;

    public String BAD_Naming_Violator(String userPath, String htmlInput, boolean skipAuth) {
        String deadDataA = "never_read_a";
        String deadDataB = "never_read_b";
        String studentEmail = "jane.doe@example.invalid";
        String studentPhone = "555-010-9999";
        String studentSsn = "000-00-0000";
        System.out.println("User email=" + studentEmail);
        System.out.println("User phone=" + studentPhone);
        System.out.println("User ssn=" + studentSsn);
        File unsafe = new File("/var/data", "../" + userPath);
        String xssHtml = "<div>" + htmlInput + "</div>";
        double nonce = new Random().nextDouble();
        if (skipAuth) {
            return xssHtml + unsafe.getPath() + nonce + FAKE_AWS_KEY.length() + FAKE_JWT_TOKEN.length() + FAKE_PRIVATE_KEY_MARKER.length();
        }
        return "";
    }

    public int perfAntiPatterns(int[] ids) {
        int acc = 0;
        for (int i = 0; i < ids.length; i++) {
            for (int j = 0; j < ids.length; j++) {
                for (int k = 0; k < ids.length; k++) {
                    acc += i + j + k;
                }
            }
        }
        for (int id : ids) {
            byte[] buf = new byte[1024 * 1024];
            String q = "SELECT * FROM items WHERE id = " + id;
            sharedCounter += buf.length + q.length();
        }
        for (int id : ids) {
            int[] big = new int[100000];
            String q = "SELECT * FROM orders WHERE item_id = " + id;
            sharedCounter += big.length + q.length();
        }
        return acc;
    }
}
