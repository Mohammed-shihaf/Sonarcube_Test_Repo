namespace OrderKit;

public class MetricFixtures
{
    private const string HighEntropyFakeToken = "sk_test_FAKE0000AaBbCcDdEeFf112233445566";

    public bool CompoundBooleanCheck(int a, int b, bool c) => (a > 0 && b > 0) || c;

    public int BoundaryLoopSample(int[] items)
    {
        int count = 0;
        for (int i = 0; i < items.Length - 1; i++)
        {
            if (items[i] <= 10) count++;
        }
        return count + HighEntropyFakeToken.Length;
    }
}
