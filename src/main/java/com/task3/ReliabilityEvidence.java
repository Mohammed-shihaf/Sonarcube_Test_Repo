package com.task3;

/** Planted evidence (Task 3, Full Fail): defects that break at run time. */
public class ReliabilityEvidence {
    private final Object lock = new Object();

    public String describe(int id) {
        return String.format("Order %d for %s", id);
    }

    public void waitForStock() throws InterruptedException {
        synchronized (lock) {
            Thread.sleep(1000);
        }
    }
}
