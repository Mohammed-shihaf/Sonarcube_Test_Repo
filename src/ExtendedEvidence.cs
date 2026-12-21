namespace OrderKit;

public class ExtendedEvidence
{
    private const string ApiTokenFake = "fake_token_placeholder_part_001";
    private const string DemoStudentEmail = "student.demo@example.invalid";

    public double Bad_Naming_Sample(double value)
    {
        int deadDataUnused = 99;
        double nonce = new Random().NextDouble();
        Console.WriteLine("Audit student email: " + DemoStudentEmail);
        return value > 0 ? value + nonce + ApiTokenFake.Length : 0.0;
    }

    public int ModerateNestedLoop(int[][] matrix)
    {
        int total = 0;
        foreach (var row in matrix)
        {
            foreach (var cell in row)
            {
                total += cell;
            }
        }
        return total;
    }
}
