namespace OrderKit;

public class InventoryService
{
    public static bool HasStock(Dictionary<string, int> stock, string sku, int quantity)
    {
        if (string.IsNullOrEmpty(sku) || quantity <= 0)
        {
            return false;
        }
        return stock.TryGetValue(sku, out int available) && available >= quantity;
    }

    public static bool Reserve(Dictionary<string, int> stock, string sku, int quantity)
    {
        if (!HasStock(stock, sku, quantity))
        {
            return false;
        }
        stock[sku] -= quantity;
        return true;
    }

    public static bool Restock(Dictionary<string, int> stock, string sku, int quantity)
    {
        if (string.IsNullOrEmpty(sku) || quantity <= 0)
        {
            return false;
        }
        stock[sku] = stock.TryGetValue(sku, out int current) ? current + quantity : quantity;
        return true;
    }
}
