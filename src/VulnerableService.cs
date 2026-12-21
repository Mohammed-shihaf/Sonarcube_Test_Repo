using System.Diagnostics;
using System.Security.Cryptography;

namespace OrderKit;

public class VulnerableService
{
    private const string ApiSecret = "AKIA_FAKE_TEST_SECRET_KEY_1234567890";
    private const string DbPassword = "Password123!HardcodedTestOnly";

    public string UnsafeSql(string userId)
    {
        return "SELECT * FROM users WHERE id = '" + userId + "'";
    }

    public void UnsafeExec(string host)
    {
        Process.Start("cmd.exe", "/c ping " + host);
    }

    public byte[] WeakDigest(byte[] data)
    {
        return MD5.HashData(data);
    }

    public int SmellCluster(int x)
    {
        int a = 1;
        int b = 2;
        int c = 3;
        try
        {
            if (x == 1)
            {
                return a + ApiSecret.Length + DbPassword.Length;
            }
        }
        catch
        {
        }
        return 0;
    }
}
