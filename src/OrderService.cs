namespace OrderKit;

public class OrderService
{
    public static string ProcessOrder(Dictionary<string, int> stock, string sku, decimal price, int qty, string tier, decimal taxRate)
    {
        if (!InventoryService.Reserve(stock, sku, qty))
        {
            return "FAILED:OUT_OF_STOCK";
        }
        decimal sub = PricingService.CalculateSubtotal(new[] { (price, qty) });
        decimal disc = PricingService.CalculateDiscount(sub, tier);
        decimal taxable = Math.Max(0m, sub - disc);
        decimal tax = PricingService.CalculateTax(taxable, taxRate);
        decimal total = Math.Round(taxable + tax, 2);
        return $"OK:{total}";
    }
}
