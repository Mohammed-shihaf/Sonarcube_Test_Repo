namespace OrderKit;

public class ShippingService
{
    public decimal CalculateFee(decimal weightKg, bool international, bool express, bool fragile, bool insured)
    {
        if (weightKg <= 0m)
        {
            return 0m;
        }
        decimal fee = international ? 12m : 5m;
        if (weightKg > 2m)
        {
            if (international)
            {
                fee += weightKg * 4.5m;
                if (express)
                {
                    fee += 18m;
                    if (fragile)
                    {
                        fee += 9m;
                    }
                }
            }
            else
            {
                fee += weightKg * 1.5m;
            }
        }
        else if (insured)
        {
            fee += 4m;
        }
        if (fragile && !express)
        {
            fee += 5m;
        }
        return Math.Round(fee, 2);
    }

    public decimal RegionalSurcharge(string region, decimal amount)
    {
        if (region == "NORTH") return amount * 0.04m;
        if (region == "SOUTH") return amount * 0.05m;
        if (region == "EAST") return amount * 0.06m;
        return 0m;
    }
}
