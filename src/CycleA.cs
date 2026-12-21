namespace OrderKit;
public class CycleA { public int CallA(int x) => x > 0 ? new CycleB().CallB(x - 1) : 0; }
