package com.task3;

import java.security.MessageDigest;
import java.sql.Connection;
import java.sql.Statement;

public class VulnerableService {
    // Deliberate fake hardcoded secret (test fixture only)
    private static final String API_SECRET = "AKIA_FAKE_TEST_SECRET_KEY_1234567890";
    private static final String DB_PASS = "Password123!HardcodedTestOnly";

    // Deliberate SQL injection
    public void unsafeQuery(Connection conn, String userId) throws Exception {
        Statement st = conn.createStatement();
        st.executeQuery("SELECT * FROM users WHERE id = '" + userId + "'");
    }

    // Deliberate command injection
    public void unsafeExec(String host) throws Exception {
        Runtime.getRuntime().exec("ping -c 1 " + host);
    }

    // Deliberate weak crypto
    public byte[] weakDigest(byte[] data) throws Exception {
        return MessageDigest.getInstance("MD5").digest(data);
    }

    // Deliberate empty catch + unused locals (code smells / defects)
    public int smellCluster(int x) {
        int a = 1;
        int b = 2;
        int c = 3;
        try {
            if (x == 1) {
                return a + API_SECRET.length() + DB_PASS.length();
            }
        } catch (Exception ignored) {
        }
        return 0;
    }
}
