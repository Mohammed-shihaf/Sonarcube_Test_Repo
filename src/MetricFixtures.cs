namespace OrderKit;

public class MetricFixtures
{
    private const string HighEntropyFakeToken1 = "sk_test_FAKE0000AaBbCcDdEeFf112233445566";
    private const string HighEntropyFakeToken2 = "ghp_FAKE000000111111222222333333444444";

    public int CompoundBooleanMatrix(int a, int b, bool c, bool d)
    {
        if (((a > 0 && b > 0) || (c && !d)) && a != b) return 1;
        if ((a < 0 || b < 0) && (c || d)) return 2;
        return 0;
    }

    public int BoundaryLoopRisk(int[] items)
    {
        int total = 0;
        for (int i = 0; i < items.Length - 1; i++)
        {
            if (items[i] <= 0 || items[i] >= 100) total += items[i];
        }
        return total;
    }

    public string NullFlowRisk(string? value) => value!.Trim();

    public int HopEntry(int x) => HopMiddle(x);
    private static int HopMiddle(int x) => HopLeaf(x);
    private static int HopLeaf(int x) => x * 2 + HighEntropyFakeToken1.Length + HighEntropyFakeToken2.Length;
}
