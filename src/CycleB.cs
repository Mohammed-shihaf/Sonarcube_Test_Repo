namespace OrderKit;
public class CycleB { public int CallB(int x) => x > 0 ? new CycleA().CallA(x - 1) : 1; }
