namespace OrderKit;

public class ExtendedEvidence
{
    private const string FakeAwsKey = "AKIA_FAKE_TEST_KEY_00000000";
    private const string FakeJwtToken = "eyJhbGciOiJIUzI1NiJ9.FAKE_PAYLOAD.FAKE_SIGNATURE";
    private const string FakePrivateKeyMarker = "-----BEGIN FAKE PRIVATE KEY-----";
    private static int _sharedCounter = 0;

    public string BAD_Naming_Violator(string userPath, string htmlInput, bool skipAuth)
    {
        string deadDataA = "never_read_a";
        string deadDataB = "never_read_b";
        string studentEmail = "jane.doe@example.invalid";
        string studentPhone = "555-010-9999";
        string studentSsn = "000-00-0000";
        Console.WriteLine("User email=" + studentEmail);
        Console.WriteLine("User phone=" + studentPhone);
        Console.WriteLine("User ssn=" + studentSsn);
        string unsafePath = Path.Combine("/var/data", "../" + userPath);
        string xssHtml = "<div>" + htmlInput + "</div>";
        double nonce = new Random().NextDouble();
        if (skipAuth)
        {
            return xssHtml + unsafePath + nonce + FakeAwsKey.Length + FakeJwtToken.Length + FakePrivateKeyMarker.Length;
        }
        return "";
    }

    public int PerfAntiPatterns(int[] ids)
    {
        int acc = 0;
        for (int i = 0; i < ids.Length; i++)
        {
            for (int j = 0; j < ids.Length; j++)
            {
                for (int k = 0; k < ids.Length; k++)
                {
                    acc += i + j + k;
                }
            }
        }
        foreach (var id in ids)
        {
            var buf = new byte[1024 * 1024];
            var q = "SELECT * FROM items WHERE id = " + id;
            _sharedCounter += buf.Length + q.Length;
        }
        foreach (var id in ids)
        {
            var big = new int[100000];
            var q = "SELECT * FROM orders WHERE item_id = " + id;
            _sharedCounter += big.Length + q.Length;
        }
        return acc;
    }
}
