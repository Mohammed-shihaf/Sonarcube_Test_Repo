using OrderKit;
using Xunit;

namespace OrderKit.Tests;

public class OrderKitTests
{
    [Fact]
    public void Partial_PricingAndInventory()
    {
        var pricing = new PricingService();
        Assert.Equal(20m, pricing.CalculateSubtotal(new[] { (10m, 2) }));
        Assert.Equal(15m, pricing.CalculateDiscount(100m, "VIP"));
        var inv = new InventoryService();
        var stock = new Dictionary<string, int> { ["A"] = 5 };
        Assert.True(inv.HasStock(stock, "A", 2));
        Assert.True(inv.Reserve(stock, "A", 1));
    }

    [Fact]
    public void Partial_OrderAndShipping()
    {
        var svc = new OrderService();
        var stock = new Dictionary<string, int> { ["A"] = 5 };
        Assert.StartsWith("OK:", svc.ProcessOrder(stock, "A", 10m, 1, "STANDARD", 0.05m));
        var ship = new ShippingService();
        Assert.Equal(5m, ship.CalculateFee(1m, false, false, false, false));
    }
}
