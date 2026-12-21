package com.task3;
public class CycleA { public int callA(int x) { return x > 0 ? new CycleB().callB(x - 1) : 0; } }
