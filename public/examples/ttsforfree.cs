// TtsForFree.cs
using System.Net.Http.Json;

public static class TtsForFreeClient
{
    public static async Task<string> SynthesizeAsync(
        string text, string voiceId, string apiKey,
        string baseUrl = "https://api2.ttsforfree.com",
        int pitch = 0, int maxWaitMs = 60000, int intervalMs = 1500)
    {
        using var http = new HttpClient();
        http.DefaultRequestHeaders.Add("X-API-Key", apiKey);

        var createBody = new {
            Texts = text, Voice = voiceId, Pitch = pitch,
            ConnectionId = "", CallbackUrl = ""
        };
        var createRes = await http.PostAsJsonAsync($"{baseUrl}/api/tts/createby", createBody);
        var created = await createRes.Content.ReadFromJsonAsync<dynamic>();
        if (!createRes.IsSuccessStatusCode || created?.Id is null)
            throw new Exception((string?)created?.Message ?? $"Create failed: {(int)createRes.StatusCode}");

        int jobId = (int)created.Id;

        var start = DateTime.UtcNow;
        while ((DateTime.UtcNow - start).TotalMilliseconds < maxWaitMs)
        {
            using var req = new HttpRequestMessage(HttpMethod.Get, $"{baseUrl}/api/tts/status/{jobId}");
            req.Headers.Add("X-API-Key", apiKey);
            var stRes = await http.SendAsync(req);
            var st = System.Text.Json.JsonSerializer.Deserialize<Dictionary<string, object>>(
                await stRes.Content.ReadAsStringAsync());

            if (st?["Status"]?.ToString() == "SUCCESS" && st.TryGetValue("Data", out var file) && file != null)
                return $"{baseUrl}/api/tts/StreamFile?filename={Uri.EscapeDataString(file.ToString()!)}";

            if (st?["Status"]?.ToString() == "ERROR")
                throw new Exception(st.TryGetValue("Message", out var msg) ? msg?.ToString() ?? "TTS failed" : "TTS failed");

            await Task.Delay(intervalMs);
        }
        throw new TimeoutException("Timeout waiting for job");
    }
}

// Example:
// var url = await TtsForFreeClient.SynthesizeAsync("hello", "v1:xxx", "YOUR_API_KEY");
// Console.WriteLine(url);
