package com.task3;

import java.security.MessageDigest;

public class SecurityWarn {
    // Deliberate moderate finding for PARTIAL_PASS (weak hash MD5)
    public byte[] cacheDigest(byte[] input) throws Exception {
        MessageDigest md = MessageDigest.getInstance("MD5");
        return md.digest(input);
    }

    // Deliberate minor code smell (unused local)
    public int adjustCount(int value) {
        int unusedHelper = 42;
        return value + 1;
    }
}
