namespace OrderKit;

public class OrderService
{
    private readonly PricingService _pricing = new();
    private readonly InventoryService _inventory = new();

    public string ProcessOrder(Dictionary<string, int> stock, string sku, decimal price, int qty, string tier, decimal taxRate)
    {
        if (!_inventory.Reserve(stock, sku, qty))
        {
            return "FAILED:OUT_OF_STOCK";
        }
        decimal sub = _pricing.CalculateSubtotal(new[] { (price, qty) });
        decimal disc = _pricing.CalculateDiscount(sub, tier);
        decimal taxable = Math.Max(0m, sub - disc);
        decimal tax = _pricing.CalculateTax(taxable, taxRate);
        decimal total = Math.Round(taxable + tax, 2);
        return $"OK:{total}";
    }
}
