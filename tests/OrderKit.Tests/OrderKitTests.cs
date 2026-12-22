using OrderKit;
using Xunit;

namespace OrderKit.Tests;

public class OrderKitTests
{
    [Fact]
    public void Pricing_CalculatesSubtotalDiscountAndTax()
    {
        Assert.Equal(0m, PricingService.CalculateSubtotal(Array.Empty<(decimal, int)>()));
        Assert.Equal(20m, PricingService.CalculateSubtotal(new[] { (10m, 2), (-5m, 1) }));
        Assert.Equal(0m, PricingService.CalculateDiscount(0m, "VIP"));
        Assert.Equal(15m, PricingService.CalculateDiscount(100m, "VIP"));
        Assert.Equal(8m, PricingService.CalculateDiscount(100m, "LOYAL"));
        Assert.Equal(0m, PricingService.CalculateDiscount(100m, "STANDARD"));
        Assert.Equal(10m, PricingService.CalculateTax(100m, 0.1m));
        Assert.Equal(0m, PricingService.CalculateTax(0m, 0.1m));
    }

    [Fact]
    public void Inventory_ChecksReservesAndRestocks()
    {
        var stock = new Dictionary<string, int> { ["A"] = 5 };
        Assert.False(InventoryService.HasStock(stock, "", 1));
        Assert.False(InventoryService.HasStock(stock, "A", 0));
        Assert.True(InventoryService.HasStock(stock, "A", 3));
        Assert.True(InventoryService.Reserve(stock, "A", 2));
        Assert.Equal(3, stock["A"]);
        Assert.False(InventoryService.Reserve(stock, "A", 10));
        Assert.False(InventoryService.Restock(stock, "", 1));
        Assert.True(InventoryService.Restock(stock, "A", 4));
        Assert.Equal(7, stock["A"]);
        Assert.True(InventoryService.Restock(stock, "B", 2));
        Assert.Equal(2, stock["B"]);
    }

    [Fact]
    public void OrderService_ProcessesOrders()
    {
        var stock = new Dictionary<string, int> { ["A"] = 5 };
        Assert.Equal("OK:37.40", OrderService.ProcessOrder(stock, "A", 20m, 2, "VIP", 0.1m));
        Assert.Equal("FAILED:OUT_OF_STOCK", OrderService.ProcessOrder(stock, "A", 20m, 99, "VIP", 0.1m));
    }

    [Fact]
    public void ShippingService_CalculatesFeesAndFreeEligibility()
    {
        Assert.Equal(0m, ShippingService.CalculateFee(0m, false));
        Assert.Equal(8m, ShippingService.CalculateFee(2m, false));
        Assert.Equal(20m, ShippingService.CalculateFee(2m, true));
        Assert.True(ShippingService.IsFreeEligible(60m, true));
        Assert.False(ShippingService.IsFreeEligible(40m, true));
        Assert.True(ShippingService.IsFreeEligible(120m, false));
        Assert.False(ShippingService.IsFreeEligible(80m, false));
    }
}
