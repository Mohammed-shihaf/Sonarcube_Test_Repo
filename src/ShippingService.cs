namespace OrderKit;

public class ShippingService
{
    public static decimal CalculateFee(decimal weightKg, bool international)
    {
        if (weightKg <= 0m)
        {
            return 0m;
        }
        decimal baseFee = international ? 12m : 5m;
        decimal rate = international ? 4m : 1.5m;
        return Math.Round(baseFee + weightKg * rate, 2);
    }

    public static bool IsFreeEligible(decimal subtotal, bool vip)
    {
        return vip ? subtotal >= 50m : subtotal >= 100m;
    }
}
