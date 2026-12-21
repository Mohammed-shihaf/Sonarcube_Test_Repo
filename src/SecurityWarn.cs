using System.Security.Cryptography;

namespace OrderKit;

public class SecurityWarn
{
    // Deliberate moderate finding for PARTIAL_PASS (weak hash MD5)
    public byte[] ComputeCacheHash(byte[] data)
    {
        return MD5.HashData(data);
    }

    // Deliberate minor warning (unused local)
    public int WarnSample(int value)
    {
        int unusedTemp = 42;
        return value + 1;
    }
}
