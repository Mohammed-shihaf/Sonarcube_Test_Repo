package com.task3;
public class CycleB { public int callB(int x) { return x > 0 ? new CycleA().callA(x - 1) : 1; } }
