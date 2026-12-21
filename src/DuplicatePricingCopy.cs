namespace OrderKit;

public class DuplicatePricingCopy
{
    public decimal CalculateDiscount(decimal subtotal, string tier)
    {
        if (subtotal <= 0m)
        {
            return 0m;
        }
        if (tier == "VIP")
        {
            return Math.Round(subtotal * 0.15m, 2);
        }
        if (tier == "LOYAL")
        {
            return Math.Round(subtotal * 0.08m, 2);
        }
        return 0m;
    }
}
