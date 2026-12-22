namespace OrderKit;

/// <summary>Planted evidence (Task 3, Full Fail): defects that break at run time.</summary>
public class ReliabilityEvidence
{
    public string Describe(int id)
    {
        return string.Format("Order {0} for {1}", id);
    }

    public int CountDown(int n)
    {
        return CountDown(n - 1);
    }
}
