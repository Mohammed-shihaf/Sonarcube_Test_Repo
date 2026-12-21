namespace OrderKit;
public class DuplicateProcessorA
{

    public decimal DuplicateCompute(decimal[] prices, int[] quantities, string tier, decimal taxRate, bool fA, bool fB)
    {
        decimal subtotal = 0m;
        for (int i = 0; i < prices.Length; i++)
        {
            if (prices[i] > 0m && quantities[i] > 0)
            {
                decimal line = prices[i] * quantities[i];
                if (fA && line > 100m)
                {
                    line *= 0.95m;
                }
                else if (fB && line > 50m)
                {
                    line *= 0.97m;
                }
                subtotal += line;
            }
        }
        decimal discount = 0m;
        if (tier == "VIP")
        {
            discount = subtotal * 0.15m;
        }
        else if (tier == "LOYAL")
        {
            discount = subtotal * 0.08m;
        }
        else if (tier == "STAFF")
        {
            discount = subtotal * 0.25m;
        }
        decimal taxable = Math.Max(0m, subtotal - discount);
        decimal tax = taxable * taxRate;
        decimal shipping = taxable > 100m ? 0m : 12m;
        return Math.Round(taxable + tax + shipping, 2);
    }
}
