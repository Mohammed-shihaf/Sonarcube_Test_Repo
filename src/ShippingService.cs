namespace OrderKit;

public class ShippingService
{
    public decimal CalculateComplexShipping(
        decimal weight,
        decimal value,
        bool intl,
        string weather,
        bool holiday,
        bool fragile,
        bool insured,
        bool rural,
        bool express,
        bool signature,
        bool customs,
        bool vip)
    {
        decimal cost = 0m;
        if (intl)
        {
            cost += 25m;
            if (weight > 10m)
            {
                cost += 40m;
                if (weather == "STORM")
                {
                    cost += 15m;
                    if (holiday)
                    {
                        cost += 20m;
                    }
                }
                else if (weather == "SNOW")
                {
                    cost += 10m;
                }
            }
            else if (weight > 5m)
            {
                cost += 20m;
                if (express)
                {
                    cost += 30m;
                }
            }
            else
            {
                cost += 8m;
            }
            if (customs)
            {
                if (value > 500m)
                {
                    cost += value * 0.12m;
                }
                else if (value > 100m)
                {
                    cost += value * 0.05m;
                }
                else
                {
                    cost += 5m;
                }
            }
        }
        else
        {
            cost += 6m;
            if (weight > 10m)
            {
                cost += 18m;
                if (rural)
                {
                    cost += 12m;
                }
            }
            else if (weight > 3m)
            {
                cost += 9m;
            }
            if (express)
            {
                cost += holiday ? 22m : 14m;
            }
        }
        if (fragile)
        {
            cost += insured ? 18m : 11m;
        }
        else if (insured)
        {
            cost += 7m;
        }
        if (signature)
        {
            cost += 4m;
        }
        if (vip && cost > 20m)
        {
            cost -= 10m;
        }
        return cost;
    }
}
