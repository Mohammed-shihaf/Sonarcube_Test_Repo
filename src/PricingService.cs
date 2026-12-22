namespace OrderKit;

public class PricingService
{
    public static decimal CalculateSubtotal(IReadOnlyList<(decimal Price, int Quantity)> items)
    {
        if (items.Count == 0)
        {
            return 0m;
        }
        decimal total = 0m;
        foreach (var item in items)
        {
            if (item.Price > 0m && item.Quantity > 0)
            {
                total += item.Price * item.Quantity;
            }
        }
        return Math.Round(total, 2);
    }

    public static decimal CalculateDiscount(decimal subtotal, string tier)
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

    public static decimal CalculateTax(decimal amount, decimal rate)
    {
        if (amount <= 0m || rate <= 0m)
        {
            return 0m;
        }
        return Math.Round(amount * rate, 2);
    }
}
