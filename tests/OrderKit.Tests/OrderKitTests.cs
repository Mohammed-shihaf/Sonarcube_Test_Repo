using OrderKit;
using Xunit;

namespace OrderKit.Tests;

public class OrderKitTests
{
    [Fact]
    public void Minimal_SinglePath()
    {
        var pricing = new PricingService();
        Assert.Equal(10m, pricing.CalculateSubtotal(new[] { (5m, 2) }));
    }
}
